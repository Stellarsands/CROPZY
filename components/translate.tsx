"use client"

import { useTranslationContext } from "@/components/translation-provider"
import { getTranslation } from "@/lib/translations"
import type { TranslationKey } from "@/lib/translations"

interface TranslateProps {
  text: TranslationKey
}

export default function Translate({ text }: TranslateProps) {
  const { language } = useTranslationContext()
  return <>{getTranslation(text, language)}</>
}
