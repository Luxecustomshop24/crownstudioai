"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Search, Grid, Heart, Crown, Zap } from "lucide-react"

interface Template {
  id: string
  name: string
  category: string
  thumbnail: string
  isPro: boolean
  isElite: boolean
  elements: any[]
}

interface TemplateGalleryProps {
  onSelectTemplate: (template: Template) => void
}

export function TemplateGallery({ onSelectTemplate }: TemplateGalleryProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const templates: Template[] = [
    {
      id: "1",
      name: "Modern Social Post",
      category: "social",
      thumbnail: "/placeholder.svg?height=200&width=300",
      isPro: false,
      isElite: false,
      elements: [],
    },
    {
      id: "2",
      name: "Business Presentation",
      category: "presentation",
      thumbnail: "/placeholder.svg?height=200&width=300",
      isPro: true,
      isElite: false,
      elements: [],
    },
    {
      id: "3",
      name: "Elite Brand Kit",
      category: "branding",
      thumbnail: "/placeholder.svg?height=200&width=300",
      isPro: false,
      isElite: true,
      elements: [],
    },
    {
      id: "4",
      name: "Instagram Story",
      category: "social",
      thumbnail: "/placeholder.svg?height=200&width=300",
      isPro: false,
      isElite: false,
      elements: [],
    },
    {
      id: "5",
      name: "Pro Infographic",
      category: "infographic",
      thumbnail: "/placeholder.svg?height=200&width=300",
      isPro: true,
      isElite: false,
      elements: [],
    },
    {
      id: "6",
      name: "Elite Video Thumbnail",
      category: "video",
      thumbnail: "/placeholder.svg?height=200&width=300",
      isPro: false,
      isElite: true,
      elements: [],
    },
  ]

  const categories = [
    { id: "all", name: "All Templates" },
    { id: "social", name: "Social Media" },
    { id: "presentation", name: "Presentations" },
    { id: "branding", name: "Branding" },
    { id: "infographic", name: "Infographics" },
    { id: "video", name: "Video" },
  ]

  const filteredTemplates = templates.filter((template) => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || template.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-center space-x-2 mb-4">
        <Grid className="w-5 h-5 text-blue-600" />
        <h3 className="font-semibold">Templates</h3>
      </div>

      <div className="relative">
        <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <Input
          placeholder="Search templates..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      <div className="space-y-2">
        <h4 className="text-sm font-medium text-gray-700">Categories</h4>
        <div className="flex flex-wrap gap-1">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category.id)}
              className="text-xs"
            >
              {category.name}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 max-h-96 overflow-y-auto">
        {filteredTemplates.map((template) => (
          <Card
            key={template.id}
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => onSelectTemplate(template)}
          >
            <CardContent className="p-3">
              <div className="relative mb-2">
                <img
                  src={template.thumbnail || "/placeholder.svg"}
                  alt={template.name}
                  className="w-full h-24 object-cover rounded"
                />
                <div className="absolute top-2 right-2 flex space-x-1">
                  {template.isPro && (
                    <Badge className="bg-purple-600 text-white text-xs">
                      <Zap className="w-3 h-3 mr-1" />
                      Pro
                    </Badge>
                  )}
                  {template.isElite && (
                    <Badge className="bg-yellow-600 text-white text-xs">
                      <Crown className="w-3 h-3 mr-1" />
                      Elite
                    </Badge>
                  )}
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-medium">{template.name}</h4>
                  <p className="text-xs text-gray-500 capitalize">{template.category}</p>
                </div>
                <Button variant="ghost" size="sm" className="p-1">
                  <Heart className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredTemplates.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <Grid className="w-8 h-8 mx-auto mb-2 opacity-50" />
          <p className="text-sm">No templates found</p>
        </div>
      )}
    </div>
  )
}
