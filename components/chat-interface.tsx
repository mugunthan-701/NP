"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Send, ArrowLeft, Bot, User, Loader2, Maximize2, Minimize2 } from "lucide-react"
import { askQuestion } from "@/lib/gemini-service"

interface Message {
  id: string
  type: "user" | "ai"
  content: string
  timestamp: Date
}

interface ChatInterfaceProps {
  grade: string
  board: string
  subject: string
  language?: string
  onBack: () => void
}

const formatMessage = (content: string) => {
  // Replace **text** with bold formatting
  let formatted = content.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")

  // Replace *text* with italic formatting
  formatted = formatted.replace(/\*(.*?)\*/g, "<em>$1</em>")

  // Replace numbered lists
  formatted = formatted.replace(/^\d+\.\s/gm, "• ")

  // Replace bullet points with proper bullets
  formatted = formatted.replace(/^-\s/gm, "• ")

  // Add line breaks for better readability
  formatted = formatted.replace(/\n\n/g, "<br><br>")
  formatted = formatted.replace(/\n/g, "<br>")

  return formatted
}

export default function ChatInterface({ grade, board, subject, language = "english", onBack }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "ai",
      content:
        language === "hindi"
          ? `नमस्ते! मैं आपका कक्षा ${grade} ${subject} (${board.toUpperCase()}) AI शिक्षक हूं। अपने विषय के बारे में कोई भी प्रश्न पूछें और मैं आपको अवधारणाओं को बेहतर समझने में मदद करूंगा।`
          : `Hello! I'm your AI tutor for Grade ${grade} ${subject} (${board.toUpperCase()}). Ask me any questions about your subject and I'll help you understand the concepts better.`,
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const scrollAreaRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
      const scrollContainer = scrollAreaRef.current.querySelector("[data-radix-scroll-area-viewport]")
      if (scrollContainer) {
        scrollContainer.scrollTop = scrollContainer.scrollHeight
      }
    }
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (isFullscreen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }

    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isFullscreen])

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: inputValue,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsLoading(true)

    try {
      const response = await askQuestion(inputValue, grade, board, subject, language)

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "ai",
        content: response,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, aiMessage])
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "ai",
        content:
          language === "hindi"
            ? "क्षमा करें, आपके प्रश्न को संसाधित करते समय एक त्रुटि हुई। कृपया पुनः प्रयास करें।"
            : "I'm sorry, I encountered an error while processing your question. Please try again.",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen)
  }

  const placeholderText =
    language === "hindi" ? "अपने विषय के बारे में कुछ भी पूछें..." : "Ask me anything about your subject..."

  const helpText =
    language === "hindi"
      ? "अंग्रेजी या हिंदी में प्रश्न पूछें • भेजने के लिए Enter दबाएं"
      : "Ask questions in English or Hindi • Press Enter to send"

  if (isFullscreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-lg transition-all duration-500 ease-in-out">
        {/* Fullscreen Chat Container */}
        <div className="w-full max-w-5xl h-[90vh] flex flex-col bg-black/40 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in-0 zoom-in-95 duration-500">
          {/* Header */}
          <div className="flex items-center gap-3 p-6 bg-black/60 border-b border-white/20 flex-shrink-0">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="text-white hover:bg-white/10 p-2 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="flex-1">
              <h3 className="text-white font-bold text-xl">AI Tutor Chat</h3>
              <p className="text-blue-300 text-base font-medium">
                Grade {grade} • {subject} • {board.toUpperCase()} • {language}
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleFullscreen}
              className="text-white hover:bg-white/10 p-2 transition-colors"
            >
              <Minimize2 className="w-5 h-5" />
            </Button>
          </div>

          {/* Messages */}
          <ScrollArea ref={scrollAreaRef} className="flex-1 min-h-0">
            <div className="p-8 space-y-8">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-6 ${message.type === "user" ? "justify-end" : "justify-start"}`}
                >
                  {message.type === "ai" && (
                    <div className="w-12 h-12 rounded-full bg-blue-500/20 border border-blue-400/30 flex items-center justify-center flex-shrink-0 mt-1">
                      <Bot className="w-6 h-6 text-blue-400" />
                    </div>
                  )}

                  <div
                    className={`max-w-[75%] p-6 rounded-2xl shadow-xl transition-all duration-300 hover:shadow-2xl ${
                      message.type === "user"
                        ? /* Changed user message color from emerald to blue */ "bg-blue-600/90 text-white ml-auto backdrop-blur-sm"
                        : "bg-black/60 text-white border border-white/20 backdrop-blur-sm"
                    }`}
                  >
                    <div className="prose prose-invert max-w-none">
                      <div
                        className="text-base leading-relaxed font-medium mb-0 break-words"
                        dangerouslySetInnerHTML={{ __html: formatMessage(message.content) }}
                      />
                    </div>
                    <p className="text-xs opacity-60 mt-4 text-right">
                      {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </p>
                  </div>

                  {message.type === "user" && (
                    <div className="w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center flex-shrink-0 mt-1">
                      <User className="w-6 h-6 text-white" />
                    </div>
                  )}
                </div>
              ))}

              {/* Loading indicator */}
              {isLoading && (
                <div className="flex gap-6 justify-start">
                  <div className="w-12 h-12 rounded-full bg-blue-500/20 border border-blue-400/30 flex items-center justify-center flex-shrink-0 mt-1">
                    <Bot className="w-6 h-6 text-blue-400" />
                  </div>
                  <div className="bg-black/60 text-white border border-white/20 backdrop-blur-sm p-6 rounded-2xl shadow-xl">
                    <div className="flex items-center gap-4">
                      <Loader2 className="w-6 h-6 animate-spin text-blue-400" />
                      <span className="text-base font-medium">
                        {language === "hindi" ? "AI सोच रहा है..." : "AI is thinking..."}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          {/* Input */}
          <div className="p-6 bg-black/60 border-t border-white/20 flex-shrink-0">
            <div className="flex gap-4">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={placeholderText}
                className="bg-black/40 border-white/20 text-white placeholder:text-white/50 h-14 px-6 text-base font-medium focus:border-blue-400/50 focus:ring-blue-400/20 transition-all"
                disabled={isLoading}
              />
              <Button
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isLoading}
                className="bg-blue-600 hover:bg-blue-500 text-white h-14 px-8 font-medium shadow-lg transition-all"
              >
                <Send className="w-6 h-6" />
              </Button>
            </div>
            <p className="text-white/50 text-sm mt-4 text-center font-medium">
              {helpText} • Press minimize to exit fullscreen
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="h-[600px] flex flex-col bg-black/30 backdrop-blur-sm border border-white/20 rounded-xl overflow-hidden transition-all duration-300 hover:bg-black/40">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 bg-black/50 border-b border-white/20 flex-shrink-0">
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          className="text-white hover:bg-white/10 p-2 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div className="flex-1">
          <h3 className="text-white font-semibold text-lg">AI Tutor Chat</h3>
          <p className="text-blue-300 text-sm font-medium">
            Grade {grade} • {subject} • {board.toUpperCase()} • {language}
          </p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={toggleFullscreen}
          className="text-white hover:bg-white/10 p-2 transition-colors"
        >
          <Maximize2 className="w-4 h-4" />
        </Button>
      </div>

      {/* Messages */}
      <ScrollArea ref={scrollAreaRef} className="flex-1 min-h-0">
        <div className="p-6 space-y-6">
          {messages.map((message) => (
            <div key={message.id} className={`flex gap-4 ${message.type === "user" ? "justify-end" : "justify-start"}`}>
              {message.type === "ai" && (
                <div className="w-10 h-10 rounded-full bg-blue-500/20 border border-blue-400/30 flex items-center justify-center flex-shrink-0 mt-1">
                  <Bot className="w-5 h-5 text-blue-400" />
                </div>
              )}

              <div
                className={`max-w-[85%] p-4 rounded-2xl shadow-lg transition-all duration-200 hover:shadow-xl ${
                  message.type === "user"
                    ? /* Changed user message background from emerald to blue */ "bg-blue-600 text-white ml-auto"
                    : "bg-black/60 text-white border border-white/20 backdrop-blur-sm"
                }`}
              >
                <div className="prose prose-invert max-w-none">
                  <div
                    className="text-sm leading-relaxed font-medium mb-0 break-words"
                    dangerouslySetInnerHTML={{ __html: formatMessage(message.content) }}
                  />
                </div>
                <p className="text-xs opacity-50 mt-3 text-right">
                  {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>

              {message.type === "user" && (
                <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <User className="w-5 h-5 text-white" />
                </div>
              )}
            </div>
          ))}

          {/* Loading indicator */}
          {isLoading && (
            <div className="flex gap-4 justify-start">
              <div className="w-10 h-10 rounded-full bg-blue-500/20 border border-blue-400/30 flex items-center justify-center flex-shrink-0 mt-1">
                <Bot className="w-5 h-5 text-blue-400" />
              </div>
              <div className="bg-black/60 text-white border border-white/20 backdrop-blur-sm p-4 rounded-2xl shadow-lg">
                <div className="flex items-center gap-3">
                  <Loader2 className="w-5 h-5 animate-spin text-blue-400" />
                  <span className="text-sm font-medium">
                    {language === "hindi" ? "AI सोच रहा है..." : "AI is thinking..."}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Input */}
      <div className="p-4 bg-black/50 border-t border-white/20 flex-shrink-0">
        <div className="flex gap-3">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder={placeholderText}
            className="bg-black/40 border-white/20 text-white placeholder:text-white/50 h-12 px-4 text-sm font-medium focus:border-blue-400/50 focus:ring-blue-400/20 transition-all"
            disabled={isLoading}
          />
          <Button
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isLoading}
            className="bg-blue-600 hover:bg-blue-500 text-white h-12 px-6 font-medium shadow-lg transition-all"
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
        <p className="text-white/40 text-xs mt-3 text-center font-medium">{helpText} • Press maximize for fullscreen</p>
      </div>
    </div>
  )
}
