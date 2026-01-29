"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import AppLayout from "@/components/app-layout"
import { useSearchParams } from "next/navigation"
import { Bell, CheckCircle, AlertCircle, Clock } from "lucide-react"

// Sample notifications for buyer
const buyerNotifications = [
  {
    id: 1,
    title: "Order Confirmed",
    message: "Your order #FC12345 has been confirmed. Contact the seller to arrange pickup.",
    time: "2 hours ago",
    type: "success",
    isRead: false,
  },
  {
    id: 2,
    title: "Price Drop Alert",
    message: "Price of Premium Rice has dropped by ₹200 per quintal.",
    time: "1 day ago",
    type: "info",
    isRead: false,
  },
  {
    id: 3,
    title: "New Product Available",
    message: "Ramesh Farms has listed new Organic Wheat in your area.",
    time: "2 days ago",
    type: "info",
    isRead: true,
  },
  {
    id: 4,
    title: "Payment Successful",
    message: "Payment of ₹14,970 for order #FC12344 was successful.",
    time: "5 days ago",
    type: "success",
    isRead: true,
  },
]

// Sample notifications for seller
const sellerNotifications = [
  {
    id: 1,
    title: "New Order Received",
    message: "Buyer 'Market Fresh' has placed an order for Premium Rice (2 quintals).",
    time: "1 hour ago",
    type: "success",
    isRead: false,
  },
  {
    id: 2,
    title: "Purchase Intent",
    message: "Buyer 'Grocery Hub' has added your Organic Potatoes to cart. Expected purchase: 1-2 days.",
    time: "5 hours ago",
    type: "info",
    isRead: false,
  },
  {
    id: 3,
    title: "Product Almost Sold Out",
    message: "Your Premium Rice is running low (only 5 quintals left). Consider restocking.",
    time: "1 day ago",
    type: "warning",
    isRead: true,
  },
  {
    id: 4,
    title: "Payment Received",
    message: "Payment of ₹7,000 received for order #FC12342.",
    time: "3 days ago",
    type: "success",
    isRead: true,
  },
]

export default function NotificationsPage() {
  const searchParams = useSearchParams()
  const role = searchParams.get("role") || "buyer"

  const notifications = role === "buyer" ? buyerNotifications : sellerNotifications

  const getIcon = (type: string) => {
    switch (type) {
      case "success":
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case "warning":
        return <AlertCircle className="h-5 w-5 text-amber-500" />
      case "info":
        return <Bell className="h-5 w-5 text-blue-500" />
      default:
        return <Bell className="h-5 w-5 text-gray-500" />
    }
  }

  return (
    <AppLayout role={role}>
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-green-800 mb-6">Notifications</h1>

        <div className="space-y-4">
          {notifications.map((notification) => (
            <Card
              key={notification.id}
              className={`rounded-xl overflow-hidden ${notification.isRead ? "bg-white" : "bg-green-50"}`}
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="mt-1">{getIcon(notification.type)}</div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h3 className="font-medium text-base">{notification.title}</h3>
                      {!notification.isRead && (
                        <Badge variant="success" className="text-xs">
                          New
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                    <p className="text-xs text-gray-400 mt-2 flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      {notification.time}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {notifications.length === 0 && (
          <div className="text-center py-12">
            <Bell className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No notifications yet</p>
          </div>
        )}
      </div>
    </AppLayout>
  )
}
