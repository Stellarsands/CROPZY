"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { useTranslationContext } from "@/components/translation-provider"
import { getTranslation } from "@/lib/translations"
import LanguageSelector from "@/components/language-selector"

export default function SplashScreen() {
  const { language } = useTranslationContext()

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-orange-50 to-amber-100 p-4 bg-[url('/farm-background.jpg')] bg-cover bg-center bg-opacity-50">
      <div className="absolute top-4 right-4">
        <LanguageSelector />
      </div>

      <div className="w-full max-w-md flex flex-col items-center justify-center space-y-8 bg-white/90 p-8 rounded-2xl shadow-lg">
        <div className="relative w-40 h-40">
          <Image src="/cropzy-logo.png" alt="Cropzy Logo" fill className="object-contain" priority />
        </div>

        <h1 className="text-3xl font-bold text-orange-800 text-center">Cropzy</h1>

        <p className="text-amber-700 text-center text-balance">
          {getTranslation("connectingFarmers", language) || "Cropzy. Farming, made Zipzy! Farming, made Eazy!"}
        </p>

        <div className="grid grid-cols-3 gap-4 w-full">
          <Link href="/auth/login?role=seller" className="w-full">
            <Button className="w-full bg-orange-600 hover:bg-orange-700 text-white rounded-xl h-12">
              {getTranslation("farmer", language)} {getTranslation("login", language)}
            </Button>
          </Link>

          <Link href="/auth/login?role=buyer" className="w-full">
            <Button className="w-full bg-amber-600 hover:bg-amber-700 text-white rounded-xl h-12">
              {getTranslation("buyer", language)} {getTranslation("login", language)}
            </Button>
          </Link>

          <Link href="/auth/login?role=delivery" className="w-full">
            <Button className="w-full bg-yellow-700 hover:bg-yellow-800 text-white rounded-xl h-12 text-sm">
              {getTranslation("deliveryShort", language) || "Delivery"} {getTranslation("login", language)}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
