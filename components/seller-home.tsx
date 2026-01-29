"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, IndianRupee, Package } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useSearchParams } from "next/navigation"

// Sample product data for seller
const sellerProducts = [
  {
    id: 1,
    name: "Premium Rice",
    price: 3500,
    quantity: 50,
    unit: "quintal",
    image: "/rice-product.jpg",
    status: "available",
    buyerInterest: 3,
    estimatedPurchase: "3-5 days",
  },
  {
    id: 2,
    name: "Organic Potatoes",
    price: 1800,
    quantity: 30,
    unit: "quintal",
    image: "/potato-product.jpg",
    status: "available",
    buyerInterest: 2,
    estimatedPurchase: "1-2 days",
  },
  {
    id: 3,
    name: "Wheat",
    price: 2200,
    quantity: 0,
    unit: "quintal",
    image: "/wheat-product.jpg",
    status: "sold",
    buyerInterest: 0,
    estimatedPurchase: "",
  },
]

export default function SellerHome() {
  const searchParams = useSearchParams()
  const role = searchParams.get("role") || "seller"
  const roleParam = `?role=${role}`

  return (
    <div className="space-y-6">
      {/* Earnings Summary */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="rounded-xl bg-green-50">
          <CardContent className="p-4 flex flex-col items-center">
            <div className="bg-green-100 p-2 rounded-full mb-2">
              <IndianRupee className="h-5 w-5 text-green-600" />
            </div>
            <p className="text-xs text-gray-500">Total Earnings</p>
            <p className="text-lg font-bold text-green-800">₹1,25,000</p>
          </CardContent>
        </Card>
        <Card className="rounded-xl bg-green-50">
          <CardContent className="p-4 flex flex-col items-center">
            <div className="bg-green-100 p-2 rounded-full mb-2">
              <Package className="h-5 w-5 text-green-600" />
            </div>
            <p className="text-xs text-gray-500">Products Sold</p>
            <p className="text-lg font-bold text-green-800">24</p>
          </CardContent>
        </Card>
      </div>

      {/* Upload New Product Button */}
      <Link href={`/upload${roleParam}`}>
        <Button className="w-full bg-green-600 hover:bg-green-700 rounded-xl h-12">
          <Plus className="mr-2 h-4 w-4" />
          Upload New Product
        </Button>
      </Link>

      {/* Product List */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Your Products</h2>
        <div className="space-y-4">
          {sellerProducts.map((product) => (
            <Card key={product.id} className="rounded-xl overflow-hidden">
              <div className="flex">
                <div className="relative h-24 w-24 flex-shrink-0">
                  <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
                </div>
                <CardContent className="p-3 flex-1">
                  <div className="flex justify-between items-start">
                    <h3 className="font-medium text-sm">{product.name}</h3>
                    <Badge variant={product.status === "available" ? "success" : "secondary"}>
                      {product.status === "available" ? "Available" : "Sold Out"}
                    </Badge>
                  </div>
                  <p className="text-green-700 font-bold mt-1">
                    ₹{product.price}/{product.unit}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Quantity: {product.quantity} {product.unit}
                  </p>
                  {product.buyerInterest > 0 && (
                    <p className="text-xs text-blue-600 mt-1">
                      {product.buyerInterest} buyers interested • Est. purchase: {product.estimatedPurchase}
                    </p>
                  )}
                </CardContent>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
