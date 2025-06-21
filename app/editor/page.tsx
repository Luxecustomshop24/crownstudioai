"use client"

import { useState, useRef, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { LuxeLogo } from "@/components/luxe-logo"
import { TokenDisplay } from "@/components/token-display"
import {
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
import { trackDesignCreated, trackFeatureUsage, trackExport } from "@/components/analytics"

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
  const [tool, setToolState] = useState<"select" | "text" | "image" | "rectangle" | "circle">("select")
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
      content: type === "text" ? "Your royal text here" : undefined,
      src: type === "image" ? "/placeholder.svg?height=150&width=150" : undefined,
      color: type === "text" ? "#FFD700" : "#FFD700",
      backgroundColor: type === "shape" ? "#1a1a1a" : "transparent",
      fontSize: type === "text" ? 24 : undefined,
      fontFamily: type === "text" ? "Inter" : undefined,
      rotation: 0,
      opacity: 1,
      visible: true,
      locked: false,
    }
    setElements([...elements, newElement])
    setSelectedElement(newElement.id)

    // Track design element creation
    trackDesignCreated(type, false)
    trackFeatureUsage("add_element", type)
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

  const handleApplyPalette = useCallback((palette: any[]) => {
    console.log("Applying royal palette:", palette)
  }, [])

  const handleApplyContent = useCallback((content: any) => {
    console.log("Applying royal content:", content)
  }, [])

  const setTool = (newTool: typeof tool) => {
    trackFeatureUsage("tool_select", newTool)
    setToolState(newTool)
  }

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-slate-950 to-gray-900">
      {/* Royal Header */}
      <header className="bg-black/40 backdrop-blur-xl border-b border-yellow-500/30 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <LuxeLogo size="sm" />
          <Separator orientation="vertical" className="h-6 bg-yellow-500/30" />
          <Input
            placeholder="Untitled Royal Design"
            className="w-48 border-0 bg-black/20 text-white placeholder:text-gray-400"
          />
        </div>

        <div className="flex items-center space-x-3">
          <TokenDisplay />
          <Separator orientation="vertical" className="h-6 bg-yellow-500/30" />
          <Button variant="outline" size="sm" className="border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10">
            <Undo className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="sm" className="border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10">
            <Redo className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="sm" className="border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10">
            <Save className="w-4 h-4 mr-1" />
            Save
          </Button>
          <Button
            size="sm"
            className="bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700 text-black font-semibold"
            onClick={() => {
              trackExport("png", "custom_design")
              trackFeatureUsage("export", "png")
            }}
          >
            <Download className="w-4 h-4 mr-1" />
            Export
          </Button>
        </div>
      </header>

      <div className="flex-1 flex">
        {/* Left Sidebar */}
        <div className="w-16 bg-black/20 backdrop-blur-xl border-r border-yellow-500/20 flex flex-col items-center py-4 space-y-2">
          <Button
            variant={tool === "select" ? "default" : "ghost"}
            size="sm"
            onClick={() => setTool("select")}
            className={`w-10 h-10 p-0 ${tool === "select" ? "bg-gradient-to-r from-yellow-500 to-amber-600 text-black" : "text-yellow-400 hover:bg-yellow-500/10"}`}
          >
            <Move className="w-4 h-4" />
          </Button>
          <Button
            variant={tool === "text" ? "default" : "ghost"}
            size="sm"
            onClick={() => setTool("text")}
            className={`w-10 h-10 p-0 ${tool === "text" ? "bg-gradient-to-r from-yellow-500 to-amber-600 text-black" : "text-yellow-400 hover:bg-yellow-500/10"}`}
          >
            <Type className="w-4 h-4" />
          </Button>
          <Button
            variant={tool === "image" ? "default" : "ghost"}
            size="sm"
            onClick={() => setTool("image")}
            className={`w-10 h-10 p-0 ${tool === "image" ? "bg-gradient-to-r from-yellow-500 to-amber-600 text-black" : "text-yellow-400 hover:bg-yellow-500/10"}`}
          >
            <ImageIcon className="w-4 h-4" />
          </Button>
          <Button
            variant={tool === "rectangle" ? "default" : "ghost"}
            size="sm"
            onClick={() => setTool("rectangle")}
            className={`w-10 h-10 p-0 ${tool === "rectangle" ? "bg-gradient-to-r from-yellow-500 to-amber-600 text-black" : "text-yellow-400 hover:bg-yellow-500/10"}`}
          >
            <Square className="w-4 h-4" />
          </Button>
          <Button
            variant={tool === "circle" ? "default" : "ghost"}
            size="sm"
            onClick={() => setTool("circle")}
            className={`w-10 h-10 p-0 ${tool === "circle" ? "bg-gradient-to-r from-yellow-500 to-amber-600 text-black" : "text-yellow-400 hover:bg-yellow-500/10"}`}
          >
            <Circle className="w-4 h-4" />
          </Button>
          <Separator className="w-8 bg-yellow-500/30" />
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowAI(!showAI)}
            className={`w-10 h-10 p-0 ${showAI ? "bg-yellow-500/20 text-yellow-400" : "text-yellow-400 hover:bg-yellow-500/10"}`}
          >
            <Wand2 className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowTemplates(!showTemplates)}
            className={`w-10 h-10 p-0 ${showTemplates ? "bg-yellow-500/20 text-yellow-400" : "text-yellow-400 hover:bg-yellow-500/10"}`}
          >
            <Grid className="w-4 h-4" />
          </Button>
        </div>

        {/* Secondary Sidebar */}
        <div className="w-64 bg-black/20 backdrop-blur-xl border-r border-yellow-500/20">
          {showAI && (
            <AIDesignAgent
              onAddElement={addElement}
              onApplyPalette={handleApplyPalette}
              onApplyContent={handleApplyContent}
            />
          )}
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
              <h3 className="font-semibold mb-4 text-yellow-400">Royal Tools</h3>
              <div className="space-y-2">
                <Button
                  variant="outline"
                  className="w-full justify-start border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10"
                  onClick={() => addElement("text")}
                >
                  <Type className="w-4 h-4 mr-2" />
                  Add Royal Text
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10"
                  onClick={() => addElement("image")}
                >
                  <ImageIcon className="w-4 h-4 mr-2" />
                  Add Image
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10"
                  onClick={() => addElement("rectangle")}
                >
                  <Square className="w-4 h-4 mr-2" />
                  Add Rectangle
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10"
                  onClick={() => addElement("circle")}
                >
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
          <div className="bg-black/20 backdrop-blur-xl border-b border-yellow-500/20 px-4 py-2 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Button
                variant={showGrid ? "default" : "outline"}
                size="sm"
                onClick={() => setShowGrid(!showGrid)}
                className={
                  showGrid
                    ? "bg-gradient-to-r from-yellow-500 to-amber-600 text-black"
                    : "border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10"
                }
              >
                <Grid className="w-4 h-4" />
              </Button>
              <Button
                variant={showRulers ? "default" : "outline"}
                size="sm"
                onClick={() => setShowRulers(!showRulers)}
                className={
                  showRulers
                    ? "bg-gradient-to-r from-yellow-500 to-amber-600 text-black"
                    : "border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10"
                }
              >
                <Ruler className="w-4 h-4" />
              </Button>
            </div>

            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setZoom(Math.max(25, zoom - 25))}
                className="border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10"
              >
                <ZoomOut className="w-4 h-4" />
              </Button>
              <span className="text-sm font-medium w-12 text-center text-yellow-400">{zoom}%</span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setZoom(Math.min(400, zoom + 25))}
                className="border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10"
              >
                <ZoomIn className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Canvas */}
          <div className="flex-1 overflow-auto bg-gradient-to-br from-gray-800 to-gray-900 p-8">
            <div
              className="mx-auto bg-white shadow-2xl shadow-yellow-500/10 border border-yellow-500/20"
              style={{ width: "800px", height: "600px", position: "relative" }}
            >
              {showGrid && (
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "linear-gradient(#FFD700 1px, transparent 1px), linear-gradient(90deg, #FFD700 1px, transparent 1px)",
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
                      selectedElement === element.id
                        ? "border-yellow-500 shadow-lg shadow-yellow-500/25"
                        : "border-transparent"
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
        <div className="w-80 bg-black/20 backdrop-blur-xl border-l border-yellow-500/20 flex flex-col">
          <div className="p-4 border-b border-yellow-500/20">
            <div className="flex items-center space-x-2">
              <Layers className="w-5 h-5 text-yellow-500" />
              <h3 className="font-semibold text-yellow-400">Layers</h3>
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
              <div className="p-4 border-b border-yellow-500/20">
                <div className="flex items-center space-x-2">
                  <Settings className="w-5 h-5 text-yellow-500" />
                  <h3 className="font-semibold text-yellow-400">Properties</h3>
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
