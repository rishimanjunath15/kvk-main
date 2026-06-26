"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Heart, Loader2, CheckCircle2, AlertCircle } from "lucide-react"
import { toast } from "sonner"

interface Props {
  section?: string
  children?: React.ReactNode
}

export default function VolunteerDialog({ section, children }: Props) {
  const [open, setOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleVolunteer = async (e: React.FormEvent) => {
    e.preventDefault()

    const newErrors: Record<string, string> = {}
    if (!name.trim()) newErrors.name = "Name is required"
    if (!email.trim()) newErrors.email = "Email is required"
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = "Invalid email"

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setSubmitting(true)

    try {
      const res = await fetch("/api/volunteer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), section }),
      })

      if (!res.ok) throw new Error()

      setDone(true)
      toast.success(`Volunteer registered for ${section || "General"}! Thank you!`, { duration: 5000 })
    } catch {
      toast.error("Failed to register. Please try again later.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={(o) => { setOpen(o); if (!o) setTimeout(() => { setDone(false); setName(""); setEmail(""); setErrors({}) }, 300) }}>
      <DialogTrigger asChild>
        {children || (
          <Button className="bg-green-600 hover:bg-green-700">
            <Heart className="mr-2 h-4 w-4" />
            Volunteer
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        {done ? (
          <div className="flex flex-col items-center py-8 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
              <CheckCircle2 className="h-8 w-8 text-green-600" />
            </div>
            <DialogTitle className="mb-2 text-xl">Thank You!</DialogTitle>
            <p className="text-gray-600">
              You&apos;re now a volunteer{section ? ` for ${section}` : ""} at Karnataka Vidyarthi Koota. We&apos;ll reach out with upcoming opportunities.
            </p>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-xl">
                <Heart className="h-5 w-5 text-green-600" />
                Volunteer{section ? ` - ${section}` : ""}
              </DialogTitle>
              <DialogDescription>
                Enter your details below to register as a volunteer{section ? ` for ${section}` : ""}.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleVolunteer} className="space-y-4 py-2">
              <div className="space-y-2">
                <Label htmlFor="vname">Full Name <span className="text-red-500">*</span></Label>
                <Input
                  id="vname"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => { setName(e.target.value); if (errors.name) setErrors({ ...errors, name: "" }) }}
                  className={errors.name ? "border-red-500" : ""}
                />
                {errors.name && (
                  <p className="flex items-center gap-1 text-xs text-red-500">
                    <AlertCircle className="h-3 w-3" />{errors.name}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="vemail">Email <span className="text-red-500">*</span></Label>
                <Input
                  id="vemail"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); if (errors.email) setErrors({ ...errors, email: "" }) }}
                  className={errors.email ? "border-red-500" : ""}
                />
                {errors.email && (
                  <p className="flex items-center gap-1 text-xs text-red-500">
                    <AlertCircle className="h-3 w-3" />{errors.email}
                  </p>
                )}
              </div>

              <Button type="submit" disabled={submitting} className="w-full bg-green-600 hover:bg-green-700">
                {submitting ? (
                  <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Registering...</>
                ) : (
                  "Yes, I Want to Volunteer!"
                )}
              </Button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}