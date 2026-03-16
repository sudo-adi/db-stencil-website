"use client"

import { useState, useEffect } from "react"

interface TypewriterProps {
  words: string[]
  className?: string
}

export function Typewriter({ words, className }: TypewriterProps) {
  const [wordIndex, setWordIndex] = useState(0)
  const [displayText, setDisplayText] = useState("")
  const [phase, setPhase] = useState<"typing" | "pausing" | "deleting">("typing")

  useEffect(() => {
    const currentWord = words[wordIndex]

    if (phase === "typing") {
      if (displayText.length < currentWord.length) {
        const timeout = setTimeout(() => {
          setDisplayText(currentWord.slice(0, displayText.length + 1))
        }, 80)
        return () => clearTimeout(timeout)
      } else {
        const timeout = setTimeout(() => setPhase("pausing"), 2000)
        return () => clearTimeout(timeout)
      }
    }

    if (phase === "pausing") {
      const timeout = setTimeout(() => setPhase("deleting"), 0)
      return () => clearTimeout(timeout)
    }

    if (phase === "deleting") {
      if (displayText.length > 0) {
        const timeout = setTimeout(() => {
          setDisplayText(displayText.slice(0, -1))
        }, 40)
        return () => clearTimeout(timeout)
      } else {
        setWordIndex((prev) => (prev + 1) % words.length)
        setPhase("typing")
      }
    }
  }, [displayText, phase, wordIndex, words])

  return (
    <span className={className}>
      {displayText}
      <span className="animate-pulse">|</span>
    </span>
  )
}
