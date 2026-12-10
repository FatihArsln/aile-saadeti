import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useLanguage } from '../lib/language'
import { useFamily } from '../lib/useFamily'
import { findDua, getDuas } from '../lib/content'
import { toggleDuaMemorized } from '../lib/store'
import { playSuccess } from '../lib/sound'
import SpeechControls from '../components/SpeechControls'
import HighlightedText from '../components/HighlightedText'
import ParentTip from '../components/ParentTip'
import PageHeader from '../components/PageHeader'
import PickChildHint from '../components/PickChildHint'
import BackLink from '../components/BackLink'
import { useGoBack } from '../lib/useGoBack'

export function DuaList() {
  const { lang, t } = useLanguage()
  const { currentChild } = useFamily()
  const navigate = useNavigate()
  return (
    <div className="page">
      <PageHeader title={t.duas.title} subtitle={t.duas.subtitle} />
      {!currentChild && <PickChildHint text={t.duas.pickChild} />}
      <div className="grid gap-4">
        {getDuas(lang).map((d) => {
          const learned = !!currentChild?.duasMemorized.includes(d.id)
          return (
            <div
              key={d.id}
              role="link"
              tabIndex={0}
              onClick={() => navigate(`/duas/${d.id}`)}
              onKeyDown={(e) => e.key === 'Enter' && navigate(`/duas/${d.id}`)}
              className={`card cursor-pointer transition-all hover:shadow-xl ${learned ? 'border-2 border-islamic-gold bg-islamic-gold/10' : ''}`}
            >
              <div className="flex items-start gap-3">
                <div className="text-3xl">🤲</div>
                <div className="min-w-0 flex-1">
                  <div className="mb-1 flex items-start justify-between gap-2">
                    <h3 className="min-w-0 break-words text-xl font-bold text-islamic-primary">{d.title}</h3>
                    <SpeechControls compact speechKey={`dua-card-${d.id}`} text={`${d.title}. ${d.translation}`} />
                  </div>
                  <p className="mb-3 text-sm text-gray-600">{d.occasion}</p>
                  <div className="rounded-xl bg-islamic-light/60 p-3">
                    <p className="arabic-text text-xl leading-loose">{d.arabic}</p>
                  </div>
                  {learned && <p className="mt-2 text-sm font-semibold text-islamic-gold">⭐ {t.duas.learnedBadge}</p>}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function DuaDetail() {
  const { id } = useParams()
  const { lang, t } = useLanguage()
  const { currentChild } = useFamily()
  const d = findDua(lang, id)
  if (!d)
    return (
      <div className="page">
        <BackLink to="/duas" />
      </div>
    )
  const learned = !!currentChild?.duasMemorized.includes(d.id)
  const key = `dua-${d.id}`

  return (
    <div className="page">
      <BackLink to="/duas" />
      <div className="card">
        <div className="mb-6 text-center">
          <div className="mb-3 text-5xl">🤲</div>
          <h2 className="text-2xl font-bold text-islamic-primary">{d.title}</h2>
          <p className="text-gray-600">{d.occasion}</p>
        </div>
        <SpeechControls speechKey={key} text={`${d.title}. ${d.translation}`} arabic={d.arabic} />

        <h3 className="mb-2 font-bold text-islamic-primary">{t.duas.arabic}</h3>
        <div className="mb-6 rounded-xl bg-islamic-light p-5">
          <p className="arabic-text text-3xl leading-loose">{d.arabic}</p>
        </div>
        <h3 className="mb-2 font-bold text-islamic-primary">{t.duas.transliteration}</h3>
        <p className="mb-6 text-lg italic text-islamic-secondary">{d.transliteration}</p>
        <h3 className="mb-2 font-bold text-islamic-primary">{t.duas.translation}</h3>
        <HighlightedText speechKey={key} text={d.translation} sentenceOffset={1} className="text-lg text-gray-700" />
        <p className="mt-4 text-sm italic text-gray-500">
          {t.duas.source}: {d.source}
        </p>
        <ParentTip topicId={d.id} />

        <div className="mt-6 flex gap-3">
          <Link to={`/duas/${d.id}/ueben`} className="btn-secondary flex-1">
            {t.duas.practice}
          </Link>
          {currentChild && (
            <button
              type="button"
              onClick={() => toggleDuaMemorized(currentChild, d.id) && playSuccess()}
              className={`flex-1 rounded-xl py-3 font-bold text-white transition-all ${learned ? 'bg-islamic-gold' : 'bg-green-500 hover:bg-green-600'}`}
            >
              {learned ? `✓ ${t.duas.memorized}` : t.duas.memorize}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

type Stage = 'arabic' | 'transliteration' | 'translation'

export function DuaPractice() {
  const { id } = useParams()
  const { lang, t } = useLanguage()
  const d = findDua(lang, id)
  const [stage, setStage] = useState<Stage>('arabic')
  const goBack = useGoBack(`/duas/${id}`)
  if (!d)
    return (
      <div className="page">
        <BackLink to="/duas" />
      </div>
    )
  const order: Stage[] = ['arabic', 'transliteration', 'translation']
  const i = order.indexOf(stage)

  return (
    <div className="page">
      <BackLink to={`/duas/${d.id}`} />
      <div className="card text-center">
        <h2 className="mb-4 text-2xl font-bold text-islamic-primary">
          {t.duas.practiceTitle}: {d.title}
        </h2>
        <div className="mb-6 flex justify-center gap-2">
          {order.map((s) => (
            <div key={s} className={`h-3 w-3 rounded-full ${stage === s ? 'bg-islamic-primary' : 'bg-gray-300'}`} />
          ))}
        </div>
        {stage === 'arabic' && (
          <>
            <p className="mb-4 text-gray-600">{t.duas.tryArabic}</p>
            <div className="mb-6 rounded-xl bg-islamic-light p-6">
              <p className="arabic-text text-center text-3xl leading-loose" style={{ textAlign: 'center' }}>
                {d.arabic}
              </p>
            </div>
          </>
        )}
        {stage === 'transliteration' && (
          <>
            <p className="mb-4 text-gray-600">{t.duas.howToSay}</p>
            <div className="mb-6 rounded-xl bg-islamic-accent/10 p-6">
              <p className="text-2xl italic text-islamic-primary">{d.transliteration}</p>
            </div>
          </>
        )}
        {stage === 'translation' && (
          <>
            <p className="mb-4 text-gray-600">{t.duas.meaning}</p>
            <div className="mb-6 rounded-xl bg-islamic-gold/10 p-6">
              <p className="text-xl text-gray-800">{d.translation}</p>
            </div>
            <div className="mb-6">
              <div className="text-4xl">🎉</div>
              <p className="font-bold text-islamic-primary">{t.duas.goodJob}</p>
            </div>
          </>
        )}
        <div className="flex gap-3">
          {i > 0 && (
            <button type="button" className="btn-light flex-1" onClick={() => setStage(order[i - 1])}>
              ← {t.common.back}
            </button>
          )}
          {stage === 'translation' ? (
            <button type="button" onClick={goBack} className="btn-primary flex-1">
              {t.duas.finished}
            </button>
          ) : (
            <button type="button" className="btn-primary flex-1" onClick={() => setStage(order[i + 1])}>
              {t.common.next} →
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
