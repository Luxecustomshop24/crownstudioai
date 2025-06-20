"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"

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

interface PropertiesPanelProps {
  element: CanvasElement
  onUpdateElement: (updates: Partial<CanvasElement>) => void
}

export function PropertiesPanel({ element, onUpdateElement }: PropertiesPanelProps) {
  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4">
      {/* Position & Size */}
      <div className="space-y-3">
        <h4 className="text-sm font-medium">Position & Size</h4>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <Label htmlFor="x" className="text-xs">
              X
            </Label>
            <Input
              id="x"
              type="number"
              value={element.x}
              onChange={(e) => onUpdateElement({ x: Number.parseInt(e.target.value) || 0 })}
              className="h-8"
            />
          </div>
          <div>
            <Label htmlFor="y" className="text-xs">
              Y
            </Label>
            <Input
              id="y"
              type="number"
              value={element.y}
              onChange={(e) => onUpdateElement({ y: Number.parseInt(e.target.value) || 0 })}
              className="h-8"
            />
          </div>
          <div>
            <Label htmlFor="width" className="text-xs">
              Width
            </Label>
            <Input
              id="width"
              type="number"
              value={element.width}
              onChange={(e) => onUpdateElement({ width: Number.parseInt(e.target.value) || 0 })}
              className="h-8"
            />
          </div>
          <div>
            <Label htmlFor="height" className="text-xs">
              Height
            </Label>
            <Input
              id="height"
              type="number"
              value={element.height}
              onChange={(e) => onUpdateElement({ height: Number.parseInt(e.target.value) || 0 })}
              className="h-8"
            />
          </div>
        </div>
      </div>

      {/* Text Properties */}
      {element.type === "text" && (
        <div className="space-y-3">
          <h4 className="text-sm font-medium">Text</h4>
          <div>
            <Label htmlFor="content" className="text-xs">
              Content
            </Label>
            <Textarea
              id="content"
              value={element.content || ""}
              onChange={(e) => onUpdateElement({ content: e.target.value })}
              className="min-h-[60px]"
            />
          </div>
          <div>
            <Label htmlFor="fontSize" className="text-xs">
              Font Size
            </Label>
            <Input
              id="fontSize"
              type="number"
              value={element.fontSize || 16}
              onChange={(e) => onUpdateElement({ fontSize: Number.parseInt(e.target.value) || 16 })}
              className="h-8"
            />
          </div>
          <div>
            <Label htmlFor="fontFamily" className="text-xs">
              Font Family
            </Label>
            <Select
              value={element.fontFamily || "Inter"}
              onValueChange={(value) => onUpdateElement({ fontFamily: value })}
            >
              <SelectTrigger className="h-8">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Inter">Inter</SelectItem>
                <SelectItem value="Arial">Arial</SelectItem>
                <SelectItem value="Helvetica">Helvetica</SelectItem>
                <SelectItem value="Times New Roman">Times New Roman</SelectItem>
                <SelectItem value="Georgia">Georgia</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="textColor" className="text-xs">
              Text Color
            </Label>
            <Input
              id="textColor"
              type="color"
              value={element.color || "#000000"}
              onChange={(e) => onUpdateElement({ color: e.target.value })}
              className="h-8"
            />
          </div>
        </div>
      )}

      {/* Image Properties */}
      {element.type === "image" && (
        <div className="space-y-3">
          <h4 className="text-sm font-medium">Image</h4>
          <div>
            <Label htmlFor="src" className="text-xs">
              Image URL
            </Label>
            <Input
              id="src"
              value={element.src || ""}
              onChange={(e) => onUpdateElement({ src: e.target.value })}
              className="h-8"
            />
          </div>
        </div>
      )}

      {/* Shape Properties */}
      {element.type === "shape" && (
        <div className="space-y-3">
          <h4 className="text-sm font-medium">Shape</h4>
          <div>
            <Label htmlFor="backgroundColor" className="text-xs">
              Fill Color
            </Label>
            <Input
              id="backgroundColor"
              type="color"
              value={element.backgroundColor || "#e5e7eb"}
              onChange={(e) => onUpdateElement({ backgroundColor: e.target.value })}
              className="h-8"
            />
          </div>
          <div>
            <Label htmlFor="borderColor" className="text-xs">
              Border Color
            </Label>
            <Input
              id="borderColor"
              type="color"
              value={element.color || "#3b82f6"}
              onChange={(e) => onUpdateElement({ color: e.target.value })}
              className="h-8"
            />
          </div>
        </div>
      )}

      {/* Transform */}
      <div className="space-y-3">
        <h4 className="text-sm font-medium">Transform</h4>
        <div>
          <Label htmlFor="rotation" className="text-xs">
            Rotation: {element.rotation || 0}°
          </Label>
          <Slider
            id="rotation"
            min={-180}
            max={180}
            step={1}
            value={[element.rotation || 0]}
            onValueChange={(value) => onUpdateElement({ rotation: value[0] })}
            className="mt-2"
          />
        </div>
        <div>
          <Label htmlFor="opacity" className="text-xs">
            Opacity: {Math.round((element.opacity || 1) * 100)}%
          </Label>
          <Slider
            id="opacity"
            min={0}
            max={1}
            step={0.01}
            value={[element.opacity || 1]}
            onValueChange={(value) => onUpdateElement({ opacity: value[0] })}
            className="mt-2"
          />
        </div>
      </div>
    </div>
  )
}
