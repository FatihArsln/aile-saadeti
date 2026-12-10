// Vorlesen mit den Stimmen des Geräts (Web Speech API).
// Übernommen aus der Live-Version: beste Stimme automatisch, eigene Wahl je Sprache, Tempo, Satz-Hervorhebung.

export type SpeechLang = 'de' | 'tr' | 'ar'

export interface VoiceInfo {
  name: string
  lang: string
  localService: boolean
  voiceURI: string
}

export interface SpeechState {
  key: string | null
  sentence: number
  status: 'idle' | 'playing' | 'paused'
}

const preferredNames: Record<SpeechLang, string[]> = {
  de: ['anna', 'helena', 'martin'],
  tr: ['yelda'],
  ar: [],
}

const norm = (l: string) => l.toLowerCase().replace(/_/g, '-')

const matchesLang = (l: string, t: SpeechLang) => {
  const n = norm(l)
  return t === 'ar' ? n === 'ar' || n.startsWith('ar-') : n === t || n.startsWith(`${t}-`)
}

const matchesRegion = (l: string, t: SpeechLang) => {
  const n = norm(l)
  if (t === 'ar') return n === 'ar' || n.startsWith('ar-')
  const r = t === 'de' ? 'de-de' : 'tr-tr'
  return n === r || n.startsWith(`${r}-`)
}

const quality = (v: VoiceInfo, t: SpeechLang) => {
  const s = `${v.name} ${v.voiceURI}`.toLowerCase()
  if (s.includes('premium')) return 0
  if (s.includes('enhanced') || s.includes('erweitert') || s.includes('verbessert')) return 1
  const name = v.name.toLowerCase()
  if (preferredNames[t].some((p) => new RegExp(`(^|[^a-z])${p}([^a-z]|$)`).test(name))) return 2
  return v.localService ? 3 : 4
}

const byQuality = (t: SpeechLang) => (a: VoiceInfo, b: VoiceInfo) => {
  const d = quality(a, t) - quality(b, t)
  return d === 0 ? a.name.localeCompare(b.name) : d
}

export const sortVoices = (voices: VoiceInfo[], t: SpeechLang): VoiceInfo[] => {
  const all = voices.filter((v) => matchesLang(v.lang, t))
  const region = all.filter((v) => matchesRegion(v.lang, t)).sort(byQuality(t))
  const rest = all.filter((v) => !matchesRegion(v.lang, t)).sort(byQuality(t))
  return [...region, ...rest]
}

export const hasGoodVoice = (voices: VoiceInfo[], t: SpeechLang) =>
  voices.some((v) => matchesLang(v.lang, t) && quality(v, t) <= 1)

export const voiceTier = (v: VoiceInfo, t: SpeechLang) => {
  const q = quality(v, t)
  return q === 0 ? 'premium' : q === 1 ? 'enhanced' : 'other'
}

export const voiceId = (v: VoiceInfo) => `${norm(v.lang)}::${v.voiceURI}`

// ---------- Zustand (wer liest gerade, welcher Satz) ----------
let state: SpeechState = { key: null, sentence: -1, status: 'idle' }
const listeners = new Set<(s: SpeechState) => void>()
let generation = 0

const setState = (s: SpeechState) => {
  state = s
  listeners.forEach((l) => l(state))
}

export const subscribeSpeech = (fn: (s: SpeechState) => void) => {
  listeners.add(fn)
  fn(state)
  return () => {
    listeners.delete(fn)
  }
}

export const getSpeechState = () => state

export const splitSentences = (text: string) =>
  text
    .split(/(?<=[.!?…])\s+|\n+/)
    .map((s) => s.trim())
    .filter(Boolean)

const sentenceAt = (sentences: string[], charIndex: number) => {
  let pos = 0
  for (let i = 0; i < sentences.length; i += 1) {
    const end = pos + sentences[i].length
    if (charIndex <= end) return i
    pos = end + 1
  }
  return sentences.length - 1
}

// ---------- Einstellungen ----------
const RATE_KEY = 'aile_saadeti_speech_rate'
const voiceKey = (l: SpeechLang) => `aile_saadeti_voice_${l}`
export const RATE_DEFAULT = 0.9
export const RATE_MIN = 0.7
export const RATE_MAX = 1.1
const bcp47: Record<SpeechLang, string> = { de: 'de-DE', tr: 'tr-TR', ar: 'ar-SA' }

const clampRate = (r: number) => {
  if (!Number.isFinite(r)) return RATE_DEFAULT
  const v = Math.round(r * 20) / 20
  return Math.min(RATE_MAX, Math.max(RATE_MIN, v))
}

export const getRate = () => {
  const v = localStorage.getItem(RATE_KEY)
  return v == null || v === '' ? RATE_DEFAULT : clampRate(Number(v))
}

export const setRate = (r: number) => {
  const v = clampRate(r)
  localStorage.setItem(RATE_KEY, String(v))
  return v
}

export const getVoiceChoice = (l: SpeechLang) => localStorage.getItem(voiceKey(l)) || 'auto'
export const setVoiceChoice = (l: SpeechLang, id: string) => localStorage.setItem(voiceKey(l), id || 'auto')

// ---------- Stimmen ----------
export const speechSupported = () =>
  typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined'

const toInfo = (v: SpeechSynthesisVoice): VoiceInfo => ({
  name: v.name,
  lang: v.lang,
  localService: !!v.localService,
  voiceURI: v.voiceURI,
})

const rawVoices = () => (speechSupported() ? window.speechSynthesis.getVoices() : [])

const voiceListeners = new Set<(v: SpeechSynthesisVoice[]) => void>()
let voicesHooked = false
const emitVoices = () => {
  const v = rawVoices()
  voiceListeners.forEach((l) => l(v))
}

export const subscribeVoices = (fn: (v: SpeechSynthesisVoice[]) => void) => {
  voiceListeners.add(fn)
  fn(rawVoices())
  if (!voicesHooked && speechSupported()) {
    voicesHooked = true
    window.speechSynthesis.addEventListener('voiceschanged', emitVoices)
    ;[300, 1000, 2000].forEach((t) => window.setTimeout(emitVoices, t))
  }
  return () => {
    voiceListeners.delete(fn)
  }
}

export const voicesFor = (l: SpeechLang, voices = rawVoices()) => sortVoices(voices.map(toInfo), l)

export const pickVoice = (l: SpeechLang, voices = rawVoices()): SpeechSynthesisVoice | undefined => {
  const choice = getVoiceChoice(l)
  if (choice !== 'auto') {
    const exact = voices.find((v) => voiceId(toInfo(v)) === choice && matchesLang(v.lang, l))
    if (exact) return exact
    const byUri = voices.find((v) => v.voiceURI === choice && matchesLang(v.lang, l))
    if (byUri) return byUri
  }
  const best = sortVoices(voices.map(toInfo), l)[0]
  if (!best) return undefined
  return voices.find((v) => v.voiceURI === best.voiceURI && norm(v.lang) === norm(best.lang))
}

// ---------- Steuerung ----------
export const stopSpeech = () => {
  generation += 1
  if (speechSupported()) window.speechSynthesis.cancel()
  setState({ key: null, sentence: -1, status: 'idle' })
}

export const pauseSpeech = () => {
  if (speechSupported() && state.status === 'playing') {
    window.speechSynthesis.pause()
    setState({ ...state, status: 'paused' })
  }
}

export const resumeSpeech = () => {
  if (speechSupported() && state.status === 'paused') {
    window.speechSynthesis.resume()
    setState({ ...state, status: 'playing' })
  }
}

export const speak = (key: string, text: string, lang: string) => {
  if (!speechSupported()) return
  const sentences = splitSentences(text)
  if (sentences.length === 0) return
  const gen = ++generation
  const l: SpeechLang = lang === 'tr' || lang === 'ar' ? lang : 'de'
  const voice = pickVoice(l)
  window.speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(sentences.join(' '))
  u.lang = voice?.lang || bcp47[l]
  u.rate = getRate()
  u.pitch = 1
  if (voice) {
    try {
      u.voice = voice
    } catch {
      /* manche Browser erlauben das nicht */
    }
  }
  u.onboundary = (e) => {
    if (gen === generation && typeof e.charIndex === 'number') {
      setState({ key, sentence: sentenceAt(sentences, e.charIndex), status: 'playing' })
    }
  }
  u.onstart = () => {
    if (gen === generation) setState({ key, sentence: 0, status: 'playing' })
  }
  u.onend = () => {
    if (gen === generation) setState({ key: null, sentence: -1, status: 'idle' })
  }
  u.onerror = () => {
    if (gen === generation) setState({ key: null, sentence: -1, status: 'idle' })
  }
  setState({ key, sentence: 0, status: 'playing' })
  window.speechSynthesis.speak(u)
}
