"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { CreditCard, Landmark, Smartphone } from "lucide-react"
import AppLayout from "@/components/app-layout"
import { useRouter, useSearchParams } from "next/navigation"

export default function PaymentPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const role = searchParams.get("role") || "buyer"
  const roleParam = `?role=${role}`

  const [paymentMethod, setPaymentMethod] = useState("card")
  const [isProcessing, setIsProcessing] = useState(false)

  const handlePayment = () => {
    setIsProcessing(true)

    // In a real app, you would process the payment here
    // For demo purposes, we'll just simulate a delay and redirect
    setTimeout(() => {
      setIsProcessing(false)
      router.push(`/payment/success${roleParam}`)
    }, 2000)
  }

  // Sample order summary data
  const subtotal = 14970
  const total = subtotal

  return (
    <AppLayout role={role}>
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-orange-800 mb-6">Payment</h1>

        <Card className="rounded-xl mb-6">
          <CardContent className="p-4">
            <h3 className="font-semibold mb-4">Order Summary</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span>₹{subtotal.toLocaleString("en-IN")}</span>
              </div>
              <div className="border-t pt-2 mt-2 flex justify-between font-bold">
                <span>Total</span>
                <span className="text-orange-700">₹{total.toLocaleString("en-IN")}</span>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Note: You will need to arrange pickup from the farmer's location.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-xl mb-6">
          <CardContent className="p-4">
            <h3 className="font-semibold mb-4">Payment Method</h3>
            <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-3">
              <div className="flex items-center space-x-2 border rounded-lg p-3">
                <RadioGroupItem value="card" id="card" />
                <Label htmlFor="card" className="flex items-center cursor-pointer flex-1">
                  <CreditCard className="h-5 w-5 mr-2 text-gray-600" />
                  <span>Credit/Debit Card</span>
                </Label>
              </div>
              <div className="flex items-center space-x-2 border rounded-lg p-3">
                <RadioGroupItem value="upi" id="upi" />
                <Label htmlFor="upi" className="flex items-center cursor-pointer flex-1">
                  <Smartphone className="h-5 w-5 mr-2 text-gray-600" />
                  <span>UPI</span>
                </Label>
              </div>
              <div className="flex items-center space-x-2 border rounded-lg p-3">
                <RadioGroupItem value="netbanking" id="netbanking" />
                <Label htmlFor="netbanking" className="flex items-center cursor-pointer flex-1">
                  <Landmark className="h-5 w-5 mr-2 text-gray-600" />
                  <span>Net Banking</span>
                </Label>
              </div>
            </RadioGroup>
          </CardContent>
        </Card>

        <Button
          onClick={handlePayment}
          className="w-full bg-orange-600 hover:bg-orange-700 rounded-xl h-12"
          disabled={isProcessing}
        >
          {isProcessing ? "Processing..." : "Proceed to Pay"}
        </Button>
      </div>
    </AppLayout>
  )
}
