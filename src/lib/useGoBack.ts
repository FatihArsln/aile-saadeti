import { useNavigate } from 'react-router-dom'

// Zurück in der Verlauf-Liste; wurde die Seite direkt geöffnet, zur übergeordneten Seite.
export const useGoBack = (fallback: string) => {
  const navigate = useNavigate()
  return () => {
    const idx = (window.history.state as { idx?: number } | null)?.idx ?? 0
    if (idx > 0) navigate(-1)
    else navigate(fallback, { replace: true })
  }
}
