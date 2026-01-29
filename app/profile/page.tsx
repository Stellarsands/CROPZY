"use client"

import { Button } from "@/components/ui/button"
import { LogOut } from "lucide-react"
import AppLayout from "@/components/app-layout"
import BuyerProfile from "@/components/buyer-profile"
import SellerProfile from "@/components/seller-profile"
import { useRouter, useSearchParams } from "next/navigation"

export default function ProfilePage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const role = searchParams.get("role") || "buyer"

  const handleLogout = () => {
    router.push("/")
  }

  return (
    <AppLayout role={role}>
      <div className="max-w-md mx-auto">
        {role === "buyer" ? <BuyerProfile /> : <SellerProfile />}

        <Button
          variant="outline"
          className="w-full border-red-200 text-red-600 hover:bg-red-50 rounded-xl h-12 mt-8"
          onClick={handleLogout}
        >
          <LogOut className="mr-2 h-4 w-4" />
          Logout
        </Button>
      </div>
    </AppLayout>
  )
}
