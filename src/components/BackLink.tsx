import { useLanguage } from '../lib/language'
import { useGoBack } from '../lib/useGoBack'

export default function BackLink({ to, label }: { to: string; label?: string }) {
  const { t } = useLanguage()
  const goBack = useGoBack(to)
  return (
    <button type="button" className="back-link" onClick={goBack}>
      ← {label ?? t.common.back}
    </button>
  )
}
