"use client"

import { Button } from "@/components/ui/button"
import { GoogleIcon } from "@/components/icons/google-icon"
import Image from "next/image"
import { signIn } from "next-auth/react"
<<<<<<< HEAD
import { Droplets, Heart, Users, BookOpen } from "lucide-react"

export default function AuthPage() {
    const handleGoogleSignIn = async () => {
        try {
            await signIn("google", {
=======
import { useRouter } from "next/navigation"

export default function AuthPage() {
    const router = useRouter()

    const handleGoogleSignIn = async () => {
        try {
            const result = await signIn("google", {
>>>>>>> ced6f3930651920b42cae4555679eaf09702b52a
                callbackUrl: "/",
                redirect: true,
            })
        } catch (error) {
            console.error("Error signing in with Google:", error)
        }
    }

    return (
<<<<<<< HEAD
        <div className="flex min-h-screen">
            {/* Left side - Image */}
            <div className="relative hidden lg:block lg:w-1/2">
=======
        <div className="min-h-screen flex">
            {/* Left side - Image */}
            <div className="hidden lg:block lg:w-1/2 relative">
>>>>>>> ced6f3930651920b42cae4555679eaf09702b52a
                <Image
                    src="/images/landingPage/00.-blog-feature-image-india-chalk-scaled.jpg"
                    alt="KVK Cultural Event"
                    fill
                    className="object-cover"
                    priority
                />
<<<<<<< HEAD
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-10 text-white">
                    <h2 className="mb-3 text-3xl font-bold">Karnataka Vidyarthi Koota</h2>
                    <p className="max-w-md text-lg text-white/80">
                        Empowering communities through education, culture, and social service since 2010.
                    </p>
                </div>
            </div>

            {/* Right side - Content */}
            <div className="flex w-full items-center justify-center p-6 lg:w-1/2">
                <div className="w-full max-w-md space-y-8">
                    <div className="text-center">
                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-orange-100">
                            <Users className="h-8 w-8 text-orange-600" />
                        </div>
                        <h1 className="text-3xl font-bold text-gray-900">Join KVK Today</h1>
                        <p className="mt-2 text-gray-500">
                            Register to become a member and be part of our mission.
                        </p>
                    </div>

                    <Button
                        variant="outline"
                        className="h-12 w-full gap-3 border-gray-300 text-base font-medium hover:bg-gray-50 hover:border-gray-400"
                        onClick={handleGoogleSignIn}
                    >
                        <GoogleIcon className="h-5 w-5" />
                        Continue with Google
                    </Button>

                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-200" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-white px-4 text-gray-400">Why join?</span>
                        </div>
                    </div>

                    <div className="space-y-4">
                        {[
                            { icon: Heart, title: "Community Service", desc: "Participate in blood donation drives, education initiatives, and social welfare programs." },
                            { icon: BookOpen, title: "Cultural Growth", desc: "Access workshops, events, and programs that celebrate Karnataka's rich heritage." },
                            { icon: Users, title: "Network & Connect", desc: "Connect with like-minded individuals passionate about social change." },
                            { icon: Droplets, title: "Make a Difference", desc: "Contribute to life-saving causes and create lasting impact in your community." },
                        ].map((item, i) => (
                            <div key={i} className="flex items-start gap-3 rounded-lg border border-gray-100 bg-gray-50/50 p-4">
                                <div className="rounded-full bg-orange-100 p-2">
                                    <item.icon className="h-4 w-4 text-orange-600" />
                                </div>
                                <div>
                                    <h3 className="text-sm font-semibold text-gray-900">{item.title}</h3>
                                    <p className="text-sm text-gray-500">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <p className="text-center text-xs text-gray-400">
                        By registering, you agree to our{" "}
                        <a href="#" className="text-orange-600 hover:underline">Terms of Service</a>{" "}
                        and{" "}
                        <a href="#" className="text-orange-600 hover:underline">Privacy Policy</a>.
                    </p>
=======
                <div className="absolute inset-0 bg-black/40" />
            </div>

            {/* Right side - Content */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
                <div className="w-full max-w-md space-y-8">
                    <div className="text-center">
                        <h1 className="text-3xl font-bold">Join Karnataka Vidyarthi Koota</h1>
                        <p className="mt-2 text-gray-600">
                            Register to become a member and get access to exclusive benefits
                        </p>
                    </div>

                    <div className="space-y-6">
                        <Button
                            variant="outline"
                            className="w-full gap-2 h-12 text-base"
                            onClick={handleGoogleSignIn}
                        >
                            <GoogleIcon className="h-5 w-5" />
                            Continue with Google
                        </Button>

                        <div className="space-y-4">
                            <div className="space-y-2">
                                <h3 className="text-lg font-medium">Why Join KVK?</h3>
                                <ul className="space-y-2 text-sm text-gray-600">
                                    <li>• Access to exclusive cultural events and workshops</li>
                                    <li>• Network with fellow Kannada students and professionals</li>
                                    <li>• Participate in community service initiatives</li>
                                    <li>• Stay updated with Kannada cultural activities</li>
                                </ul>
                            </div>
                        </div>

                        <p className="text-xs text-center text-gray-500">
                            By registering, you agree to our{" "}
                            <a href="#" className="text-orange-600 hover:underline">
                                Terms of Service
                            </a>{" "}
                            and{" "}
                            <a href="#" className="text-orange-600 hover:underline">
                                Privacy Policy
                            </a>
                        </p>
                    </div>
>>>>>>> ced6f3930651920b42cae4555679eaf09702b52a
                </div>
            </div>
        </div>
    )
<<<<<<< HEAD
}
=======
} 
>>>>>>> ced6f3930651920b42cae4555679eaf09702b52a
