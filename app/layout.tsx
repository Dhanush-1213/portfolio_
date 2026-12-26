import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Mail } from 'lucide-react'
import Theme from './theme'
import Sidebar from './sidebar'
import { OrbitLoader } from './orbit-loader'
import avatar from './avatar.png'
import { github, mail } from './content'
import { profile } from './profile'
import '@fontsource-variable/geist'
import '@fontsource-variable/geist-mono'
import './style.css'

export const metadata: Metadata = {
  title: { default: `${profile.name} — AI Engineer`, template: `%s — ${profile.name}` },
  description: `${profile.name} is an ${profile.headline} in ${profile.location}, working across applied AI, healthcare technology, full-stack product engineering, and photography.`,
  openGraph: {
    title: `${profile.name} — AI Engineer`,
    description: `${profile.headline} in ${profile.location}. Applied AI, healthcare technology, full-stack engineering, and photography.`,
    type: 'website',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary',
    title: `${profile.name} — AI Engineer`,
    description: `${profile.headline} in ${profile.location}. Applied AI, healthcare technology, and full-stack product engineering.`,
  },
  ...(process.env.SITE_URL && { metadataBase: new URL(process.env.SITE_URL) }),
}

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.role,
  worksFor: {
    '@type': 'Organization',
    name: profile.company,
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'PES University',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bengaluru',
    addressCountry: 'IN',
  },
  sameAs: [github, profile.linkedin],
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>
    <OrbitLoader />
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
    />
    <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
    <div className="shell">
      <Sidebar
        avatar={
          <Link href="/" className="avatar-link" aria-label="Dhanush K — Home">
            <span className="avatar">
              <Image src={avatar} alt="Dhanush K" width={120} height={120} sizes="60px" priority />
            </span>
          </Link>
        }
      >
        <Link href="/" className="identity-text">
          <span>Dhanush K<br />Based in Bengaluru, India.</span>
        </Link>
        <Link className="role" href="/trivitrondigital">{profile.headline}</Link>
        <nav aria-label="Personal">
          <a href={mail}><Mail size={16} aria-hidden="true" /><span className="nav-label">Contact</span></a>
          <a href={github} target="_blank" rel="noreferrer">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.11.79-.25.79-.56v-2c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.17 1.18a11.05 11.05 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.77.11 3.06.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
            </svg>
            <span className="nav-label">GitHub</span>
          </a>
          <a href="https://www.linkedin.com/in/dhanush-k-pes1312/" target="_blank" rel="noreferrer">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
            </svg>
            <span className="nav-label">LinkedIn</span>
          </a>
          <a href="https://www.instagram.com/dh.anush_____/" target="_blank" rel="noreferrer">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
            <span className="nav-label">Instagram</span>
          </a>
        </nav>
        <div className="sidebar-bottom">
          <span>© {new Date().getFullYear()}</span>
          <Theme />
        </div>
      </Sidebar>
      <main id="main" className="min-w-0">{children}</main>
    </div>
  </body></html>
}
