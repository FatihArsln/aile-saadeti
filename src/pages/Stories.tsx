import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useLanguage } from '../lib/language'
import { useFamily } from '../lib/useFamily'
import { findStory, getStories } from '../lib/content'
import { addStars, getStoriesCompleted, markStoryCompleted } from '../lib/store'
import { playSuccess } from '../lib/sound'
import SpeechControls from '../components/SpeechControls'
import HighlightedText from '../components/HighlightedText'
import ParentTip from '../components/ParentTip'
import PageHeader from '../components/PageHeader'
import BackLink from '../components/BackLink'
import { useGoBack } from '../lib/useGoBack'

export function StoryList() {
  const { lang, t } = useLanguage()
  const { currentChild } = useFamily()
  const navigate = useNavigate()
  const done = currentChild ? getStoriesCompleted()[currentChild.id] ?? [] : []

  return (
    <div className="page">
      <PageHeader title={t.stories.title} subtitle={t.stories.subtitle} />
      <div className="grid gap-4">
        {getStories(lang).map((s) => (
          <div
            key={s.id}
            role="link"
            tabIndex={0}
            onClick={() => navigate(`/stories/${s.id}`)}
            onKeyDown={(e) => e.key === 'Enter' && navigate(`/stories/${s.id}`)}
            className={`card cursor-pointer text-left transition-shadow hover:shadow-xl ${done.includes(s.id) ? 'border-2 border-islamic-gold' : ''}`}
          >
            <div className="flex items-start gap-3">
              <div className="text-3xl">📖</div>
              <div className="min-w-0 flex-1">
                <div className="mb-2 flex items-start justify-between gap-2">
                  <h3 className="min-w-0 break-words text-xl font-bold text-islamic-primary">{s.title}</h3>
                  <SpeechControls compact speechKey={`story-card-${s.id}`} text={`${s.title}. ${s.content}`} />
                </div>
                <p className="mb-2 text-sm text-gray-600">{s.content.substring(0, 150)}…</p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-500">
                  <span>
                    👶 {s.ageRange} {t.stories.years}
                  </span>
                  <span>
                    ❓ {s.questions.length} {t.stories.questions}
                  </span>
                  {done.includes(s.id) && <span className="font-semibold text-islamic-gold">⭐ {t.duas.finished}</span>}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function StoryDetail() {
  const { id } = useParams()
  const { lang, t } = useLanguage()
  const { currentChild } = useFamily()
  const story = findStory(lang, id)
  const [qIndex, setQIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [answered, setAnswered] = useState(false)
  const [finished, setFinished] = useState(false)
  const goBack = useGoBack('/stories')

  if (!story)
    return (
      <div className="page">
        <BackLink to="/stories" />
      </div>
    )

  const q = story.questions[qIndex]
  const isLast = qIndex === story.questions.length - 1

  const next = () => {
    if (selected === q.correctAnswer) {
      playSuccess()
      if (!isLast) {
        setQIndex(qIndex + 1)
        setSelected(null)
        setAnswered(false)
      } else {
        setFinished(true)
        window.scrollTo(0, 0)
        if (currentChild) {
          const already = (getStoriesCompleted()[currentChild.id] ?? []).includes(story.id)
          markStoryCompleted(currentChild.id, story.id)
          if (!already) addStars(currentChild, 5)
        }
      }
    } else {
      setSelected(null)
      setAnswered(false)
    }
  }

  if (finished)
    return (
      <div className="page flex min-h-[70vh] items-center justify-center">
        <div className="card max-w-md text-center">
          <div className="mb-4 text-6xl">🎉</div>
          <h2 className="mb-4 text-2xl font-bold text-islamic-primary">{t.stories.complete}</h2>
          <p className="mb-6 text-gray-700">{t.stories.understood}</p>
          {currentChild && (
            <div className="mb-6 rounded-xl bg-islamic-gold/20 p-4">
              <div className="mb-2 text-4xl">⭐</div>
              <p className="font-bold text-islamic-primary">{t.stories.starsEarned}</p>
            </div>
          )}
          <button type="button" onClick={goBack} className="btn-primary block w-full">
            {t.stories.moreStories}
          </button>
        </div>
      </div>
    )

  return (
    <div className="page">
      <BackLink to="/stories" />
      <div className="card mb-6">
        <h2 className="mb-4 text-2xl font-bold text-islamic-primary">{story.title}</h2>
        <SpeechControls speechKey={`story-${story.id}`} text={story.content} />
        <HighlightedText speechKey={`story-${story.id}`} text={story.content} className="mb-6 whitespace-pre-line text-lg leading-relaxed text-gray-700" />
        <div className="rounded-r-lg border-l-4 border-islamic-accent bg-islamic-accent/10 p-4">
          <h3 className="mb-2 font-bold text-islamic-primary">{t.stories.takeaway}</h3>
          <p className="text-gray-700">{story.takeaway}</p>
        </div>
        <p className="mt-4 text-sm italic text-gray-500">
          {t.stories.source}: {story.source}
        </p>
        <ParentTip topicId={story.id} />
      </div>

      {q && (
        <div className="card">
          <p className="mb-4 text-sm font-semibold text-islamic-secondary">
            {t.stories.question} {qIndex + 1} {t.stories.of} {story.questions.length}
          </p>
          <h3 className="mb-6 text-xl font-bold text-islamic-primary">{q.question}</h3>
          <div className="space-y-3">
            {q.options.map((o, i) => {
              const cls =
                selected === i
                  ? answered && selected === q.correctAnswer
                    ? 'border-green-500 bg-green-100'
                    : answered
                      ? 'border-red-500 bg-red-100'
                      : 'border-islamic-accent bg-islamic-accent/20'
                  : 'border-gray-200 bg-white hover:border-islamic-accent'
              return (
                <button
                  key={i}
                  type="button"
                  disabled={answered}
                  onClick={() => {
                    setSelected(i)
                    setAnswered(true)
                  }}
                  className={`w-full rounded-xl border-2 p-4 text-left font-medium transition-all ${cls}`}
                >
                  {o}
                </button>
              )
            })}
          </div>
          {answered && (
            <div className="mt-6">
              {selected === q.correctAnswer ? (
                <div className="mb-4 rounded-xl border border-green-500 bg-green-100 p-4 font-bold text-green-800">✓ {t.stories.correct}</div>
              ) : (
                <div className="mb-4 rounded-xl border border-red-500 bg-red-100 p-4 font-bold text-red-800">✗ {t.stories.tryAgain}</div>
              )}
              <button type="button" onClick={next} className="btn-primary w-full">
                {selected === q.correctAnswer ? (isLast ? t.common.next : t.stories.nextQuestion) : t.stories.tryAgain}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
