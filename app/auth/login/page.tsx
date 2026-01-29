"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import Image from "next/image"
import { useTranslationContext } from "@/components/translation-provider"
import { getTranslation } from "@/lib/translations"
import LanguageSelector from "@/components/language-selector"

export default function LoginPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { language } = useTranslationContext()

  const role = searchParams.get("role") || "buyer"
  const langParam = language ? `&lang=${language}` : ""

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, you would authenticate the user here
    // For demo purposes, we'll just redirect to the home page with the role
    if (role === "seller") {
      router.push(`/home?role=seller${langParam}`)
    } else if (role === "delivery") {
      router.push(`/delivery-dashboard?role=delivery${langParam}`)
    } else {
      router.push(`/home?role=buyer${langParam}`)
    }
  }

  // Get role-specific colors and titles
  const getRoleColor = () => {
    switch (role) {
      case "seller":
        return "text-orange-800"
      case "delivery":
        return "text-yellow-800"
      default:
        return "text-amber-800"
    }
  }

  const getRoleButtonColor = () => {
    switch (role) {
      case "seller":
        return "bg-orange-600 hover:bg-orange-700"
      case "delivery":
        return "bg-yellow-700 hover:bg-yellow-800"
      default:
        return "bg-amber-600 hover:bg-amber-700"
    }
  }

  const getRoleTitle = () => {
    switch (role) {
      case "seller":
        return getTranslation("farmer", language)
      case "delivery":
        return getTranslation("delivery", language) || "Delivery Partner"
      default:
        return getTranslation("buyer", language)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 p-4 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        {role === "seller" && (
          <div className="absolute inset-0 bg-[url('/farm-field-pattern.png')] bg-repeat opacity-20"></div>
        )}
        {role === "delivery" && (
          <div className="absolute inset-0 bg-[url('/delivery-truck-pattern.png')] bg-repeat opacity-20"></div>
        )}
        {role === "buyer" && (
          <div className="absolute inset-0 bg-[url('/market-basket-pattern.png')] bg-repeat opacity-20"></div>
        )}
      </div>

      <div className="absolute top-4 right-4 z-10">
        <LanguageSelector />
      </div>

      <Card className="w-full max-w-md rounded-xl shadow-xl bg-white/95 backdrop-blur-sm border-0 relative z-10">
        <CardHeader className="space-y-1 pb-6">
          <div className="flex justify-center mb-6">
            <div className="relative w-20 h-20 p-2 rounded-full bg-gradient-to-br from-orange-100 to-amber-100">
              {role === "seller" && (
                <Image
                  src="/farmer-icon-orange.png"
                  alt="Farmer Icon"
                  fill
                  className="object-contain p-2"
                  priority
                />
              )}
              {role === "delivery" && (
                <Image
                  src="/delivery-truck-icon-yellow.png"
                  alt="Delivery Icon"
                  fill
                  className="object-contain p-2"
                  priority
                />
              )}
              {role === "buyer" && (
                <Image src="/shopping-basket-icon-amber.png" alt="Buyer Icon" fill className="object-contain p-2" priority />
              )}
            </div>
          </div>

          <div className="flex justify-center mb-4">
            <div className="relative w-16 h-16">
              <Image src="/cropzy-logo-orange.png" alt="Cropzy Logo" fill className="object-contain" priority />
            </div>
          </div>

          <CardTitle className={`text-2xl font-bold text-center ${getRoleColor()}`}>
            {getRoleTitle()} {getTranslation("login", language)}
          </CardTitle>
          <CardDescription className="text-center text-amber-700">
            {getTranslation("loginToContinue", language) || "Login to your account to continue"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">{getTranslation("emailOrMobile", language) || "Email or Mobile Number"}</Label>
              <Input
                id="email"
                type="text"
                placeholder={getTranslation("enterEmailOrMobile", language) || "Enter your email or mobile number"}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded-lg"
                required
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">{getTranslation("password", language)}</Label>
                <Link href="/auth/forgot-password" className="text-sm text-orange-600 hover:underline">
                  {getTranslation("forgotPassword", language)}
                </Link>
              </div>
              <Input
                id="password"
                type="password"
                placeholder={getTranslation("enterPassword", language) || "Enter your password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="rounded-lg"
                required
              />
            </div>
            <Button type="submit" className={`w-full rounded-xl h-12 font-medium text-sm ${getRoleButtonColor()}`}>
              {getTranslation("login", language)}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex flex-col space-y-4">
          <div className="text-center text-sm">
            {getTranslation("dontHaveAccount", language)}{" "}
            <Link
              href={`/auth/signup?role=${role}${langParam}`}
              className={`font-medium ${getRoleColor()} hover:underline`}
            >
              {getTranslation("signup", language)}
            </Link>
          </div>
          <Button
            variant="ghost"
            className="w-full text-gray-600 hover:text-gray-700 hover:bg-gray-50"
            onClick={() => router.push("/")}
          >
            {getTranslation("backToHome", language) || "Back to Home"}
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
