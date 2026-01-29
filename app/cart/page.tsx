"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Minus, Plus, Trash2 } from "lucide-react"
import Image from "next/image"
import AppLayout from "@/components/app-layout"
import Link from "next/link"
import { useSearchParams } from "next/navigation"

// Sample cart items
const initialCartItems = [
  {
    id: 1,
    name: "Premium Rice",
    price: 3500,
    quantity: 2,
    unit: "quintal",
    image: "/rice-product.jpg",
    seller: {
      name: "Ramesh Farms",
      mobile: "+91 9876543210",
      location: "Amritsar, Punjab",
    },
  },
  {
    id: 2,
    name: "Organic Potatoes",
    price: 1800,
    quantity: 1,
    unit: "quintal",
    image: "/potato-product.jpg",
    seller: {
      name: "Green Earth Farms",
      mobile: "+91 8765432109",
      location: "Shimla, Himachal Pradesh",
    },
  },
  {
    id: 3,
    name: "Wheat",
    price: 2200,
    quantity: 3,
    unit: "quintal",
    image: "/wheat-product.jpg",
    seller: {
      name: "Punjab Agro",
      mobile: "+91 7654321098",
      location: "Ludhiana, Punjab",
    },
  },
]

export default function CartPage() {
  const searchParams = useSearchParams()
  const role = searchParams.get("role") || "buyer"
  const roleParam = `?role=${role}`

  const [cartItems, setCartItems] = useState(initialCartItems)

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return

    setCartItems((prevItems) => prevItems.map((item) => (item.id === id ? { ...item, quantity: newQuantity } : item)))
  }

  const removeItem = (id: number) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id))
  }

  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => total + item.price * item.quantity, 0)
  }

  const subtotal = calculateSubtotal()
  const total = subtotal

  return (
    <AppLayout role={role}>
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-green-800 mb-6">Your Cart</h1>

        {cartItems.length > 0 ? (
          <>
            <div className="space-y-4 mb-6">
              {cartItems.map((item) => (
                <Card key={item.id} className="rounded-xl overflow-hidden">
                  <div className="flex">
                    <div className="relative h-24 w-24 flex-shrink-0">
                      <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
                    </div>
                    <CardContent className="p-3 flex-1">
                      <div className="flex justify-between">
                        <h3 className="font-medium">{item.name}</h3>
                        <button onClick={() => removeItem(item.id)} className="text-gray-400 hover:text-red-500">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="text-green-700 font-bold mt-1">
                        ₹{item.price.toLocaleString("en-IN")}/{item.unit}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        Seller: {item.seller.name} • {item.seller.location}
                      </p>
                      <div className="flex justify-between items-center mt-2">
                        <div className="flex items-center border rounded-lg overflow-hidden">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="px-2 py-1 bg-gray-100 hover:bg-gray-200"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="px-3">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="px-2 py-1 bg-gray-100 hover:bg-gray-200"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <p className="font-bold">₹{(item.price * item.quantity).toLocaleString("en-IN")}</p>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              ))}
            </div>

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
                    <span className="text-green-700">₹{total.toLocaleString("en-IN")}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Note: You will need to arrange pickup from the farmer's location.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Link href={`/payment${roleParam}`}>
              <Button className="w-full bg-green-600 hover:bg-green-700 rounded-xl h-12">Proceed to Checkout</Button>
            </Link>
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 mb-6">Your cart is empty</p>
            <Link href={`/home${roleParam}`}>
              <Button
                variant="outline"
                className="rounded-xl border-green-600 text-green-600 hover:bg-green-50 bg-transparent"
              >
                Continue Shopping
              </Button>
            </Link>
          </div>
        )}
      </div>
    </AppLayout>
  )
}
