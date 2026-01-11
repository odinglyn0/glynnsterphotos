'use client'

import { useEffect, useRef } from 'react'

export function InfoRenderer() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const text = 'info@'
    const separator = '|'

    const tempEl = document.createElement('span')
    tempEl.style.fontFamily = 'var(--font-geist-mono)'
    tempEl.className = 'font-mono'
    document.body.appendChild(tempEl)
    const computedFont = window.getComputedStyle(tempEl).fontFamily
    document.body.removeChild(tempEl)

    const dpr = Math.max(window.devicePixelRatio || 1, 2)
    const fontSize = 12
    
    ctx.font = `${fontSize}px ${computedFont}`
    const textWidth = ctx.measureText(text).width
    const sepWidth = ctx.measureText(separator).width
    const gap = 8
    
    const totalWidth = textWidth + gap + sepWidth
    
    canvas.width = totalWidth * dpr
    canvas.height = fontSize * 1.5 * dpr
    
    canvas.style.width = `${totalWidth}px`
    canvas.style.height = `${fontSize * 1.5}px`
    
    ctx.scale(dpr, dpr)
    ctx.font = `${fontSize}px ${computedFont}`
    ctx.textBaseline = 'middle'

    ctx.imageSmoothingEnabled = true
    ctx.imageSmoothingQuality = 'high'

    ctx.fillStyle = '#ffffff'
    ctx.fillText(text, 0, (fontSize * 1.5) / 2)
    
    ctx.fillStyle = 'rgba(255, 255, 255, 0.3)'
    ctx.fillText(separator, textWidth + gap, (fontSize * 1.5) / 2)

  }, [])

  return (
    <canvas 
      ref={canvasRef} 
      className="inline-block"
      aria-label="info@"
      role="img"
    />
  )
}
