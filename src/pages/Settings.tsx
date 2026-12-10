import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../lib/language'
import {
  getRate,
  getVoiceChoice,
  hasGoodVoice,
  RATE_MAX,
  RATE_MIN,
  setRate,
  setVoiceChoice,
  speak,
  subscribeVoices,
  voiceId,
  voicesFor,
  voiceTier,
} from '../lib/speech'
import { isIOS, isStandalone, parseBackup, restoreBackup, saveBackup } from '../lib/backup'
import { KEYS, useStoreVersion } from '../lib/store'
import PageHeader from '../components/PageHeader'

function BackupCard() {
  useStoreVersion()
  const { lang, t } = useLanguage()
  const fileRef = useRef<HTMLInputElement>(null)
  const [msg, setMsg] = useState<string | null>(null)
  const last = localStorage.getItem(KEYS.LAST_BACKUP)
  const lastText = last
    ? new Date(last).toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'de-DE', { day: 'numeric', month: 'long', year: 'numeric' })
    : t.backup.never

  const onFile = async (f: File | undefined) => {
    if (!f) return
    const b = parseBackup(await f.text())
    if (!b) setMsg(t.backup.invalid)
    else if (window.confirm(t.backup.loadConfirm)) {
      restoreBackup(b)
      setMsg(t.backup.loaded)
    }
    if (fileRef.current) fileRef.current.value = ''
  }

  return (
    <div className="card mb-6">
      <h2 className="mb-2 text-lg font-bold text-islamic-primary">💾 {t.backup.title}</h2>
      <p className="mb-2 text-sm leading-relaxed text-gray-700">{t.backup.lead}</p>
      <p className="mb-4 text-sm text-gray-500">
        {t.backup.last}: {lastText}
      </p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="button" className="btn-primary flex-1" onClick={() => void saveBackup()}>
          ⬇ {t.backup.save}
        </button>
        <button type="button" className="btn-light flex-1" onClick={() => fileRef.current?.click()}>
          ⬆ {t.backup.load}
        </button>
        <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={(e) => void onFile(e.target.files?.[0])} />
      </div>
      {msg && <p className="mt-3 rounded-lg bg-islamic-light p-3 text-sm font-semibold text-islamic-primary">{msg}</p>}
      {isIOS() && !isStandalone() && (
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-gray-700">
          <p className="mb-1 font-bold text-islamic-primary">{t.backup.installTitle}</p>
          <p>{t.backup.installText}</p>
        </div>
      )}
    </div>
  )
}

export default function Settings() {
  const { lang, t } = useLanguage()
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([])
  const [waited, setWaited] = useState(false)
  const [choice, setChoice] = useState(() => getVoiceChoice(lang))
  const [rate, setRateState] = useState(getRate)

  useEffect(() => subscribeVoices(setVoices), [])
  useEffect(() => {
    const id = window.setTimeout(() => setWaited(true), 1500)
    return () => window.clearTimeout(id)
  }, [])
  useEffect(() => setChoice(getVoiceChoice(lang)), [lang])

  const list = voicesFor(lang, voices)
  const value = list.some((v) => voiceId(v) === choice) ? choice : 'auto'
  const chosen = value === 'auto' ? list[0] : list.find((v) => voiceId(v) === value)
  const showHint = (waited || voices.length > 0) && !hasGoodVoice(list, lang)

  return (
    <div className="page">
      <PageHeader title={t.speech.settingsTitle} subtitle={t.speech.settingsLead} />

      <div className="card mb-6">
        <label htmlFor="voice-choice" className="mb-2 block text-lg font-bold text-islamic-primary">
          {t.speech.voiceLabel}
        </label>
        <select
          id="voice-choice"
          value={value}
          onChange={(e) => {
            setVoiceChoice(lang, e.target.value)
            setChoice(e.target.value)
          }}
          className="w-full rounded-xl border-2 border-islamic-accent bg-white px-4 py-3 text-base font-semibold text-islamic-primary"
        >
          <option value="auto">{t.speech.voiceAuto}</option>
          {list.map((v) => {
            const tier = voiceTier(v, lang)
            const suffix = tier === 'premium' ? ` · ${t.speech.voicePremium}` : tier === 'enhanced' ? ` · ${t.speech.voiceEnhanced}` : ''
            return (
              <option key={voiceId(v)} value={voiceId(v)}>
                {v.name} ({v.lang}){suffix}
              </option>
            )
          })}
        </select>
        {chosen && (
          <p className="mt-3 text-sm text-gray-600">
            {t.speech.voiceChosen}: {chosen.name} ({chosen.lang})
          </p>
        )}
        {waited && list.length === 0 && <p className="mt-3 text-sm text-gray-600">{t.speech.noVoicesYet}</p>}
        {showHint && (
          <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-gray-700">
            <p className="mb-1 font-bold text-islamic-primary">{t.speech.betterVoiceTitle}</p>
            <p>{t.speech.betterVoiceHint}</p>
          </div>
        )}
      </div>

      <div className="card mb-6">
        <label htmlFor="speech-rate" className="mb-2 block text-lg font-bold text-islamic-primary">
          {t.speech.rateLabel}: {rate.toLocaleString(lang === 'tr' ? 'tr-TR' : 'de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}
        </label>
        <input
          id="speech-rate"
          type="range"
          min={RATE_MIN}
          max={RATE_MAX}
          step={0.05}
          value={rate}
          onChange={(e) => setRateState(setRate(Number(e.target.value)))}
          className="w-full accent-islamic-primary"
        />
        <div className="mt-1 flex justify-between text-xs text-gray-500">
          <span>{t.speech.rateSlow}</span>
          <span>{t.speech.rateFast}</span>
        </div>
        <button type="button" className="btn-primary mt-4 w-full" onClick={() => speak('settings-sample', t.speech.sampleText, lang)}>
          ▶ {t.speech.sample}
        </button>
      </div>

      <BackupCard />

      <Link to="/about" className="card block text-center transition-shadow hover:shadow-xl">
        <h2 className="text-lg font-bold text-islamic-primary">{t.about.nav}</h2>
        <p className="mt-2 text-sm text-gray-600">{t.about.title}</p>
      </Link>
    </div>
  )
}
