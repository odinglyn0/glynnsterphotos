'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const pages = [
  { name: 'Home', path: '/' },
  { name: 'License', path: '/license' },
  { name: 'Cookies', path: '/cookies' },
]

export function SpinnerNav() {
  const pathname = usePathname()
  const [rotation, setRotation] = useState(0)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const currentIndex = pages.findIndex(page => page.path === pathname)
    if (currentIndex !== -1) {
      setRotation(-currentIndex * 80)
    }
  }, [pathname])

  const resetToCurrentPage = () => {
    const currentIndex = pages.findIndex(page => page.path === pathname)
    if (currentIndex !== -1) {
      setRotation(-currentIndex * 80)
    }
  }

  const startResetTimer = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    timeoutRef.current = setTimeout(() => {
      resetToCurrentPage()
    }, 5000)
  }

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (!containerRef.current) return
      
      const rect = containerRef.current.getBoundingClientRect()
      const distance = Math.sqrt(
        Math.pow(Math.min(Math.abs(e.clientX - rect.left), Math.abs(e.clientX - rect.right)), 2) +
        Math.pow(Math.min(Math.abs(e.clientY - rect.top), Math.abs(e.clientY - rect.bottom)), 2)
      )
      
      if (distance > 25) {
        resetToCurrentPage()
      }
    }

    document.addEventListener('click', handleClick)
    return () => {
      document.removeEventListener('click', handleClick)
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [pathname])

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault()
    setRotation((prev) => prev + (e.deltaY > 0 ? -80 : 80))
    startResetTimer()
  }

  return (
    <div 
      ref={containerRef}
      className="fixed right-16 top-1/2 -translate-y-1/2 h-32 w-48 overflow-hidden pointer-events-auto z-50 flex items-center justify-end"
      onWheel={handleWheel}
    >
      <div 
        className="relative h-full w-full flex flex-col items-end justify-center"
        style={{
          transform: `translateY(${rotation}px)`,
          transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
        }}
      >
        {[...Array(100)].map((_, repeatIndex) => 
          pages.map((page, index) => {
            const globalIndex = (repeatIndex - 50) * pages.length + index
            const position = globalIndex * 80
            const distanceFromCenter = Math.abs(position + rotation)
            const isCurrent = distanceFromCenter < 40
            
            return (
              <Link
                key={`${repeatIndex}-${page.path}`}
                href={page.path}
                className="absolute right-0 font-mono uppercase tracking-widest whitespace-nowrap text-right"
                style={{
                  top: `${position}px`,
                  fontSize: isCurrent ? '1.75rem' : '1.25rem',
                  fontWeight: isCurrent ? 700 : 400,
                  opacity: isCurrent ? 1 : 0.3,
                  color: 'white',
                  transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                  transform: `scale(${isCurrent ? 1 : 0.75})`,
                  filter: isCurrent ? 'blur(0px)' : 'blur(2px)',
                  pointerEvents: isCurrent ? 'auto' : 'none',
                }}
              >
                {page.name}
              </Link>
            )
          })
        )}
      </div>
    </div>
  )
}
