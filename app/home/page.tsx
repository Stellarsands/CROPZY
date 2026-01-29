"use client"

import { useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import BuyerHome from "@/components/buyer-home"
import SellerHome from "@/components/seller-home"
import AppLayout from "@/components/app-layout"

export default function HomePage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const role = searchParams.get("role") || "buyer"

  // Redirect to login if no role is specified
  useEffect(() => {
    if (!searchParams.get("role")) {
      router.push("/")
    }
  }, [searchParams, router])

  return (
    <AppLayout role={role}>
      <div className="w-full max-w-md mx-auto">{role === "buyer" ? <BuyerHome /> : <SellerHome />}</div>
    </AppLayout>
  )
}
