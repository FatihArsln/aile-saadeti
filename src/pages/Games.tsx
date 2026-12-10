import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../lib/language'
import { useFamily } from '../lib/useFamily'
import { getStories } from '../lib/content'
import { addGameScore, addStars, getCurrentChild } from '../lib/store'
import { playSuccess } from '../lib/sound'
import { memoryPairs } from '../data/memoryPairs'
import PageHeader from '../components/PageHeader'
import BackLink from '../components/BackLink'

const shuffle = <T,>(a: T[]): T[] => {
  const r = [...a]
  for (let i = r.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[r[i], r[j]] = [r[j], r[i]]
  }
  return r
}

const giveStars = (game: string, n: number) => {
  const c = getCurrentChild()
  if (!c) return
  addStars(c, n)
  addGameScore({ childId: c.id, game, score: n, date: new Date().toISOString() })
}

export function GameMenu() {
  const { t } = useLanguage()
  const games = [
    { to: '/games/quiz', icon: '❓', title: t.games.quiz, text: t.games.quizDesc },
    { to: '/games/memory', icon: '🎴', title: t.games.memory, text: t.games.memoryDesc },
  ]
  return (
    <div className="page">
      <PageHeader title={t.games.title} subtitle={t.games.subtitle} />
      <div className="grid gap-6 md:grid-cols-2">
        {games.map((g) => (
          <Link key={g.to} to={g.to} className="card text-center transition-all hover:shadow-xl">
            <div className="mb-4 text-6xl">{g.icon}</div>
            <h3 className="mb-2 text-2xl font-bold text-islamic-primary">{g.title}</h3>
            <p className="text-gray-600">{g.text}</p>
            <span className="btn-primary mt-4 inline-block">{t.games.start}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}

interface QuizItem {
  question: string
  options: string[]
  correctAnswer: number
  storyTitle: string
}

function QuizRound({ onRestart }: { onRestart: () => void }) {
  const { lang, t } = useLanguage()
  const [items] = useState<QuizItem[]>(() =>
    shuffle(getStories(lang).flatMap((s) => s.questions.map((q) => ({ ...q, storyTitle: s.title })))).slice(0, 10),
  )
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)
  const { currentChild } = useFamily()

  const pick = (i: number) => {
    if (picked !== null) return
    setPicked(i)
    const right = i === items[index].correctAnswer
    const newScore = score + (right ? 1 : 0)
    if (right) {
      setScore(newScore)
      playSuccess()
    }
    window.setTimeout(() => {
      if (index < items.length - 1) {
        setIndex(index + 1)
        setPicked(null)
      } else {
        setDone(true)
        giveStars('quiz', newScore)
      }
    }, 1200)
  }

  if (done)
    return (
      <div className="card text-center">
        <div className="mb-4 text-6xl">🎉</div>
        <h2 className="mb-4 text-3xl font-bold text-islamic-primary">{t.games.congrats}</h2>
        <div className="mb-6 rounded-xl bg-islamic-gold/20 p-6">
          <p className="mb-2 text-lg text-gray-700">{t.games.score}</p>
          <p className="text-5xl font-bold text-islamic-primary">
            {score} / {items.length}
          </p>
          {currentChild && (
            <p className="mt-4 text-islamic-secondary">
              +{score} {t.games.starsEarned} ⭐
            </p>
          )}
        </div>
        <button type="button" onClick={onRestart} className="btn-primary mb-3 w-full">
          {t.games.playAgain}
        </button>
        <Link to="/games" className="btn-light block w-full">
          {t.extra.toGames}
        </Link>
      </div>
    )

  const q = items[index]
  return (
    <div className="card">
      <div className="mb-6 flex items-center justify-between">
        <span className="text-sm font-semibold text-islamic-secondary">
          {t.games.question} {index + 1} / {items.length}
        </span>
        <span className="text-sm font-bold text-islamic-primary">
          {t.games.score}: {score}
        </span>
      </div>
      <p className="mb-2 text-xs text-gray-500">
        {t.games.from}: {q.storyTitle}
      </p>
      <h3 className="mb-6 text-xl font-bold text-islamic-primary">{q.question}</h3>
      <div className="space-y-3">
        {q.options.map((o, i) => {
          const shown = picked !== null
          const cls =
            shown && i === q.correctAnswer
              ? 'border-green-500 bg-green-100'
              : shown && i === picked
                ? 'border-red-500 bg-red-100'
                : 'border-gray-200 bg-white hover:border-islamic-accent'
          return (
            <button key={i} type="button" disabled={shown} onClick={() => pick(i)} className={`w-full rounded-xl border-2 p-4 text-left transition-all ${cls}`}>
              {o}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function QuizGame() {
  const [round, setRound] = useState(0)
  const { lang } = useLanguage()
  return (
    <div className="page">
      <BackLink to="/games" />
      <QuizRound key={`${lang}-${round}`} onRestart={() => setRound(round + 1)} />
    </div>
  )
}

interface Card {
  id: string
  content: string
  pairId: string
  flipped: boolean
  matched: boolean
}

function MemoryRound({ onRestart }: { onRestart: () => void }) {
  const { lang, t } = useLanguage()
  const { currentChild } = useFamily()
  const pairs = memoryPairs[lang]
  const [cards, setCards] = useState<Card[]>(() =>
    shuffle(pairs.flatMap((p) => [
      { pairId: p.id, label: p.a },
      { pairId: p.id, label: p.b },
    ])).map((c, i) => ({ id: `${c.pairId}-${i}`, content: c.label, pairId: c.pairId, flipped: false, matched: false })),
  )
  const [moves, setMoves] = useState(0)
  const [found, setFound] = useState(0)
  const [reward, setReward] = useState<number | null>(null)
  const open = useRef<number[]>([])
  const busy = useRef(false)
  const cardsRef = useRef(cards)
  useEffect(() => {
    cardsRef.current = cards
  }, [cards])

  const flip = (i: number) => {
    const cur = cardsRef.current
    if (busy.current || cur[i].flipped || cur[i].matched) return
    const next = cur.map((c, k) => (k === i ? { ...c, flipped: true } : c))
    cardsRef.current = next
    setCards(next)
    open.current = [...open.current, i]
    if (open.current.length < 2) return
    busy.current = true
    const m = moves + 1
    setMoves(m)
    const [a, b] = open.current
    const match = next[a].pairId === next[b].pairId
    window.setTimeout(
      () => {
        const after = cardsRef.current.map((c, k) => (k === a || k === b ? { ...c, flipped: match, matched: match } : c))
        cardsRef.current = after
        setCards(after)
        open.current = []
        busy.current = false
        if (!match) return
        playSuccess()
        const f = found + 1
        setFound(f)
        if (f === pairs.length) {
          const stars = Math.max(12 - m, 3)
          setReward(stars)
          giveStars('memory', stars)
        }
      },
      match ? 420 : 800,
    )
  }

  if (reward !== null)
    return (
      <div className="card text-center">
        <div className="mb-4 text-6xl">🎉</div>
        <h2 className="mb-4 text-3xl font-bold text-islamic-primary">{t.games.congrats}</h2>
        <div className="mb-6 rounded-xl bg-islamic-gold/20 p-6">
          <p className="mb-2 text-lg text-gray-700">
            {t.games.moves}: {moves}
          </p>
          <p className="mb-2 text-5xl font-bold text-islamic-primary">⭐</p>
          {currentChild && (
            <p className="text-islamic-secondary">
              +{reward} {t.games.starsEarned}
            </p>
          )}
        </div>
        <button type="button" onClick={onRestart} className="btn-primary mb-3 w-full">
          {t.games.playAgain}
        </button>
        <Link to="/games" className="btn-light block w-full">
          {t.extra.toGames}
        </Link>
      </div>
    )

  return (
    <>
      <div className="card mb-4 flex items-center justify-between">
        <span className="font-bold text-islamic-primary">
          {t.games.moves}: {moves}
        </span>
        <span className="font-bold text-islamic-primary">
          {t.games.pairs}: {found} / {pairs.length}
        </span>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {cards.map((c, i) => (
          <button
            key={c.id}
            type="button"
            onClick={() => flip(i)}
            disabled={c.matched}
            className={`flex aspect-square items-center justify-center rounded-xl px-1 text-center font-bold leading-tight transition-all ${
              c.matched
                ? 'border-2 border-islamic-gold bg-islamic-gold/20 text-sm text-islamic-primary'
                : c.flipped
                  ? 'border-2 border-islamic-primary bg-white text-sm text-islamic-primary'
                  : 'bg-islamic-primary text-3xl text-white shadow'
            }`}
          >
            {c.flipped || c.matched ? c.content : '?'}
          </button>
        ))}
      </div>
    </>
  )
}

export function MemoryGame() {
  const [round, setRound] = useState(0)
  const { lang } = useLanguage()
  return (
    <div className="page">
      <BackLink to="/games" />
      <MemoryRound key={`${lang}-${round}`} onRestart={() => setRound(round + 1)} />
    </div>
  )
}
