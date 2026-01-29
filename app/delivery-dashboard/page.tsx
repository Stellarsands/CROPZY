"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Phone, MapPin, Truck, Package, Clock, Filter, ChevronDown } from "lucide-react"
import Image from "next/image"
import AppLayout from "@/components/delivery-layout"
import { useSearchParams } from "next/navigation"
import { useTranslationContext } from "@/components/translation-provider"
import { getTranslation } from "@/lib/translations"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import LocationMap from "@/components/location-map"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

// Sample available loads data
const availableLoads = [
  {
    id: 1,
    product: "Premium Rice",
    quantity: "2 quintals",
    image: "/rice-product.jpg",
    buyer: {
      name: "Rahul Sharma",
      mobile: "+91 9876543210",
      location: "Sector 18, Gurugram",
      coordinates: { lat: 28.4594, lng: 77.0266 },
    },
    seller: {
      name: "Ramesh Farms",
      mobile: "+91 8765432109",
      location: "Amritsar, Punjab",
      coordinates: { lat: 31.634, lng: 74.8723 },
    },
    distance: "320 km",
    estimatedEarning: "₹3,200 - ₹4,000",
    orderDate: "Mar 12, 2025",
    status: "new",
  },
  {
    id: 2,
    product: "Organic Potatoes",
    quantity: "1 quintal",
    image: "/potato-product.jpg",
    buyer: {
      name: "Priya Patel",
      mobile: "+91 7654321098",
      location: "Andheri West, Mumbai",
      coordinates: { lat: 19.1364, lng: 72.8296 },
    },
    seller: {
      name: "Green Earth Farms",
      mobile: "+91 6543210987",
      location: "Nashik, Maharashtra",
      coordinates: { lat: 19.9975, lng: 73.7898 },
    },
    distance: "170 km",
    estimatedEarning: "₹1,700 - ₹2,200",
    orderDate: "Mar 11, 2025",
    status: "new",
  },
  {
    id: 3,
    product: "Wheat",
    quantity: "3 quintals",
    image: "/wheat-product.jpg",
    buyer: {
      name: "Amit Singh",
      mobile: "+91 6543210987",
      location: "Sector 62, Noida",
      coordinates: { lat: 28.6139, lng: 77.3592 },
    },
    seller: {
      name: "Punjab Agro",
      mobile: "+91 5432109876",
      location: "Ludhiana, Punjab",
      coordinates: { lat: 30.901, lng: 75.8573 },
    },
    distance: "350 km",
    estimatedEarning: "₹3,500 - ₹4,500",
    orderDate: "Mar 10, 2025",
    status: "new",
  },
]

// Sample accepted loads data
const acceptedLoads = [
  {
    id: 4,
    product: "Bananas",
    quantity: "1.5 quintals",
    image: "/banana-product.jpg",
    buyer: {
      name: "Deepak Kumar",
      mobile: "+91 5432109876",
      location: "Koramangala, Bangalore",
      coordinates: { lat: 12.9352, lng: 77.6245 },
    },
    seller: {
      name: "Southern Fruits",
      mobile: "+91 4321098765",
      location: "Coimbatore, Tamil Nadu",
      coordinates: { lat: 11.0168, lng: 76.9558 },
    },
    distance: "430 km",
    estimatedEarning: "₹4,300 - ₹5,000",
    orderDate: "Mar 9, 2025",
    status: "accepted",
    deliveryDate: "Mar 15, 2025",
  },
  {
    id: 5,
    product: "Onions",
    quantity: "2 quintals",
    image: "/onion-product.jpg",
    buyer: {
      name: "Vikram Reddy",
      mobile: "+91 4321098765",
      location: "Madhapur, Hyderabad",
      coordinates: { lat: 17.4486, lng: 78.3908 },
    },
    seller: {
      name: "Krishna Farms",
      mobile: "+91 3210987654",
      location: "Nashik, Maharashtra",
      coordinates: { lat: 19.9975, lng: 73.7898 },
    },
    distance: "520 km",
    estimatedEarning: "₹5,200 - ₹6,000",
    orderDate: "Mar 8, 2025",
    status: "accepted",
    deliveryDate: "Mar 14, 2025",
  },
]

// Sample completed deliveries data
const completedDeliveries = [
  {
    id: 6,
    product: "Corn",
    quantity: "1 quintal",
    image: "/corn-product.jpg",
    buyer: {
      name: "Suresh Menon",
      mobile: "+91 3210987654",
      location: "Adyar, Chennai",
      coordinates: { lat: 13.0012, lng: 80.2565 },
    },
    seller: {
      name: "Haryana Farms",
      mobile: "+91 2109876543",
      location: "Karnal, Haryana",
      coordinates: { lat: 29.6857, lng: 76.9905 },
    },
    distance: "2,100 km",
    earning: "₹21,000",
    orderDate: "Mar 1, 2025",
    deliveryDate: "Mar 7, 2025",
    status: "completed",
  },
  {
    id: 7,
    product: "Premium Rice",
    quantity: "2 quintals",
    image: "/rice-product.jpg",
    buyer: {
      name: "Anita Desai",
      mobile: "+91 2109876543",
      location: "Aundh, Pune",
      coordinates: { lat: 18.5642, lng: 73.8013 },
    },
    seller: {
      name: "Ramesh Farms",
      mobile: "+91 1098765432",
      location: "Amritsar, Punjab",
      coordinates: { lat: 31.634, lng: 74.8723 },
    },
    distance: "1,600 km",
    earning: "₹16,000",
    orderDate: "Feb 25, 2025",
    deliveryDate: "Mar 3, 2025",
    status: "completed",
  },
]

export default function DeliveryDashboardPage() {
  const searchParams = useSearchParams()
  const { language } = useTranslationContext()

  const role = searchParams.get("role") || "delivery"
  const langParam = language ? `&lang=${language}` : ""

  const [activeTab, setActiveTab] = useState("available")
  const [selectedLoad, setSelectedLoad] = useState<any>(null)
  const [showBuyerLocation, setShowBuyerLocation] = useState(false)
  const [showSellerLocation, setShowSellerLocation] = useState(false)
  const [sortBy, setSortBy] = useState("date") // date, distance, earning

  // Filter and sort loads
  const sortLoads = (loads: any[]) => {
    return [...loads].sort((a, b) => {
      if (sortBy === "distance") {
        return Number.parseInt(a.distance) - Number.parseInt(b.distance)
      } else if (sortBy === "earning") {
        const aEarning = a.estimatedEarning
          ? Number.parseInt(a.estimatedEarning.split(" - ")[0].replace(/[₹,]/g, ""))
          : 0
        const bEarning = b.estimatedEarning
          ? Number.parseInt(b.estimatedEarning.split(" - ")[0].replace(/[₹,]/g, ""))
          : 0
        return bEarning - aEarning
      } else {
        // Default sort by date (newest first)
        return new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime()
      }
    })
  }

  const sortedAvailableLoads = sortLoads(availableLoads)
  const sortedAcceptedLoads = sortLoads(acceptedLoads)

  const handleAcceptLoad = (load: any) => {
    // In a real app, you would update the database
    // For demo purposes, we'll just show an alert
    alert(`Load accepted: ${load.product} for ${load.buyer.name}`)
  }

  return (
    <AppLayout role={role}>
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-orange-800 mb-4">
          {getTranslation("deliveryDashboard", language) || "Delivery Dashboard"}
        </h1>

        <Tabs defaultValue="available" value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-3 mb-4">
            <TabsTrigger value="available" className="relative">
              {getTranslation("available", language) || "Available"}
              {availableLoads.length > 0 && (
                <Badge className="absolute -top-2 -right-2 bg-orange-500">{availableLoads.length}</Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="accepted">
              {getTranslation("accepted", language) || "Accepted"}
              {acceptedLoads.length > 0 && (
                <Badge className="absolute -top-2 -right-2 bg-green-500">{acceptedLoads.length}</Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="completed">{getTranslation("completed", language) || "Completed"}</TabsTrigger>
          </TabsList>

          {/* Sort dropdown */}
          {(activeTab === "available" || activeTab === "accepted") && (
            <div className="flex justify-end mb-4">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="flex items-center">
                    <Filter className="h-4 w-4 mr-2" />
                    {getTranslation("sortBy", language) || "Sort by"}:{" "}
                    {sortBy === "date" ? "Date" : sortBy === "distance" ? "Distance" : "Earning"}
                    <ChevronDown className="h-4 w-4 ml-2" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => setSortBy("date")}>
                    {getTranslation("date", language) || "Date"}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setSortBy("distance")}>
                    {getTranslation("distance", language) || "Distance"}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setSortBy("earning")}>
                    {getTranslation("earning", language) || "Earning"}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          )}

          <TabsContent value="available" className="mt-0">
            {sortedAvailableLoads.length > 0 ? (
              <div className="space-y-4">
                {sortedAvailableLoads.map((load) => (
                  <Card key={load.id} className="rounded-xl overflow-hidden">
                    <div className="flex">
                      <div className="relative h-24 w-24 flex-shrink-0">
                        <Image
                          src={load.image || "/placeholder.svg"}
                          alt={load.product}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <CardContent className="p-3 flex-1">
                        <div className="flex justify-between items-start">
                          <h3 className="font-medium">{load.product}</h3>
                          <Badge variant="success">{getTranslation("new", language) || "New"}</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">
                          {load.quantity} • {load.orderDate}
                        </p>
                        <div className="flex items-center mt-1 text-xs text-gray-500">
                          <Truck className="h-3 w-3 mr-1" />
                          <span>{load.distance}</span>
                          <span className="mx-1">•</span>
                          <span className="font-medium text-green-700">{load.estimatedEarning}</span>
                        </div>

                        <div className="grid grid-cols-2 gap-2 mt-3">
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-xs h-8"
                            onClick={() => {
                              setSelectedLoad(load)
                              setShowBuyerLocation(true)
                            }}
                          >
                            <MapPin className="h-3 w-3 mr-1" />
                            {getTranslation("viewDetails", language) || "View Details"}
                          </Button>
                          <Button
                            size="sm"
                            className="text-xs h-8 bg-orange-600 hover:bg-orange-700"
                            onClick={() => handleAcceptLoad(load)}
                          >
                            <Package className="h-3 w-3 mr-1" />
                            {getTranslation("accept", language) || "Accept"}
                          </Button>
                        </div>
                      </CardContent>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Package className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">
                  {getTranslation("noAvailableLoads", language) || "No available loads at the moment"}
                </p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="accepted" className="mt-0">
            {sortedAcceptedLoads.length > 0 ? (
              <div className="space-y-4">
                {sortedAcceptedLoads.map((load) => (
                  <Card key={load.id} className="rounded-xl overflow-hidden">
                    <div className="flex">
                      <div className="relative h-24 w-24 flex-shrink-0">
                        <Image
                          src={load.image || "/placeholder.svg"}
                          alt={load.product}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <CardContent className="p-3 flex-1">
                        <div className="flex justify-between items-start">
                          <h3 className="font-medium">{load.product}</h3>
                          <Badge className="bg-green-600">{getTranslation("accepted", language) || "Accepted"}</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">
                          {load.quantity} • {load.orderDate}
                        </p>
                        <div className="flex items-center mt-1 text-xs text-gray-500">
                          <Clock className="h-3 w-3 mr-1" />
                          <span>
                            {getTranslation("deliveryBy", language) || "Delivery by"}: {load.deliveryDate}
                          </span>
                        </div>
                        <div className="flex items-center mt-1 text-xs text-gray-500">
                          <Truck className="h-3 w-3 mr-1" />
                          <span>{load.distance}</span>
                          <span className="mx-1">•</span>
                          <span className="font-medium text-green-700">{load.estimatedEarning}</span>
                        </div>

                        <div className="grid grid-cols-2 gap-2 mt-3">
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-xs h-8"
                            onClick={() => {
                              setSelectedLoad(load)
                              setShowBuyerLocation(true)
                            }}
                          >
                            <MapPin className="h-3 w-3 mr-1" />
                            {getTranslation("buyerLocation", language) || "Buyer Location"}
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-xs h-8"
                            onClick={() => {
                              setSelectedLoad(load)
                              setShowSellerLocation(true)
                            }}
                          >
                            <MapPin className="h-3 w-3 mr-1" />
                            {getTranslation("sellerLocation", language) || "Seller Location"}
                          </Button>
                        </div>
                      </CardContent>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Package className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">
                  {getTranslation("noAcceptedLoads", language) || "You haven't accepted any loads yet"}
                </p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="completed" className="mt-0">
            {completedDeliveries.length > 0 ? (
              <div className="space-y-4">
                {completedDeliveries.map((delivery) => (
                  <Card key={delivery.id} className="rounded-xl overflow-hidden">
                    <div className="flex">
                      <div className="relative h-24 w-24 flex-shrink-0">
                        <Image
                          src={delivery.image || "/placeholder.svg"}
                          alt={delivery.product}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <CardContent className="p-3 flex-1">
                        <div className="flex justify-between items-start">
                          <h3 className="font-medium">{delivery.product}</h3>
                          <Badge variant="secondary">{getTranslation("completed", language) || "Completed"}</Badge>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">
                          {delivery.quantity} • {delivery.deliveryDate}
                        </p>
                        <div className="flex items-center mt-1 text-xs text-gray-500">
                          <Truck className="h-3 w-3 mr-1" />
                          <span>{delivery.distance}</span>
                          <span className="mx-1">•</span>
                          <span className="font-medium text-green-700">{delivery.earning}</span>
                        </div>

                        <div className="mt-3">
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-xs h-8 w-full"
                            onClick={() => {
                              setSelectedLoad(delivery)
                              setShowBuyerLocation(true)
                            }}
                          >
                            <MapPin className="h-3 w-3 mr-1" />
                            {getTranslation("viewDetails", language) || "View Details"}
                          </Button>
                        </div>
                      </CardContent>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Package className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">
                  {getTranslation("noCompletedDeliveries", language) || "You haven't completed any deliveries yet"}
                </p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>

      {/* Buyer Location Map Dialog */}
      <Dialog open={showBuyerLocation} onOpenChange={setShowBuyerLocation}>
        <DialogContent className="sm:max-w-md">
          {selectedLoad && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">{getTranslation("buyerDetails", language) || "Buyer Details"}</h2>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">{getTranslation("name", language) || "Name"}:</span>
                  <span className="font-medium">{selectedLoad.buyer.name}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">{getTranslation("contact", language) || "Contact"}:</span>
                  <a
                    href={`tel:${selectedLoad.buyer.mobile}`}
                    className="flex items-center text-blue-600 hover:underline"
                  >
                    <Phone className="h-4 w-4 mr-1" />
                    {selectedLoad.buyer.mobile}
                  </a>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">{getTranslation("location", language) || "Location"}:</span>
                  <span>{selectedLoad.buyer.location}</span>
                </div>
              </div>

              <LocationMap
                location={selectedLoad.buyer.location}
                coordinates={selectedLoad.buyer.coordinates}
                onClose={() => setShowBuyerLocation(false)}
              />
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Seller Location Map Dialog */}
      <Dialog open={showSellerLocation} onOpenChange={setShowSellerLocation}>
        <DialogContent className="sm:max-w-md">
          {selectedLoad && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">{getTranslation("sellerDetails", language) || "Seller Details"}</h2>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">{getTranslation("name", language) || "Name"}:</span>
                  <span className="font-medium">{selectedLoad.seller.name}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">{getTranslation("contact", language) || "Contact"}:</span>
                  <a
                    href={`tel:${selectedLoad.seller.mobile}`}
                    className="flex items-center text-blue-600 hover:underline"
                  >
                    <Phone className="h-4 w-4 mr-1" />
                    {selectedLoad.seller.mobile}
                  </a>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">{getTranslation("location", language) || "Location"}:</span>
                  <span>{selectedLoad.seller.location}</span>
                </div>
              </div>

              <LocationMap
                location={selectedLoad.seller.location}
                coordinates={selectedLoad.seller.coordinates}
                onClose={() => setShowSellerLocation(false)}
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </AppLayout>
  )
}
