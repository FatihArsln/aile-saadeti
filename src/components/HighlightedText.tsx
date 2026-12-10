import { useEffect, useState } from 'react'
import { getSpeechState, splitSentences, subscribeSpeech } from '../lib/speech'

interface Props {
  text: string
  speechKey: string
  className?: string
  sentenceOffset?: number
}

// Text, in dem der gerade vorgelesene Satz hervorgehoben wird
export default function HighlightedText({ text, speechKey, className = '', sentenceOffset = 0 }: Props) {
  const [current, setCurrent] = useState(() => (getSpeechState().key === speechKey ? getSpeechState().sentence : -1))
  useEffect(() => subscribeSpeech((s) => setCurrent(s.key === speechKey ? s.sentence : -1)), [speechKey])
  const sentences = splitSentences(text)
  if (sentences.length === 0) return null
  return (
    <p className={className}>
      {sentences.map((s, i) => (
        <span key={`${i}-${s.slice(0, 12)}`} className={i + sentenceOffset === current ? 'rounded bg-islamic-gold/35 px-0.5 transition-colors' : undefined}>
          {s}
          {i < sentences.length - 1 ? ' ' : ''}
        </span>
      ))}
    </p>
  )
}
