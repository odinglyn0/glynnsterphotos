'use client'

import { useState, useEffect } from 'react'
import { usePostHog } from 'posthog-js/react'
import { X } from 'lucide-react'
import Link from 'next/link'
import { PushButton } from '@/components/ui/push-button'
import { cn } from '@/lib/utils'

export function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false)
  const [isExiting, setIsExiting] = useState(false)
  const posthog = usePostHog()

  useEffect(() => {
    const seen = localStorage.getItem('cookie_consent_seen')
    if (!seen) {
      setIsVisible(true)
    }
  }, [])

  const handleAccept = () => {
    setIsExiting(true)
    setTimeout(() => {
      posthog?.opt_in_capturing()
      localStorage.setItem('cookie_consent_seen', 'true')
      setIsVisible(false)
    }, 500)
  }

  const handleDecline = () => {
    setIsExiting(true)
    setTimeout(() => {
      posthog?.opt_out_capturing()
      localStorage.setItem('cookie_consent_seen', 'true')
      setIsVisible(false)
    }, 500)
  }

  const handleClose = () => {
    handleAccept()
  }

  if (!isVisible) return null

  return (
    <div className={cn(
      "fixed bottom-4 left-4 right-4 z-50",
      "md:left-auto md:right-8 md:bottom-8 md:max-w-[380px]",
      "transition-all duration-300 ease-in-out",
      isExiting && "translate-y-[200px] md:translate-y-0 md:translate-x-[500px]"
    )}>
      <div className="bg-white border border-gray-200 rounded-2xl shadow-2xl p-4 md:p-6 relative overflow-hidden">
        {/* Decorative background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute transform rotate-12 text-[120px] -right-8 -top-8"></div>
        </div>

        {/* Close button */}
        <button 
          onClick={handleClose}
          className="absolute top-2 right-2 md:top-3 md:right-3 text-gray-700 hover:text-gray-900 hover:rotate-90 transition-all duration-200 z-10"
          aria-label="Close"
        >
          <X size={18} strokeWidth={3} />
        </button>

        <div className="relative">
          {/* Header with icon */}
          <div className="flex items-start gap-2 md:gap-3 mb-2 md:mb-3">
            <div className="flex-1">
              <h3 className="text-base md:text-lg font-black text-amber-900 leading-tight tracking-tight">
                &lt;COOKIE_BANNER&gt;
              </h3>
              <div className="flex items-center gap-1 mt-0.5">
                <span className="text-[9px] md:text-[10px] font-bold text-amber-800 lowercase tracking-wide">
                  Its legally required
                </span>
              </div>
            </div>
          </div>
          
          {/* Message */}
          <p className="text-xs md:text-sm text-amber-950 leading-relaxed mb-3 md:mb-5 font-medium">
            This site uses cookies (shocking, we know). Some keep things running, others are for creepy data things like
            analyzing your every move. It is your choice tho. <Link href="/cookies" className="underline underline-offset-2 hover:opacity-80">Read the policy</Link>.
          </p>
          
          {/* Buttons */}
          <div className="flex gap-2 md:gap-3 justify-end">
            <PushButton
              onClick={handleDecline}
              variant="decline"
              aria-label="Decline cookies"
            >
              Nah
            </PushButton>
            <PushButton
              onClick={handleAccept}
              variant="accept"
              aria-label="Accept cookies"
            >
              Yeah!
            </PushButton>
          </div>
        </div>
      </div>
    </div>
  )
}
