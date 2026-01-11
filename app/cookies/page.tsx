'use client'

import { WebGLBackground } from "@/components/webgl-bg"
import { PushButton } from "@/components/ui/push-button"
import { CookieRenderer } from "@/components/cookie-renderer"
import { useRouter } from "next/navigation"

export const dynamic = 'force-dynamic';

export default function CookiesPage() {
  const router = useRouter()

  return (
    <main className="min-h-screen relative overflow-hidden">
      <div className="h-screen w-full flex flex-col items-center justify-center text-center px-4 mix-blend-exclusion text-white z-10 relative pointer-events-none">
        <h1 className="font-serif text-3xl md:text-5xl tracking-tight mb-8">
          <span className="italic">Cookie policy for pesky GDPR lawmakers</span>
        </h1>
        
        <CookieRenderer />

        <div className="pointer-events-auto">
          <PushButton 
            onClick={() => router.push('/')}
          >
            go back to cool photos
          </PushButton>
        </div>
      </div>

      <WebGLBackground />
    </main>
  )
}
