'use client'
import { useEffect } from 'react'

export function ScrollToHash() {
  useEffect(() => {
    const hash = window.location.hash.slice(1)
    if (!hash) return
    const scrollTarget = () => {
      const el = document.getElementById(hash)
      if (!el) return
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
    const timer = window.setTimeout(() => {
      requestAnimationFrame(scrollTarget)
    }, 60)
    return () => window.clearTimeout(timer)
  }, [])
  return null
}
