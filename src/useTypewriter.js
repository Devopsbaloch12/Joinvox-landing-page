import { useEffect, useState } from 'react'

// Reveals `text` one character at a time; restarts whenever the text changes.
export function useTypewriter(text, msPerChar = 22) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setCount(text.length); return undefined }
    setCount(0)
    const id = setInterval(() => setCount((c) => {
      if (c >= text.length) { clearInterval(id); return c }
      return c + 1
    }), msPerChar)
    return () => clearInterval(id)
  }, [text, msPerChar])
  return text.slice(0, count)
}
