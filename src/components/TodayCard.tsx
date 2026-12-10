import { Link } from 'react-router-dom'
import { useLanguage } from '../lib/language'
import { getPlanWeekIndex, getTodayLog, useStoreVersion } from '../lib/store'
import { weekPlan } from '../data/weekPlan'
import { findDua, findStory, findSunnah } from '../lib/content'
import { localDateKey, weekDays } from '../lib/date'

export default function TodayCard() {
  useStoreVersion()
  const { lang, t } = useLanguage()
  const idx = getPlanWeekIndex(weekPlan.length)
  const week = weekPlan[idx]
  const story = findStory(lang, week.storyId)
  const sunnah = findSunnah(lang, week.sunnahId)
  const dua = findDua(lang, week.duaId)
  const log = getTodayLog()
  const days = weekDays()
  const todayKey = localDateKey()
  const doneToday = !!log[todayKey]
  const doneCount = days.filter((d) => log[localDateKey(d)]).length

  const steps = [
    { icon: '📖', label: t.today.stepStory, title: story?.title },
    { icon: '⭐', label: t.today.stepSunnah, title: sunnah?.title },
    { icon: '🤲', label: t.today.stepDua, title: dua?.title },
  ]

  return (
    <div className="card border-2 border-islamic-gold/60">
      <div className="mb-1 flex items-center justify-between gap-2">
        <p className="text-sm font-bold uppercase tracking-wide text-islamic-secondary">
          {t.today.week} {idx + 1}
        </p>
        {doneToday && <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-bold text-green-700">✓ {t.today.doneToday}</span>}
      </div>
      <h2 className="mb-1 text-2xl font-bold text-islamic-primary">🕌 {t.today.title}</h2>
      <p className="mb-4 text-gray-600">{t.today.lead}</p>

      <ol className="mb-4 space-y-2">
        {steps.map((s, i) => (
          <li key={i} className="flex items-center gap-3 rounded-xl bg-islamic-light/70 p-3">
            <span className="text-2xl">{s.icon}</span>
            <span className="min-w-0">
              <span className="block text-xs font-semibold text-islamic-secondary">{s.label}</span>
              <span className="block font-semibold text-islamic-primary">{s.title}</span>
            </span>
          </li>
        ))}
      </ol>

      <div className="mb-4">
        <div className="mb-1 flex justify-between text-xs font-semibold text-islamic-secondary">
          <span>{t.today.thisWeek}</span>
          <span>
            {doneCount}/7 {t.today.daysDone}
          </span>
        </div>
        <div className="grid grid-cols-7 gap-1">
          {days.map((d, i) => {
            const k = localDateKey(d)
            const done = !!log[k]
            const isToday = k === todayKey
            return (
              <div
                key={k}
                className={`flex flex-col items-center rounded-lg py-1 text-xs ${done ? 'bg-islamic-gold text-white' : 'bg-gray-100 text-gray-500'} ${isToday ? 'ring-2 ring-islamic-primary' : ''}`}
              >
                <span className="font-semibold">{t.today.weekdays[i]}</span>
                <span aria-hidden>{done ? '★' : '·'}</span>
              </div>
            )
          })}
        </div>
      </div>

      <Link to="/heute" className={`block w-full text-lg ${doneToday ? 'btn-secondary' : 'btn-primary'}`}>
        {doneToday ? t.today.again : `▶ ${t.today.start}`}
      </Link>
    </div>
  )
}
