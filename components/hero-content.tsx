"use client"

import { useRouter } from "next/navigation"

export default function HeroContent() {
  const router = useRouter()

  const handleStartLearning = () => {
    router.push("/chat")
  }

  const handleStartQuiz = () => {
    router.push("/quiz")
  }

  return (
    <main className="absolute bottom-8 left-8 z-20 max-w-lg">
      <div className="text-left">
        <div
          className="inline-flex items-center px-3 py-1 rounded-full bg-black/30 backdrop-blur-sm mb-4 relative border border-white/10"
          style={{
            filter: "url(#glass-effect)",
          }}
        >
          <div className="absolute top-0 left-1 right-1 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent rounded-full" />
          <span className="text-white text-xs font-light relative z-10">🤖 Free AI-Powered Education</span>
        </div>

        <h1 className="text-5xl md:text-6xl md:leading-16 tracking-tight font-light text-white mb-4">
          <span className="font-medium italic instrument">Learn</span> with AI
          <br />
          <span className="font-light tracking-tight text-white">Adaptive Learning</span>
        </h1>

        <p className="text-xs font-light text-white/70 mb-4 leading-relaxed">
          Experience personalized learning with our AI tutor. Free courses with adaptive difficulty, interactive
          lessons, and comprehensive quiz system that responds to your learning style.
        </p>

        <div className="flex items-center gap-4 flex-wrap">
          <button
            onClick={handleStartLearning}
            className="px-8 py-3 rounded-full bg-transparent border border-white/30 text-white font-normal text-xs transition-all duration-200 hover:bg-white/10 hover:border-white/50 cursor-pointer"
          >
            Start AI Chat
          </button>
          <button
            onClick={handleStartQuiz}
            className="px-8 py-3 rounded-full bg-white text-black font-normal text-xs transition-all duration-200 hover:bg-white/90 cursor-pointer"
          >
            Take Adaptive Quiz
          </button>
        </div>
      </div>
    </main>
  )
}
