import { KEYS, bumpStore } from './store'
import { localDateKey } from './date'

const PREFIX = 'aile_saadeti_'

interface BackupFile {
  app: 'aile-saadeti'
  version: 1
  createdAt: string
  data: Record<string, string>
}

export const createBackup = (): BackupFile => {
  const data: Record<string, string> = {}
  for (let i = 0; i < localStorage.length; i += 1) {
    const k = localStorage.key(i)
    if (k && k.startsWith(PREFIX) && k !== KEYS.LAST_BACKUP) data[k] = localStorage.getItem(k) ?? ''
  }
  return { app: 'aile-saadeti', version: 1, createdAt: new Date().toISOString(), data }
}

// Auf dem iPhone öffnet sich das Teilen-Menü („In Dateien sichern“), sonst wird die Datei geladen.
export const saveBackup = async (): Promise<void> => {
  const json = JSON.stringify(createBackup(), null, 1)
  const name = `aile-saadeti-sicherung-${localDateKey()}.json`
  const file = new File([json], name, { type: 'application/json' })
  const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean }
  let done = false
  if (nav.canShare?.({ files: [file] })) {
    try {
      await nav.share({ files: [file], title: 'Aile Saadeti' })
      done = true
    } catch (e) {
      if ((e as Error).name === 'AbortError') return
    }
  }
  if (!done) {
    const url = URL.createObjectURL(file)
    const a = document.createElement('a')
    a.href = url
    a.download = name
    document.body.appendChild(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(url), 2000)
  }
  localStorage.setItem(KEYS.LAST_BACKUP, new Date().toISOString())
  bumpStore()
}

export const parseBackup = (text: string): BackupFile | null => {
  try {
    const b = JSON.parse(text) as BackupFile
    if (b?.app !== 'aile-saadeti' || typeof b.data !== 'object' || !b.data) return null
    if (!Object.keys(b.data).every((k) => k.startsWith(PREFIX))) return null
    return b
  } catch {
    return null
  }
}

export const restoreBackup = (b: BackupFile) => {
  const remove: string[] = []
  for (let i = 0; i < localStorage.length; i += 1) {
    const k = localStorage.key(i)
    if (k && k.startsWith(PREFIX) && k !== KEYS.LAST_BACKUP) remove.push(k)
  }
  remove.forEach((k) => localStorage.removeItem(k))
  Object.entries(b.data).forEach(([k, v]) => localStorage.setItem(k, v))
  bumpStore()
}

// Den Browser bitten, die Daten nicht automatisch zu löschen
export const requestPersistence = async () => {
  try {
    if (navigator.storage?.persist && !(await navigator.storage.persisted())) await navigator.storage.persist()
  } catch {
    /* nicht überall verfügbar */
  }
}

export const isStandalone = () =>
  window.matchMedia?.('(display-mode: standalone)').matches ||
  (navigator as Navigator & { standalone?: boolean }).standalone === true

export const isIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent)
