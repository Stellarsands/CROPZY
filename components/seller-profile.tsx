import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Edit, DollarSign, CreditCard } from "lucide-react"

// Sample earnings data
const recentSales = [
  {
    id: 1,
    product: "Fresh Tomatoes",
    quantity: "5 kg",
    amount: 12.5,
    date: "Mar 10, 2025",
  },
  {
    id: 2,
    product: "Organic Potatoes",
    quantity: "3 kg",
    amount: 4.5,
    date: "Mar 8, 2025",
  },
  {
    id: 3,
    product: "Farm Fresh Eggs",
    quantity: "2 dozen",
    amount: 7.98,
    date: "Mar 5, 2025",
  },
]

// Sample bank account data
const bankAccount = {
  name: "John Doe",
  bankName: "National Bank",
  accountNumber: "XXXX-XXXX-XXXX-1234",
  ifscCode: "NATL0001234",
}

export default function SellerProfile() {
  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="flex items-center">
        <Avatar className="h-16 w-16 mr-4">
          <AvatarImage src="/placeholder.svg?height=64&width=64" alt="User" />
          <AvatarFallback>JD</AvatarFallback>
        </Avatar>
        <div>
          <h2 className="text-xl font-bold">John's Farm</h2>
          <p className="text-gray-500">john.doe@example.com</p>
        </div>
        <Button variant="ghost" size="icon" className="ml-auto">
          <Edit className="h-4 w-4" />
        </Button>
      </div>

      {/* Earnings Summary */}
      <Card className="rounded-xl bg-green-50">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold flex items-center">
              <DollarSign className="h-4 w-4 mr-2 text-green-600" />
              Earnings Summary
            </h3>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="text-center p-3 bg-white rounded-lg">
              <p className="text-sm text-gray-500">Total Earnings</p>
              <p className="text-xl font-bold text-green-700">₹1,25,000</p>
            </div>
            <div className="text-center p-3 bg-white rounded-lg">
              <p className="text-sm text-gray-500">Products Sold</p>
              <p className="text-xl font-bold text-green-700">24</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Sales */}
      <Card className="rounded-xl">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Recent Sales</h3>
          </div>
          <div className="space-y-3">
            {recentSales.map((sale) => (
              <div key={sale.id} className="flex justify-between items-center p-3 border rounded-lg">
                <div>
                  <p className="font-medium">{sale.product}</p>
                  <p className="text-sm text-gray-500">
                    {sale.quantity} • {sale.date}
                  </p>
                </div>
                <p className="font-bold text-green-700">₹{sale.amount.toFixed(2)}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Bank Account Details */}
      <Card className="rounded-xl">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold flex items-center">
              <CreditCard className="h-4 w-4 mr-2" />
              Bank Account Details
            </h3>
            <Button variant="ghost" size="sm" className="h-8 text-xs">
              <Edit className="h-3 w-3 mr-1" />
              Edit
            </Button>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">Account Holder</span>
              <span>{bankAccount.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Bank Name</span>
              <span>{bankAccount.bankName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Account Number</span>
              <span>{bankAccount.accountNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">IFSC Code</span>
              <span>{bankAccount.ifscCode}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
