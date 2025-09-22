"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, XCircle, Brain, Target, ArrowLeft, Lightbulb, TrendingUp, TrendingDown } from "lucide-react"
import { generateAdaptiveQuestion, evaluateQuizAnswer, generateQuizSummaryWithNotes } from "@/lib/gemini-service"

interface Question {
  id: number
  question: string
  options: string[]
  correctAnswer: string
  difficulty: number
  topic: string
}

interface QuizResult {
  question: string
  selectedAnswer: string
  correctAnswer: string
  isCorrect: boolean
  difficulty: number
  topic: string
  feedback?: any
}

interface AdaptiveQuizInterfaceProps {
  grade: string
  board: string
  subject: string
  onBack: () => void
}

export default function AdaptiveQuizInterface({ grade, board, subject, onBack }: AdaptiveQuizInterfaceProps) {
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null)
  const [selectedAnswer, setSelectedAnswer] = useState("")
  const [quizResults, setQuizResults] = useState<QuizResult[]>([])
  const [showFeedback, setShowFeedback] = useState(false)
  const [currentFeedback, setCurrentFeedback] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [quizCompleted, setQuizCompleted] = useState(false)
  const [quizSummary, setQuizSummary] = useState<any>(null)
  const [questionCount, setQuestionCount] = useState(0)
  const [difficultyLevel, setDifficultyLevel] = useState(3) // Start at medium difficulty (1-5 scale)
  const [isGeneratingQuestion, setIsGeneratingQuestion] = useState(false)

  const maxQuestions = 10

  // Generate first question on component mount
  useEffect(() => {
    generateNextQuestion()
  }, [])

  const generateNextQuestion = async () => {
    setIsGeneratingQuestion(true)
    try {
      const question = await generateAdaptiveQuestion(grade, board, subject, difficultyLevel)
      setCurrentQuestion(question)
    } catch (error) {
      console.error("Error generating question:", error)
      // Fallback question
      setCurrentQuestion({
        id: Date.now(),
        question: "What is 2 + 2?",
        options: ["3", "4", "5", "6"],
        correctAnswer: "4",
        difficulty: difficultyLevel,
        topic: "Basic Math",
      })
    }
    setIsGeneratingQuestion(false)
  }

  const handleAnswerSelect = (answer: string) => {
    setSelectedAnswer(answer)
  }

  const handleSubmitAnswer = async () => {
    if (!selectedAnswer || !currentQuestion) return

    setIsLoading(true)
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer

    try {
      const feedback = await evaluateQuizAnswer(
        currentQuestion.question,
        currentQuestion.options,
        currentQuestion.correctAnswer,
        selectedAnswer,
        currentQuestion.topic,
      )

      setCurrentFeedback(feedback)
      setShowFeedback(true)

      const result: QuizResult = {
        question: currentQuestion.question,
        selectedAnswer,
        correctAnswer: currentQuestion.correctAnswer,
        isCorrect,
        difficulty: currentQuestion.difficulty,
        topic: currentQuestion.topic,
        feedback,
      }

      setQuizResults((prev) => [...prev, result])

      // Adjust difficulty based on answer
      if (isCorrect) {
        setDifficultyLevel((prev) => Math.min(5, prev + 1)) // Increase difficulty, max 5
      } else {
        setDifficultyLevel((prev) => Math.max(1, prev - 1)) // Decrease difficulty, min 1
      }
    } catch (error) {
      console.error("Error evaluating answer:", error)
      // Fallback feedback
      setCurrentFeedback({
        verdict: isCorrect ? "correct" : "incorrect",
        explanation: isCorrect ? "Correct answer!" : "Incorrect answer.",
        interestingFact: "Keep learning!",
        shortNotes: ["Review the concept"],
      })
      setShowFeedback(true)
    }

    setIsLoading(false)
  }

  const handleNextQuestion = async () => {
    setQuestionCount((prev) => prev + 1)

    if (questionCount + 1 >= maxQuestions) {
      // Quiz completed
      setQuizCompleted(true)

      // Generate quiz summary with AI notes
      try {
        const summary = await generateQuizSummaryWithNotes(quizResults, maxQuestions, grade, board, subject)
        setQuizSummary(summary)
      } catch (error) {
        console.error("Error generating summary:", error)
      }
    } else {
      // Generate next question
      setSelectedAnswer("")
      setShowFeedback(false)
      setCurrentFeedback(null)
      await generateNextQuestion()
    }
  }

  if (quizCompleted) {
    const correctAnswers = quizResults.filter((r) => r.isCorrect).length
    const scorePercentage = Math.round((correctAnswers / maxQuestions) * 100)

    return (
      <Card className="bg-black/40 border-white/20 backdrop-blur-sm">
        <CardHeader>
          <div className="flex items-center gap-3">
            <Button variant="ghost" onClick={onBack} className="text-white hover:bg-white/10 p-2">
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div>
              <CardTitle className="text-white flex items-center gap-2">
                <Target className="w-5 h-5" />
                Quiz Complete!
              </CardTitle>
              <p className="text-white/70 text-sm">Your adaptive learning journey summary</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">{scorePercentage}%</div>
            <p className="text-white/70">
              {correctAnswers} out of {maxQuestions} correct
            </p>
          </div>

          {quizSummary && (
            <div className="space-y-4">
              <div className="bg-primary/10 p-4 rounded-lg">
                <h4 className="text-white font-medium mb-2">Overall Performance</h4>
                <p className="text-white/80 text-sm">{quizSummary.overallFeedback}</p>
              </div>

              {quizSummary.strengths && quizSummary.strengths.length > 0 && (
                <div>
                  <h4 className="text-white font-medium mb-2 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-green-400" />
                    Your Strengths
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {quizSummary.strengths.map((strength: string, index: number) => (
                      <Badge key={index} className="bg-green-500/20 text-green-300">
                        {strength}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {quizSummary.weakAreas && quizSummary.weakAreas.length > 0 && (
                <div>
                  <h4 className="text-white font-medium mb-2 flex items-center gap-2">
                    <TrendingDown className="w-4 h-4 text-orange-400" />
                    Areas to Focus On
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {quizSummary.weakAreas.map((area: string, index: number) => (
                      <Badge key={index} className="bg-orange-500/20 text-orange-300">
                        {area}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {quizSummary.aiGeneratedNotes && (
                <div>
                  <h4 className="text-white font-medium mb-2 flex items-center gap-2">
                    <Brain className="w-4 h-4 text-blue-400" />
                    AI-Generated Study Notes
                  </h4>
                  <div className="bg-black/20 p-4 rounded-lg">
                    <div className="text-white/80 text-sm space-y-2">
                      {Object.entries(quizSummary.aiGeneratedNotes).map(([topic, notes]: [string, any]) => (
                        <div key={topic}>
                          <h5 className="font-medium text-white mb-1">{topic}</h5>
                          <ul className="text-white/70 text-xs space-y-1 ml-4">
                            {Array.isArray(notes) ? (
                              notes.map((note: string, index: number) => <li key={index}>• {note}</li>)
                            ) : (
                              <li>• {notes}</li>
                            )}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {quizSummary.studyRecommendations && (
                <div>
                  <h4 className="text-white font-medium mb-2">Study Recommendations</h4>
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
          </div>
        </CardContent>
      </Card>
    )
  }

  if (isGeneratingQuestion) {
    return (
      <Card className="bg-black/40 border-white/20 backdrop-blur-sm">
        <CardContent className="p-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Brain className="w-6 h-6 animate-pulse text-primary" />
            <span className="text-white">Generating your next question...</span>
          </div>
          <p className="text-white/70 text-sm">AI is creating a question at difficulty level {difficultyLevel}</p>
        </CardContent>
      </Card>
    )
  }

  if (!currentQuestion) {
    return (
      <Card className="bg-black/40 border-white/20 backdrop-blur-sm">
        <CardContent className="p-8 text-center">
          <p className="text-white mb-4">Unable to generate question. Please try again.</p>
          <Button onClick={onBack} className="bg-primary hover:bg-primary/90 text-white">
            Go Back
          </Button>
        </CardContent>
      </Card>
    )
  }

  const progress = ((questionCount + 1) / maxQuestions) * 100

  return (
    <Card className="bg-black/40 border-white/20 backdrop-blur-sm">
      <CardHeader>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Button variant="ghost" onClick={onBack} className="text-white hover:bg-white/10 p-2">
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <div>
              <CardTitle className="text-white flex items-center gap-2">
                <Brain className="w-5 h-5" />
                Question {questionCount + 1} of {maxQuestions}
              </CardTitle>
              <p className="text-white/70 text-sm">Difficulty Level: {difficultyLevel}/5</p>
            </div>
          </div>
          <Badge className="bg-primary/20 text-primary">{subject.charAt(0).toUpperCase() + subject.slice(1)}</Badge>
        </div>
        <Progress value={progress} className="h-2" />
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="text-white text-lg mb-4">{currentQuestion.question}</h3>

          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => (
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

            {currentFeedback.interestingFact && (
              <div className="bg-blue-500/10 p-3 rounded-lg mb-3">
                <div className="flex items-center gap-2 mb-1">
                  <Lightbulb className="w-4 h-4 text-blue-400" />
                  <span className="text-blue-300 font-medium text-sm">Interesting Fact</span>
                </div>
                <p className="text-white/80 text-sm">{currentFeedback.interestingFact}</p>
              </div>
            )}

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
              {questionCount + 1 >= maxQuestions ? "Complete Quiz" : "Next Question"}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
