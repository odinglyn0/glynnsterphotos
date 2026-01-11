'use client'

import { useEffect, useRef } from 'react'

export function CopyrightRenderer() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const text = '© 2025 ODIN G'

    const tempEl = document.createElement('span')
    tempEl.style.fontFamily = 'var(--font-geist-mono)'
    tempEl.style.fontSize = '11px'
    tempEl.style.fontWeight = '600'
    tempEl.style.textTransform = 'uppercase'
    tempEl.className = 'font-mono'
    document.body.appendChild(tempEl)
    const computedFont = window.getComputedStyle(tempEl).fontFamily
    document.body.removeChild(tempEl)

    const dpr = Math.max(window.devicePixelRatio || 1, 2)
    
    const fontSize = 11
    ctx.font = `600 ${fontSize}px ${computedFont}`
    const metrics = ctx.measureText(text)
    
    canvas.width = metrics.width * dpr
    canvas.height = fontSize * 1.5 * dpr
    
    canvas.style.width = `${metrics.width}px`
    canvas.style.height = `${fontSize * 1.5}px`
    
    ctx.scale(dpr, dpr)
    
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--foreground') || '#171717'
    
    ctx.font = `600 ${fontSize}px ${computedFont}`
    ctx.textBaseline = 'middle'
    ctx.imageSmoothingEnabled = true
    ctx.imageSmoothingQuality = 'high'
    ctx.fillText(text, 0, (fontSize * 1.5) / 2 + 1)

  }, [])

  return (
    <canvas 
      ref={canvasRef} 
      className="inline-block opacity-100"
      aria-label="Copyright 2025 Odin G"
      role="img"
    />
  )
}
