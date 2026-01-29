"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"
import { useTranslationContext } from "@/components/translation-provider"
import { getTranslation } from "@/lib/translations"

interface LocationMapProps {
  location: string
  coordinates?: { lat: number; lng: number }
  onClose: () => void
}

export default function LocationMap({ location, coordinates, onClose }: LocationMapProps) {
  const { language } = useTranslationContext()
  const [isMapLoaded, setIsMapLoaded] = useState(false)

  // Default coordinates if none provided (center of India)
  const defaultCoordinates = { lat: 20.5937, lng: 78.9629 }
  const mapCoordinates = coordinates || defaultCoordinates

  // In a real app, you would use a proper map library like Google Maps or Leaflet
  // This is a simplified version for demonstration

  useEffect(() => {
    // Simulate map loading
    const timer = setTimeout(() => {
      setIsMapLoaded(true)
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="relative h-[400px] w-full bg-gray-100 rounded-xl overflow-hidden">
      <div className="absolute top-2 right-2 z-10">
        <Button variant="secondary" size="icon" onClick={onClose} className="h-8 w-8 rounded-full bg-white shadow-md">
          <X className="h-4 w-4" />
        </Button>
      </div>

      {!isMapLoaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
        </div>
      )}

      {isMapLoaded && (
        <>
          {/* This would be replaced with an actual map component in a real app */}
          <div className="absolute inset-0 bg-[url('/map-background.jpg')] bg-cover bg-center">
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="h-8 w-8 bg-orange-500 rounded-full border-4 border-white shadow-lg"></div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 bg-white p-4">
            <h3 className="font-medium">{location}</h3>
            <p className="text-sm text-gray-500">
              {getTranslation("coordinates", language) || "Coordinates"}: {mapCoordinates.lat.toFixed(4)},{" "}
              {mapCoordinates.lng.toFixed(4)}
            </p>
            <Button className="mt-2 w-full bg-orange-600 hover:bg-orange-700">
              {getTranslation("getDirections", language) || "Get Directions"}
            </Button>
          </div>
        </>
      )}
    </div>
  )
}
