"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Phone, Truck, Star } from "lucide-react"
import { useTranslationContext } from "@/components/translation-provider"
import { getTranslation } from "@/lib/translations"
import Image from "next/image"

// Sample delivery partners data
const deliveryPartners = [
  {
    id: 1,
    name: "SpeedyTruck Logistics",
    rating: 4.8,
    price: 500,
    estimatedTime: "1-2 days",
    image: "/delivery-partner-1.png",
    phone: "+91 9876543210",
    vehicleType: "Mini Truck",
    capacity: "Up to 1 ton",
  },
  {
    id: 2,
    name: "FarmFreight Services",
    rating: 4.6,
    price: 450,
    estimatedTime: "2-3 days",
    image: "/delivery-partner-2.png",
    phone: "+91 8765432109",
    vehicleType: "Pickup Truck",
    capacity: "Up to 800 kg",
  },
  {
    id: 3,
    name: "QuickShift Transport",
    rating: 4.9,
    price: 600,
    estimatedTime: "Same day",
    image: "/delivery-partner-3.png",
    phone: "+91 7654321098",
    vehicleType: "Large Truck",
    capacity: "Up to 2 tons",
  },
]

interface DeliveryPartnerSelectorProps {
  onSelect: (partner: any) => void
  onClose: () => void
}

export default function DeliveryPartnerSelector({ onSelect, onClose }: DeliveryPartnerSelectorProps) {
  const { language } = useTranslationContext()
  const [selectedPartnerId, setSelectedPartnerId] = useState<number | null>(null)

  const handleSelect = () => {
    const partner = deliveryPartners.find((p) => p.id === selectedPartnerId)
    if (partner) {
      onSelect(partner)
    }
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">{getTranslation("selectDeliveryPartner", language)}</h2>

      <RadioGroup
        value={selectedPartnerId?.toString()}
        onValueChange={(value) => setSelectedPartnerId(Number.parseInt(value))}
      >
        {deliveryPartners.map((partner) => (
          <Card
            key={partner.id}
            className={`rounded-xl overflow-hidden mb-3 ${selectedPartnerId === partner.id ? "border-green-500 border-2" : ""}`}
          >
            <div className="flex">
              <div className="relative h-24 w-24 flex-shrink-0">
                <Image src={partner.image || "/placeholder.svg"} alt={partner.name} fill className="object-cover" />
              </div>
              <CardContent className="p-3 flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center">
                      <RadioGroupItem value={partner.id.toString()} id={`partner-${partner.id}`} className="mr-2" />
                      <Label htmlFor={`partner-${partner.id}`} className="font-medium">
                        {partner.name}
                      </Label>
                    </div>
                    <div className="flex items-center mt-1 text-sm">
                      <Star className="h-3 w-3 text-yellow-500 mr-1" />
                      <span>{partner.rating}</span>
                      <span className="mx-2">•</span>
                      <Truck className="h-3 w-3 text-gray-500 mr-1" />
                      <span>{partner.vehicleType}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-700">₹{partner.price}</p>
                    <p className="text-xs text-gray-500">{partner.estimatedTime}</p>
                  </div>
                </div>
                <div className="flex items-center mt-2 text-xs text-gray-600">
                  <Phone className="h-3 w-3 mr-1" />
                  <span>{partner.phone}</span>
                  <span className="mx-2">•</span>
                  <span>{partner.capacity}</span>
                </div>
              </CardContent>
            </div>
          </Card>
        ))}
      </RadioGroup>

      <div className="flex gap-3">
        <Button onClick={handleSelect} className="flex-1 bg-green-600 hover:bg-green-700" disabled={!selectedPartnerId}>
          {getTranslation("selectDeliveryPartner", language)}
        </Button>
        <Button variant="outline" onClick={onClose} className="flex-1">
          {getTranslation("cancel", language) || "Cancel"}
        </Button>
      </div>
    </div>
  )
}
