"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Phone, MapPin, ArrowLeft } from "lucide-react"
import Image from "next/image"
import AppLayout from "@/components/app-layout"
import { useRouter, useParams, useSearchParams } from "next/navigation"
import Link from "next/link"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import LocationMap from "@/components/location-map"
import { useTranslationContext } from "@/components/translation-provider"
import { getTranslation } from "@/lib/translations"

// Sample product data
const products = [
  {
    id: "1",
    name: "Premium Rice",
    price: 3500,
    unit: "quintal",
    image: "/rice-product.jpg",
    category: "grains",
    seller: {
      name: "Ramesh Farms",
      mobile: "+91 9876543210",
      location: "Amritsar, Punjab",
      coordinates: { lat: 31.634, lng: 74.8723 },
    },
    stock: 50,
    description: "High-quality basmati rice, perfect for bulk purchase",
  },
  {
    id: "2",
    name: "Organic Potatoes",
    price: 1800,
    unit: "quintal",
    image: "/potato-product.jpg",
    category: "vegetables",
    seller: {
      name: "Green Earth Farms",
      mobile: "+91 8765432109",
      location: "Shimla, Himachal Pradesh",
      coordinates: { lat: 31.1048, lng: 77.1734 },
    },
    stock: 30,
    description: "Freshly harvested organic potatoes",
  },
  {
    id: "3",
    name: "Wheat",
    price: 2200,
    unit: "quintal",
    image: "/wheat-product.jpg",
    category: "grains",
    seller: {
      name: "Punjab Agro",
      mobile: "+91 7654321098",
      location: "Ludhiana, Punjab",
      coordinates: { lat: 30.901, lng: 75.8573 },
    },
    stock: 100,
    description: "Premium quality wheat grains",
  },
  {
    id: "4",
    name: "Onions",
    price: 1500,
    unit: "quintal",
    image: "/onion-product.jpg",
    category: "vegetables",
    seller: {
      name: "Krishna Farms",
      mobile: "+91 6543210987",
      location: "Nashik, Maharashtra",
      coordinates: { lat: 19.9975, lng: 73.7898 },
    },
    stock: 40,
    description: "Fresh red onions, excellent quality",
  },
  {
    id: "5",
    name: "Bananas",
    price: 2500,
    unit: "quintal",
    image: "/banana-product.jpg",
    category: "fruits",
    seller: {
      name: "Southern Fruits",
      mobile: "+91 5432109876",
      location: "Coimbatore, Tamil Nadu",
      coordinates: { lat: 11.0168, lng: 76.9558 },
    },
    stock: 25,
    description: "Ripe bananas ready for market",
  },
  {
    id: "6",
    name: "Corn",
    price: 1900,
    unit: "quintal",
    image: "/corn-product.jpg",
    category: "grains",
    seller: {
      name: "Haryana Farms",
      mobile: "+91 4321098765",
      location: "Karnal, Haryana",
      coordinates: { lat: 29.6857, lng: 76.9905 },
    },
    stock: 0,
    description: "Fresh corn, perfect for bulk purchase",
  },
]

export default function ProductDetailPage() {
  const router = useRouter()
  const params = useParams()
  const searchParams = useSearchParams()
  const { language } = useTranslationContext()

  const role = searchParams.get("role") || "buyer"
  const langParam = language ? `&lang=${language}` : ""
  const roleParam = `?role=${role}${langParam}`

  const productId = params.id as string
  const product = products.find((p) => p.id === productId) || products[0]

  const isOutOfStock = product.stock <= 0
  const [showMap, setShowMap] = useState(false)
  const [selectedDeliveryPartner, setSelectedDeliveryPartner] = useState<any>(null)
  const [showDeliveryPartners, setShowDeliveryPartners] = useState(false)

  return (
    <AppLayout role={role}>
      <div className="max-w-md mx-auto">
        <div className="mb-4">
          <Button variant="ghost" size="sm" className="flex items-center text-gray-600" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4 mr-1" />
            {getTranslation("back", language) || "Back"}
          </Button>
        </div>

        <div className="relative w-full h-64 rounded-xl overflow-hidden mb-4">
          <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
          {isOutOfStock && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
              <span className="text-white font-bold text-lg">{getTranslation("outOfStock", language)}</span>
            </div>
          )}
        </div>

        <div className="flex justify-between items-start mb-4">
          <h1 className="text-2xl font-bold text-gray-800">{product.name}</h1>
          <Badge variant={isOutOfStock ? "secondary" : "success"}>
            {isOutOfStock ? getTranslation("outOfStock", language) : getTranslation("available", language)}
          </Badge>
        </div>

        <p className="text-2xl font-bold text-green-700 mb-4">
          ₹{product.price.toLocaleString("en-IN")}/{product.unit}
        </p>

        <Card className="rounded-xl mb-6">
          <CardContent className="p-4">
            <h2 className="font-semibold text-lg mb-2">{getTranslation("sellerInfo", language)}</h2>
            <div className="space-y-2">
              <div className="flex items-center">
                <span className="text-gray-600 w-24">{getTranslation("seller", language) || "Seller"}:</span>
                <span className="font-medium">{product.seller.name}</span>
              </div>
              <div className="flex items-center">
                <span className="text-gray-600 w-24">{getTranslation("contact", language) || "Contact"}:</span>
                <a href={`tel:${product.seller.mobile}`} className="flex items-center text-blue-600 hover:underline">
                  <Phone className="h-4 w-4 mr-1" />
                  {product.seller.mobile}
                </a>
              </div>
              <div className="flex items-start">
                <span className="text-gray-600 w-24">{getTranslation("location", language) || "Location"}:</span>
                <button onClick={() => setShowMap(true)} className="flex items-start text-blue-600 hover:underline">
                  <MapPin className="h-4 w-4 mr-1 mt-0.5 flex-shrink-0" />
                  <span>{product.seller.location}</span>
                </button>
              </div>
              <div className="flex items-start">
                <span className="text-gray-600 w-24">{getTranslation("available", language) || "Available"}:</span>
                <span>
                  {product.stock} {product.unit}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-xl mb-6">
          <CardContent className="p-4">
            <h2 className="font-semibold text-lg mb-2">{getTranslation("description", language)}</h2>
            <p className="text-gray-700">{product.description}</p>
          </CardContent>
        </Card>

        {role === "buyer" && (
          <div className="flex gap-4">
            <Button className="flex-1 bg-green-600 hover:bg-green-700 rounded-xl h-12" disabled={isOutOfStock}>
              <ShoppingCart className="h-4 w-4 mr-2" />
              {getTranslation("addToCart", language)}
            </Button>
            <Link href={`/cart${roleParam}`} className="flex-1">
              <Button
                variant="outline"
                className="w-full border-green-600 text-green-600 hover:bg-green-50 rounded-xl h-12"
              >
                {getTranslation("viewCart", language)}
              </Button>
            </Link>
          </div>
        )}
      </div>

      {/* Location Map Dialog */}
      <Dialog open={showMap} onOpenChange={setShowMap}>
        <DialogContent className="sm:max-w-md">
          <LocationMap
            location={product.seller.location}
            coordinates={product.seller.coordinates}
            onClose={() => setShowMap(false)}
          />
        </DialogContent>
      </Dialog>
    </AppLayout>
  )
}
