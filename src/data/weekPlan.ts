import type { PlanWeek } from './types'

// Vorläufiger Wochenplan „5 Minuten mit dem Propheten ﷺ“ aus den vorhandenen Inhalten.
// Später durch den Jahresplan ersetzen (12 Monatsthemen, 48 Wochen + 4 freie Wochen).
// Jede Woche verweist nur auf IDs aus stories.ts, sunnah.ts und duas.ts.
export const weekPlan: PlanWeek[] = [
  { storyId: 'story-1', sunnahId: 'sunnah-1', duaId: 'dua-1' },
  { storyId: 'story-2', sunnahId: 'sunnah-3', duaId: 'dua-2' },
  { storyId: 'story-3', sunnahId: 'sunnah-10', duaId: 'dua-5' },
  { storyId: 'story-4', sunnahId: 'sunnah-11', duaId: 'dua-6' },
  { storyId: 'story-5', sunnahId: 'sunnah-5', duaId: 'dua-7' },
  { storyId: 'story-6', sunnahId: 'sunnah-2', duaId: 'dua-10' },
  { storyId: 'story-7', sunnahId: 'sunnah-6', duaId: 'dua-4' },
  { storyId: 'story-8', sunnahId: 'sunnah-14', duaId: 'dua-3' },
]
