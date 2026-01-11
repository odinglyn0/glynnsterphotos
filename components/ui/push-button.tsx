'use client'

import { ButtonHTMLAttributes, forwardRef, useState } from 'react'
import { cn } from '@/lib/utils'

interface PushButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'accept' | 'decline' | 'default'
}

export const PushButton = forwardRef<HTMLButtonElement, PushButtonProps>(
  ({ className, variant = 'default', children, onClick, ...props }, ref) => {
    const [isPressed, setIsPressed] = useState(false)
    const [isHovered, setIsHovered] = useState(false)

    const variants = {
      accept: 'bg-[#22c55e] border-[#16a34a] text-white shadow-[0_6px_0_0_#16a34a] hover:shadow-[0_4px_0_0_#16a34a]',
      decline: 'bg-[#ef4444] border-[#dc2626] text-white shadow-[0_6px_0_0_#dc2626] hover:shadow-[0_4px_0_0_#dc2626]',
      default: 'bg-zinc-100 border-zinc-300 text-zinc-900 shadow-[0_6px_0_0_#a1a1aa] hover:shadow-[0_4px_0_0_#a1a1aa]'
    }

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      setIsPressed(true)
      setTimeout(() => {
        onClick?.(e)
      }, 250)
    }

    return (
      <button
        ref={ref}
        onClick={handleClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={cn(
          'px-6 py-2.5 rounded-lg font-bold text-sm',
          'border-b-4 border-l-2 border-r-2',
          'transition-all duration-100 ease-out',
          'select-none cursor-pointer',
          !isPressed && 'hover:-translate-y-0.5',
          isPressed ? 'translate-y-1 shadow-[0_2px_0_0] pointer-events-none' : '',
          variants[variant],
          className
        )}
        {...props}
      >
        <span className="relative inline-block">
          {children}
          <span className={cn(
            'absolute bottom-0 left-0 h-[2px] bg-current',
            isHovered ? 'w-full transition-[width] duration-[190ms] ease-in' : 'w-0 transition-[width] duration-[120ms] ease-out'
          )} />
        </span>
      </button>
    )
  }
)

PushButton.displayName = 'PushButton'