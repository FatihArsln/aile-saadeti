import { Link } from 'react-router-dom'
import { useLanguage } from '../lib/language'
import { useFamily } from '../lib/useFamily'
import { getSunnahs } from '../lib/content'
import { dayOfYear } from '../lib/date'
import TodayCard from '../components/TodayCard'

export default function Home() {
  const { lang, t } = useLanguage()
  const { currentChild: child } = useFamily()
  const list = getSunnahs(lang)
  const sunnah = list[dayOfYear() % list.length]

  const tiles = [
    { to: '/stories', icon: '📖', title: t.nav.stories, text: t.home.storiesBlurb },
    { to: '/duas', icon: '🤲', title: t.nav.duas, text: t.home.duasBlurb },
    { to: '/games', icon: '🎮', title: t.nav.games, text: t.home.gamesBlurb },
    { to: '/family', icon: '👨‍👩‍👧‍👦', title: t.nav.family, text: t.home.familyBlurb },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-islamic-light to-white">
      <div className="page">
        <div className="mb-6 text-center">
          <h1 className="mb-2 text-4xl font-bold text-islamic-primary">{t.app.name}</h1>
          <p className="text-lg text-islamic-secondary">{t.app.tagline}</p>
        </div>

        <div className="card mb-6 text-center">
          <h2 className="mb-2 text-2xl font-bold text-islamic-primary">{t.home.greeting}</h2>
          {child ? (
            <Link to="/family" className="mt-3 flex items-center justify-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full text-3xl" style={{ backgroundColor: child.color }}>
                {child.avatar}
              </div>
              <div className="text-left">
                <p className="text-xl font-semibold text-islamic-secondary">{child.name}</p>
                <p className="text-gray-600">
                  ⭐ {child.starsEarned} · 🏆 {child.badges.length}
                </p>
              </div>
            </Link>
          ) : (
            <div className="mt-4">
              <p className="mb-4 text-gray-600">{t.home.createProfile}</p>
              <Link to="/family" className="btn-primary inline-block">
                {t.home.createProfileButton}
              </Link>
            </div>
          )}
        </div>

        <TodayCard />

        <div className="card mt-6 bg-gradient-to-br from-islamic-primary to-islamic-secondary text-white">
          <div className="flex items-start gap-3">
            <span className="text-4xl">⭐</span>
            <div className="min-w-0 flex-1">
              <h3 className="mb-2 text-xl font-bold">{t.home.todaySunnah}</h3>
              <h4 className="mb-2 text-lg font-semibold">{sunnah.title}</h4>
              <p className="mb-3 text-islamic-light/90">{sunnah.description}</p>
              <Link to={`/sunnah/${sunnah.id}`} className="inline-block rounded-lg bg-white px-6 py-2 font-semibold text-islamic-primary transition-colors hover:bg-islamic-light">
                {t.home.learnMore}
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4">
          {tiles.map((x) => (
            <Link key={x.to} to={x.to} className="card transition-shadow hover:shadow-xl">
              <div className="mb-3 text-5xl">{x.icon}</div>
              <h3 className="text-lg font-bold text-islamic-primary">{x.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{x.text}</p>
            </Link>
          ))}
        </div>

        <Link to="/about" className="card mt-6 block text-center transition-shadow hover:shadow-xl">
          <h3 className="text-lg font-bold text-islamic-primary">{t.about.nav}</h3>
          <p className="mt-2 text-sm text-gray-600">{t.about.title}</p>
        </Link>
      </div>
    </div>
  )
}
