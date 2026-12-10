export interface QuizQuestion {
  id: string
  question: string
  options: string[]
  correctAnswer: number
}

export interface Story {
  id: string
  title: string
  content: string
  takeaway: string
  questions: QuizQuestion[]
  ageRange: string
  source: string
}

export type SunnahCategory = 'daily' | 'eating' | 'sleeping' | 'hygiene' | 'manners'

export interface Sunnah {
  id: string
  title: string
  description: string
  howTo: string
  source: string
  category: SunnahCategory | string
  arabicDua?: string
  transliteration?: string
  translation?: string
}

export interface Dua {
  id: string
  title: string
  arabic: string
  transliteration: string
  translation: string
  occasion: string
  source: string
}

export interface BadgeDef {
  id: string
  title: string
  icon: string
  hint: string
}

export interface GoalDef {
  id: string
  title: string
  description: string
}

export interface PlanWeek {
  storyId: string
  sunnahId: string
  duaId: string
}
