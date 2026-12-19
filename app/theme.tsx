'use client'
import { useEffect, useId, useState } from 'react'

export default function Theme() {
  const [dark,setDark] = useState(false)
  const clipId = useId()

  useEffect(() => {
    const saved = localStorage.getItem('theme') === 'dark'
    document.documentElement.classList.toggle('dark', saved)
    setDark(saved)
  }, [])

  function toggle() {
    const next = !dark
    document.documentElement.classList.toggle('dark', next)
    setDark(next)
    localStorage.setItem('theme', next ? 'dark' : 'light')
  }

  return <button
    className={'theme-toggle' + (dark ? ' is-dark' : '')}
    aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
    aria-pressed={dark}
    onClick={toggle}
  >
    <svg className="eclipse-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <defs>
        <clipPath id={clipId}>
          <circle cx="12" cy="12" r="8.25"/>
        </clipPath>
      </defs>
      <g className="eclipse-rotor" clipPath={`url(#${clipId})`}>
        <circle className="eclipse-fill" cx="16.25" cy="12" r="8.5" fill="currentColor"/>
      </g>
      <circle cx="12" cy="12" r="8.25" stroke="currentColor" strokeWidth="1.5"/>
    </svg>
  </button>
}
