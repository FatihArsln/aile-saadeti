import { useEffect, useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../lib/language'
import { isSoundOn, setSoundOn } from '../lib/sound'
import { stopSpeech } from '../lib/speech'
import type { Lang } from '../data/i18n'

export default function Layout({ children }: { children: ReactNode }) {
  const location = useLocation()
  const { lang, t, chosen, setLang } = useLanguage()
  const [sound, setSound] = useState(isSoundOn)

  useEffect(() => {
    stopSpeech()
  }, [location.pathname, lang])
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  const nav = [
    { path: '/', label: t.nav.home, icon: '🏠' },
    { path: '/stories', label: t.nav.stories, icon: '📖' },
    { path: '/sunnah', label: t.nav.sunnah, icon: '⭐' },
    { path: '/duas', label: t.nav.duas, icon: '🤲' },
    { path: '/games', label: t.nav.games, icon: '🎮' },
    { path: '/family', label: t.nav.family, icon: '👨‍👩‍👧‍👦' },
  ]
  // Unterseiten (z. B. /stories/story-1) markieren ihren Bereich in der Leiste
  const isActive = (p: string) => (p === '/' ? location.pathname === '/' || location.pathname === '/heute' : location.pathname.startsWith(p))
  const onSettings = location.pathname === '/settings'

  return (
    <div className="flex min-h-screen flex-col bg-islamic-light">
      <header className="flex items-center justify-between gap-3 px-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <div className="flex rounded-full bg-white p-1 shadow-md" role="group" aria-label={t.lang.choose}>
          {(['de', 'tr'] as Lang[]).map((l) => (
            <button
              key={l}
              type="button"
              onClick={() => setLang(l)}
              aria-pressed={lang === l}
              className={`min-w-12 rounded-full px-3 py-2 text-sm font-bold ${lang === l ? 'bg-islamic-primary text-white' : 'text-islamic-primary'}`}
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Link
            to="/settings"
            aria-label={t.speech.settingsTitle}
            aria-current={onSettings ? 'page' : undefined}
            className={`flex h-11 w-11 items-center justify-center rounded-full text-lg shadow-md ${onSettings ? 'bg-islamic-primary text-white' : 'bg-white text-islamic-primary'}`}
          >
            <span aria-hidden>⚙️</span>
          </Link>
          <button
            type="button"
            onClick={() => {
              setSoundOn(!sound)
              setSound(!sound)
            }}
            aria-pressed={sound}
            aria-label={sound ? t.speech.soundOn : t.speech.soundOff}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-lg text-islamic-primary shadow-md"
          >
            {sound ? '🔔' : '🔕'}
          </button>
        </div>
      </header>

      <main className="flex-1 pb-28">{children}</main>

      <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-islamic-accent/30 bg-white/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgba(45,95,93,0.08)] backdrop-blur">
        <div className="mx-auto flex max-w-screen-xl items-stretch justify-around px-1 py-1">
          {nav.map((n) => (
            <Link key={n.path} to={n.path} className={`nav-item min-w-0 flex-1 py-1 ${isActive(n.path) ? 'active' : ''}`}>
              <span className="text-xl leading-none">{n.icon}</span>
              <span className="max-w-full truncate text-[10px] leading-tight">{n.label}</span>
            </Link>
          ))}
        </div>
      </nav>

      {!chosen && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center bg-islamic-primary/40 p-4 sm:items-center">
          <div className="card w-full max-w-md text-center">
            <div className="mb-2 text-5xl">🌙</div>
            <h2 className="mb-2 text-2xl font-bold text-islamic-primary">{t.app.name}</h2>
            <p className="text-lg font-semibold text-islamic-secondary">{t.lang.choose}</p>
            <p className="mb-6 text-lg font-semibold text-islamic-secondary">{t.lang.chooseTr}</p>
            <div className="grid grid-cols-2 gap-3">
              <button type="button" className="btn-primary" onClick={() => setLang('de')}>
                {t.lang.german}
              </button>
              <button type="button" className="btn-secondary" onClick={() => setLang('tr')}>
                {t.lang.turkish}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
