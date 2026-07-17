"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface SliderProps {
  value: number
  onValueChange: (value: number) => void
  min?: number
  max?: number
  step?: number
  className?: string
}

export function Slider({
  value,
  onValueChange,
  min = 1,
  max = 5,
  step = 0.5,
  className,
}: SliderProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onValueChange(parseFloat(e.target.value))
  }

  const percentage = ((value - min) / (max - min)) * 100

  return (
    <div className={cn("relative w-full", className)}>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={handleChange}
        className="w-full h-2 bg-neutral-200 rounded-full appearance-none cursor-pointer accent-orange-500"
        style={{
          background: `linear-gradient(to right, #f97316 0%, #f97316 ${percentage}%, #e5e5e5 ${percentage}%, #e5e5e5 100%)`,
        }}
      />
      <div className="flex justify-between mt-1 text-xs text-neutral-400">
        <span>{min}</span>
        <span className="font-semibold text-orange-500">{value}</span>
        <span>{max}</span>
      </div>
    </div>
  )
}
