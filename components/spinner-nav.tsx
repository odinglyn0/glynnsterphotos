'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useIsMobile } from '@/hooks/use-mobile'

const pages = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'License', path: '/license' },
  { name: 'Cookies', path: '/cookies' },
]

export function SpinnerNav() {
  const pathname = usePathname()
  const isMobile = useIsMobile()
  const [rotation, setRotation] = useState(0)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const lastTouchRef = useRef<number | null>(null)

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

  const handleTouchStart = (e: React.TouchEvent) => {
    const target = e.target as HTMLElement
    // Only handle touch on the spinner container, not on links
    if (target.tagName === 'A') return
    lastTouchRef.current = e.touches[0].clientY
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (lastTouchRef.current === null) return
    
    const target = e.target as HTMLElement
    // Only prevent default on the spinner container, not on links
    if (target.tagName !== 'A') {
      e.preventDefault()
    }
    
    const touchCurrent = e.touches[0].clientY
    const diff = lastTouchRef.current - touchCurrent
    
    // Smoother rotation with better sensitivity
    setRotation((prev) => prev - diff * 0.8)
    lastTouchRef.current = touchCurrent
  }

  const handleTouchEnd = () => {
    if (lastTouchRef.current === null) return
    lastTouchRef.current = null
    
    // Snap to nearest item
    const nearestIndex = Math.round(-rotation / 80)
    const snappedRotation = -nearestIndex * 80
    setRotation(snappedRotation)
    
    startResetTimer()
  }

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, targetPath: string) => {
    // Find the target page index
    const targetIndex = pages.findIndex(page => page.path === targetPath)
    if (targetIndex !== -1) {
      // Set rotation to the target immediately to prevent jumping
      setRotation(-targetIndex * 80)
    }
    
    if (isMobile) {
      setIsMenuOpen(false)
    }
  }

  // Mobile hamburger menu
  if (isMobile) {
    return (
      <>
        {/* Hamburger button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="fixed top-6 left-6 z-[100] w-10 h-10 flex flex-col items-center justify-center gap-1.5 pointer-events-auto"
          aria-label="Toggle menu"
        >
          <span 
            className={`w-6 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}
          />
          <span 
            className={`w-6 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}
          />
          <span 
            className={`w-6 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}
          />
        </button>

        {/* Full-page menu overlay */}
        <div
          className={`fixed inset-0 bg-black z-[90] transition-opacity duration-300 ${
            isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
        >
          <div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-full overflow-hidden flex items-center justify-center"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div 
              ref={containerRef}
              className="relative h-full w-full flex flex-col items-center justify-center"
              style={{
                transform: `translateY(${rotation}px)`,
                transition: lastTouchRef.current !== null ? 'none' : 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
              }}
              onWheel={handleWheel}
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
                      onClick={(e) => handleLinkClick(e, page.path)}
                      className="absolute font-mono uppercase tracking-widest whitespace-nowrap text-center touch-manipulation"
                      style={{
                        top: `${position}px`,
                        fontSize: isCurrent ? '2rem' : '1.5rem',
                        fontWeight: isCurrent ? 700 : 400,
                        opacity: isCurrent ? 1 : 0.3,
                        color: 'white',
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                        transform: `scale(${isCurrent ? 1 : 0.75})`,
                        filter: isCurrent ? 'blur(0px)' : 'blur(2px)',
                        pointerEvents: isCurrent ? 'auto' : 'none',
                        WebkitTapHighlightColor: 'transparent',
                      }}
                    >
                      {page.name}
                    </Link>
                  )
                })
              )}
            </div>
          </div>
        </div>
      </>
    )
  }

  // Desktop version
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
