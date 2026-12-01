import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { content } from './data/content.js'

const I18nContext = createContext(null)

export function I18nProvider({ children }) {
  const [lang, setLang] = useState('en')
  const dir = lang === 'fa' ? 'rtl' : 'ltr'

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = dir
  }, [lang, dir])

  const value = useMemo(
    () => ({
      lang,
      dir,
      isRTL: dir === 'rtl',
      t: content[lang],
      toggleLang: () => setLang((prev) => (prev === 'en' ? 'fa' : 'en')),
    }),
    [lang, dir],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider')
  return ctx
}
