import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Edit, MapPin, ShoppingBag } from "lucide-react"

// Sample order history data
const orderHistory = [
  {
    id: "FC12345",
    date: "Mar 10, 2025",
    total: 17.96,
    status: "Delivered",
  },
  {
    id: "FC12344",
    date: "Mar 5, 2025",
    total: 23.5,
    status: "Delivered",
  },
  {
    id: "FC12343",
    date: "Feb 28, 2025",
    total: 15.75,
    status: "Delivered",
  },
]

// Sample address data
const addresses = [
  {
    id: 1,
    name: "Home",
    address: "123 Main Street, Apt 4B, Cityville, State 12345",
  },
  {
    id: 2,
    name: "Work",
    address: "456 Office Plaza, Suite 200, Business Park, State 12345",
  },
]

export default function BuyerProfile() {
  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="flex items-center">
        <Avatar className="h-16 w-16 mr-4">
          <AvatarImage src="/placeholder.svg?height=64&width=64" alt="User" />
          <AvatarFallback>JD</AvatarFallback>
        </Avatar>
        <div>
          <h2 className="text-xl font-bold">John Doe</h2>
          <p className="text-gray-500">john.doe@example.com</p>
        </div>
        <Button variant="ghost" size="icon" className="ml-auto">
          <Edit className="h-4 w-4" />
        </Button>
      </div>

      {/* Order History */}
      <Card className="rounded-xl">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold flex items-center">
              <ShoppingBag className="h-4 w-4 mr-2" />
              Order History
            </h3>
          </div>
          <div className="space-y-3">
            {orderHistory.map((order) => (
              <div key={order.id} className="flex justify-between items-center p-3 border rounded-lg">
                <div>
                  <p className="font-medium">Order #{order.id}</p>
                  <p className="text-sm text-gray-500">{order.date}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-700">₹{order.total.toFixed(2)}</p>
                  <p className="text-xs text-gray-500">{order.status}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Saved Addresses */}
      <Card className="rounded-xl">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold flex items-center">
              <MapPin className="h-4 w-4 mr-2" />
              Saved Addresses
            </h3>
            <Button variant="ghost" size="sm" className="h-8 text-xs">
              <Edit className="h-3 w-3 mr-1" />
              Add New
            </Button>
          </div>
          <div className="space-y-3">
            {addresses.map((address) => (
              <div key={address.id} className="p-3 border rounded-lg">
                <div className="flex justify-between">
                  <p className="font-medium">{address.name}</p>
                  <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                    <Edit className="h-3 w-3" />
                  </Button>
                </div>
                <p className="text-sm text-gray-600 mt-1">{address.address}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
