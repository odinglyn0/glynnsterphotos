import { WebGLBackground } from "@/components/webgl-bg"
import { InfoRenderer } from "@/components/info-renderer-about"
import { DescRenderer } from "@/components/about-desc-renderer"

export default function About() {
  return (
    <main className="min-h-screen">
      <div className="h-screen inset-0 pointer-events-none fixed flex items-center justify-center text-center px-6 mix-blend-exclusion text-white">
        <div className="max-w-2xl">
          <h1 className="font-serif text-4xl md:text-7xl tracking-tight mb-6">
            <span className="italic">Hi I'm Odin!</span>
          </h1>
          <DescRenderer />
          <div className="font-mono text-xs flex items-center justify-center">
            <span className="opacity-50"><InfoRenderer /></span>
          </div>
        </div>
      </div>

      <WebGLBackground />
    </main>
  )
}
