'use client'
import { useEffect } from 'react'

export function ScrollToHash() {
  useEffect(() => {
    const hash = window.location.hash.slice(1)
    if (!hash) return
    const el = document.getElementById(hash)
    if (!el) return

    const scrollTarget = (behavior: ScrollBehavior) => {
      el.scrollIntoView({ behavior, block: 'center' })
    }

    const t1 = window.setTimeout(() => {
      requestAnimationFrame(() => scrollTarget('smooth'))
    }, 80)

    const onLoad = () => scrollTarget('auto')
    if (el instanceof HTMLImageElement && !el.complete) {
      el.addEventListener('load', onLoad, { once: true })
    }

    return () => {
      window.clearTimeout(t1)
      el.removeEventListener('load', onLoad)
    }
  }, [])
  return null
}
