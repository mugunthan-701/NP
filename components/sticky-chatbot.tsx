"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { MessageCircle, X, Sparkles } from "lucide-react"
import { useRouter } from "next/navigation"
import RegistrationModal from "./registration-modal"

export default function StickyChatbot() {
  const [isVisible, setIsVisible] = useState(true)
  const [showRegistrationModal, setShowRegistrationModal] = useState(false)
  const router = useRouter()

  const handleChatClick = () => {
    router.push("/chat")
  }

  const handleV0Click = () => {
    setShowRegistrationModal(true)
  }

  if (!isVisible) return null

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
        {/* v0 is amazing button */}
        <Button
          onClick={handleV0Click}
          className="bg-gradient-to-r from-primary/90 to-purple-600/90 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 shadow-lg animate-bounce hover:animate-none transition-all duration-300 hover:scale-105"
        >
          
          <span className="text-white text-sm font-medium">{"Contact us"}</span>
        </Button>

        {/* Main chatbot button */}
        <div className="relative group">
          <Button
            onClick={handleChatClick}
            className="w-16 h-16 rounded-full bg-primary hover:bg-primary/90 text-white shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-110"
          >
            <MessageCircle className="w-6 h-6" />
          </Button>

          {/* Close button */}
          <Button
            onClick={() => setIsVisible(false)}
            variant="ghost"
            size="sm"
            className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-black/60 hover:bg-black/80 text-white border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <X className="w-3 h-3" />
          </Button>
        </div>
      </div>

      <RegistrationModal isOpen={showRegistrationModal} onClose={() => setShowRegistrationModal(false)} />
    </>
  )
}
