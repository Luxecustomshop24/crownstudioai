"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CrownLogo } from "@/components/crown-logo"
import {
  Crown,
  Wand2,
  Zap,
  Star,
  Gem,
  Users,
  Award,
  Play,
  Check,
  ArrowRight,
  Menu,
  X,
  Rocket,
  Brain,
  Infinity,
} from "lucide-react"
import Link from "next/link"
import { trackEvent, trackFeatureUsage } from "@/components/analytics"

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const features = [
    {
      icon: Brain,
      title: "AI Design Intelligence",
      description: "Advanced AI that understands design principles and creates like a pro",
      tier: "free",
    },
    {
      icon: Crown,
      title: "Royal Template Library",
      description: "Thousands of premium templates designed by world-class artists",
      tier: "pro",
    },
    {
      icon: Wand2,
      title: "Magic Design Generator",
      description: "Transform ideas into stunning visuals with a single prompt",
      tier: "pro",
    },
    {
      icon: Infinity,
      title: "Unlimited Creativity",
      description: "No limits on designs, exports, or AI generations",
      tier: "platinum",
    },
    {
      icon: Gem,
      title: "Elite Asset Vault",
      description: "Exclusive premium graphics, fonts, and design elements",
      tier: "platinum",
    },
    {
      icon: Rocket,
      title: "Lightning Fast Export",
      description: "Export in any format with professional quality in seconds",
      tier: "platinum",
    },
  ]

  const testimonials = [
    {
      name: "Alexandra Chen",
      role: "Creative Director",
      company: "Pixel Perfect Agency",
      content: "Crown Studio AI revolutionized our entire design process. The AI is incredibly intelligent!",
      rating: 5,
    },
    {
      name: "Marcus Rodriguez",
      role: "Brand Designer",
      company: "Elite Brands Co.",
      content: "This isn't just a design tool - it's like having a genius designer as your creative partner.",
      rating: 5,
    },
    {
      name: "Sophie Williams",
      role: "Marketing Director",
      company: "Growth Dynamics",
      content: "From concept to completion in minutes. Crown Studio AI is pure magic!",
      rating: 5,
    },
  ]

  const designElements = [
    { category: "AI Templates", count: "10,000+", icon: "🤖" },
    { category: "Smart Fonts", count: "2,500+", icon: "✨" },
    { category: "Magic Icons", count: "50,000+", icon: "🎯" },
    { category: "Pro Graphics", count: "25,000+", icon: "🎨" },
    { category: "Elite Photos", count: "1M+", icon: "📸" },
    { category: "Royal Patterns", count: "5,000+", icon: "👑" },
    { category: "Smart Layouts", count: "15,000+", icon: "🧠" },
    { category: "AI Animations", count: "3,000+", icon: "⚡" },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-gray-900 to-slate-950">
      {/* Navigation */}
      <nav className="relative z-50 bg-black/20 backdrop-blur-xl border-b border-yellow-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <CrownLogo size="md" variant="premium" />

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <Link
                href="#features"
                className="text-gray-300 hover:text-yellow-400 transition-colors relative group"
                onClick={() => trackFeatureUsage("navigation", "#features")}
              >
                Features
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-yellow-400 to-yellow-600 group-hover:w-full transition-all duration-300"></span>
              </Link>
              <Link
                href="#pricing"
                className="text-gray-300 hover:text-yellow-400 transition-colors relative group"
                onClick={() => trackFeatureUsage("navigation", "#pricing")}
              >
                Pricing
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-yellow-400 to-yellow-600 group-hover:w-full transition-all duration-300"></span>
              </Link>
              <Link
                href="#gallery"
                className="text-gray-300 hover:text-yellow-400 transition-colors relative group"
                onClick={() => trackFeatureUsage("navigation", "#gallery")}
              >
                Gallery
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-yellow-400 to-yellow-600 group-hover:w-full transition-all duration-300"></span>
              </Link>
              <Link href="/auth/signin" className="text-gray-300 hover:text-yellow-400 transition-colors">
                Sign In
              </Link>
              <Link href="/auth/signup">
                <Button className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black font-bold shadow-lg shadow-yellow-500/25">
                  <Crown className="w-4 h-4 mr-2" />
                  Start Creating
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-yellow-500/20">
              <div className="flex flex-col space-y-4">
                <Link href="#features" className="text-gray-300 hover:text-yellow-400 transition-colors">
                  Features
                </Link>
                <Link href="#pricing" className="text-gray-300 hover:text-yellow-400 transition-colors">
                  Pricing
                </Link>
                <Link href="#gallery" className="text-gray-300 hover:text-yellow-400 transition-colors">
                  Gallery
                </Link>
                <Link href="/auth/signin" className="text-gray-300 hover:text-yellow-400 transition-colors">
                  Sign In
                </Link>
                <Link href="/auth/signup">
                  <Button className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black font-bold w-full">
                    <Crown className="w-4 h-4 mr-2" />
                    Start Creating
                  </Button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -inset-10 opacity-20">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
            <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-amber-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000"></div>
            <div className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-orange-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-2000"></div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center">
            <Badge className="mb-6 bg-gradient-to-r from-yellow-500/20 to-amber-500/20 border-yellow-500/30 text-yellow-300 px-6 py-3 text-lg">
              <Brain className="w-5 h-5 mr-2" />
              The Future of AI Design
            </Badge>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-8 leading-tight">
              Design with
              <span className="block bg-gradient-to-r from-yellow-400 via-yellow-500 to-amber-500 bg-clip-text text-transparent">
                AI Royalty
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
              Crown Studio AI is the world's most intelligent design platform. Create breathtaking visuals with AI that
              thinks like a master designer.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
              <Link href="/auth/signup">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700 text-black font-bold text-xl px-10 py-6 shadow-2xl shadow-yellow-500/25 transform hover:scale-105 transition-all duration-300"
                  onClick={() => trackEvent("cta_click", { button: "hero_signup", location: "hero" })}
                >
                  <Crown className="w-6 h-6 mr-3" />
                  Start Free with 20 AI Credits
                  <ArrowRight className="w-6 h-6 ml-3" />
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10 px-10 py-6 text-xl"
                onClick={() => trackEvent("cta_click", { button: "demo", location: "hero" })}
              >
                <Play className="w-6 h-6 mr-3" />
                Watch Magic Demo
              </Button>
            </div>

            <div className="flex flex-wrap justify-center items-center gap-12 text-gray-400">
              <div className="flex items-center">
                <Users className="w-6 h-6 mr-3 text-yellow-500" />
                <span className="text-lg">100K+ Creators</span>
              </div>
              <div className="flex items-center">
                <Star className="w-6 h-6 mr-3 text-yellow-500" />
                <span className="text-lg">4.9/5 Rating</span>
              </div>
              <div className="flex items-center">
                <Award className="w-6 h-6 mr-3 text-yellow-500" />
                <span className="text-lg">AI Design Leader</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Design Elements Showcase */}
      <section className="py-20 bg-gradient-to-b from-transparent to-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Infinite Creative Possibilities</h2>
            <p className="text-gray-400 text-xl max-w-3xl mx-auto">
              Access millions of AI-powered design elements across every category imaginable
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {designElements.map((element, index) => (
              <Card
                key={index}
                className="bg-gradient-to-br from-gray-900/50 to-black/50 border-yellow-500/20 backdrop-blur-sm hover:border-yellow-500/40 transition-all duration-300 group hover:scale-105"
              >
                <CardContent className="p-6 text-center">
                  <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {element.icon}
                  </div>
                  <h3 className="font-bold text-white mb-2 text-lg">{element.category}</h3>
                  <p className="text-yellow-400 font-bold text-xl">{element.count}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">AI-Powered Excellence</h2>
            <p className="text-gray-400 text-xl max-w-3xl mx-auto">
              Revolutionary features that make professional design accessible to everyone
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="bg-gradient-to-br from-gray-900/50 to-black/50 border-yellow-500/20 backdrop-blur-sm hover:border-yellow-500/40 transition-all duration-300 group hover:scale-105"
              >
                <CardHeader>
                  <div className="flex items-center justify-between mb-4">
                    <feature.icon className="w-10 h-10 text-yellow-500 group-hover:scale-110 transition-transform duration-300" />
                    <Badge
                      variant="outline"
                      className={`text-xs ${
                        feature.tier === "free"
                          ? "border-green-500/30 text-green-400"
                          : feature.tier === "pro"
                            ? "border-purple-500/30 text-purple-400"
                            : "border-yellow-500/30 text-yellow-400"
                      }`}
                    >
                      {feature.tier.toUpperCase()}
                    </Badge>
                  </div>
                  <CardTitle className="text-xl text-white group-hover:text-yellow-400 transition-colors">
                    {feature.title}
                  </CardTitle>
                  <CardDescription className="text-gray-400 text-base">{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-gradient-to-b from-black/20 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Choose Your Crown</h2>
            <p className="text-gray-400 text-xl max-w-3xl mx-auto">
              From free to unlimited - find the perfect plan for your creative ambitions
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Free Plan */}
            <Card className="bg-gradient-to-br from-gray-900/50 to-black/50 border-gray-700/50 backdrop-blur-sm relative">
              <CardHeader className="text-center">
                <Badge variant="outline" className="w-fit mx-auto mb-4 border-gray-500/30 text-gray-400">
                  STARTER
                </Badge>
                <CardTitle className="text-3xl text-white">Free</CardTitle>
                <div className="text-4xl font-bold text-white mb-2">$0</div>
                <CardDescription className="text-gray-400">Perfect for exploring AI design</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center text-gray-300">
                    <Check className="w-5 h-5 mr-3 text-green-500" />
                    20 AI design credits
                  </div>
                  <div className="flex items-center text-gray-300">
                    <Check className="w-5 h-5 mr-3 text-green-500" />
                    Basic AI templates
                  </div>
                  <div className="flex items-center text-gray-300">
                    <Check className="w-5 h-5 mr-3 text-green-500" />
                    Standard exports
                  </div>
                  <div className="flex items-center text-gray-300">
                    <Check className="w-5 h-5 mr-3 text-green-500" />
                    Community support
                  </div>
                </div>
                <Link href="/auth/signup" className="block">
                  <Button
                    className="w-full bg-gray-700 hover:bg-gray-600 text-white"
                    onClick={() => trackEvent("cta_click", { button: "upgrade", plan: "free", location: "pricing" })}
                  >
                    Start Free
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Pro Plan */}
            <Card className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 border-purple-500/50 backdrop-blur-sm relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-1">
                  <Zap className="w-4 h-4 mr-1" />
                  POPULAR
                </Badge>
              </div>
              <CardHeader className="text-center">
                <Badge variant="outline" className="w-fit mx-auto mb-4 border-purple-500/30 text-purple-400">
                  PRO
                </Badge>
                <CardTitle className="text-3xl text-white">Pro</CardTitle>
                <div className="text-4xl font-bold text-white mb-2">$9.99</div>
                <CardDescription className="text-gray-400">per month</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center text-gray-300">
                    <Check className="w-5 h-5 mr-3 text-green-500" />
                    Unlimited AI generations
                  </div>
                  <div className="flex items-center text-gray-300">
                    <Check className="w-5 h-5 mr-3 text-green-500" />
                    Premium AI templates
                  </div>
                  <div className="flex items-center text-gray-300">
                    <Check className="w-5 h-5 mr-3 text-green-500" />
                    Advanced AI features
                  </div>
                  <div className="flex items-center text-gray-300">
                    <Check className="w-5 h-5 mr-3 text-green-500" />
                    HD exports
                  </div>
                  <div className="flex items-center text-gray-300">
                    <Check className="w-5 h-5 mr-3 text-green-500" />
                    Priority support
                  </div>
                </div>
                <Link href="/auth/signup" className="block">
                  <Button
                    className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
                    onClick={() => trackEvent("cta_click", { button: "upgrade", plan: "pro", location: "pricing" })}
                  >
                    <Zap className="w-4 h-4 mr-2" />
                    Upgrade to Pro
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Platinum Plan */}
            <Card className="bg-gradient-to-br from-yellow-900/30 to-amber-900/30 border-yellow-500/50 backdrop-blur-sm relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-gradient-to-r from-yellow-500 to-amber-600 text-black px-4 py-1 font-bold">
                  <Crown className="w-4 h-4 mr-1" />
                  ROYAL
                </Badge>
              </div>
              <CardHeader className="text-center">
                <Badge variant="outline" className="w-fit mx-auto mb-4 border-yellow-500/30 text-yellow-400">
                  PLATINUM
                </Badge>
                <CardTitle className="text-3xl text-white">Platinum</CardTitle>
                <div className="text-4xl font-bold text-white mb-2">$100</div>
                <CardDescription className="text-gray-400">per year (Save 58%)</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center text-gray-300">
                    <Check className="w-5 h-5 mr-3 text-green-500" />
                    Everything in Pro
                  </div>
                  <div className="flex items-center text-gray-300">
                    <Check className="w-5 h-5 mr-3 text-green-500" />
                    Elite AI models
                  </div>
                  <div className="flex items-center text-gray-300">
                    <Check className="w-5 h-5 mr-3 text-green-500" />
                    Commercial license
                  </div>
                  <div className="flex items-center text-gray-300">
                    <Check className="w-5 h-5 mr-3 text-green-500" />
                    White-label exports
                  </div>
                  <div className="flex items-center text-gray-300">
                    <Check className="w-5 h-5 mr-3 text-green-500" />
                    VIP support
                  </div>
                </div>
                <Link href="/auth/signup" className="block">
                  <Button
                    className="w-full bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700 text-black font-bold"
                    onClick={() =>
                      trackEvent("cta_click", { button: "upgrade", plan: "platinum", location: "pricing" })
                    }
                  >
                    <Crown className="w-4 h-4 mr-2" />
                    Go Platinum
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Loved by Creative Professionals</h2>
            <p className="text-gray-400 text-xl">Join thousands of designers who've elevated their craft</p>
          </div>

          <Card className="bg-gradient-to-br from-gray-900/50 to-black/50 border-yellow-500/20 backdrop-blur-sm">
            <CardContent className="p-8 text-center">
              <div className="flex justify-center mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-8 h-8 text-yellow-500 fill-current" />
                ))}
              </div>
              <blockquote className="text-2xl text-gray-300 mb-8 italic leading-relaxed">
                "{testimonials[currentTestimonial].content}"
              </blockquote>
              <div className="text-center">
                <div className="font-bold text-white text-xl">{testimonials[currentTestimonial].name}</div>
                <div className="text-yellow-400 text-lg">
                  {testimonials[currentTestimonial].role} at {testimonials[currentTestimonial].company}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-yellow-900/20 to-amber-900/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <CrownLogo size="xl" variant="premium" showText={false} className="justify-center mb-8" />
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Rule the Design World?</h2>
          <p className="text-xl text-gray-300 mb-10">Join the AI design revolution and create like never before.</p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/auth/signup">
              <Button
                size="lg"
                className="bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700 text-black font-bold text-xl px-10 py-6"
              >
                <Crown className="w-6 h-6 mr-3" />
                Claim Your Crown
                <ArrowRight className="w-6 h-6 ml-3" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/40 border-t border-yellow-500/20 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="col-span-2">
              <CrownLogo size="lg" variant="premium" />
              <p className="text-gray-400 mt-4 max-w-md">
                The world's most intelligent AI design platform. Create, innovate, and dominate with royal precision.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Product</h4>
              <div className="space-y-2">
                <Link href="#features" className="block text-gray-400 hover:text-yellow-400 transition-colors">
                  Features
                </Link>
                <Link href="#pricing" className="block text-gray-400 hover:text-yellow-400 transition-colors">
                  Pricing
                </Link>
                <Link href="#gallery" className="block text-gray-400 hover:text-yellow-400 transition-colors">
                  Gallery
                </Link>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Company</h4>
              <div className="space-y-2">
                <Link href="/about" className="block text-gray-400 hover:text-yellow-400 transition-colors">
                  About
                </Link>
                <Link href="/contact" className="block text-gray-400 hover:text-yellow-400 transition-colors">
                  Contact
                </Link>
                <Link href="/privacy" className="block text-gray-400 hover:text-yellow-400 transition-colors">
                  Privacy
                </Link>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p className="text-gray-400">
              © 2024 Crown Studio AI. All rights reserved. Designed with royal intelligence.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
