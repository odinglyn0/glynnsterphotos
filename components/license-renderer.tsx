'use client'

import { useEffect, useRef } from 'react'

export function LicenseRenderer() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const text = "Copy my photos without credit as an individual and ill be mad, do it commercially with more than 5k MRR and i will sue you. okay we good? even if we arent, this is still going to be enforced"

    const render = () => {
      const computedStyle = getComputedStyle(document.documentElement)
      const monoFont = computedStyle.getPropertyValue('--font-geist-mono').trim() || 'monospace'
      
      const isMd = window.innerWidth >= 768
      const fontSize = isMd ? 14 : 12
      const lineHeightMultiplier = 1.625
      const lineHeight = fontSize * lineHeightMultiplier

      const dpr = window.devicePixelRatio || 1
      const parentWidth = Math.min(window.innerWidth - 32, 512)

      const containerWidth = canvas.clientWidth

      ctx.font = `${fontSize}px ${monoFont}`
      
      const words = text.split(' ')
      const lines = []
      let currentLine = words[0]

      for (let i = 1; i < words.length; i++) {
        const word = words[i]
        const width = ctx.measureText(currentLine + " " + word).width
        if (width < containerWidth) {
          currentLine += " " + word
        } else {
          lines.push(currentLine)
          currentLine = word
        }
      }
      lines.push(currentLine)

      const totalHeight = lines.length * lineHeight

      canvas.width = containerWidth * dpr
      canvas.height = totalHeight * dpr

      ctx.scale(dpr, dpr)

      ctx.font = `${fontSize}px ${monoFont}`
      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'

      const x = containerWidth / 2
      let y = lineHeight / 2

      lines.forEach(line => {
        ctx.fillText(line, x, y)
        y += lineHeight
      })
    }

    window.addEventListener('resize', render)

    render()
    document.fonts.ready.then(render)

    return () => {
      window.removeEventListener('resize', render)
    }
  }, [])

  return (
    <canvas 
      ref={canvasRef} 
      className="w-full max-w-lg mb-12 pointer-events-none"
      style={{ width: '100%' }}
    />
  )
}
