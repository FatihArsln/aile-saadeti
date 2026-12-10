import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { translations, type Lang, type Translation } from '../data/i18n'

const LANG_KEY = 'aile_saadeti_lang'
const CHOSEN_KEY = 'aile_saadeti_lang_chosen'

interface LanguageValue {
  lang: Lang
  t: Translation
  chosen: boolean
  setLang: (l: Lang) => void
}

const Ctx = createContext<LanguageValue | null>(null)

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLangState] = useState<Lang>(() => (localStorage.getItem(LANG_KEY) === 'tr' ? 'tr' : 'de'))
  const [chosen, setChosen] = useState(() => localStorage.getItem(CHOSEN_KEY) === '1')

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const value = useMemo<LanguageValue>(
    () => ({
      lang,
      t: translations[lang] as Translation,
      chosen,
      setLang: (l) => {
        localStorage.setItem(LANG_KEY, l)
        localStorage.setItem(CHOSEN_KEY, '1')
        setLangState(l)
        setChosen(true)
      },
    }),
    [lang, chosen],
  )
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export const useLanguage = () => {
  const v = useContext(Ctx)
  if (!v) throw new Error('useLanguage must be used within LanguageProvider')
  return v
}
