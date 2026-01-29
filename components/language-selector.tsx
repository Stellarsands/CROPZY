"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Globe } from "lucide-react"
import { useRouter, usePathname, useSearchParams } from "next/navigation"

// Available languages
export const languages = [
  { code: "en", name: "English", flag: "🇬🇧" },
  { code: "hi", name: "हिंदी", flag: "🇮🇳" },
  { code: "ta", name: "தமிழ்", flag: "🇮🇳" },
  { code: "te", name: "తెలుగు", flag: "🇮🇳" },
  { code: "mr", name: "मराठी", flag: "🇮🇳" },
  { code: "kn", name: "ಕನ್ನಡ", flag: "🇮🇳" },
  { code: "ur", name: "اردو", flag: "🇮🇳" },
]

export default function LanguageSelector() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const [currentLang, setCurrentLang] = useState("en")

  // Get current language from URL or localStorage on component mount
  useEffect(() => {
    const langParam = searchParams.get("lang")
    const savedLang = localStorage.getItem("cropzy-language")

    if (langParam && languages.some((l) => l.code === langParam)) {
      setCurrentLang(langParam)
      localStorage.setItem("cropzy-language", langParam)
    } else if (savedLang && languages.some((l) => l.code === savedLang)) {
      setCurrentLang(savedLang)
    }
  }, [searchParams])

  // Change language handler
  const changeLanguage = (langCode: string) => {
    // Save to localStorage
    localStorage.setItem("cropzy-language", langCode)
    setCurrentLang(langCode)

    // Update URL with new language parameter
    const params = new URLSearchParams(searchParams.toString())
    params.set("lang", langCode)

    // Preserve other parameters like role
    const role = searchParams.get("role")
    if (role) {
      params.set("role", role)
    }

    // Navigate to the same page with updated parameters
    router.push(`${pathname}?${params.toString()}`)
  }

  // Get current language object
  const currentLanguage = languages.find((l) => l.code === currentLang) || languages[0]

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 rounded-full">
          <span className="sr-only">Change language</span>
          <Globe className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40">
        {languages.map((lang) => (
          <DropdownMenuItem
            key={lang.code}
            onClick={() => changeLanguage(lang.code)}
            className={currentLang === lang.code ? "bg-accent" : ""}
          >
            <span className="mr-2">{lang.flag}</span>
            {lang.name}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
