"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, BookOpen, GraduationCap, School, Target } from "lucide-react"
import { useRouter } from "next/navigation"
import AdaptiveQuizInterface from "@/components/adaptive-quiz-interface"

const grades = [
  { value: "5", label: "5th Grade" },
  { value: "6", label: "6th Grade" },
  { value: "7", label: "7th Grade" },
  { value: "8", label: "8th Grade" },
  { value: "9", label: "9th Grade" },
  { value: "10", label: "10th Grade" },
  { value: "11", label: "11th Grade" },
  { value: "12", label: "12th Grade" },
]

const boards = [
  { value: "cbse", label: "CBSE" },
  { value: "icse", label: "ICSE" },
  { value: "stateboard", label: "State Board" },
]

const subjects = [
  { value: "mathematics", label: "Mathematics" },
  { value: "science", label: "Science" },
  { value: "english", label: "English" },
  { value: "social", label: "Social Studies" },
  { value: "physics", label: "Physics" },
  { value: "chemistry", label: "Chemistry" },
  { value: "biology", label: "Biology" },
]

export default function QuizPage() {
  const router = useRouter()
  const [selectedGrade, setSelectedGrade] = useState("")
  const [selectedBoard, setSelectedBoard] = useState("")
  const [selectedSubject, setSelectedSubject] = useState("")
  const [showQuizInterface, setShowQuizInterface] = useState(false)

  const handleStartQuiz = () => {
    if (selectedGrade && selectedBoard && selectedSubject) {
      setShowQuizInterface(true)
    }
  }

  const handleBack = () => {
    if (showQuizInterface) {
      setShowQuizInterface(false)
    } else {
      router.push("/")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-purple-900/20 to-black">
      <div className="max-w-4xl mx-auto p-8">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" onClick={handleBack} className="text-white hover:bg-white/10">
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </Button>
          <div>
            <h1 className="text-3xl font-light text-white">Adaptive Quiz System</h1>
            <p className="text-white/70">Test your knowledge with AI-powered adaptive questions</p>
          </div>
        </div>

        {!showQuizInterface ? (
          <Card className="bg-black/40 border-white/20 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-white text-xl">Setup Your Quiz Preferences</CardTitle>
                  <p className="text-primary/80 text-sm">
                    Choose your grade, board, and subject for personalized questions
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-white text-sm flex items-center gap-2">
                    <GraduationCap className="w-4 h-4" />
                    Select Grade
                  </label>
                  <Select value={selectedGrade} onValueChange={setSelectedGrade}>
                    <SelectTrigger className="bg-black/30 border-white/20 text-white">
                      <SelectValue placeholder="Choose your grade" />
                    </SelectTrigger>
                    <SelectContent>
                      {grades.map((grade) => (
                        <SelectItem key={grade.value} value={grade.value}>
                          {grade.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-white text-sm flex items-center gap-2">
                    <School className="w-4 h-4" />
                    Select Board
                  </label>
                  <Select value={selectedBoard} onValueChange={setSelectedBoard}>
                    <SelectTrigger className="bg-black/30 border-white/20 text-white">
                      <SelectValue placeholder="Choose your board" />
                    </SelectTrigger>
                    <SelectContent>
                      {boards.map((board) => (
                        <SelectItem key={board.value} value={board.value}>
                          {board.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-white text-sm flex items-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    Select Subject
                  </label>
                  <Select value={selectedSubject} onValueChange={setSelectedSubject}>
                    <SelectTrigger className="bg-black/30 border-white/20 text-white">
                      <SelectValue placeholder="Choose your subject" />
                    </SelectTrigger>
                    <SelectContent>
                      {subjects.map((subject) => (
                        <SelectItem key={subject.value} value={subject.value}>
                          {subject.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="bg-black/20 p-4 rounded-lg">
                <h4 className="text-white font-medium mb-2">How Adaptive Quiz Works:</h4>
                <ul className="text-white/70 text-sm space-y-1">
                  <li>• Questions adapt to your performance in real-time</li>
                  <li>• Correct answers increase difficulty level</li>
                  <li>• Wrong answers decrease difficulty to help you learn</li>
                  <li>• Each question includes interesting facts and explanations</li>
                  <li>• Get personalized study recommendations at the end</li>
                </ul>
              </div>

              <div className="bg-black/20 p-4 rounded-lg">
                <div className="flex items-center gap-2 text-white/70 text-sm">
                  <div
                    className={`w-2 h-2 rounded-full ${selectedGrade && selectedBoard && selectedSubject ? "bg-green-400 animate-pulse" : "bg-yellow-400"}`}
                  ></div>
                  {selectedGrade && selectedBoard && selectedSubject
                    ? "Ready to start your adaptive quiz! Click below to begin."
                    : "Please select grade, board, and subject to continue"}
                </div>
              </div>

              <Button
                onClick={handleStartQuiz}
                disabled={!selectedGrade || !selectedBoard || !selectedSubject}
                className="w-full bg-primary hover:bg-primary/90 text-white py-3"
              >
                <Target className="w-5 h-5 mr-2" />
                Start Adaptive Quiz
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="h-[80vh]">
            <AdaptiveQuizInterface
              grade={selectedGrade}
              board={selectedBoard}
              subject={selectedSubject}
              onBack={handleBack}
            />
          </div>
        )}
      </div>
    </div>
  )
}
