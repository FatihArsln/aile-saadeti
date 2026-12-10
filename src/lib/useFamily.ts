import { getChildren, getCurrentChild, useStoreVersion } from './store'

// Liefert immer den aktuellen Stand; alle Seiten aktualisieren sich bei Änderungen.
export const useFamily = () => {
  useStoreVersion()
  return { children: getChildren(), currentChild: getCurrentChild() }
}
