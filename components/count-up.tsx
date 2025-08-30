"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

type CountUpProps = {
  from?: number
  to: number
  duration?: number // ms
  startDelay?: number // ms
  decimals?: number
  prefix?: string
  suffix?: string
  className?: string
  showDelta?: boolean // shows a rising +X bubble when increasing
}

export function CountUp({
  from = 0,
  to,
  duration = 1200,
  startDelay = 0,
  decimals = 0,
  prefix,
  suffix,
  className,
  showDelta = false,
}: CountUpProps) {
  const [value, setValue] = useState(from)
  const [showBubble, setShowBubble] = useState(false)
  const rafRef = useRef<number | null>(null)
  const startRef = useRef<number | null>(null)

  useEffect(() => {
    const mq = typeof window !== "undefined" ? window.matchMedia?.("(prefers-reduced-motion: reduce)") : null
    const reduced = mq?.matches

    if (reduced) {
      setValue(to)
      return
    }

    const start = () => {
      if (showDelta && to > from) {
        setShowBubble(true)
        // auto-hide bubble after a moment
        setTimeout(() => setShowBubble(false), Math.min(duration, 1400))
      }
      const step = (ts: number) => {
        if (startRef.current === null) startRef.current = ts
        const elapsed = ts - startRef.current
        const t = Math.min(1, elapsed / duration)
        // easeOutCubic
        const eased = 1 - Math.pow(1 - t, 3)
        const current = from + (to - from) * eased
        setValue(current)
        if (t < 1) {
          rafRef.current = requestAnimationFrame(step)
        }
      }
      rafRef.current = requestAnimationFrame(step)
    }

    const delay = setTimeout(start, startDelay)
    return () => {
      clearTimeout(delay)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [from, to, duration, startDelay, showDelta])

  const formatted =
    decimals > 0
      ? (Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals)).toFixed(decimals)
      : Math.round(value).toString()

  return (
    <span className={cn("relative inline-flex items-baseline tabular-nums", className)}>
      {prefix ? <span className="mr-1">{prefix}</span> : null}
      <span>{formatted}</span>
      {suffix ? <span className="ml-1">{suffix}</span> : null}
      {showDelta && to > from ? (
        <span
          className={cn(
            "pointer-events-none absolute -top-3 left-full ml-1 text-emerald-400/90 text-sm font-semibold",
            "animate-[rise_900ms_ease-out_forwards]",
          )}
          aria-hidden="true"
        >
          {`+${to - from}`}
        </span>
      ) : null}
      <style>{`
        @keyframes rise {
          0% { opacity: 0; transform: translateY(8px) scale(0.95); }
          20% { opacity: 1; }
          100% { opacity: 0; transform: translateY(-8px) scale(1.05); }
        }
      `}</style>
    </span>
  )
}
