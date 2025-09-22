"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Brain,
  MessageCircle,
  Target,
  Zap,
  Languages,
  BookOpen,
  GraduationCap,
  School,
  Star,
  Clock,
} from "lucide-react"

const teacherFeatures = [
  {
    icon: Brain,
    title: "Adaptive Learning",
    titleTamil: "தகவமைப்பு கற்றல்",
    description: "AI adapts to your unique learning style and pace for optimal understanding",
  },
  {
    icon: MessageCircle,
    title: "Interactive Support",
    titleTamil: "ஊடாடும் ஆதரவு",
    description: "Get instant answers and explanations tailored to your academic level",
  },
  {
    icon: Target,
    title: "Goal Achievement",
    titleTamil: "இலக்கு சாதனை",
    description: "Track progress and achieve learning milestones with personalized guidance",
  },
  {
    icon: Languages,
    title: "Multi-language",
    titleTamil: "பல மொழி ஆதரவு",
    description: "Learn in Tamil, English, or Hindi with native language explanations",
  },
]

const staticTeacherData = {
  name: "AI Teacher Priya",
  nameTamil: "செயற்கை நுண்ணறிவு ஆசிரியர் பிரியா",
  specialization: "Mathematics & Science",
  specializationTamil: "கணிதம் மற்றும் அறிவியல்",
  experience: "5+ years in AI Education",
  experienceTamil: "செயற்கை நுண்ணறிவு கல்வியில் 5+ ஆண்டுகள்",
  studentsHelped: "10,000+",
  rating: 4.9,
  languages: ["English", "Tamil", "Hindi"],
  subjects: ["Mathematics", "Science", "Physics", "Chemistry", "Biology"],
  grades: ["6th to 12th Grade"],
  boards: ["CBSE", "ICSE", "State Board"],
}

export default function PersonalizedTeacherSection() {
  return (
    <section className="py-20 px-8 bg-gradient-to-b from-black via-purple-900/20 to-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">👩‍🏫 Your Personalized Teacher</Badge>
            <h2 className="text-4xl md:text-5xl font-light text-white mb-6">
              Meet Your <span className="instrument italic text-primary">AI Teacher</span>
            </h2>
            <p className="text-white/70 text-lg mb-8 leading-relaxed">
              Meet {staticTeacherData.name}, your dedicated AI teacher who understands Tamil culture and learning
              preferences. Get personalized explanations and instant feedback tailored to your academic level.
            </p>

            <div className="space-y-4 mb-8">
              {teacherFeatures.map((feature, index) => (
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
              <Button className="bg-primary hover:bg-primary/90 text-white">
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
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/30 to-purple-500/30 flex items-center justify-center">
                    <Brain className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-white text-xl">{staticTeacherData.name}</CardTitle>
                    <p className="text-primary/80 text-sm">{staticTeacherData.nameTamil}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-white text-sm">{staticTeacherData.rating}</span>
                      </div>
                      <span className="text-white/50 text-xs">•</span>
                      <span className="text-white/70 text-xs">{staticTeacherData.studentsHelped} students helped</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-black/20 p-3 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <BookOpen className="w-4 h-4 text-primary" />
                      <span className="text-white text-sm font-medium">Specialization</span>
                    </div>
                    <p className="text-white/80 text-xs">{staticTeacherData.specialization}</p>
                    <p className="text-primary/70 text-xs">{staticTeacherData.specializationTamil}</p>
                  </div>

                  <div className="bg-black/20 p-3 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Clock className="w-4 h-4 text-primary" />
                      <span className="text-white text-sm font-medium">Experience</span>
                    </div>
                    <p className="text-white/80 text-xs">{staticTeacherData.experience}</p>
                    <p className="text-primary/70 text-xs">{staticTeacherData.experienceTamil}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Languages className="w-4 h-4 text-primary" />
                      <span className="text-white text-sm font-medium">Languages</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {staticTeacherData.languages.map((lang, index) => (
                        <Badge key={index} variant="secondary" className="text-xs bg-primary/20 text-primary">
                          {lang}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <GraduationCap className="w-4 h-4 text-primary" />
                      <span className="text-white text-sm font-medium">Grade Levels</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {staticTeacherData.grades.map((grade, index) => (
                        <Badge key={index} variant="secondary" className="text-xs bg-primary/20 text-primary">
                          {grade}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <School className="w-4 h-4 text-primary" />
                      <span className="text-white text-sm font-medium">Boards Supported</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {staticTeacherData.boards.map((board, index) => (
                        <Badge key={index} variant="secondary" className="text-xs bg-primary/20 text-primary">
                          {board}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="bg-black/20 p-3 rounded-lg">
                  <div className="flex items-center gap-2 text-white/70 text-xs">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    Available 24/7 for personalized learning support
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
