import { useLanguage } from '../lib/language'
import { splitSentences } from '../lib/speech'
import SpeechControls from '../components/SpeechControls'
import HighlightedText from '../components/HighlightedText'

const KEY = 'about'

export default function About() {
  const { t } = useLanguage()
  const parts = [...t.about.paragraphs, t.about.note]
  let offset = 0
  const blocks = parts.map((text) => {
    const o = offset
    offset += splitSentences(text).length
    return { text, offset: o }
  })
  const paragraphs = blocks.slice(0, t.about.paragraphs.length)
  const note = blocks[blocks.length - 1]

  return (
    <div className="min-h-screen bg-gradient-to-b from-islamic-light to-white">
      <div className="page">
        <p className="mb-2 text-center text-sm font-bold uppercase tracking-wide text-islamic-secondary">{t.about.nav}</p>
        <h1 className="mb-4 text-center text-3xl font-bold text-islamic-primary">{t.about.title}</h1>
        <SpeechControls speechKey={KEY} text={parts.join('\n')} />
        <div className="card space-y-4">
          {paragraphs.map((p) => (
            <HighlightedText key={p.offset} speechKey={KEY} text={p.text} sentenceOffset={p.offset} className="text-base leading-relaxed text-gray-800" />
          ))}
          <HighlightedText speechKey={KEY} text={note.text} sentenceOffset={note.offset} className="border-t border-islamic-accent/40 pt-4 text-sm leading-relaxed text-gray-600" />
        </div>
      </div>
    </div>
  )
}
