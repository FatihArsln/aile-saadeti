import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../lib/language'
import { getChildren, getPlanWeekIndex, isTodayDone, markTodayDone } from '../lib/store'
import { weekPlan } from '../data/weekPlan'
import { findDua, findStory, findSunnah } from '../lib/content'
import { splitSentences, stopSpeech } from '../lib/speech'
import { playSuccess } from '../lib/sound'
import SpeechControls from '../components/SpeechControls'
import HighlightedText from '../components/HighlightedText'
import BackLink from '../components/BackLink'

export default function Today() {
  const { lang, t } = useLanguage()
  const idx = getPlanWeekIndex(weekPlan.length)
  const week = weekPlan[idx]
  const story = findStory(lang, week.storyId)
  const sunnah = findSunnah(lang, week.sunnahId)
  const dua = findDua(lang, week.duaId)
  const [step, setStep] = useState(0)
  const [starsGiven, setStarsGiven] = useState(false)

  const go = (n: number) => {
    stopSpeech()
    window.scrollTo(0, 0)
    if (n === 3 && !isTodayDone()) {
      const given = markTodayDone()
      setStarsGiven(given && getChildren().length > 0)
      playSuccess()
    }
    setStep(n)
  }

  const labels = [t.today.stepStory, t.today.stepSunnah, t.today.stepDua]
  const icons = ['📖', '⭐', '🤲']

  if (step === 3) {
    return (
      <div className="page flex min-h-[70vh] items-center justify-center">
        <div className="card max-w-md text-center">
          <div className="mb-4 text-6xl">🌟</div>
          <h2 className="mb-3 text-2xl font-bold text-islamic-primary">{t.today.finishTitle}</h2>
          <p className="mb-6 text-gray-700">{t.today.finishText}</p>
          {starsGiven && (
            <div className="mb-6 rounded-xl bg-islamic-gold/20 p-4">
              <div className="mb-1 text-3xl">⭐⭐</div>
              <p className="font-bold text-islamic-primary">{t.today.starsAll}</p>
            </div>
          )}
          <Link to="/" className="btn-primary block w-full">
            {t.today.toHome}
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="page">
      <BackLink to="/" />
      <p className="text-sm font-bold uppercase tracking-wide text-islamic-secondary">
        {t.today.week} {idx + 1}
      </p>
      <h1 className="mb-4 text-2xl font-bold text-islamic-primary">{t.today.title}</h1>

      <div className="mb-5 grid grid-cols-3 gap-2" aria-label={`${t.today.step} ${step + 1} ${t.today.of} 3`}>
        {labels.map((l, i) => (
          <button
            key={l}
            type="button"
            onClick={() => go(i)}
            aria-current={step === i ? 'step' : undefined}
            className={`rounded-xl px-2 py-2 text-sm font-bold ${step === i ? 'bg-islamic-primary text-white' : i < step ? 'bg-islamic-gold/30 text-islamic-primary' : 'bg-white text-islamic-secondary'}`}
          >
            {icons[i]} {l}
          </button>
        ))}
      </div>

      {step === 0 && story && (
        <div className="card mb-6">
          <h2 className="mb-4 text-2xl font-bold text-islamic-primary">{story.title}</h2>
          <SpeechControls speechKey={`today-${story.id}`} text={story.content} />
          <HighlightedText speechKey={`today-${story.id}`} text={story.content} className="mb-6 whitespace-pre-line text-lg leading-relaxed text-gray-700" />
          <div className="rounded-r-lg border-l-4 border-islamic-accent bg-islamic-accent/10 p-4">
            <h3 className="mb-2 font-bold text-islamic-primary">{t.stories.takeaway}</h3>
            <p className="text-gray-700">{story.takeaway}</p>
          </div>
          <p className="mt-4 text-sm italic text-gray-500">
            {t.stories.source}: {story.source}
          </p>
          <Link to={`/stories/${story.id}`} className="mt-4 inline-block font-semibold text-islamic-primary underline">
            {t.today.fullStory} →
          </Link>
        </div>
      )}

      {step === 1 && sunnah && (
        <div className="card mb-6">
          <p className="mb-1 font-semibold text-islamic-secondary">{t.today.sunnahTask}</p>
          <h2 className="mb-4 text-2xl font-bold text-islamic-primary">⭐ {sunnah.title}</h2>
          <SpeechControls
            speechKey={`today-${sunnah.id}`}
            text={[sunnah.description, sunnah.howTo].join('\n')}
            arabic={sunnah.arabicDua}
          />
          <HighlightedText speechKey={`today-${sunnah.id}`} text={sunnah.description} className="mb-4 text-lg leading-relaxed text-gray-700" />
          {sunnah.arabicDua && (
            <div className="mb-4 rounded-xl bg-islamic-light p-4">
              <p className="arabic-text text-2xl leading-loose">{sunnah.arabicDua}</p>
              {sunnah.transliteration && <p className="mt-2 italic text-gray-600">{sunnah.transliteration}</p>}
            </div>
          )}
          <h3 className="mb-2 font-bold text-islamic-primary">{t.sunnah.howTo}</h3>
          <HighlightedText
            speechKey={`today-${sunnah.id}`}
            text={sunnah.howTo}
            sentenceOffset={splitSentences(sunnah.description).length}
            className="leading-relaxed text-gray-700"
          />
          <p className="mt-4 text-sm italic text-gray-500">
            {t.sunnah.source}: {sunnah.source}
          </p>
        </div>
      )}

      {step === 2 && dua && (
        <div className="card mb-6">
          <p className="mb-1 font-semibold text-islamic-secondary">{t.today.duaTask}</p>
          <h2 className="mb-1 text-2xl font-bold text-islamic-primary">🤲 {dua.title}</h2>
          <p className="mb-4 text-gray-600">{dua.occasion}</p>
          <SpeechControls speechKey={`today-${dua.id}`} text={`${dua.title}. ${dua.translation}`} arabic={dua.arabic} />
          <div className="mb-4 rounded-xl bg-islamic-light p-5">
            <p className="arabic-text text-3xl leading-loose">{dua.arabic}</p>
          </div>
          <p className="mb-3 text-lg italic text-islamic-secondary">{dua.transliteration}</p>
          <HighlightedText speechKey={`today-${dua.id}`} text={dua.translation} sentenceOffset={1} className="text-lg text-gray-700" />
          <p className="mt-4 text-sm italic text-gray-500">
            {t.duas.source}: {dua.source}
          </p>
        </div>
      )}

      <div className="flex gap-3">
        {step > 0 && (
          <button type="button" className="btn-light flex-1" onClick={() => go(step - 1)}>
            ← {t.common.back}
          </button>
        )}
        <button type="button" className="btn-primary flex-1 text-lg" onClick={() => go(step + 1)}>
          {step === 2 ? `✓ ${t.today.finish}` : `${t.common.next} →`}
        </button>
      </div>

      <p className="mt-6 text-center text-xs text-gray-500">{t.today.planNote}</p>
    </div>
  )
}
