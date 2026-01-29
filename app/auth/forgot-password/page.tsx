"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useRouter } from "next/navigation"
import { ArrowLeft } from "lucide-react"

export default function ForgotPasswordPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, you would send a password reset email here
    setIsSubmitted(true)
    // For demo purposes, we'll redirect to reset password page after 2 seconds
    setTimeout(() => {
      router.push("/auth/reset-password")
    }, 2000)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-orange-50 to-amber-100 p-4">
      <Card className="w-full max-w-md rounded-xl shadow-lg">
        <CardHeader className="space-y-1">
          <div className="flex items-center">
            <Button variant="ghost" size="icon" className="mr-2" onClick={() => router.back()}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <CardTitle className="text-2xl font-bold text-orange-800">Forgot Password</CardTitle>
          </div>
          <CardDescription>Enter your email or mobile number to reset your password</CardDescription>
        </CardHeader>
        <CardContent>
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email or Mobile Number</Label>
                <Input
                  id="email"
                  type="text"
                  placeholder="Enter your registered email or mobile"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="rounded-lg"
                  required
                />
              </div>
              <Button type="submit" className="w-full bg-orange-600 hover:bg-orange-700 rounded-xl h-12 mt-6">
                Send Reset Link
              </Button>
            </form>
          ) : (
            <div className="text-center py-4">
              <p className="text-orange-600 font-medium">Reset link sent!</p>
              <p className="text-sm text-muted-foreground mt-2">
                We've sent a password reset link to {email}. Please check your inbox.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
