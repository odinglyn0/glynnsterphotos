'use client'

import { useEffect, useRef } from 'react'

const isDataDomeEnabled = process.env.NEXT_PUBLIC_DATADOME_ENABLED === 'true';

export function CookieRenderer() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const render = () => {
      const computedStyle = getComputedStyle(document.documentElement)
      const monoFont = computedStyle.getPropertyValue('--font-geist-mono').trim() || 'monospace'
      
      const isMd = window.innerWidth >= 768
      const baseFontSize = isMd ? 14 : 12
      const metaFontSize = 10
      const lineHeightMultiplier = 1.625
      const dpr = window.devicePixelRatio || 1
      const containerWidth = canvas.clientWidth
      const wrapText = (text: string, fontSize: number, fontFace: string, isBold: boolean, letterSpacing: number = 0) => {
        const fontWeight = isBold ? 'bold' : 'normal'
        ctx.font = `${fontWeight} ${fontSize}px ${fontFace}`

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
        return lines
      }

      const items = [
        ...(isDataDomeEnabled ? [{
          title: 'DataDome',
          desc: 'Bot protection/security service.',
          meta: 'Essential/Functional'
        }] : []),
        {
          title: 'Cloudflare',
          desc: 'CDN provider used for blocking people i dont like and it does analytics.',
          meta: 'Essential/Functional • Performance/Analytics'
        },
        {
          title: 'Intercom',
          desc: 'Live chat/contact system for business stuff.',
          meta: 'Essential/Functional'
        },
        {
          title: 'PostHog',
          desc: 'My very very creepy analytics provider that watches your every move.',
          meta: 'Performance/Analytics'
        }
      ]

      const introText = "This site uses cookies which is insane by modern standards. Here are the culprits:"
      let cursorY = 0
      const baseLineHeight = baseFontSize * lineHeightMultiplier
      const introLines = wrapText(introText, baseFontSize, monoFont, false)
      const introHeight = introLines.length * baseLineHeight
      cursorY += introHeight + 24

      const itemLayouts = items.map(item => {
        const titleLines = wrapText(item.title, baseFontSize, monoFont, true)
        const titleHeight = titleLines.length * baseLineHeight

        const descLines = wrapText(item.desc, baseFontSize, monoFont, false)
        const descHeight = descLines.length * baseLineHeight

        const metaText = item.meta.toUpperCase()
        ctx.font = `normal ${metaFontSize}px ${monoFont}` 

        const metaLines = []
        const metaWords = metaText.split(' ')
        let currentMetaLine = metaWords[0]
        for (let i = 1; i < metaWords.length; i++) {
          const word = metaWords[i]
          if (ctx.measureText(currentMetaLine + " " + word).width < containerWidth) {
            currentMetaLine += " " + word
          } else {
            metaLines.push(currentMetaLine)
            currentMetaLine = word
          }
        }
        metaLines.push(currentMetaLine)

        const metaLineHeight = metaFontSize * 1.5
        const metaHeight = metaLines.length * metaLineHeight

        return {
          titleLines, titleHeight,
          descLines, descHeight,
          metaLines, metaHeight, metaLineHeight
        }
      })

      itemLayouts.forEach((layout, index) => {
        cursorY += layout.titleHeight
        cursorY += 4
        cursorY += layout.descHeight
        cursorY += 4
        cursorY += layout.metaHeight
        
        if (index < itemLayouts.length - 1) {
          cursorY += 16
        }
      })

      const totalHeight = cursorY

      canvas.width = containerWidth * dpr
      canvas.height = totalHeight * dpr
      ctx.scale(dpr, dpr)
      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)'
      ctx.textBaseline = 'top'

      let y = 0
      
      ctx.font = `normal ${baseFontSize}px ${monoFont}`
      ctx.textAlign = 'center'
      introLines.forEach(line => {
        ctx.fillText(line, containerWidth / 2, y)
        y += baseLineHeight
      })
      
      y += 24

      ctx.textAlign = 'left'
      itemLayouts.forEach((layout, index) => {
        ctx.font = `bold ${baseFontSize}px ${monoFont}`
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)'
        layout.titleLines.forEach(line => {
          ctx.fillText(line, 0, y)
          y += baseLineHeight
        })
        y += 4

        ctx.font = `normal ${baseFontSize}px ${monoFont}`
        layout.descLines.forEach(line => {
          ctx.fillText(line, 0, y)
          y += baseLineHeight
        })
        y += 4

        ctx.font = `normal ${metaFontSize}px ${monoFont}`
        ctx.fillStyle = 'rgba(255, 255, 255, 0.48)'
        if (ctx.letterSpacing) ctx.letterSpacing = "0.05em"

        layout.metaLines.forEach(line => {
          ctx.fillText(line, 0, y)
          y += layout.metaLineHeight
        })
        if (ctx.letterSpacing) ctx.letterSpacing = "0px"

        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)'

        if (index < itemLayouts.length - 1) {
          y += 16
        }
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
