import Link from 'next/link'
import { BackButton } from '../back-button'

export const metadata = {title:'Now'}
export default function Now(){
  return <article className="max-w-lg leading-7">
    <BackButton />
    <h1 className="mt-12 mb-6 text-3xl tracking-tight">Now</h1>
    <p>I’m working as an AI Engineer Intern at <Link href="/trivitrondigital">Trivitrondigital.ai</Link> in Bengaluru, contributing to applied AI, full-stack product engineering, and healthcare technology.</p>
    <p className="my-6">Beyond work, I enjoy exploring new technologies, building things out of curiosity, and capturing the little moments of everyday life through my lens.</p>
    <p className="muted text-sm">December 2026</p>
  </article>
}
