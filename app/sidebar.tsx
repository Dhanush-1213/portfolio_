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
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <line className="dash-l" x1="3.5" y1="12" x2="7.5" y2="12" />
            <line className="dash-m" x1="10" y1="12" x2="14" y2="12" />
            <line className="dash-r" x1="16.5" y1="12" x2="20.5" y2="12" />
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
