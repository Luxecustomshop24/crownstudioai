"use client"

import { Button } from "@/components/ui/button"
import { Eye, EyeOff, Lock, Unlock, Copy, Trash2 } from "lucide-react"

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

interface LayerPanelProps {
  elements: CanvasElement[]
  selectedElement: string | null
  onSelectElement: (id: string) => void
  onUpdateElement: (id: string, updates: Partial<CanvasElement>) => void
  onDeleteElement: (id: string) => void
  onDuplicateElement: (id: string) => void
}

export function LayerPanel({
  elements,
  selectedElement,
  onSelectElement,
  onUpdateElement,
  onDeleteElement,
  onDuplicateElement,
}: LayerPanelProps) {
  const getElementIcon = (type: string) => {
    switch (type) {
      case "text":
        return "T"
      case "image":
        return "🖼️"
      case "shape":
        return "⬜"
      default:
        return "?"
    }
  }

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="p-4 space-y-2">
        {elements.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p className="text-sm">No layers yet</p>
            <p className="text-xs">Add elements to see them here</p>
          </div>
        ) : (
          elements.map((element) => (
            <div
              key={element.id}
              className={`flex items-center space-x-2 p-2 rounded cursor-pointer hover:bg-gray-50 ${
                selectedElement === element.id ? "bg-blue-50 border border-blue-200" : ""
              }`}
              onClick={() => onSelectElement(element.id)}
            >
              <span className="text-sm w-6 text-center">{getElementIcon(element.type)}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">
                  {element.type === "text" ? element.content : `${element.type} ${element.id.slice(-4)}`}
                </p>
                <p className="text-xs text-gray-500 capitalize">{element.type}</p>
              </div>
              <div className="flex items-center space-x-1">
                <Button
                  variant="ghost"
                  size="sm"
                  className="p-1 h-6 w-6"
                  onClick={(e) => {
                    e.stopPropagation()
                    onUpdateElement(element.id, { visible: !element.visible })
                  }}
                >
                  {element.visible !== false ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="p-1 h-6 w-6"
                  onClick={(e) => {
                    e.stopPropagation()
                    onUpdateElement(element.id, { locked: !element.locked })
                  }}
                >
                  {element.locked ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="p-1 h-6 w-6"
                  onClick={(e) => {
                    e.stopPropagation()
                    onDuplicateElement(element.id)
                  }}
                >
                  <Copy className="w-3 h-3" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="p-1 h-6 w-6 text-red-500 hover:text-red-700"
                  onClick={(e) => {
                    e.stopPropagation()
                    onDeleteElement(element.id)
                  }}
                >
                  <Trash2 className="w-3 h-3" />
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
