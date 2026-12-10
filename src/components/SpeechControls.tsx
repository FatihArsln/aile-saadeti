import { useEffect, useState } from 'react'
import { useLanguage } from '../lib/language'
import {
  getSpeechState,
  pauseSpeech,
  pickVoice,
  resumeSpeech,
  speak,
  speechSupported,
  stopSpeech,
  subscribeSpeech,
  subscribeVoices,
} from '../lib/speech'

interface Props {
  speechKey: string
  text: string
  arabic?: string
  compact?: boolean
}

export default function SpeechControls({ speechKey, text, arabic, compact = false }: Props) {
  const { lang, t } = useLanguage()
  const [state, setState] = useState(getSpeechState)
  const [hasArabic, setHasArabic] = useState<boolean | null>(null)
  const supported = speechSupported()

  useEffect(() => subscribeSpeech(setState), [])
  useEffect(() => {
    if (!supported || !arabic) return
    return subscribeVoices((v) => setHasArabic(!!pickVoice('ar', v)))
  }, [supported, arabic])

  if (!supported) return compact ? null : <p className="mb-4 text-sm text-gray-500">{t.speech.unsupported}</p>

  const mine = state.key === speechKey
  const arKey = `${speechKey}-ar`
  const arMine = state.key === arKey
  const playing = mine && state.status === 'playing'
  const paused = mine && state.status === 'paused'

  const onPlay = () => {
    if (compact && mine) stopSpeech()
    else if (paused) resumeSpeech()
    else if (!playing) speak(speechKey, text, lang)
  }

  const big = 'flex h-14 min-w-14 items-center justify-center gap-2 rounded-full px-4 text-lg font-bold shadow'

  return (
    <div className={compact ? 'shrink-0' : 'mb-4'} onClick={(e) => e.stopPropagation()}>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onPlay}
          aria-label={compact && mine ? t.speech.stop : t.speech.play}
          className={
            compact
              ? 'flex h-11 w-11 items-center justify-center rounded-full bg-islamic-primary text-lg text-white shadow'
              : `${big} bg-islamic-primary text-white`
          }
        >
          <span aria-hidden>{compact && mine ? '⏹' : '▶'}</span>
          {!compact && <span>{paused ? t.speech.resume : t.speech.play}</span>}
        </button>
        {!compact && (
          <>
            <button
              type="button"
              disabled={!playing}
              onClick={pauseSpeech}
              aria-label={t.speech.pause}
              className={`${big} bg-white text-islamic-primary disabled:opacity-40`}
            >
              <span aria-hidden>⏸</span>
              <span>{t.speech.pause}</span>
            </button>
            <button
              type="button"
              disabled={!mine}
              onClick={stopSpeech}
              aria-label={t.speech.stop}
              className={`${big} bg-white text-islamic-primary disabled:opacity-40`}
            >
              <span aria-hidden>⏹</span>
              <span>{t.speech.stop}</span>
            </button>
          </>
        )}
        {!compact && arabic && (
          <button
            type="button"
            disabled={hasArabic === false}
            onClick={() => speak(arKey, arabic, 'ar')}
            aria-label={t.speech.readArabic}
            className="flex h-14 items-center justify-center rounded-full bg-islamic-secondary px-4 text-sm font-bold text-white shadow disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-600"
          >
            {arMine && state.status === 'playing' ? '⏸' : '▶'} {t.speech.readArabic}
          </button>
        )}
      </div>
      {!compact && arabic && hasArabic === false && <p className="mt-2 text-sm text-gray-600">{t.speech.noArabicVoice}</p>}
    </div>
  )
}
