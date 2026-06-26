"use client"

<<<<<<< HEAD
import { useState } from "react"
=======
import Link from "next/link"
import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import axios from "axios"
>>>>>>> ced6f3930651920b42cae4555679eaf09702b52a
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
<<<<<<< HEAD
import { AlertCircle, CheckCircle2, Droplets, Heart, Phone, Mail, MapPin, Loader2, Send, Users } from "lucide-react"
import { toast } from "sonner"

=======
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Phone, Mail, MapPin, Loader2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"

// Define the donor type
type Donor = {
  id: number
  name: string
  email: string
  phone?: string
  bloodGroup: string
  city: string
  message?: string
  donationDate: Date
  createdAt: Date
  updatedAt: Date
}

// Define blood group options
>>>>>>> ced6f3930651920b42cae4555679eaf09702b52a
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

<<<<<<< HEAD
const formatBloodGroup = (group: string) => {
  return group.replace('_', '+')
}

export default function BloodDonationPage() {
=======
// Helper function to format blood group for display
const formatBloodGroup = (group: string) => {
  return group.replace('_', '+').replace('_', '-')
}

export default function BloodDonationPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [searchTerm, setSearchTerm] = useState("")
  const [locationFilter, setLocationFilter] = useState("all")
  const [bloodGroupFilter, setBloodGroupFilter] = useState("all")
  const [donors, setDonors] = useState<Donor[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  // Form state
>>>>>>> ced6f3930651920b42cae4555679eaf09702b52a
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    bloodGroup: "",
    city: "",
    message: "",
  })

<<<<<<< HEAD
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | { target: { name: string; value: string } }) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
    if (errors[name]) setErrors({ ...errors, [name]: "" })
  }

=======
  // Form validation state
  const [errors, setErrors] = useState<Record<string, string>>({})

  // Message suggestions
  const messageSuggestions = [
    "Available for emergency donations",
    "Regular donor - Available on weekends",
    "Available during office hours",
    "Can donate on short notice",
    "Available in emergency situations",
    "Regular donor - Last donation: [Date]",
    "Available for specific blood type requests",
    "Can travel within city limits for donation",
    "Available for scheduled donations",
    "Emergency contact available 24/7"
  ]

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth")
    }
  }, [status, router])

  useEffect(() => {
    const fetchDonors = async () => {
      try {
        const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/blood-donation`)
        setDonors(response.data)
      } catch (error) {
        console.error('Error fetching donors:', error)
        toast.error('Failed to fetch donors. Please try again later.')
      } finally {
        setLoading(false)
      }
    }

    if (session?.user) {
      fetchDonors()
    }
  }, [session])

  // Handle form input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | { target: { name: string; value: string } }) => {
    const { name, value } = e.target
    setFormData({
      ...formData,
      [name]: value,
    })

    // Clear error for this field
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: "",
      })
    }
  }

  // Handle form submission
>>>>>>> ced6f3930651920b42cae4555679eaf09702b52a
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

<<<<<<< HEAD
=======
    // Basic validation
>>>>>>> ced6f3930651920b42cae4555679eaf09702b52a
    const newErrors: Record<string, string> = {}
    if (!formData.phone) newErrors.phone = "Phone number is required"
    else if (!/^\d{10}$/.test(formData.phone)) newErrors.phone = "Enter a valid 10-digit phone number"
    if (!formData.bloodGroup) newErrors.bloodGroup = "Blood group is required"
    if (!formData.city) newErrors.city = "City is required"
<<<<<<< HEAD
=======
    if (!formData.message) newErrors.message = "Message is required"
    else if (formData.message.length < 10) newErrors.message = "Message should be at least 10 characters long"
>>>>>>> ced6f3930651920b42cae4555679eaf09702b52a

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      setSubmitting(false)
      return
    }

    try {
<<<<<<< HEAD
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
=======
      const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/blood-donation`, {
        ...formData,
        email: session?.user?.email,
        name: session?.user?.name
      })

      toast.success('Registration successful! Thank you for registering as a blood donor.')

      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        bloodGroup: "",
        city: "",
        message: "",
      })

      // Refresh donors list
      const donorsResponse = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/blood-donation`)
      setDonors(donorsResponse.data)
    } catch (error) {
      console.error('Error registering donor:', error)
      toast.error('Failed to register as donor. Please try again later.')
>>>>>>> ced6f3930651920b42cae4555679eaf09702b52a
    } finally {
      setSubmitting(false)
    }
  }

<<<<<<< HEAD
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
=======
  // Filter donors based on search and filters
  const filteredDonors = donors.filter((donor: Donor) => {
    // Search term filter
    const matchesSearch =
      donor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      donor.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
      donor.bloodGroup.toLowerCase().includes(searchTerm.toLowerCase())

    // Location filter
    const matchesLocation = locationFilter === "all" || donor.city === locationFilter

    // Blood group filter
    const matchesBloodGroup = bloodGroupFilter === "all" || donor.bloodGroup === bloodGroupFilter

    return matchesSearch && matchesLocation && matchesBloodGroup
  })

  // Get unique locations for filter
  const locations = ["all", ...new Set(donors.map((donor: Donor) => donor.city))]

  // Get unique blood groups for filter
  const bloodGroups = ["all", ...new Set(donors.map((donor: Donor) => donor.bloodGroup))]

  if (loading) {
    return (
      <div className="container py-12 md:py-16 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 animate-spin text-orange-600" />
          <p className="text-gray-600">Loading donors...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-12 md:py-16">
      <div className="mb-10 text-center">
        <h1 className="mb-3 text-3xl font-bold md:text-4xl">Blood Donation</h1>
        <p className="mx-auto max-w-2xl text-gray-600">
          Join our blood donation initiative to help save lives. Register as a donor or find donors in your area.
        </p>
      </div>

      <Tabs defaultValue="donors" className="w-full">
        <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
          <TabsTrigger value="donors">Find Donors</TabsTrigger>
          <TabsTrigger value="register">Register as Donor</TabsTrigger>
        </TabsList>

        {/* Find Donors Tab */}
        <TabsContent value="donors" className="mt-6">
          <div className="mb-6 grid gap-4 md:grid-cols-3">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
                <Input
                  placeholder="Search by name, city or blood group"
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>

            <div>
              <Select value={locationFilter} onValueChange={setLocationFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by city" />
                </SelectTrigger>
                <SelectContent>
                  {locations.map((location) => (
                    <SelectItem key={location} value={location}>
                      {location === "all" ? "All Cities" : location}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Select value={bloodGroupFilter} onValueChange={setBloodGroupFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by blood group" />
                </SelectTrigger>
                <SelectContent>
                  {bloodGroups.map((group) => (
                    <SelectItem key={group} value={group}>
                      {group === "all" ? "All Blood Groups" : group}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredDonors.map((donor) => (
              <Card key={donor.id} className="overflow-hidden">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-lg">{donor.name}</CardTitle>
                    <Badge variant="outline" className="bg-red-50 text-red-700 hover:bg-red-50">
                      {formatBloodGroup(donor.bloodGroup)}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="pb-4">
                  <div className="space-y-2">
                    <div className="flex items-center text-sm">
                      <MapPin className="mr-2 h-4 w-4 text-gray-500" />
                      <span>{donor.city}</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <Mail className="mr-2 h-4 w-4 text-gray-500" />
                      <span>{donor.email}</span>
                    </div>
                    {donor.message && (
                      <div className="text-sm text-gray-600 mt-2">
                        <p className="font-medium">Note:</p>
                        <p>{donor.message}</p>
                      </div>
                    )}
                  </div>
                  <Button
                    className="mt-4 w-full"
                    variant="outline"
                    onClick={() => window.location.href = `mailto:${donor.email}`}
                  >
                    <Mail className="mr-2 h-4 w-4" />
                    Contact via Email
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredDonors.length === 0 && (
            <div className="mt-8 text-center">
              <p className="text-gray-600">No donors found matching your criteria.</p>
              <p className="mt-2 text-sm text-gray-500">Try adjusting your filters or search term.</p>
            </div>
          )}
        </TabsContent>

        {/* Register as Donor Tab */}
        <TabsContent value="register" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Donor Registration Form</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">
                      Full Name <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      value={session?.user?.name || ""}
                      disabled
                      className="bg-gray-50"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">
                      Email <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={session?.user?.email || ""}
                      disabled
                      className="bg-gray-50"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number <span className="text-red-500">*</span></Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className={errors.phone ? "border-red-500" : ""}
                    />
                    {errors.phone && <p className="text-xs text-red-500">{errors.phone}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="bloodGroup">
                      Blood Group <span className="text-red-500">*</span>
                    </Label>
                    <Select
                      name="bloodGroup"
                      value={formData.bloodGroup}
                      onValueChange={(value) => handleInputChange({ target: { name: "bloodGroup", value } })}
                    >
                      <SelectTrigger id="bloodGroup" className={errors.bloodGroup ? "border-red-500" : ""}>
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
                    {errors.bloodGroup && <p className="text-xs text-red-500">{errors.bloodGroup}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="city">
                      City <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="city"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className={errors.city ? "border-red-500" : ""}
                    />
                    {errors.city && <p className="text-xs text-red-500">{errors.city}</p>}
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="message">
                      Message <span className="text-red-500">*</span>
                    </Label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      className={`w-full min-h-[100px] rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${errors.message ? "border-red-500" : ""}`}
                      placeholder="Add information about your availability, preferences, or any specific conditions. For example: 'Available for emergency donations' or 'Can donate on weekends'"
                    />
                    {errors.message && <p className="text-xs text-red-500">{errors.message}</p>}
                    <div className="mt-2">
                      <p className="text-sm text-gray-500 mb-2">Suggested messages:</p>
                      <div className="flex flex-wrap gap-2">
                        {messageSuggestions.map((suggestion, index) => (
                          <Button
                            key={index}
                            variant="outline"
                            size="sm"
                            className="text-xs"
                            onClick={() => handleInputChange({ target: { name: "message", value: suggestion } })}
                          >
                            {suggestion}
                          </Button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <input type="checkbox" id="consent" className="h-4 w-4 rounded border-gray-300" required />
                    <Label htmlFor="consent" className="text-sm">
                      I consent to share my contact information with potential recipients and confirm that the
                      information provided is accurate.
                    </Label>
                  </div>
                </div>

                <Button type="submit" className="w-full" disabled={submitting}>
                  {submitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Registering...
                    </>
                  ) : (
                    'Register as Donor'
                  )}
                </Button>

                <p className="text-center text-xs text-gray-500">
                  By registering, you agree to our{" "}
                  <Link href="#" className="text-orange-600 hover:underline">
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link href="#" className="text-orange-600 hover:underline">
                    Privacy Policy
                  </Link>
                  .
                </p>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
>>>>>>> ced6f3930651920b42cae4555679eaf09702b52a
    </div>
  )
}
