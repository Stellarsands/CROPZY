"use client"

import AppLayout from "@/components/app-layout"
import { Card, CardContent } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search } from "lucide-react"
import { useState } from "react"
import { useSearchParams } from "next/navigation"

// Sample FAQ data
const buyerFaqs = [
  {
    question: "How do I contact a farmer?",
    answer:
      "You can find the farmer's contact information on the product detail page. Click on a product to view details, and you'll see the farmer's name, phone number, and location.",
  },
  {
    question: "Is there a minimum order quantity?",
    answer:
      "Minimum order quantities vary by product and farmer. The available quantity is listed on each product page.",
  },
  {
    question: "How do I arrange pickup of products?",
    answer:
      "After placing an order, you'll need to contact the farmer directly to arrange pickup details. Their contact information is provided in the order confirmation.",
  },
  {
    question: "What payment methods are accepted?",
    answer: "We accept credit/debit cards, UPI, and net banking for all transactions on the platform.",
  },
  {
    question: "Can I cancel my order?",
    answer:
      "Orders can be cancelled within 24 hours of placement. Please contact the farmer and our support team to process the cancellation.",
  },
]

const sellerFaqs = [
  {
    question: "How do I list my products?",
    answer:
      "Go to the Upload page from the bottom navigation bar. Fill in the product details including name, description, price, quantity, and upload an image.",
  },
  {
    question: "What products can I sell on Cropzy?",
    answer:
      "You can sell bulk agricultural products such as grains, vegetables, and fruits. Products should be suitable for wholesale to market buyers, not individual consumers.",
  },
  {
    question: "How do I know when a buyer is interested?",
    answer:
      "You'll receive notifications when buyers add your products to their cart or place an order. The notification will include estimated purchase timelines.",
  },
  {
    question: "When and how do I get paid?",
    answer:
      "Payment is processed immediately when a buyer completes their purchase. The amount will be transferred to your registered bank account within 2-3 business days.",
  },
  {
    question: "How do I update my product information?",
    answer:
      "You can edit your product listings from your profile page. Select the product you want to update and click the edit button.",
  },
]

export default function HelpCenterPage() {
  const searchParams = useSearchParams()
  const role = searchParams.get("role") || "buyer"

  const [searchQuery, setSearchQuery] = useState("")

  const faqs = role === "buyer" ? buyerFaqs : sellerFaqs

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <AppLayout role={role}>
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-orange-800 mb-6">Help Center</h1>

        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <Input
            type="text"
            placeholder="Search for help..."
            className="pl-10 rounded-xl"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <Card className="rounded-xl mb-6">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold mb-4">Frequently Asked Questions</h2>

            <Accordion type="single" collapsible className="w-full">
              {filteredFaqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left font-medium">{faq.question}</AccordionTrigger>
                  <AccordionContent className="text-gray-700">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            {filteredFaqs.length === 0 && (
              <div className="text-center py-4">
                <p className="text-gray-500">No results found for "{searchQuery}"</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="rounded-xl">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold mb-4">Contact Support</h2>
            <p className="text-gray-700 mb-4">
              Couldn't find what you're looking for? Our support team is here to help.
            </p>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <Input type="email" placeholder="Your email address" className="rounded-lg" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea
                  className="w-full min-h-[100px] rounded-lg border border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                  placeholder="Describe your issue or question"
                ></textarea>
              </div>

              {/* Updated button color from green to warm orange */}
              <Button className="w-full bg-orange-600 hover:bg-orange-700 rounded-xl h-12">Submit Request</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}
