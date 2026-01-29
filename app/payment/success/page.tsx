"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"
import AppLayout from "@/components/app-layout"
import Link from "next/link"
import { useSearchParams } from "next/navigation"

export default function PaymentSuccessPage() {
  const searchParams = useSearchParams()
  const role = searchParams.get("role") || "buyer"
  const roleParam = `?role=${role}`
  const total = 14970 // Example total amount

  return (
    <AppLayout role={role}>
      <div className="max-w-md mx-auto text-center py-8">
        <div className="flex justify-center mb-6">
          <div className="bg-orange-100 p-4 rounded-full">
            <CheckCircle className="h-16 w-16 text-orange-600" />
          </div>
        </div>

        <h1 className="text-2xl font-bold text-orange-800 mb-2">Payment Successful!</h1>
        <p className="text-gray-600 mb-8">
          Your order has been placed successfully. The farmer will be notified about your purchase.
        </p>

        <Card className="rounded-xl mb-6">
          <CardContent className="p-4 text-left">
            <h3 className="font-semibold mb-4">Order Details</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Order ID</span>
                <span className="font-medium">#FC12345</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Date</span>
                <span>March 12, 2025</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Total Amount</span>
                <span className="font-bold text-orange-700">₹{total.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Payment Method</span>
                <span>Credit Card</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Link href={`/home${roleParam}`}>
            <Button className="w-full bg-orange-600 hover:bg-orange-700 rounded-xl h-12">Continue Shopping</Button>
          </Link>

          <Link href={`/profile${roleParam}`}>
            <Button
              variant="outline"
              className="w-full border-orange-600 text-orange-600 hover:bg-orange-50 rounded-xl h-12 bg-transparent"
            >
              View Order History
            </Button>
          </Link>
        </div>
      </div>
    </AppLayout>
  )
}
