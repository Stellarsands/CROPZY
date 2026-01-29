"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { useRouter, useSearchParams } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useTranslationContext } from "@/components/translation-provider"
import { getTranslation } from "@/lib/translations"
import LanguageSelector from "@/components/language-selector"

export default function SignupPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { language } = useTranslationContext()

  const role = searchParams.get("role") || "buyer"
  const langParam = language ? `&lang=${language}` : ""

  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [mobile, setMobile] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [location, setLocation] = useState("")
  const [vehicleType, setVehicleType] = useState("")
  const [vehicleNumber, setVehicleNumber] = useState("")

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, you would register the user here
    // For demo purposes, we'll just redirect to the home page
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
    <div className="flex min-h-screen items-center justify-center bg-[url('/farm-background.jpg')] bg-cover bg-center p-4">
      <div className="absolute top-4 right-4">
        <LanguageSelector />
      </div>

      <Card className="w-full max-w-md rounded-xl shadow-lg bg-white/95">
        <CardHeader className="space-y-1">
          <div className="flex items-center">
            <Button variant="ghost" size="icon" className="mr-2" onClick={() => router.back()}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div className="flex-1 text-center">
              <div className="flex justify-center mb-4">
                <div className="relative w-20 h-20">
                  <Image src="/cropzy-logo.png" alt="Cropzy Logo" fill className="object-contain" priority />
                </div>
              </div>
              <CardTitle className={`text-2xl font-bold ${getRoleColor()}`}>
                {getTranslation("signupAs", language) || "Sign Up as"} {getRoleTitle()}
              </CardTitle>
            </div>
          </div>
          <CardDescription className="text-center">
            {getTranslation("createAccountToStart", language) || "Create your account to get started"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSignup} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="fullName">{getTranslation("fullName", language)}</Label>
              <Input
                id="fullName"
                type="text"
                placeholder={getTranslation("enterFullName", language) || "Enter your full name"}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="rounded-lg"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">{getTranslation("email", language)}</Label>
              <Input
                id="email"
                type="email"
                placeholder={getTranslation("enterEmail", language) || "Enter your email"}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded-lg"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="mobile">{getTranslation("mobileNumber", language)}</Label>
              <Input
                id="mobile"
                type="tel"
                placeholder={getTranslation("enterMobile", language) || "Enter your mobile number"}
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                className="rounded-lg"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">{getTranslation("location", language)}</Label>
              <Input
                id="location"
                type="text"
                placeholder={getTranslation("enterLocation", language) || "Enter your location"}
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="rounded-lg"
                required
              />
            </div>

            {/* Additional fields for delivery partners */}
            {role === "delivery" && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="vehicleType">{getTranslation("vehicleType", language) || "Vehicle Type"}</Label>
                  <Input
                    id="vehicleType"
                    type="text"
                    placeholder={getTranslation("enterVehicleType", language) || "Enter your vehicle type"}
                    value={vehicleType}
                    onChange={(e) => setVehicleType(e.target.value)}
                    className="rounded-lg"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="vehicleNumber">{getTranslation("vehicleNumber", language) || "Vehicle Number"}</Label>
                  <Input
                    id="vehicleNumber"
                    type="text"
                    placeholder={getTranslation("enterVehicleNumber", language) || "Enter your vehicle number"}
                    value={vehicleNumber}
                    onChange={(e) => setVehicleNumber(e.target.value)}
                    className="rounded-lg"
                    required
                  />
                </div>
              </>
            )}

            <div className="space-y-2">
              <Label htmlFor="password">{getTranslation("password", language)}</Label>
              <Input
                id="password"
                type="password"
                placeholder={getTranslation("createPassword", language) || "Create a password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="rounded-lg"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">{getTranslation("confirmPassword", language)}</Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder={getTranslation("confirmYourPassword", language) || "Confirm your password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="rounded-lg"
                required
              />
            </div>
            <Button type="submit" className={`w-full rounded-xl h-12 mt-6 ${getRoleButtonColor()}`}>
              {getTranslation("createAccount", language)}
            </Button>
          </form>
        </CardContent>
        <CardFooter>
          <div className="text-center w-full text-sm">
            {getTranslation("alreadyHaveAccount", language)}{" "}
            <Link
              href={`/auth/login?role=${role}${langParam}`}
              className={`font-medium ${getRoleColor()} hover:underline`}
            >
              {getTranslation("login", language)}
            </Link>
          </div>
        </CardFooter>
      </Card>
    </div>
  )
}
