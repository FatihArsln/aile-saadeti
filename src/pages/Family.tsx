import { useState } from 'react'
import { useLanguage } from '../lib/language'
import { useFamily } from '../lib/useFamily'
import { addChild, deleteChild, getGoals, setCurrentChild, toggleGoal, updateChild, type Child } from '../lib/store'
import { generalTip } from '../lib/content'
import { badgeDefs } from '../data/badges'
import { goalDefs } from '../data/familyGoals'
import { isoWeek } from '../lib/date'
import PageHeader from '../components/PageHeader'

const AVATARS = ['👦', '👧', '🧒', '👶', '🧑']
const COLORS = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2']

function ChildForm({ child, onDone }: { child?: Child; onDone: () => void }) {
  const { t } = useLanguage()
  const [name, setName] = useState(child?.name ?? '')
  const [avatar, setAvatar] = useState(child?.avatar ?? AVATARS[0])
  const [color, setColor] = useState(child?.color ?? COLORS[0])

  const save = () => {
    const n = name.trim()
    if (!n) return
    if (child) updateChild({ ...child, name: n, avatar, color })
    else
      addChild({
        id: Date.now().toString(),
        name: n,
        avatar,
        color,
        sunnahProgress: {},
        duasMemorized: [],
        badges: [],
        starsEarned: 0,
      })
    onDone()
  }

  return (
    <div className="page">
      <button type="button" className="back-link" onClick={onDone}>
        ← {t.common.back}
      </button>
      <div className="card">
        <h2 className="mb-6 text-center text-2xl font-bold text-islamic-primary">{child ? t.extra.editTitle : t.family.addChild}</h2>
        <div className="space-y-6">
          <div>
            <label htmlFor="child-name" className="mb-2 block text-sm font-semibold text-islamic-secondary">
              {t.family.name}
            </label>
            <input
              id="child-name"
              type="text"
              value={name}
              autoComplete="off"
              onChange={(e) => setName(e.target.value)}
              placeholder={t.family.namePlaceholder}
              className="w-full rounded-xl border-2 border-gray-300 px-4 py-3 text-lg focus:border-islamic-primary focus:outline-none"
            />
          </div>
          <div>
            <p className="mb-2 block text-sm font-semibold text-islamic-secondary">{t.family.chooseAvatar}</p>
            <div className="grid grid-cols-5 gap-3">
              {AVATARS.map((a) => (
                <button
                  key={a}
                  type="button"
                  aria-pressed={avatar === a}
                  onClick={() => setAvatar(a)}
                  className={`flex aspect-square items-center justify-center rounded-xl text-4xl transition-all ${avatar === a ? 'scale-110 bg-islamic-primary' : 'bg-white shadow hover:bg-islamic-light'}`}
                >
                  {a}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-2 block text-sm font-semibold text-islamic-secondary">{t.family.chooseColor}</p>
            <div className="grid grid-cols-4 gap-3">
              {COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-label={c}
                  aria-pressed={color === c}
                  onClick={() => setColor(c)}
                  className={`aspect-square rounded-xl transition-all ${color === c ? 'scale-110 ring-4 ring-islamic-primary' : 'hover:scale-105'}`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>
          <div className="flex gap-3 pt-4">
            <button type="button" onClick={onDone} className="flex-1 rounded-xl bg-gray-200 px-6 py-3 font-semibold text-gray-700 hover:bg-gray-300">
              {t.common.cancel}
            </button>
            <button type="button" onClick={save} disabled={!name.trim()} className="btn-primary flex-1 disabled:cursor-not-allowed disabled:opacity-50">
              {t.common.save}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Family() {
  const { lang, t } = useLanguage()
  const { children, currentChild } = useFamily()
  const [form, setForm] = useState<'none' | 'add' | 'edit'>('none')
  const goalIds = goalDefs[lang].map((g) => g.id)
  const goals = getGoals(goalIds)
  const badges = badgeDefs[lang]
  const tip = generalTip(lang, new Date().getDate())

  if (form !== 'none') return <ChildForm child={form === 'edit' ? currentChild ?? undefined : undefined} onDone={() => setForm('none')} />

  return (
    <div className="page">
      <PageHeader title={t.family.title} subtitle={t.family.subtitle} />

      <div className="card mb-6 bg-gradient-to-br from-islamic-accent/20 to-islamic-light">
        <div className="flex items-start gap-3">
          <span className="text-3xl">💡</span>
          <div>
            <h3 className="mb-1 font-bold text-islamic-primary">{t.family.parentTip}</h3>
            <p className="text-gray-700">{tip}</p>
          </div>
        </div>
      </div>

      <div className="card mb-6">
        <div className="mb-4 flex items-center justify-between gap-2">
          <h2 className="text-xl font-bold text-islamic-primary">{t.family.children}</h2>
          <button type="button" onClick={() => setForm('add')} className="rounded-lg bg-islamic-primary px-4 py-2 font-semibold text-white hover:bg-islamic-secondary">
            + {t.family.addChild}
          </button>
        </div>
        {children.length === 0 ? (
          <div className="py-8 text-center text-gray-500">
            <div className="mb-3 text-5xl">👨‍👩‍👧‍👦</div>
            <p>{t.family.noChildren}</p>
            <p className="mt-2 text-sm">{t.family.noChildrenHint}</p>
          </div>
        ) : (
          <div className="space-y-3">
            {children.map((c) => {
              const active = currentChild?.id === c.id
              return (
                <div
                  key={c.id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={active}
                  onClick={() => setCurrentChild(c.id)}
                  onKeyDown={(e) => e.key === 'Enter' && setCurrentChild(c.id)}
                  className={`cursor-pointer rounded-xl border-2 p-4 transition-all ${active ? 'border-islamic-gold bg-islamic-gold/20' : 'border-gray-200 bg-white hover:border-islamic-accent'}`}
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full text-3xl" style={{ backgroundColor: c.color }}>
                      {c.avatar}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-lg font-bold text-islamic-primary">{c.name}</h3>
                      <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                        <span>
                          ⭐ <b>{c.starsEarned}</b> {t.family.stars}
                        </span>
                        <span>
                          🤲 <b>{c.duasMemorized.length}</b> {t.nav.duas}
                        </span>
                        <span>
                          🏆 <b>{c.badges.length}</b> {t.family.badges}
                        </span>
                      </div>
                    </div>
                    {active && <span className="text-2xl text-islamic-gold">✓</span>}
                  </div>
                  {active && (
                    <div className="mt-4 flex gap-6 border-t border-gray-200 pt-4">
                      <button
                        type="button"
                        className="text-sm font-semibold text-islamic-primary"
                        onClick={(e) => {
                          e.stopPropagation()
                          setForm('edit')
                        }}
                      >
                        ✏️ {t.family.editChild}
                      </button>
                      <button
                        type="button"
                        className="text-sm font-semibold text-red-600 hover:text-red-800"
                        onClick={(e) => {
                          e.stopPropagation()
                          if (window.confirm(`${c.name} ${t.family.deleteConfirm}`)) deleteChild(c.id)
                        }}
                      >
                        🗑️ {t.family.deleteChild}
                      </button>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>

      {currentChild && (
        <div className="card mb-6">
          <h2 className="mb-4 text-xl font-bold text-islamic-primary">
            {t.family.progressOf} {currentChild.name}
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: '⭐', n: currentChild.starsEarned, label: t.family.starsCollected, bg: 'bg-islamic-primary/10' },
              { icon: '🤲', n: currentChild.duasMemorized.length, label: t.family.duasLearned, bg: 'bg-islamic-accent/20' },
              { icon: '✅', n: Object.values(currentChild.sunnahProgress).filter(Boolean).length, label: t.family.sunnahsDone, bg: 'bg-islamic-secondary/20' },
              { icon: '🏆', n: currentChild.badges.length, label: t.family.badgeCount, bg: 'bg-islamic-gold/20' },
            ].map((x) => (
              <div key={x.label} className={`${x.bg} rounded-xl p-4 text-center`}>
                <div className="mb-2 text-4xl">{x.icon}</div>
                <div className="text-3xl font-bold text-islamic-primary">{x.n}</div>
                <div className="text-sm text-gray-600">{x.label}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="card mb-6">
        <h2 className="mb-1 text-xl font-bold text-islamic-primary">{t.family.weeklyGoal}</h2>
        <p className="mb-4 text-sm text-gray-500">
          {t.family.week} {isoWeek()}
        </p>
        <div className="space-y-3">
          {goals.map((g) => {
            const def = goalDefs[lang].find((d) => d.id === g.id)
            return (
              <button
                key={g.id}
                type="button"
                aria-pressed={g.completed}
                onClick={() => toggleGoal(goalIds, g.id)}
                className={`w-full rounded-xl border-2 p-4 text-left ${g.completed ? 'border-green-500 bg-green-50' : 'border-gray-200 bg-white'}`}
              >
                <span className="flex items-start gap-3">
                  <span className="text-2xl">{g.completed ? '✅' : '⬜'}</span>
                  <span>
                    <span className="block font-bold text-islamic-primary">{def?.title}</span>
                    <span className="mt-1 block text-sm text-gray-600">{def?.description}</span>
                  </span>
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="card">
        <h2 className="mb-4 text-xl font-bold text-islamic-primary">{t.family.badges}</h2>
        {!currentChild && <p className="mb-4 text-sm text-gray-600">{t.family.pickChildBadges}</p>}
        <div className="grid grid-cols-2 gap-3">
          {badges.map((b) => {
            const earned = !!currentChild?.badges.some((x) => x.id === b.id)
            return (
              <div key={b.id} className={`rounded-xl p-3 text-center ${earned ? 'bg-islamic-gold/20' : 'bg-gray-100 opacity-70'}`}>
                <div className="text-3xl">{b.icon}</div>
                <div className="mt-1 text-sm font-bold text-islamic-primary">{b.title}</div>
                <div className="mt-1 text-xs text-gray-600">{earned ? t.family.earned : b.hint}</div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
