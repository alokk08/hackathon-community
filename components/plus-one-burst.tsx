"use client"

import * as React from "react"

type PlusOneBurstProps = {
  show?: boolean
  delayMs?: number
  className?: string
  onEnd?: () => void
}

export function PlusOneBurst({ show = true, delayMs = 1200, className, onEnd }: PlusOneBurstProps) {
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    const t = setTimeout(() => setMounted(true), delayMs)
    return () => clearTimeout(t)
  }, [delayMs])

  // Respect reduced motion
  const prefersReducedMotion =
    typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 flex items-center justify-center ${className || ""}`}
    >
      {/* Confetti sparkles (subtle) */}
      {mounted && !prefersReducedMotion && show ? (
        <>
          <span className="animate-[popRise_900ms_ease-out_forwards] text-5xl md:text-6xl font-extrabold text-emerald-400 drop-shadow-[0_0_12px_rgba(16,185,129,0.75)]">
            +1
          </span>
          {/* subtle secondary glow ring */}
          <span className="absolute h-24 w-24 rounded-full border border-emerald-400/40 animate-[ringPulse_900ms_ease-out_forwards]"></span>

          <style jsx>{`
            @keyframes popRise {
              0% {
                opacity: 0;
                transform: translateY(12px) scale(0.7) rotate(-2deg);
                filter: blur(0.5px);
              }
              30% {
                opacity: 1;
                transform: translateY(-2px) scale(1.25) rotate(0deg);
                filter: blur(0);
              }
              70% {
                opacity: 1;
                transform: translateY(-16px) scale(1.35) rotate(3deg);
              }
              100% {
                opacity: 0;
                transform: translateY(-22px) scale(1.4) rotate(5deg);
                filter: blur(0.6px);
              }
            }
            @keyframes ringPulse {
              0% {
                opacity: 0.25;
                transform: scale(0.7);
              }
              40% {
                opacity: 0.7;
                transform: scale(1.35);
              }
              100% {
                opacity: 0;
                transform: scale(1.7);
              }
            }
          `}</style>
        </>
      ) : null}
    </div>
  )
}
