"use client"

import type { ReactNode } from "react"
import { useState } from "react"
import { Home, ShoppingCart, Bell, User, Menu, HelpCircle, Info, X, Globe } from "lucide-react"
import Link from "next/link"
import { usePathname, useSearchParams } from "next/navigation"
import { cn } from "@/lib/utils"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import Image from "next/image"
import LanguageSelector from "@/components/language-selector"
import { useTranslationContext } from "@/components/translation-provider"
import { getTranslation } from "@/lib/translations"

interface AppLayoutProps {
  children: ReactNode
  role: string
}

export default function AppLayout({ children, role }: AppLayoutProps) {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const { language } = useTranslationContext()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const langParam = language ? `&lang=${language}` : ""
  const roleParam = `?role=${role}${langParam}`

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 bg-[url('/farm-background-light.jpg')] bg-cover bg-fixed bg-center">
      {/* Top Bar */}
      <header className="sticky top-0 z-10 bg-white/90 backdrop-blur-sm border-b border-gray-200 shadow-sm">
        <div className="container mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center">
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger asChild>
                <button className="p-2 rounded-full hover:bg-gray-100">
                  <Menu className="h-5 w-5 text-gray-600" />
                </button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[250px] sm:w-[300px]">
                <div className="flex flex-col h-full">
                  <div className="flex items-center justify-between py-4">
                    <div className="flex items-center">
                      <div className="relative w-8 h-8 mr-2">
                        <Image src="/cropzy-logo.png" alt="Cropzy Logo" fill className="object-contain" />
                      </div>
                      <h2 className="text-lg font-bold text-orange-800">Cropzy</h2>
                    </div>
                    <button onClick={() => setIsMenuOpen(false)}>
                      <X className="h-5 w-5 text-gray-500" />
                    </button>
                  </div>
                  <div className="flex-1 py-4">
                    <div className="space-y-1">
                      <Link href={`/about-us${roleParam}`}>
                        <button className="w-full flex items-center px-2 py-2 text-sm rounded-lg hover:bg-gray-100">
                          <Info className="h-4 w-4 mr-3 text-gray-500" />
                          {getTranslation("aboutUs", language)}
                        </button>
                      </Link>
                      <Link href={`/help-center${roleParam}`}>
                        <button className="w-full flex items-center px-2 py-2 text-sm rounded-lg hover:bg-gray-100">
                          <HelpCircle className="h-4 w-4 mr-3 text-gray-500" />
                          {getTranslation("helpCenter", language)}
                        </button>
                      </Link>
                      <div className="w-full flex items-center px-2 py-2 text-sm rounded-lg hover:bg-gray-100">
                        <Globe className="h-4 w-4 mr-3 text-gray-500" />
                        {getTranslation("changeLanguage", language)}
                        <div className="ml-auto">
                          <LanguageSelector />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="py-4 border-t border-gray-200">
                    <Link href="/">
                      <button className="w-full flex items-center px-2 py-2 text-sm text-red-600 rounded-lg hover:bg-red-50">
                        {getTranslation("logout", language)}
                      </button>
                    </Link>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
            <Link href={`/home${roleParam}`}>
              <div className="flex items-center ml-2">
                <div className="relative w-6 h-6 mr-2">
                  <Image src="/cropzy-logo.png" alt="Cropzy Logo" fill className="object-contain" />
                </div>
                <h1 className="text-xl font-bold text-orange-800">Cropzy</h1>
              </div>
            </Link>
          </div>
          <div className="flex items-center">
            {role === "buyer" && (
              <Link href={`/cart${roleParam}`}>
                <button className="p-2 rounded-full hover:bg-gray-100 relative">
                  <ShoppingCart className="h-5 w-5 text-gray-600" />
                  <span className="absolute top-0 right-0 bg-green-600 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                    3
                  </span>
                </button>
              </Link>
            )}
            <Link href={`/notifications${roleParam}`}>
              <button className="p-2 rounded-full hover:bg-gray-100 relative">
                <Bell className="h-5 w-5 text-gray-600" />
                <span className="absolute top-0 right-0 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                  2
                </span>
              </button>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-6">{children}</main>

      {/* Bottom Navigation */}
      <nav className="sticky bottom-0 z-10 bg-white/90 backdrop-blur-sm border-t border-gray-200 shadow-sm">
        <div className="container mx-auto h-16">
          <div className="grid grid-cols-3 h-full">
            <Link href={`/home${roleParam}`}>
              <button
                className={cn(
                  "flex flex-col items-center justify-center w-full h-full",
                  pathname === "/home" ? "text-orange-600" : "text-gray-500",
                )}
              >
                <Home className="h-5 w-5" />
                <span className="text-xs mt-1">{getTranslation("home", language)}</span>
              </button>
            </Link>

            {role === "seller" ? (
              <Link href={`/upload${roleParam}`}>
                <button
                  className={cn(
                    "flex flex-col items-center justify-center w-full h-full",
                    pathname === "/upload" ? "text-orange-600" : "text-gray-500",
                  )}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="17 8 12 3 7 8"></polyline>
                    <line x1="12" y1="3" x2="12" y2="15"></line>
                  </svg>
                  <span className="text-xs mt-1">{getTranslation("upload", language)}</span>
                </button>
              </Link>
            ) : (
              <Link href={`/notifications${roleParam}`}>
                <button
                  className={cn(
                    "flex flex-col items-center justify-center w-full h-full",
                    pathname === "/notifications" ? "text-orange-600" : "text-gray-500",
                  )}
                >
                  <Bell className="h-5 w-5" />
                  <span className="text-xs mt-1">{getTranslation("notifications", language)}</span>
                </button>
              </Link>
            )}

            <Link href={`/profile${roleParam}`}>
              <button
                className={cn(
                  "flex flex-col items-center justify-center w-full h-full",
                  pathname === "/profile" ? "text-orange-600" : "text-gray-500",
                )}
              >
                <User className="h-5 w-5" />
                <span className="text-xs mt-1">{getTranslation("profile", language)}</span>
              </button>
            </Link>
          </div>
        </div>
      </nav>
    </div>
  )
}
