"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BookOpen, Clock, Users, Star, Brain, Calculator, Atom, Globe } from "lucide-react"

const courses = [
  {
    id: 1,
    title: "AI Fundamentals",
    titleTamil: "செயற்கை நுண்ணறிவு அடிப்படைகள்",
    description: "Learn the basics of artificial intelligence and machine learning",
    duration: "8 weeks",
    students: 1250,
    rating: 4.8,
    level: "Beginner",
    icon: Brain,
    gradient: "from-blue-500/20 to-cyan-500/20",
  },
  {
    id: 2,
    title: "Tamil Literature & AI",
    titleTamil: "தமிழ் இலக்கியம் மற்றும் செயற்கை நுண்ணறிவு",
    description: "Explore Tamil literature through AI-powered analysis and learning",
    duration: "6 weeks",
    students: 890,
    rating: 4.9,
    level: "Intermediate",
    icon: Globe,
    gradient: "from-purple-500/20 to-pink-500/20",
  },
  {
    id: 3,
    title: "Mathematics with AI",
    titleTamil: "கணிதம் மற்றும் செயற்கை நுண்ணறிவு",
    description: "Master mathematics concepts with AI-powered personalized learning",
    duration: "10 weeks",
    students: 2100,
    rating: 4.7,
    level: "All Levels",
    icon: Calculator,
    gradient: "from-green-500/20 to-emerald-500/20",
  },
  {
    id: 4,
    title: "Science & Technology",
    titleTamil: "அறிவியல் மற்றும் தொழில்நுட்பம்",
    description: "Discover science and technology through interactive AI lessons",
    duration: "12 weeks",
    students: 1680,
    rating: 4.8,
    level: "Intermediate",
    icon: Atom,
    gradient: "from-orange-500/20 to-red-500/20",
  },
]

export default function CoursesSection() {
  return (
    <section className="py-20 px-8 bg-gradient-to-b from-black via-gray-900 to-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">📚 Courses</Badge>
          <h2 className="text-4xl md:text-5xl font-light text-white mb-4">
            <span className="instrument italic">Explore</span> Our Courses
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Discover AI-powered courses designed for Tamil learners. Each course adapts to your pace and learning style.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {courses.map((course) => (
            <Card
              key={course.id}
              className="bg-black/40 border-white/20 backdrop-blur-sm hover:bg-black/50 transition-all duration-300 group overflow-hidden"
            >
              <div
                className={`aspect-video overflow-hidden rounded-t-lg bg-gradient-to-br ${course.gradient} flex items-center justify-center relative`}
              >
                <div className="absolute inset-0 bg-black/20"></div>
                <course.icon className="w-16 h-16 text-white/90 relative z-10 group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute bottom-3 right-3 z-10">
                  <Badge variant="secondary" className="text-xs bg-black/60 text-white border-white/20">
                    {course.level}
                  </Badge>
                </div>
              </div>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    <span className="text-xs text-white/90">{course.rating}</span>
                  </div>
                </div>
                <CardTitle className="text-white text-lg font-medium">{course.title}</CardTitle>
                <p className="text-primary/80 text-sm font-light">{course.titleTamil}</p>
              </CardHeader>
              <CardContent className="pt-0">
                <CardDescription className="text-white/80 text-sm mb-4 line-clamp-2">
                  {course.description}
                </CardDescription>
                <div className="flex items-center justify-between text-xs text-white/70 mb-4">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {course.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    {course.students.toLocaleString()}
                  </div>
                </div>
                <Button className="w-full bg-primary/20 hover:bg-primary/30 text-white border border-primary/30">
                  <BookOpen className="w-4 h-4 mr-2" />
                  Start Learning
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
