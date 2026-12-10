import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { useLanguage } from '../lib/language'
import { useFamily } from '../lib/useFamily'
import { findSunnah, getSunnahs } from '../lib/content'
import { isSunnahDoneToday, toggleSunnahToday } from '../lib/store'
import { playSuccess } from '../lib/sound'
import { splitSentences } from '../lib/speech'
import SpeechControls from '../components/SpeechControls'
import HighlightedText from '../components/HighlightedText'
import ParentTip from '../components/ParentTip'
import PageHeader from '../components/PageHeader'
import PickChildHint from '../components/PickChildHint'
import BackLink from '../components/BackLink'

export function SunnahList() {
  const { lang, t } = useLanguage()
  const { currentChild } = useFamily()
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const category = params.get('k') ?? 'daily'
  const cats = [
    { id: 'daily', label: t.sunnah.daily, icon: '☀️' },
    { id: 'eating', label: t.sunnah.eating, icon: '🍽️' },
    { id: 'sleeping', label: t.sunnah.sleeping, icon: '🌙' },
    { id: 'hygiene', label: t.sunnah.hygiene, icon: '🧼' },
    { id: 'manners', label: t.sunnah.manners, icon: '🤝' },
  ]
  const list = getSunnahs(lang).filter((s) => s.category === category)

  return (
    <div className="page">
      <PageHeader title={t.sunnah.title} subtitle={t.sunnah.subtitle} />
      <div className="-mx-4 mb-6 flex gap-2 overflow-x-auto px-4 pb-2">
        {cats.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setParams({ k: c.id }, { replace: true })}
            className={`whitespace-nowrap rounded-xl px-4 py-2 font-semibold transition-all ${category === c.id ? 'bg-islamic-primary text-white' : 'border-2 border-islamic-primary/20 bg-white text-islamic-primary'}`}
          >
            <span className="mr-1">{c.icon}</span>
            {c.label}
          </button>
        ))}
      </div>
      {!currentChild && <PickChildHint text={t.sunnah.pickChild} />}
      <div className="grid gap-4">
        {list.map((s) => {
          const done = isSunnahDoneToday(currentChild, s.id)
          return (
            <div
              key={s.id}
              role="link"
              tabIndex={0}
              onClick={() => navigate(`/sunnah/${s.id}`)}
              onKeyDown={(e) => e.key === 'Enter' && navigate(`/sunnah/${s.id}`)}
              className={`card cursor-pointer transition-all hover:shadow-xl ${done ? 'border-2 border-green-400 bg-green-50' : ''}`}
            >
              <div className="flex items-start gap-3">
                <div className="text-3xl">⭐</div>
                <div className="min-w-0 flex-1">
                  <div className="mb-2 flex items-start justify-between gap-2">
                    <h3 className="min-w-0 break-words text-xl font-bold text-islamic-primary">{s.title}</h3>
                    <SpeechControls compact speechKey={`sunnah-card-${s.id}`} text={`${s.title}. ${s.description}`} />
                  </div>
                  <p className="mb-2 text-sm text-gray-600">{s.description.substring(0, 120)}…</p>
                  {currentChild &&
                    (done ? (
                      <span className="text-sm font-semibold text-green-600">✓ {t.sunnah.doneToday}</span>
                    ) : (
                      <span className="text-sm text-gray-500">{t.sunnah.notToday}</span>
                    ))}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function SunnahDetail() {
  const { id } = useParams()
  const { lang, t } = useLanguage()
  const { currentChild } = useFamily()
  const s = findSunnah(lang, id)
  if (!s)
    return (
      <div className="page">
        <BackLink to="/sunnah" />
      </div>
    )
  const done = isSunnahDoneToday(currentChild, s.id)
  const key = `sunnah-${s.id}`

  return (
    <div className="page">
      <BackLink to="/sunnah" />
      <div className="card">
        <div className="mb-6 text-center">
          <div className="mb-3 text-5xl">⭐</div>
          <h2 className="text-2xl font-bold text-islamic-primary">{s.title}</h2>
        </div>
        <SpeechControls speechKey={key} text={[s.description, s.howTo, s.translation].filter(Boolean).join('\n')} arabic={s.arabicDua} />

        <h3 className="mb-2 font-bold text-islamic-primary">{t.sunnah.description}</h3>
        <HighlightedText speechKey={key} text={s.description} className="mb-6 text-lg leading-relaxed text-gray-700" />

        {s.arabicDua && (
          <div className="mb-6 rounded-xl bg-islamic-light p-5">
            <h3 className="mb-2 font-bold text-islamic-primary">{t.duas.arabic}</h3>
            <p className="arabic-text mb-3 text-2xl leading-loose">{s.arabicDua}</p>
            {s.transliteration && <p className="mb-2 italic text-islamic-secondary">{s.transliteration}</p>}
            {s.translation && (
              <HighlightedText
                speechKey={key}
                text={s.translation}
                sentenceOffset={splitSentences(s.description).length + splitSentences(s.howTo).length}
                className="text-gray-700"
              />
            )}
          </div>
        )}

        <h3 className="mb-2 font-bold text-islamic-primary">{t.sunnah.howTo}</h3>
        <HighlightedText speechKey={key} text={s.howTo} sentenceOffset={splitSentences(s.description).length} className="leading-relaxed text-gray-700" />

        <p className="mt-4 text-sm italic text-gray-500">
          {t.sunnah.source}: {s.source}
        </p>
        <ParentTip topicId={s.id} />

        {currentChild ? (
          <button
            type="button"
            onClick={() => toggleSunnahToday(currentChild, s.id) && playSuccess()}
            className={`mt-6 w-full rounded-xl py-4 text-lg font-bold transition-all ${done ? 'bg-green-500 text-white' : 'btn-primary'}`}
          >
            {done ? `✓ ${t.sunnah.doneShort}` : t.sunnah.markDone}
          </button>
        ) : (
          <div className="mt-6">
            <PickChildHint text={t.sunnah.pickChild} />
          </div>
        )}
      </div>
    </div>
  )
}
