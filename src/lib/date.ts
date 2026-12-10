// Lokales Datum (nicht UTC), damit ein Häkchen nach Mitternacht für den richtigen Tag zählt.
export const localDateKey = (d = new Date()): string => {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export const isoWeek = (d = new Date()): string => {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()))
  const n = t.getUTCDay() || 7
  t.setUTCDate(t.getUTCDate() + 4 - n)
  const yearStart = new Date(Date.UTC(t.getUTCFullYear(), 0, 1))
  const w = Math.ceil(((t.getTime() - yearStart.getTime()) / 864e5 + 1) / 7)
  return `${t.getUTCFullYear()}-W${String(w).padStart(2, '0')}`
}

export const startOfWeek = (d = new Date()): Date => {
  const r = new Date(d.getFullYear(), d.getMonth(), d.getDate())
  const dow = (r.getDay() + 6) % 7 // Montag = 0
  r.setDate(r.getDate() - dow)
  return r
}

export const weekDays = (d = new Date()): Date[] => {
  const s = startOfWeek(d)
  return Array.from({ length: 7 }, (_, i) => new Date(s.getFullYear(), s.getMonth(), s.getDate() + i))
}

export const dayOfYear = (d = new Date()): number =>
  Math.floor((d.getTime() - new Date(d.getFullYear(), 0, 0).getTime()) / 864e5)
