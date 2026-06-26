"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AlertCircle, CheckCircle2, Droplets, Heart, Phone, Mail, MapPin, Loader2, Send, Users } from "lucide-react"
import { toast } from "sonner"

const BLOOD_GROUPS = [
  "A_POSITIVE",
  "A_NEGATIVE",
  "B_POSITIVE",
  "B_NEGATIVE",
  "O_POSITIVE",
  "O_NEGATIVE",
  "AB_POSITIVE",
  "AB_NEGATIVE"
] as const

const formatBloodGroup = (group: string) => {
  return group.replace('_', '+')
}

export default function BloodDonationPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    bloodGroup: "",
    city: "",
    message: "",
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | { target: { name: string; value: string } }) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
    if (errors[name]) setErrors({ ...errors, [name]: "" })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

    const newErrors: Record<string, string> = {}
    if (!formData.phone) newErrors.phone = "Phone number is required"
    else if (!/^\d{10}$/.test(formData.phone)) newErrors.phone = "Enter a valid 10-digit phone number"
    if (!formData.bloodGroup) newErrors.bloodGroup = "Blood group is required"
    if (!formData.city) newErrors.city = "City is required"

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      setSubmitting(false)
      return
    }

    try {
      const payload = { ...formData }

      const response = await fetch("/api/send-donation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Failed to submit")
      }

      toast.success("Your donation request has been submitted! We will contact you soon.", {
        duration: 5000,
      })

      setSubmitted(true)
      setFormData({ name: "", email: "", phone: "", bloodGroup: "", city: "", message: "" })
    } catch (error) {
      toast.error("Failed to submit. Please try again later.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-red-50">
      <div className="container py-12 md:py-16">
        {/* Hero Section */}
        <div className="mb-12 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
            <Droplets className="h-8 w-8 text-red-600" />
          </div>
          <h1 className="mb-3 text-4xl font-bold text-gray-900 md:text-5xl">
            Blood Donation
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-gray-600">
            Your single drop can save a life. Register your interest to donate blood and our team will reach out to you.
          </p>
        </div>

        {/* Stats Section */}
        <div className="mb-12 grid gap-6 md:grid-cols-3">
          {[
            { icon: Heart, label: "Lives Saved", value: "1,000+", color: "text-red-600", bg: "bg-red-100" },
            { icon: MapPin, label: "Cities Covered", value: "50+", color: "text-orange-600", bg: "bg-orange-100" },
            { icon: Users, label: "Active Donors", value: "500+", color: "text-green-600", bg: "bg-green-100" },
          ].map((stat, i) => (
            <Card key={i} className="border-0 bg-white/80 shadow-sm backdrop-blur">
              <CardContent className="flex items-center gap-4 p-6">
                <div className={`rounded-full p-3 ${stat.bg}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mx-auto max-w-4xl">
          <div className="grid gap-8 md:grid-cols-5">
            {/* Info Sidebar */}
            <div className="md:col-span-2">
              <div className="sticky top-24 space-y-6">
                <Card className="border-0 bg-gradient-to-br from-red-600 to-red-800 text-white shadow-lg">
                  <CardContent className="p-6">
                    <h3 className="mb-3 text-lg font-semibold">Why Donate Blood?</h3>
                    <ul className="space-y-3 text-sm text-red-100">
                      <li className="flex items-start gap-2">
                        <Heart className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>Every 2 seconds someone needs blood</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Heart className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>One donation can save up to 3 lives</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Heart className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>Only 1% of Indians donate blood</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <Heart className="mt-0.5 h-4 w-4 shrink-0" />
                        <span>Safe and takes only 15 minutes</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="border-0 bg-white/80 shadow-sm backdrop-blur">
                  <CardContent className="p-6">
                    <h3 className="mb-3 font-semibold text-gray-900">Eligibility</h3>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                        Age 18-65 years
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                        Weight &ge; 45 kg
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                        Hemoglobin &ge; 12.5 g/dL
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                        Good general health
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Form */}
            <div className="md:col-span-3">
              {submitted ? (
                <Card className="border-0 bg-white shadow-lg">
                  <CardContent className="flex flex-col items-center py-16 text-center">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                      <CheckCircle2 className="h-8 w-8 text-green-600" />
                    </div>
                    <h2 className="mb-2 text-2xl font-bold text-gray-900">Thank You!</h2>
                    <p className="mb-6 max-w-sm text-gray-600">
                      Your donation request has been received. Our team will review it and contact you shortly.
                    </p>
                    <Button
                      onClick={() => setSubmitted(false)}
                      className="bg-red-600 hover:bg-red-700"
                    >
                      Register Another Donor
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <Card className="border-0 bg-white shadow-lg">
                  <CardHeader className="border-b border-gray-100 p-6">
                    <CardTitle className="text-xl text-gray-900">Donor Registration</CardTitle>
                    <p className="text-sm text-gray-500">
                      Fill in your details and our team will reach out to coordinate the donation.
                    </p>
                  </CardHeader>
                  <CardContent className="p-6">
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid gap-5 md:grid-cols-2">
                        <div className="space-y-2">
                          <Label htmlFor="name" className="text-sm font-medium text-gray-700">
                            Full Name <span className="text-red-500">*</span>
                          </Label>
                          <Input
                            id="name"
                            name="name"
                            placeholder="Enter your full name"
                            value={formData.name}
                            onChange={handleInputChange}
                            className="h-11 border-gray-200 focus:border-red-400 focus:ring-red-400"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                            Email <span className="text-red-500">*</span>
                          </Label>
                          <div className="relative">
                            <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                            <Input
                              id="email"
                              name="email"
                              type="email"
                              placeholder="you@example.com"
                              value={formData.email}
                              onChange={handleInputChange}
                              className="h-11 border-gray-200 pl-10 focus:border-red-400 focus:ring-red-400"
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="phone" className="text-sm font-medium text-gray-700">
                            Phone Number <span className="text-red-500">*</span>
                          </Label>
                          <div className="relative">
                            <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                            <Input
                              id="phone"
                              name="phone"
                              type="tel"
                              placeholder="9876543210"
                              value={formData.phone}
                              onChange={handleInputChange}
                              className={`h-11 border-gray-200 pl-10 focus:border-red-400 focus:ring-red-400 ${errors.phone ? "border-red-500" : ""}`}
                            />
                          </div>
                          {errors.phone && (
                            <p className="flex items-center gap-1 text-xs text-red-500">
                              <AlertCircle className="h-3 w-3" />
                              {errors.phone}
                            </p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="bloodGroup" className="text-sm font-medium text-gray-700">
                            Blood Group <span className="text-red-500">*</span>
                          </Label>
                          <Select
                            name="bloodGroup"
                            value={formData.bloodGroup}
                            onValueChange={(value) => handleInputChange({ target: { name: "bloodGroup", value } })}
                          >
                            <SelectTrigger
                              id="bloodGroup"
                              className={`h-11 border-gray-200 focus:border-red-400 focus:ring-red-400 ${errors.bloodGroup ? "border-red-500" : ""}`}
                            >
                              <SelectValue placeholder="Select blood group" />
                            </SelectTrigger>
                            <SelectContent>
                              {BLOOD_GROUPS.map((group) => (
                                <SelectItem key={group} value={group}>
                                  {formatBloodGroup(group)}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          {errors.bloodGroup && (
                            <p className="flex items-center gap-1 text-xs text-red-500">
                              <AlertCircle className="h-3 w-3" />
                              {errors.bloodGroup}
                            </p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="city" className="text-sm font-medium text-gray-700">
                            City <span className="text-red-500">*</span>
                          </Label>
                          <div className="relative">
                            <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                            <Input
                              id="city"
                              name="city"
                              placeholder="Enter your city"
                              value={formData.city}
                              onChange={handleInputChange}
                              className={`h-11 border-gray-200 pl-10 focus:border-red-400 focus:ring-red-400 ${errors.city ? "border-red-500" : ""}`}
                            />
                          </div>
                          {errors.city && (
                            <p className="flex items-center gap-1 text-xs text-red-500">
                              <AlertCircle className="h-3 w-3" />
                              {errors.city}
                            </p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="message" className="text-sm font-medium text-gray-700">
                            Message
                          </Label>
                          <textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleInputChange}
                            rows={3}
                            placeholder="Any additional info about your availability..."
                            className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm ring-offset-background placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 focus-visible:ring-offset-2"
                          />
                        </div>
                      </div>

                      <div className="rounded-lg bg-red-50 p-4">
                        <div className="flex items-start gap-3">
                          <input
                            type="checkbox"
                            id="consent"
                            className="mt-1 h-4 w-4 rounded border-gray-300 text-red-600 focus:ring-red-500"
                            required
                          />
                          <Label htmlFor="consent" className="text-sm leading-relaxed text-gray-700">
                            I confirm that I am in good health and meet the eligibility criteria for blood donation. I consent to share my contact information with the KVK team for donation coordination.
                          </Label>
                        </div>
                      </div>

                      <Button
                        type="submit"
                        disabled={submitting}
                        className="h-12 w-full bg-red-600 text-base font-semibold hover:bg-red-700 disabled:opacity-70"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          <>
                            <Send className="mr-2 h-5 w-5" />
                            Submit Donation Request
                          </>
                        )}
                      </Button>

                      <p className="text-center text-xs text-gray-400">
                        By submitting, you agree to our{" "}
                        <a href="#" className="text-red-600 hover:underline">Terms</a>{" "}
                        and{" "}
                        <a href="#" className="text-red-600 hover:underline">Privacy Policy</a>.
                      </p>
                    </form>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
