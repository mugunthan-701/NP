"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { School, Mail, User, MapPin, Phone, Sparkles } from "lucide-react"

interface RegistrationModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function RegistrationModal({ isOpen, onClose }: RegistrationModalProps) {
  const [formData, setFormData] = useState({
    schoolName: "",
    principalName: "",
    email: "",
    phone: "",
    address: "",
    studentCount: "",
    grade: "",
    subjects: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Registration submitted:", formData)
    // Handle form submission
    onClose()
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-black/90 border-white/20 text-white">
        <DialogHeader>
          <DialogTitle className="text-2xl font-light flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-primary" />
            </div>
            Register Your School
          </DialogTitle>
          <DialogDescription className="text-white/70 text-base">
            பள்ளி பதிவு - Join thousands of schools using AI-powered education with Neeyum Padi
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="schoolName" className="text-white flex items-center gap-2">
                <School className="w-4 h-4" />
                School Name
              </Label>
              <Input
                id="schoolName"
                placeholder="Enter your school name"
                value={formData.schoolName}
                onChange={(e) => handleChange("schoolName", e.target.value)}
                className="bg-white/5 border-white/20 text-white placeholder:text-white/50"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="principalName" className="text-white flex items-center gap-2">
                <User className="w-4 h-4" />
                Principal Name
              </Label>
              <Input
                id="principalName"
                placeholder="Principal's full name"
                value={formData.principalName}
                onChange={(e) => handleChange("principalName", e.target.value)}
                className="bg-white/5 border-white/20 text-white placeholder:text-white/50"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-white flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="school@example.com"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                className="bg-white/5 border-white/20 text-white placeholder:text-white/50"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="text-white flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Phone Number
              </Label>
              <Input
                id="phone"
                placeholder="+91 XXXXX XXXXX"
                value={formData.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                className="bg-white/5 border-white/20 text-white placeholder:text-white/50"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="studentCount" className="text-white">
                Number of Students
              </Label>
              <Select onValueChange={(value) => handleChange("studentCount", value)}>
                <SelectTrigger className="bg-white/5 border-white/20 text-white">
                  <SelectValue placeholder="Select student count" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1-50">1-50 students</SelectItem>
                  <SelectItem value="51-200">51-200 students</SelectItem>
                  <SelectItem value="201-500">201-500 students</SelectItem>
                  <SelectItem value="501-1000">501-1000 students</SelectItem>
                  <SelectItem value="1000+">1000+ students</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="grade" className="text-white">
                Grade Levels
              </Label>
              <Select onValueChange={(value) => handleChange("grade", value)}>
                <SelectTrigger className="bg-white/5 border-white/20 text-white">
                  <SelectValue placeholder="Select grade levels" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="primary">Primary (1-5)</SelectItem>
                  <SelectItem value="middle">Middle School (6-8)</SelectItem>
                  <SelectItem value="high">High School (9-12)</SelectItem>
                  <SelectItem value="all">All Levels</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="address" className="text-white flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              School Address
            </Label>
            <Textarea
              id="address"
              placeholder="Enter complete school address"
              value={formData.address}
              onChange={(e) => handleChange("address", e.target.value)}
              className="bg-white/5 border-white/20 text-white placeholder:text-white/50"
              rows={3}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="subjects" className="text-white">
              Subjects of Interest
            </Label>
            <Textarea
              id="subjects"
              placeholder="List subjects you'd like AI support for (e.g., Mathematics, Science, Tamil, English)"
              value={formData.subjects}
              onChange={(e) => handleChange("subjects", e.target.value)}
              className="bg-white/5 border-white/20 text-white placeholder:text-white/50"
              rows={2}
            />
          </div>

          <div className="flex gap-4 pt-4">
            <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90 text-white">
              <School className="w-4 h-4 mr-2" />
              Register School
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="border-white/30 text-white hover:bg-white/10 bg-transparent"
            >
              Cancel
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
