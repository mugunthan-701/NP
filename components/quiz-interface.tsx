"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, XCircle, Brain, Target } from "lucide-react"
import { evaluateAnswer, generateQuizSummary } from "@/lib/gemini-service"

interface Question {
  id: number
  question: string
  options: string[]
  correctAnswer: string
  subject: string
  grade: string
  board: string
}

interface QuizResult {
  question: string
  selectedAnswer: string
  correctAnswer: string
  isCorrect: boolean
  feedback?: any
}

interface QuizInterfaceProps {
  grade: string
  board: string
  subject: string
  onBack: () => void
}

// Sample questions - in a real app, these would come from an API
const sampleQuestions: Question[] = [
  {
    id: 1,
    question: "What is the square root of 64?",
    options: ["6", "7", "8", "9"],
    correctAnswer: "8",
    subject: "mathematics",
    grade: "8",
    board: "cbse",
  },
  {
    id: 2,
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    correctAnswer: "Mars",
    subject: "science",
    grade: "6",
    board: "cbse",
  },
]

export default function QuizInterface({ grade, board, subject, onBack }: QuizInterfaceProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState("")
  const [quizResults, setQuizResults] = useState<QuizResult[]>([])
  const [showFeedback, setShowFeedback] = useState(false)
  const [currentFeedback, setCurrentFeedback] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [quizCompleted, setQuizCompleted] = useState(false)
  const [quizSummary, setQuizSummary] = useState<any>(null)

  const questions = sampleQuestions
    .filter((q) => q.subject === subject && q.grade === grade && q.board === board)
    .slice(0, 5) // Limit to 5 questions

  const handleAnswerSelect = (answer: string) => {
    setSelectedAnswer(answer)
  }

  const handleSubmitAnswer = async () => {
    if (!selectedAnswer) return

    setIsLoading(true)
    const question = questions[currentQuestion]
    const isCorrect = selectedAnswer === question.correctAnswer

    try {
      const feedback = await evaluateAnswer(question.question, question.options, question.correctAnswer, selectedAnswer)

      setCurrentFeedback(feedback)
      setShowFeedback(true)

      const result: QuizResult = {
        question: question.question,
        selectedAnswer,
        correctAnswer: question.correctAnswer,
        isCorrect,
        feedback,
      }

      setQuizResults((prev) => [...prev, result])
    } catch (error) {
      console.error("Error evaluating answer:", error)
      // Fallback feedback
      setCurrentFeedback({
        verdict: isCorrect ? "correct" : "incorrect",
        explanation: isCorrect ? "Correct answer!" : "Incorrect answer.",
        shortNotes: ["Review the concept"],
      })
      setShowFeedback(true)
    }

    setIsLoading(false)
  }

  const handleNextQuestion = async () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1)
      setSelectedAnswer("")
      setShowFeedback(false)
      setCurrentFeedback(null)
    } else {
      // Quiz completed
      setQuizCompleted(true)

      // Generate quiz summary
      try {
        const summary = await generateQuizSummary(quizResults, questions.length)
        setQuizSummary(summary)
      } catch (error) {
        console.error("Error generating summary:", error)
      }
    }
  }

  if (questions.length === 0) {
    return (
      <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
        <CardContent className="p-8 text-center">
          <p className="text-white mb-4">No questions available for this combination.</p>
          <Button
            onClick={onBack}
            variant="outline"
            className="border-white/30 text-white hover:bg-white/10 bg-transparent"
          >
            Go Back
          </Button>
        </CardContent>
      </Card>
    )
  }

  if (quizCompleted) {
    const correctAnswers = quizResults.filter((r) => r.isCorrect).length
    const scorePercentage = Math.round((correctAnswers / questions.length) * 100)

    return (
      <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Target className="w-5 h-5" />
            Quiz Complete!
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">{scorePercentage}%</div>
            <p className="text-white/70">
              {correctAnswers} out of {questions.length} correct
            </p>
          </div>

          {quizSummary && (
            <div className="space-y-4">
              <div className="bg-primary/10 p-4 rounded-lg">
                <p className="text-white text-sm">{quizSummary.overallFeedback}</p>
              </div>

              {quizSummary.strengths && quizSummary.strengths.length > 0 && (
                <div>
                  <h4 className="text-white font-medium mb-2">Strengths:</h4>
                  <div className="flex flex-wrap gap-2">
                    {quizSummary.strengths.map((strength: string, index: number) => (
                      <Badge key={index} className="bg-green-500/20 text-green-300">
                        {strength}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {quizSummary.studyRecommendations && (
                <div>
                  <h4 className="text-white font-medium mb-2">Study Recommendations:</h4>
                  <ul className="text-white/70 text-sm space-y-1">
                    {quizSummary.studyRecommendations.map((rec: string, index: number) => (
                      <li key={index}>• {rec}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          <div className="flex gap-4">
            <Button onClick={onBack} className="bg-primary hover:bg-primary/90 text-white">
              Try Another Quiz
            </Button>
            <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 bg-transparent">
              View Detailed Results
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  const question = questions[currentQuestion]
  const progress = ((currentQuestion + 1) / questions.length) * 100

  return (
    <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
      <CardHeader>
        <div className="flex items-center justify-between mb-4">
          <CardTitle className="text-white flex items-center gap-2">
            <Brain className="w-5 h-5" />
            Question {currentQuestion + 1} of {questions.length}
          </CardTitle>
          <Badge className="bg-primary/20 text-primary">{subject.charAt(0).toUpperCase() + subject.slice(1)}</Badge>
        </div>
        <Progress value={progress} className="h-2" />
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="text-white text-lg mb-4">{question.question}</h3>

          <div className="space-y-3">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(option)}
                disabled={showFeedback}
                className={`w-full p-4 text-left rounded-lg border transition-all ${
                  selectedAnswer === option
                    ? "bg-primary/20 border-primary text-white"
                    : "bg-white/5 border-white/20 text-white/80 hover:bg-white/10"
                } ${showFeedback ? "cursor-not-allowed" : "cursor-pointer"}`}
              >
                <span className="font-medium mr-3">{String.fromCharCode(65 + index)}.</span>
                {option}
              </button>
            ))}
          </div>
        </div>

        {showFeedback && currentFeedback && (
          <div
            className={`p-4 rounded-lg border-l-4 ${
              currentFeedback.verdict === "correct"
                ? "bg-green-500/10 border-green-500"
                : "bg-red-500/10 border-red-500"
            }`}
          >
            <div className="flex items-center gap-2 mb-2">
              {currentFeedback.verdict === "correct" ? (
                <CheckCircle className="w-5 h-5 text-green-400" />
              ) : (
                <XCircle className="w-5 h-5 text-red-400" />
              )}
              <span className="text-white font-medium">
                {currentFeedback.verdict === "correct" ? "Correct!" : "Incorrect"}
              </span>
            </div>
            <p className="text-white/80 text-sm mb-3">{currentFeedback.explanation}</p>

            {currentFeedback.shortNotes && (
              <div>
                <p className="text-white/60 text-xs mb-2">Key Points:</p>
                <div className="flex flex-wrap gap-1">
                  {currentFeedback.shortNotes.map((note: string, index: number) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {note}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        <div className="flex gap-4">
          {!showFeedback ? (
            <Button
              onClick={handleSubmitAnswer}
              disabled={!selectedAnswer || isLoading}
              className="bg-primary hover:bg-primary/90 text-white"
            >
              {isLoading ? "Evaluating..." : "Submit Answer"}
            </Button>
          ) : (
            <Button onClick={handleNextQuestion} className="bg-primary hover:bg-primary/90 text-white">
              {currentQuestion < questions.length - 1 ? "Next Question" : "Complete Quiz"}
            </Button>
          )}

          <Button
            onClick={onBack}
            variant="outline"
            className="border-white/30 text-white hover:bg-white/10 bg-transparent"
          >
            Exit Quiz
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
