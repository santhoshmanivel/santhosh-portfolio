import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

interface TypewriterOptions {
  typingSpeed?: number
  deletingSpeed?: number
  pauseDuration?: number
}

/**
 * Cycles through a list of words with a type/pause/delete rhythm.
 * Falls back to simply showing the first word (no motion) when the user's
 * system prefers reduced motion.
 */
export function useTypewriter(
  words: readonly string[],
  { typingSpeed = 70, deletingSpeed = 40, pauseDuration = 1800 }: TypewriterOptions = {}
) {
  const prefersReducedMotion = useReducedMotion()
  const [wordIndex, setWordIndex] = useState(0)
  const [text, setText] = useState('')
  const [phase, setPhase] = useState<'typing' | 'pausing' | 'deleting'>('typing')

  useEffect(() => {
    if (prefersReducedMotion || words.length === 0) return

    const currentWord = words[wordIndex % words.length]
    let timeout: ReturnType<typeof setTimeout>

    if (phase === 'typing') {
      if (text.length < currentWord.length) {
        timeout = setTimeout(
          () => setText(currentWord.slice(0, text.length + 1)),
          typingSpeed
        )
      } else {
        timeout = setTimeout(() => setPhase('pausing'), pauseDuration)
      }
    } else if (phase === 'pausing') {
      timeout = setTimeout(() => setPhase('deleting'), pauseDuration / 3)
    } else {
      if (text.length > 0) {
        timeout = setTimeout(
          () => setText(currentWord.slice(0, text.length - 1)),
          deletingSpeed
        )
      } else {
        setWordIndex((i) => (i + 1) % words.length)
        setPhase('typing')
      }
    }

    return () => clearTimeout(timeout)
  }, [text, phase, wordIndex, words, prefersReducedMotion, typingSpeed, deletingSpeed, pauseDuration])

  if (prefersReducedMotion) {
    return { text: words[0] ?? '', showCursor: false }
  }

  return { text, showCursor: true }
}
