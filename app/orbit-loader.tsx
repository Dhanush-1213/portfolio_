'use client'
import { useEffect, useState } from 'react'

type Phase = 'loading' | 'sync' | 'reveal' | 'done'

export function OrbitLoader() {
  const [phase, setPhase] = useState<Phase>('loading')

  useEffect(() => {
    const html = document.documentElement
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    html.classList.add('orbit-lock')

    let cancelled = false
    const timers: number[] = []

    const schedule = (fn: () => void, ms: number) => {
      const id = window.setTimeout(() => {
        if (!cancelled) fn()
      }, ms)
      timers.push(id)
    }

    const startReveal = () => {
      if (cancelled) return
      if (reduced) {
        setPhase('reveal')
        schedule(() => {
          html.classList.remove('orbit-lock')
          setPhase('done')
        }, 180)
        return
      }
      setPhase('sync')
      schedule(() => {
        html.classList.add('orbit-revealing')
        setPhase('reveal')
        schedule(() => {
          html.classList.remove('orbit-lock')
          setPhase('done')
          schedule(() => {
            html.classList.remove('orbit-revealing')
          }, 900)
        }, 860)
      }, 280)
    }

    let triggered = false
    const finishOnce = () => {
      if (triggered) return
      triggered = true
      startReveal()
    }

    const waitForFonts = () => {
      const fontsReady = document.fonts?.ready
      if (!fontsReady) {
        finishOnce()
        return
      }
      Promise.race([
        fontsReady,
        new Promise<void>(resolve => {
          schedule(resolve, 500)
        }),
      ]).then(finishOnce)
    }

    // Hard safety fallback so the loader can never get stuck.
    schedule(finishOnce, 2600)

    if (document.readyState === 'complete') {
      waitForFonts()
    } else {
      window.addEventListener('load', waitForFonts, { once: true })
    }

    return () => {
      cancelled = true
      window.removeEventListener('load', waitForFonts)
      timers.forEach(window.clearTimeout)
      html.classList.remove('orbit-lock')
    }
  }, [])

  if (phase === 'done') return null

  return (
    <div
      className={
        'orbit-loader' +
        (phase === 'sync' ? ' is-sync' : '') +
        (phase === 'reveal' ? ' is-reveal' : '')
      }
      role="status"
      aria-label="Loading"
    >
      <svg
        className="orbit-ring"
        viewBox="0 0 80 80"
        fill="none"
        aria-hidden="true"
      >
        <g className="orbit-rotor orbit-r1">
          <circle
            className="orbit-arc orbit-primary"
            cx="40"
            cy="40"
            r="34"
            stroke="#E97550"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>
        <g className="orbit-rotor orbit-r2">
          <circle
            className="orbit-arc orbit-secondary"
            cx="40"
            cy="40"
            r="34"
            stroke="#EFEDE8"
            strokeOpacity="0.85"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>
        <g className="orbit-rotor orbit-r3">
          <circle
            className="orbit-arc orbit-tertiary"
            cx="40"
            cy="40"
            r="34"
            stroke="#EFEDE8"
            strokeOpacity="0.35"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  )
}
