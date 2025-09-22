"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Smartphone, Globe, Award, Users, BookOpen, Headphones, Download, Shield } from "lucide-react"

const features = [
  {
    icon: Smartphone,
    title: "Mobile Learning",
    titleTamil: "மொபைல் கற்றல்",
    description: "Learn anywhere, anytime with our mobile-optimized platform",
  },
  {
    icon: Globe,
    title: "Multi-Language",
    titleTamil: "பல மொழி ஆதரவு",
    description: "Content available in Tamil, English, and other regional languages",
  },
  {
    icon: Award,
    title: "Certificates",
    titleTamil: "சான்றிதழ்கள்",
    description: "Earn recognized certificates upon course completion",
  },
  {
    icon: Users,
    title: "Community",
    titleTamil: "சமூகம்",
    description: "Connect with fellow learners and share knowledge",
  },
  {
    icon: BookOpen,
    title: "Rich Content",
    titleTamil: "வளமான உள்ளடக்கம்",
    description: "Interactive lessons, videos, quizzes, and practical exercises",
  },
  {
    icon: Headphones,
    title: "Audio Learning",
    titleTamil: "ஆடியோ கற்றல்",
    description: "Listen to lessons and practice pronunciation",
  },
  {
    icon: Download,
    title: "Offline Access",
    titleTamil: "ஆஃப்லைன் அணுகல்",
    description: "Download content for learning without internet",
  },
  {
    icon: Shield,
    title: "Safe & Secure",
    titleTamil: "பாதுகாப்பான",
    description: "Your data and privacy are protected with advanced security",
  },
]

export default function FeaturesSection() {
  return (
    <section className="py-20 px-8 bg-gradient-to-b from-black via-gray-900/50 to-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">✨ Features</Badge>
          <h2 className="text-4xl md:text-5xl font-light text-white mb-4">
            <span className="instrument italic">Powerful</span> Learning Features
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Everything you need for an exceptional learning experience, designed specifically for Tamil learners.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="bg-black/40 border-white/10 backdrop-blur-sm hover:bg-black/50 transition-all duration-300 group"
            >
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 mx-auto mb-4 rounded-lg bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-white font-medium mb-2">{feature.title}</h3>
                <p className="text-primary/80 text-sm mb-3">{feature.titleTamil}</p>
                <p className="text-white/60 text-sm leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
