'use client'
import { useRouter } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'

export function BackButton({ label = 'Back' }: { label?: string }) {
  const router = useRouter()
  return (
    <button
      type="button"
      onClick={() => {
        if (window.history.length > 1) router.back()
        else router.push('/')
      }}
      className="inline-flex items-center gap-2 text-sm muted hover:underline underline-offset-4"
    >
      <ArrowLeft size={16} aria-hidden="true" />
      {label}
    </button>
  )
}
