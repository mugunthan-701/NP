"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Brain, MessageCircle, Target, Zap, Languages, BookOpen, GraduationCap, School } from "lucide-react"
import ChatInterface from "./chat-interface"

const tutorFeatures = [
  {
    icon: Brain,
    title: "Personalized Learning",
    titleTamil: "தனிப்பட்ட கற்றல்",
    description: "AI adapts to your learning style and pace for optimal understanding",
  },
  {
    icon: MessageCircle,
    title: "24/7 Support",
    titleTamil: "24/7 ஆதரவு",
    description: "Get instant answers to your questions anytime, anywhere",
  },
  {
    icon: Target,
    title: "Goal Tracking",
    titleTamil: "இலக்கு கண்காணிப்பு",
    description: "Set and achieve learning goals with AI-powered progress tracking",
  },
  {
    icon: Languages,
    title: "Tamil Support",
    titleTamil: "தமிழ் ஆதரவு",
    description: "Learn in Tamil with native language explanations and examples",
  },
]

const grades = [
  { value: "5", label: "5th Grade", tamil: "5ம் வகுப்பு" },
  { value: "6", label: "6th Grade", tamil: "6ம் வகுப்பு" },
  { value: "7", label: "7th Grade", tamil: "7ம் வகுப்பு" },
  { value: "8", label: "8th Grade", tamil: "8ம் வகுப்பு" },
  { value: "9", label: "9th Grade", tamil: "9ம் வகுப்பு" },
  { value: "10", label: "10th Grade", tamil: "10ம் வகுப்பு" },
  { value: "11", label: "11th Grade", tamil: "11ம் வகுப்பு" },
  { value: "12", label: "12th Grade", tamil: "12ம் வகுப்பு" },
]

const boards = [
  { value: "cbse", label: "CBSE", tamil: "சி.பி.எஸ்.இ" },
  { value: "icse", label: "ICSE", tamil: "ஐ.சி.எஸ்.இ" },
  { value: "stateboard", label: "State Board", tamil: "மாநில வாரியம்" },
]

const subjects = [
  { value: "mathematics", label: "Mathematics", tamil: "கணிதம்" },
  { value: "science", label: "Science", tamil: "அறிவியல்" },
  { value: "english", label: "English", tamil: "ஆங்கிலம்" },
  { value: "tamil", label: "Tamil", tamil: "தமிழ்" },
  { value: "social", label: "Social Studies", tamil: "சமூக அறிவியல்" },
  { value: "physics", label: "Physics", tamil: "இயற்பியல்" },
  { value: "chemistry", label: "Chemistry", tamil: "வேதியியல்" },
  { value: "biology", label: "Biology", tamil: "உயிரியல்" },
]

export default function AITutorSection() {
  const [selectedGrade, setSelectedGrade] = useState("")
  const [selectedBoard, setSelectedBoard] = useState("")
  const [selectedSubject, setSelectedSubject] = useState("")
  const [showChatInterface, setShowChatInterface] = useState(false)

  const handleStartLearning = () => {
    if (selectedGrade && selectedBoard && selectedSubject) {
      setShowChatInterface(true)
    }
  }

  return (
    <section className="py-20 px-8 bg-gradient-to-b from-black via-purple-900/20 to-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">🤖 AI Tutor</Badge>
            <h2 className="text-4xl md:text-5xl font-light text-white mb-6">
              Your Personal <span className="instrument italic text-primary">AI Teacher</span>
            </h2>
            <p className="text-white/70 text-lg mb-8 leading-relaxed">
              Meet your AI tutor that understands Tamil culture and learning preferences. Ask questions, get
              personalized explanations, and receive instant feedback tailored to your academic level.
            </p>

            <div className="space-y-4 mb-8">
              {tutorFeatures.map((feature, index) => (
                <div key={index} className="flex items-start gap-4 p-4 rounded-lg bg-black/40 border border-white/10">
                  <div className="p-2 rounded-lg bg-primary/20">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-white font-medium mb-1">{feature.title}</h3>
                    <p className="text-primary/80 text-sm mb-2">{feature.titleTamil}</p>
                    <p className="text-white/60 text-sm">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-4">
              <Button
                className="bg-primary hover:bg-primary/90 text-white"
                onClick={handleStartLearning}
                disabled={!selectedGrade || !selectedBoard || !selectedSubject}
              >
                <Zap className="w-4 h-4 mr-2" />
                Start Learning
              </Button>
              <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 bg-transparent">
                <BookOpen className="w-4 h-4 mr-2" />
                Learn More
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-purple-500/20 rounded-2xl blur-3xl"></div>
            <Card className="relative bg-black/40 border-white/20 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <Brain className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-white">AI Tutor Setup</CardTitle>
                    <p className="text-primary/80 text-sm">செயற்கை நுண்ணறிவு ஆசிரியர் அமைப்பு</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {!showChatInterface ? (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-white text-sm flex items-center gap-2">
                        <GraduationCap className="w-4 h-4" />
                        Select Grade / வகுப்பு தேர்வு
                      </label>
                      <Select value={selectedGrade} onValueChange={setSelectedGrade}>
                        <SelectTrigger className="bg-black/30 border-white/20 text-white">
                          <SelectValue placeholder="Choose your grade" />
                        </SelectTrigger>
                        <SelectContent>
                          {grades.map((grade) => (
                            <SelectItem key={grade.value} value={grade.value}>
                              {grade.label} - {grade.tamil}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-white text-sm flex items-center gap-2">
                        <School className="w-4 h-4" />
                        Select Board / வாரியம் தேர்வு
                      </label>
                      <Select value={selectedBoard} onValueChange={setSelectedBoard}>
                        <SelectTrigger className="bg-black/30 border-white/20 text-white">
                          <SelectValue placeholder="Choose your board" />
                        </SelectTrigger>
                        <SelectContent>
                          {boards.map((board) => (
                            <SelectItem key={board.value} value={board.value}>
                              {board.label} - {board.tamil}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-white text-sm flex items-center gap-2">
                        <BookOpen className="w-4 h-4" />
                        Select Subject / பாடம் தேர்வு
                      </label>
                      <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                        <SelectTrigger className="bg-black/30 border-white/20 text-white">
                          <SelectValue placeholder="Choose your subject" />
                        </SelectTrigger>
                        <SelectContent>
                          {subjects.map((subject) => (
                            <SelectItem key={subject.value} value={subject.value}>
                              {subject.label} - {subject.tamil}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="bg-black/20 p-3 rounded-lg">
                      <div className="flex items-center gap-2 text-white/70 text-xs">
                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                        {selectedGrade && selectedBoard && selectedSubject
                          ? "Ready to start learning!"
                          : "Please select grade, board, and subject"}
                      </div>
                    </div>
                  </div>
                ) : (
                  <ChatInterface
                    grade={selectedGrade}
                    board={selectedBoard}
                    subject={selectedSubject}
                    onBack={() => setShowChatInterface(false)}
                  />
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
