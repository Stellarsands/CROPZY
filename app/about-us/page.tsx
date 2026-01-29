"use client"

import AppLayout from "@/components/app-layout"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import { useSearchParams } from "next/navigation"

export default function AboutUsPage() {
  const searchParams = useSearchParams()
  const role = searchParams.get("role") || "buyer"

  return (
    <AppLayout role={role}>
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-orange-800 mb-6">About Cropzy</h1>

        <Card className="rounded-xl mb-6">
          <CardContent className="p-6">
            <div className="flex justify-center mb-6">
              <div className="relative w-32 h-32">
                <Image src="/cropzy-logo.png" alt="Cropzy Logo" fill className="object-contain" />
              </div>
            </div>

            <h2 className="text-xl font-semibold text-center mb-4">Our Mission</h2>
            <p className="text-gray-700 mb-4">
              Cropzy is dedicated to revolutionizing the agricultural supply chain by directly connecting farmers with
              market buyers, eliminating intermediaries and ensuring fair prices for both parties.
            </p>

            <h2 className="text-xl font-semibold mb-4 mt-6">What We Do</h2>
            <p className="text-gray-700 mb-4">
              We provide a platform where farmers can list their bulk produce and connect with buyers from markets
              across the country. Our goal is to create a transparent ecosystem that benefits both farmers and buyers.
            </p>

            <h2 className="text-xl font-semibold mb-4 mt-6">Our Values</h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-700">
              <li>Transparency in pricing and transactions</li>
              <li>Support for local farming communities</li>
              <li>Sustainable agricultural practices</li>
              <li>Fair trade and ethical business</li>
              <li>Technology-driven solutions for traditional problems</li>
            </ul>

            <h2 className="text-xl font-semibold mb-4 mt-6">Contact Us</h2>
            <p className="text-gray-700">
              Email: support@cropzy.com
              <br />
              Phone: +91 1800-123-4567
              <br />
              Address: 123 Agri Tower, Sector 18, Gurugram, Haryana, India
            </p>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  )
}
