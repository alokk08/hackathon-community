"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

type TypingTextProps = {
  text: string
  speed?: number // ms per character
  startDelay?: number // ms
  className?: string
  caretClassName?: string
  ariaLabel?: string
}

export function TypingText({
  text,
  speed = 35,
  startDelay = 0,
  className,
  caretClassName = "text-cyan-400",
  ariaLabel,
}: TypingTextProps) {
  const [display, setDisplay] = useState("")
  const [started, setStarted] = useState(false)
  const rafRef = useRef<number | null>(null)
  const idxRef = useRef(0)

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    const reduced = mq?.matches
    if (reduced) {
      setDisplay(text)
      return
    }

    const start = () => {
      setStarted(true)
      const tick = () => {
        setDisplay((prev) => {
          const nextIdx = idxRef.current + 1
          idxRef.current = nextIdx
          return text.slice(0, nextIdx)
        })
        if (idxRef.current < text.length) {
          rafRef.current = window.setTimeout(tick, speed) as unknown as number
        }
      }
      tick()
    }

    const t = window.setTimeout(start, startDelay)
    return () => {
      if (t) clearTimeout(t)
      if (rafRef.current) window.clearTimeout(rafRef.current)
    }
  }, [speed, startDelay, text])

  return (
    <span className={cn("inline-flex items-baseline", className)} aria-label={ariaLabel} aria-live="polite">
      <span>{display}</span>
      <span
        className={cn(
          "ml-1 inline-block h-[1.2em] w-[0.5ch] align-baseline bg-cyan-400/80",
          "animate-[blink_1s_steps(1,start)_infinite]",
          caretClassName,
        )}
        style={{ visibility: started ? "visible" : "hidden" }}
        aria-hidden="true"
      />
      <style>{`@keyframes blink { 50% { opacity: 0; } }`}</style>
    </span>
  )
}
