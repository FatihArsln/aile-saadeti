import { useLanguage } from '../lib/language'
import { tipFor } from '../lib/content'

export default function ParentTip({ topicId }: { topicId: string }) {
  const { lang, t } = useLanguage()
  return (
    <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-4">
      <p className="mb-1 text-sm font-bold text-islamic-primary">💡 {t.family.parentTip}</p>
      <p className="text-sm leading-relaxed text-gray-700">{tipFor(topicId, lang)}</p>
    </div>
  )
}
