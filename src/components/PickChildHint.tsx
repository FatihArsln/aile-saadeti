import { Link } from 'react-router-dom'
import { useLanguage } from '../lib/language'

export default function PickChildHint({ text }: { text: string }) {
  const { t } = useLanguage()
  return (
    <div className="card mb-6 bg-islamic-accent/20 text-center">
      <p className="text-islamic-primary">
        {text} →{' '}
        <Link to="/family" className="font-semibold underline">
          {t.nav.family}
        </Link>
      </p>
    </div>
  )
}
