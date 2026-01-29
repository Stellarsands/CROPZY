"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, ShoppingCart } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useSearchParams } from "next/navigation"

// Sample product data
const products = [
  {
    id: 1,
    name: "Premium Rice",
    price: 3500,
    unit: "quintal",
    image: "/rice-product.jpg",
    category: "grains",
    seller: {
      name: "Ramesh Farms",
      mobile: "+91 9876543210",
      location: "Amritsar, Punjab",
    },
    stock: 50,
    description: "High-quality basmati rice, perfect for bulk purchase",
  },
  {
    id: 2,
    name: "Organic Potatoes",
    price: 1800,
    unit: "quintal",
    image: "/potato-product.jpg",
    category: "vegetables",
    seller: {
      name: "Green Earth Farms",
      mobile: "+91 8765432109",
      location: "Shimla, Himachal Pradesh",
    },
    stock: 30,
    description: "Freshly harvested organic potatoes",
  },
  {
    id: 3,
    name: "Wheat",
    price: 2200,
    unit: "quintal",
    image: "/wheat-product.jpg",
    category: "grains",
    seller: {
      name: "Punjab Agro",
      mobile: "+91 7654321098",
      location: "Ludhiana, Punjab",
    },
    stock: 100,
    description: "Premium quality wheat grains",
  },
  {
    id: 4,
    name: "Onions",
    price: 1500,
    unit: "quintal",
    image: "/onion-product.jpg",
    category: "vegetables",
    seller: {
      name: "Krishna Farms",
      mobile: "+91 6543210987",
      location: "Nashik, Maharashtra",
    },
    stock: 40,
    description: "Fresh red onions, excellent quality",
  },
  {
    id: 5,
    name: "Bananas",
    price: 2500,
    unit: "quintal",
    image: "/banana-product.jpg",
    category: "fruits",
    seller: {
      name: "Southern Fruits",
      mobile: "+91 5432109876",
      location: "Coimbatore, Tamil Nadu",
    },
    stock: 25,
    description: "Ripe bananas ready for market",
  },
  {
    id: 6,
    name: "Corn",
    price: 1900,
    unit: "quintal",
    image: "/corn-product.jpg",
    category: "grains",
    seller: {
      name: "Haryana Farms",
      mobile: "+91 4321098765",
      location: "Karnal, Haryana",
    },
    stock: 60,
    description: "Fresh corn, perfect for bulk purchase",
  },
]

export default function BuyerHome() {
  const searchParams = useSearchParams()
  const role = searchParams.get("role") || "buyer"
  const roleParam = `?role=${role}`

  const [searchQuery, setSearchQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState("all")

  // Filter products based on search query and active category
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = activeCategory === "all" || product.category === activeCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <Input
          type="text"
          placeholder="Search products..."
          className="pl-10 rounded-xl"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Category Tabs */}
      <Tabs defaultValue="all" onValueChange={setActiveCategory}>
        <TabsList className="grid grid-cols-4 w-full">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="vegetables">Vegetables</TabsTrigger>
          <TabsTrigger value="fruits">Fruits</TabsTrigger>
          <TabsTrigger value="grains">Grains</TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Product Grid */}
      <div className="grid grid-cols-2 gap-4">
        {filteredProducts.map((product) => (
          <Link href={`/product/${product.id}${roleParam}`} key={product.id}>
            <Card className="overflow-hidden rounded-xl hover:shadow-md transition-shadow">
              <div className="relative h-32">
                <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
                {product.stock <= 0 && (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                    <span className="text-white font-bold text-sm">Out of Stock</span>
                  </div>
                )}
              </div>
              <CardContent className="p-3">
                <h3 className="font-medium text-sm">{product.name}</h3>
                <div className="flex items-center justify-between mt-2">
                  <p className="text-green-700 font-bold">
                    ₹{product.price}/{product.unit}
                  </p>
                  <Button size="sm" className="h-8 w-8 p-0 rounded-full bg-green-600 hover:bg-green-700">
                    <ShoppingCart className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-xs text-gray-500 mt-1 truncate">{product.seller.name}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-8">
          <p className="text-gray-500">No products found</p>
        </div>
      )}
    </div>
  )
}
