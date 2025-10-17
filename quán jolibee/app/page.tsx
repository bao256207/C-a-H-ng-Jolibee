"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import Hero from "@/components/hero"
import StoreInfo from "@/components/store-info"
import Products from "@/components/products"
import ChatAssistant from "@/components/chat-assistant"
import Footer from "@/components/footer"

export default function Home() {
  const [showChat, setShowChat] = useState(false)

  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <StoreInfo />
      <Products />
      <Footer />

      {/* Chat Assistant Button */}
      <button
        onClick={() => setShowChat(!showChat)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-primary text-primary-foreground rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center text-2xl z-40 hover:scale-110"
        aria-label="Mở trợ lý chat"
      >
        💬
      </button>

      {/* Chat Assistant */}
      {showChat && <ChatAssistant onClose={() => setShowChat(false)} />}
    </main>
  )
}
