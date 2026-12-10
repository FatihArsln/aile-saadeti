export default function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-8 text-center">
      <h1 className="page-title">{title}</h1>
      {subtitle && <p className="text-islamic-secondary">{subtitle}</p>}
    </div>
  )
}
