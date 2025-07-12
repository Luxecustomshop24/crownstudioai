"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import {
  Sparkles,
  Download,
  Save,
  Undo,
  Redo,
  Type,
  ImageIcon,
  Square,
  Circle,
  Layers,
  Wand2,
  Move,
  ZoomIn,
  ZoomOut,
  Grid,
  Ruler,
  Settings,
} from "lucide-react"
import { AIDesignAgent } from "@/components/ai-design-agent"
import { TemplateGallery } from "@/components/template-gallery"
import { LayerPanel } from "@/components/layer-panel"
import { PropertiesPanel } from "@/components/properties-panel"

interface CanvasElement {
  id: string
  type: "text" | "image" | "shape"
  x: number
  y: number
  width: number
  height: number
  content?: string
  src?: string
  color?: string
  backgroundColor?: string
  fontSize?: number
  fontFamily?: string
  rotation?: number
  opacity?: number
  visible?: boolean
  locked?: boolean
}

export default function EditorPage() {
  const [elements, setElements] = useState<CanvasElement[]>([])
  const [selectedElement, setSelectedElement] = useState<string | null>(null)
  const [tool, setTool] = useState<"select" | "text" | "image" | "rectangle" | "circle">("select")
  const [showAI, setShowAI] = useState(false)
  const [showTemplates, setShowTemplates] = useState(false)
  const [zoom, setZoom] = useState(100)
  const [showGrid, setShowGrid] = useState(false)
  const [showRulers, setShowRulers] = useState(false)
  const canvasRef = useRef<HTMLDivElement>(null)

  const addElement = (type: CanvasElement["type"]) => {
    const newElement: CanvasElement = {
      id: `element-${Date.now()}`,
      type,
      x: 100,
      y: 100,
      width: type === "text" ? 200 : 150,
      height: type === "text" ? 50 : 150,
      content: type === "text" ? "Your text here" : undefined,
      src: type === "image" ? "/placeholder.svg?height=150&width=150" : undefined,
      color: type === "text" ? "#000000" : "#3b82f6",
      backgroundColor: type === "shape" ? "#e5e7eb" : "transparent",
      fontSize: type === "text" ? 24 : undefined,
      fontFamily: type === "text" ? "Inter" : undefined,
      rotation: 0,
      opacity: 1,
      visible: true,
      locked: false,
    }
    setElements([...elements, newElement])
    setSelectedElement(newElement.id)
  }

  const addElements = (newElements: CanvasElement[]) => {
    const elementsWithIds = newElements.map((el) => ({
      ...el,
      id: el.id || `element-${Date.now()}-${Math.random()}`,
    }))
    setElements([...elements, ...elementsWithIds])
  }

  const updateElement = (id: string, updates: Partial<CanvasElement>) => {
    setElements(elements.map((el) => (el.id === id ? { ...el, ...updates } : el)))
  }

  const deleteElement = (id: string) => {
    setElements(elements.filter((el) => el.id !== id))
    if (selectedElement === id) {
      setSelectedElement(null)
    }
  }

  const duplicateElement = (id: string) => {
    const element = elements.find((el) => el.id === id)
    if (element) {
      const newElement = {
        ...element,
        id: `element-${Date.now()}`,
        x: element.x + 20,
        y: element.y + 20,
      }
      setElements([...elements, newElement])
    }
  }

  const selectedElementData = elements.find((el) => el.id === selectedElement)

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b px-4 py-2 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold">DesignAI Pro</span>
          </div>
          <Separator orientation="vertical" className="h-6" />
          <Input placeholder="Untitled Design" className="w-48 border-0 bg-transparent" />
        </div>

        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Undo className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="sm">
            <Redo className="w-4 h-4" />
          </Button>
          <Separator orientation="vertical" className="h-6" />
          <Button variant="outline" size="sm">
            <Save className="w-4 h-4 mr-1" />
            Save
          </Button>
          <Button
            size="sm"
            className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
          >
            <Download className="w-4 h-4 mr-1" />
            Export
          </Button>
        </div>
      </header>

      <div className="flex-1 flex">
        {/* Left Sidebar */}
        <div className="w-16 bg-white border-r flex flex-col items-center py-4 space-y-2">
          <Button
            variant={tool === "select" ? "default" : "ghost"}
            size="sm"
            onClick={() => setTool("select")}
            className="w-10 h-10 p-0"
          >
            <Move className="w-4 h-4" />
          </Button>
          <Button
            variant={tool === "text" ? "default" : "ghost"}
            size="sm"
            onClick={() => setTool("text")}
            className="w-10 h-10 p-0"
          >
            <Type className="w-4 h-4" />
          </Button>
          <Button
            variant={tool === "image" ? "default" : "ghost"}
            size="sm"
            onClick={() => setTool("image")}
            className="w-10 h-10 p-0"
          >
            <ImageIcon className="w-4 h-4" />
          </Button>
          <Button
            variant={tool === "rectangle" ? "default" : "ghost"}
            size="sm"
            onClick={() => setTool("rectangle")}
            className="w-10 h-10 p-0"
          >
            <Square className="w-4 h-4" />
          </Button>
          <Button
            variant={tool === "circle" ? "default" : "ghost"}
            size="sm"
            onClick={() => setTool("circle")}
            className="w-10 h-10 p-0"
          >
            <Circle className="w-4 h-4" />
          </Button>
          <Separator className="w-8" />
          <Button variant="ghost" size="sm" onClick={() => setShowAI(!showAI)} className="w-10 h-10 p-0">
            <Wand2 className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setShowTemplates(!showTemplates)} className="w-10 h-10 p-0">
            <Grid className="w-4 h-4" />
          </Button>
        </div>

        {/* Secondary Sidebar */}
        <div className="w-64 bg-white border-r">
          {showAI && <AIDesignAgent onAddElement={addElement} onAddElements={addElements} currentElements={elements} />}
          {showTemplates && (
            <TemplateGallery
              onSelectTemplate={(template) => {
                setElements(template.elements)
                setShowTemplates(false)
              }}
            />
          )}
          {!showAI && !showTemplates && (
            <div className="p-4">
              <h3 className="font-semibold mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start" onClick={() => addElement("text")}>
                  <Type className="w-4 h-4 mr-2" />
                  Add Text
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => addElement("image")}>
                  <ImageIcon className="w-4 h-4 mr-2" />
                  Add Image
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => addElement("rectangle")}>
                  <Square className="w-4 h-4 mr-2" />
                  Add Rectangle
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={() => addElement("circle")}>
                  <Circle className="w-4 h-4 mr-2" />
                  Add Circle
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Main Canvas Area */}
        <div className="flex-1 flex flex-col">
          {/* Canvas Toolbar */}
          <div className="bg-white border-b px-4 py-2 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Button variant={showGrid ? "default" : "outline"} size="sm" onClick={() => setShowGrid(!showGrid)}>
                <Grid className="w-4 h-4" />
              </Button>
              <Button variant={showRulers ? "default" : "outline"} size="sm" onClick={() => setShowRulers(!showRulers)}>
                <Ruler className="w-4 h-4" />
              </Button>
            </div>

            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm" onClick={() => setZoom(Math.max(25, zoom - 25))}>
                <ZoomOut className="w-4 h-4" />
              </Button>
              <span className="text-sm font-medium w-12 text-center">{zoom}%</span>
              <Button variant="outline" size="sm" onClick={() => setZoom(Math.min(400, zoom + 25))}>
                <ZoomIn className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Canvas */}
          <div className="flex-1 overflow-auto bg-gray-100 p-8">
            <div
              className="mx-auto bg-white shadow-lg"
              style={{ width: "800px", height: "600px", position: "relative" }}
            >
              {showGrid && (
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "linear-gradient(#ccc 1px, transparent 1px), linear-gradient(90deg, #ccc 1px, transparent 1px)",
                    backgroundSize: "20px 20px",
                  }}
                />
              )}

              <div
                ref={canvasRef}
                className="relative w-full h-full overflow-hidden"
                style={{ transform: `scale(${zoom / 100})`, transformOrigin: "top left" }}
              >
                {elements.map((element) => (
                  <div
                    key={element.id}
                    className={`absolute cursor-pointer border-2 ${
                      selectedElement === element.id ? "border-blue-500" : "border-transparent"
                    } ${!element.visible ? "opacity-50" : ""}`}
                    style={{
                      left: element.x,
                      top: element.y,
                      width: element.width,
                      height: element.height,
                      transform: `rotate(${element.rotation || 0}deg)`,
                      opacity: element.opacity || 1,
                    }}
                    onClick={() => setSelectedElement(element.id)}
                  >
                    {element.type === "text" && (
                      <div
                        className="w-full h-full flex items-center justify-center"
                        style={{
                          color: element.color,
                          fontSize: element.fontSize,
                          fontFamily: element.fontFamily,
                          backgroundColor: element.backgroundColor,
                        }}
                      >
                        {element.content}
                      </div>
                    )}
                    {element.type === "image" && (
                      <img
                        src={element.src || "/placeholder.svg"}
                        alt="Canvas element"
                        className="w-full h-full object-cover"
                      />
                    )}
                    {element.type === "shape" && (
                      <div
                        className={`w-full h-full ${element.type === "circle" ? "rounded-full" : ""}`}
                        style={{
                          backgroundColor: element.backgroundColor,
                          border: `2px solid ${element.color}`,
                        }}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-80 bg-white border-l flex flex-col">
          <div className="p-4 border-b">
            <div className="flex items-center space-x-2">
              <Layers className="w-5 h-5" />
              <h3 className="font-semibold">Layers</h3>
            </div>
          </div>

          <LayerPanel
            elements={elements}
            selectedElement={selectedElement}
            onSelectElement={setSelectedElement}
            onUpdateElement={updateElement}
            onDeleteElement={deleteElement}
            onDuplicateElement={duplicateElement}
          />

          {selectedElementData && (
            <>
              <div className="p-4 border-b">
                <div className="flex items-center space-x-2">
                  <Settings className="w-5 h-5" />
                  <h3 className="font-semibold">Properties</h3>
                </div>
              </div>

              <PropertiesPanel
                element={selectedElementData}
                onUpdateElement={(updates) => updateElement(selectedElementData.id, updates)}
              />
            </>
          )}
        </div>
      </div>
    </div>
  )
}
