import { stories } from '../data/stories'
import { sunnahs } from '../data/sunnah'
import { duas } from '../data/duas'
import { topicTips, fallbackTip, generalTips } from '../data/parentTips'
import type { Lang } from '../data/i18n'

export const getStories = (l: Lang) => stories[l]
export const getSunnahs = (l: Lang) => sunnahs[l]
export const getDuas = (l: Lang) => duas[l]
export const findStory = (l: Lang, id?: string) => stories[l].find((s) => s.id === id)
export const findSunnah = (l: Lang, id?: string) => sunnahs[l].find((s) => s.id === id)
export const findDua = (l: Lang, id?: string) => duas[l].find((s) => s.id === id)
export const tipFor = (id: string, l: Lang) => topicTips[l][id] ?? fallbackTip[l]
export const generalTip = (l: Lang, n: number) => generalTips[l][n % generalTips[l].length]
