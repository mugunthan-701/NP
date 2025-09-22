"use client"

import Header from "@/components/header"
import HeroContent from "@/components/hero-content"
import PulsingCircle from "@/components/pulsing-circle"
import ShaderBackground from "@/components/shader-background"
import CoursesSection from "@/components/courses-section"
import PersonalizedTeacherSection from "@/components/personalized-teacher-section"
import FeaturesSection from "@/components/features-section"
import RegistrationSection from "@/components/registration-section"
import StickyChatbot from "@/components/sticky-chatbot"

export default function ShaderShowcase() {
  return (
    <div className="min-h-screen">
      <ShaderBackground>
        <Header />
        <HeroContent />
        <PulsingCircle />
      </ShaderBackground>

      <CoursesSection />
      <PersonalizedTeacherSection />
      <FeaturesSection />
      <RegistrationSection />

      <StickyChatbot />
    </div>
  )
}
