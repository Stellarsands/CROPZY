"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { useSearchParams } from "next/navigation"

type TranslationContextType = {
  language: string
  setLanguage: (lang: string) => void
}

const TranslationContext = createContext<TranslationContextType>({
  language: "en",
  setLanguage: () => {},
})

export function useTranslationContext() {
  return useContext(TranslationContext)
}

interface TranslationProviderProps {
  children: ReactNode
}

export function TranslationProvider({ children }: TranslationProviderProps) {
  const searchParams = useSearchParams()
  const [language, setLanguage] = useState("en")

  useEffect(() => {
    // Get language from URL or localStorage
    const langParam = searchParams.get("lang")
    const savedLang = localStorage.getItem("cropzy-language")

    if (langParam) {
      setLanguage(langParam)
      localStorage.setItem("cropzy-language", langParam)
    } else if (savedLang) {
      setLanguage(savedLang)
    }
  }, [searchParams])

  const handleSetLanguage = (lang: string) => {
    setLanguage(lang)
    localStorage.setItem("cropzy-language", lang)
  }

  return (
    <TranslationContext.Provider value={{ language, setLanguage: handleSetLanguage }}>
      {children}
    </TranslationContext.Provider>
  )
}
