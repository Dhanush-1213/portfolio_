'use client'
import { useEffect, useState, type ReactNode } from 'react'

export default function Sidebar({
  avatar,
  children,
}: {
  avatar: ReactNode
  children: ReactNode
}) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <aside className={open ? 'is-open' : undefined}>
      <div className="aside-top">
        {avatar}
        <button
          type="button"
          className={'menu-trigger' + (open ? ' is-open' : '')}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(v => !v)}
        >
          <svg
            className="menu-morph"
            width="34"
            height="34"
            viewBox="0 0 36 36"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <g className="lf-idle">
              <line className="lf-top" x1="8" y1="11.5" x2="28" y2="11.5" />
              <line className="lf-mid" x1="12" y1="18" x2="24" y2="18" />
              <line className="lf-bot" x1="8" y1="24.5" x2="28" y2="24.5" />
            </g>
            <g className="lf-close">
              <line x1="10.5" y1="10.5" x2="25.5" y2="25.5" />
              <line x1="25.5" y1="10.5" x2="10.5" y2="25.5" />
            </g>
          </svg>
        </button>
      </div>
      <div
        className="aside-drawer"
        onClick={e => {
          if ((e.target as HTMLElement).closest('a')) setOpen(false)
        }}
      >
        <div className="aside-drawer-inner">{children}</div>
      </div>
    </aside>
  )
}
