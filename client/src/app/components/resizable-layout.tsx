"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ResizableLayoutProps {
  children: [React.ReactNode, React.ReactNode]
}

export default function ResizableLayout({ children }: ResizableLayoutProps) {
  const [aiWidth, setAiWidth] = useState(35) // AI section takes 35% by default
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const handleMouseDown = () => {
    setIsDragging(true)
  }

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging || !containerRef.current) return

      const containerRect = containerRef.current.getBoundingClientRect()
      const newWidth = ((containerRect.right - e.clientX) / containerRect.width) * 100

      // Constrain between 25% and 60%
      const clampedWidth = Math.max(25, Math.min(60, newWidth))
      setAiWidth(clampedWidth)
    }

    const handleMouseUp = () => {
      setIsDragging(false)
    }

    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove)
      document.addEventListener("mouseup", handleMouseUp)
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseup", handleMouseUp)
    }
  }, [isDragging])

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed)
  }

  return (
    <div ref={containerRef} className="flex h-full w-full relative">
      {/* Articles Section */}
      <div
        className="flex-1 overflow-y-auto"
        style={{
          width: isCollapsed ? "100%" : `${100 - aiWidth}%`,
        }}
      >
        {children[0]}
      </div>

      {/* Resizable Divider */}
      {!isCollapsed && (
        <div
          className="relative w-1 bg-border hover:bg-accent transition-colors cursor-col-resize group"
          onMouseDown={handleMouseDown}
        >
          <div className="absolute inset-y-0 -left-1 -right-1 group-hover:bg-accent/20" />
        </div>
      )}

      {/* AI Section */}
      <div
        className={`relative bg-card border-l border-border transition-all duration-300 ${isCollapsed ? "w-0" : ""}`}
        style={{
          width: isCollapsed ? 0 : `${aiWidth}%`,
        }}
      >
        {/* Toggle Button */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 z-10 h-8 w-8 rounded-full bg-card border border-border shadow-sm hover:bg-accent"
          onClick={toggleCollapse}
        >
          {isCollapsed ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
        </Button>

        {!isCollapsed && <div className="h-full overflow-hidden">{children[1]}</div>}
      </div>
    </div>
  )
}
