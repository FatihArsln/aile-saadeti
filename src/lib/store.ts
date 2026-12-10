import { useSyncExternalStore } from 'react'
import { badgeDefs } from '../data/badges'
import { localDateKey, startOfWeek, isoWeek } from './date'

// Gleiche Schlüssel und Datenform wie Version 1, damit vorhandener Fortschritt erhalten bleibt.
export const KEYS = {
  CHILDREN: 'aile_saadeti_children',
  FAMILY_GOALS: 'aile_saadeti_family_goals',
  GAME_SCORES: 'aile_saadeti_game_scores',
  CURRENT_CHILD: 'aile_saadeti_current_child',
  STORIES_COMPLETED: 'aile_saadeti_stories_completed',
  // neu in Version 2
  TODAY_LOG: 'aile_saadeti_today_log',
  PLAN_START: 'aile_saadeti_plan_start',
  LAST_BACKUP: 'aile_saadeti_last_backup',
}

export interface Badge {
  id: string
  title: string
  icon: string
  earnedAt: string
}

export interface Child {
  id: string
  name: string
  avatar: string
  color: string
  sunnahProgress: Record<string, boolean>
  duasMemorized: string[]
  badges: Badge[]
  starsEarned: number
}

export interface FamilyGoalState {
  id: string
  week: string
  completed: boolean
}

const read = <T,>(key: string, fallback: T): T => {
  try {
    const v = localStorage.getItem(key)
    return v ? (JSON.parse(v) as T) : fallback
  } catch {
    return fallback
  }
}

const write = (key: string, value: unknown) => {
  localStorage.setItem(key, JSON.stringify(value))
  bump()
}

// ---------- Änderungen an alle Seiten melden ----------
let version = 0
const listeners = new Set<() => void>()
const bump = () => {
  version += 1
  listeners.forEach((l) => l())
}
const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => {
    listeners.delete(l)
  }
}
export const useStoreVersion = () => useSyncExternalStore(subscribe, () => version)

// ---------- Kinder ----------
export const getChildren = (): Child[] => read<Child[]>(KEYS.CHILDREN, [])

export const getCurrentChild = (): Child | null => {
  const id = localStorage.getItem(KEYS.CURRENT_CHILD)
  return (id && getChildren().find((c) => c.id === id)) || null
}

export const setCurrentChild = (id: string) => {
  localStorage.setItem(KEYS.CURRENT_CHILD, id)
  bump()
}

export const getStoriesCompleted = (): Record<string, string[]> => read(KEYS.STORIES_COMPLETED, {})

const sunnahCount = (c: Child) => Object.values(c.sunnahProgress).filter(Boolean).length

// Abzeichen neu berechnen (wie Version 1)
const withBadges = (c: Child): Child => {
  const stories = getStoriesCompleted()[c.id]?.length ?? 0
  const sunnahs = sunnahCount(c)
  const duas = c.duasMemorized.length
  const stars = c.starsEarned
  const earned = new Set<string>()
  if (stories >= 1) earned.add('first-story')
  if (stories >= 3) earned.add('three-stories')
  if (sunnahs >= 3) earned.add('sunnah-start')
  if (sunnahs >= 10) earned.add('sunnah-star')
  if (duas >= 1) earned.add('dua-one')
  if (duas >= 5) earned.add('dua-five')
  if (stars >= 10) earned.add('stars-10')
  if (stars >= 25) earned.add('stars-25')
  const existing = new Map(c.badges.map((b) => [b.id, b]))
  const badges = badgeDefs.de
    .filter((b) => earned.has(b.id))
    .map((b) => existing.get(b.id) ?? { id: b.id, title: b.title, icon: b.icon, earnedAt: new Date().toISOString() })
  return { ...c, badges }
}

export const addChild = (c: Child) => {
  const list = getChildren()
  list.push(c)
  localStorage.setItem(KEYS.CHILDREN, JSON.stringify(list))
  if (list.length === 1 || !getCurrentChild()) localStorage.setItem(KEYS.CURRENT_CHILD, c.id)
  bump()
}

export const updateChild = (c: Child) => {
  const list = getChildren()
  const i = list.findIndex((x) => x.id === c.id)
  if (i === -1) return
  list[i] = withBadges(c)
  write(KEYS.CHILDREN, list)
}

export const deleteChild = (id: string) => {
  const list = getChildren().filter((c) => c.id !== id)
  localStorage.setItem(KEYS.CHILDREN, JSON.stringify(list))
  if (localStorage.getItem(KEYS.CURRENT_CHILD) === id) {
    if (list.length > 0) localStorage.setItem(KEYS.CURRENT_CHILD, list[0].id)
    else localStorage.removeItem(KEYS.CURRENT_CHILD)
  }
  bump()
}

export const addStars = (c: Child, n: number) => updateChild({ ...c, starsEarned: Math.max(0, c.starsEarned + n) })

export const markStoryCompleted = (childId: string, storyId: string) => {
  const all = getStoriesCompleted()
  all[childId] ||= []
  if (!all[childId].includes(storyId)) all[childId].push(storyId)
  write(KEYS.STORIES_COMPLETED, all)
}

// Sunnah für heute abhaken (lokales Datum)
const sunnahKey = (id: string) => `${id}_${localDateKey()}`
export const isSunnahDoneToday = (c: Child | null, id: string) => !!c?.sunnahProgress[sunnahKey(id)]
export const toggleSunnahToday = (c: Child, id: string): boolean => {
  const k = sunnahKey(id)
  const progress = { ...c.sunnahProgress, [k]: !c.sunnahProgress[k] }
  updateChild({ ...c, sunnahProgress: progress, starsEarned: Math.max(0, c.starsEarned + (progress[k] ? 1 : -1)) })
  return progress[k]
}

export const toggleDuaMemorized = (c: Child, id: string): boolean => {
  const has = c.duasMemorized.includes(id)
  updateChild({
    ...c,
    duasMemorized: has ? c.duasMemorized.filter((d) => d !== id) : [...c.duasMemorized, id],
    starsEarned: Math.max(0, c.starsEarned + (has ? -3 : 3)),
  })
  return !has
}

// ---------- Spiele ----------
export const addGameScore = (s: { childId: string; game: string; score: number; date: string }) => {
  const all = read<unknown[]>(KEYS.GAME_SCORES, [])
  all.push(s)
  write(KEYS.GAME_SCORES, all)
}

// ---------- Wochenziele der Familie ----------
export const getGoals = (ids: string[]): FamilyGoalState[] => {
  const week = isoWeek()
  const saved = read<FamilyGoalState[]>(KEYS.FAMILY_GOALS, [])
  return ids.map((id) => ({ id, week, completed: saved.find((g) => g.id === id && g.week === week)?.completed ?? false }))
}

export const toggleGoal = (ids: string[], id: string) => {
  const goals = getGoals(ids).map((g) => (g.id === id ? { ...g, completed: !g.completed } : g))
  write(KEYS.FAMILY_GOALS, goals)
}

// ---------- 5 Minuten am Tag ----------
export const getTodayLog = (): Record<string, boolean> => read(KEYS.TODAY_LOG, {})
export const isTodayDone = (d = new Date()) => !!getTodayLog()[localDateKey(d)]

export const markTodayDone = (): boolean => {
  const log = getTodayLog()
  const k = localDateKey()
  if (log[k]) return false
  log[k] = true
  // Sterne an alle Kinder: die 5 Minuten macht die ganze Familie zusammen
  const kids = getChildren().map((c) => withBadges({ ...c, starsEarned: c.starsEarned + 2 }))
  localStorage.setItem(KEYS.CHILDREN, JSON.stringify(kids))
  write(KEYS.TODAY_LOG, log)
  return true
}

// Woche im Plan: zählt ab dem Montag, an dem die Familie die App zum ersten Mal genutzt hat
export const getPlanWeekIndex = (planLength: number, d = new Date()): number => {
  let start = localStorage.getItem(KEYS.PLAN_START)
  if (!start) {
    start = localDateKey(startOfWeek(d))
    localStorage.setItem(KEYS.PLAN_START, start)
  }
  const [y, m, day] = start.split('-').map(Number)
  const s = new Date(y, m - 1, day)
  const weeks = Math.floor(Math.round((startOfWeek(d).getTime() - s.getTime()) / 864e5) / 7)
  return ((weeks % planLength) + planLength) % planLength
}

export const bumpStore = bump

// Abzeichen beim Start einmal nachberechnen (Daten aus Version 1 hatten teils fehlende Abzeichen)
export const refreshBadges = () => {
  const list = getChildren()
  if (list.length === 0) return
  localStorage.setItem(KEYS.CHILDREN, JSON.stringify(list.map(withBadges)))
}
