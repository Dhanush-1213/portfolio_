'use client'
import Image, { type StaticImageData } from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { entries, mail } from './content'
import { albums } from './photos'
import { educationHistory, experienceHistory, profile, technicalExpertise } from './profile'
import oracle from './credentials/oracle.jpg'
import hackerRank from './credentials/hackerrank.jpg'

type Certificate = {
  id: string
  issuer: string
  title: string
  date: string
  detail: string
  image: StaticImageData
}

const certificates: Certificate[] = [
  {
    id: 'oracle',
    issuer: 'Oracle Cloud Infrastructure',
    title: '2025 Certified DevOps Professional',
    date: 'October 27, 2025',
    detail: 'Oracle Cloud Infrastructure 2025 Certified DevOps Professional.',
    image: oracle,
  },
  {
    id: 'hackerrank',
    issuer: 'HackerRank',
    title: 'Problem Solving (Intermediate)',
    date: 'April 20, 2024',
    detail: 'Verified algorithmic problem-solving and data structures credential.',
    image: hackerRank,
  },
]

export function ProfileContent() {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null)
  const certDialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const node = certDialog.current
    if (!node) return
    if (selectedCert && !node.open) node.showModal()
    else if (!selectedCert && node.open) node.close()
  }, [selectedCert])

  return (
    <>
      <section className="my-8 max-w-[630px] space-y-4">
        {profile.intro.map((paragraph, i) => (
          <p key={i} className="muted leading-7">{paragraph}</p>
        ))}
      </section>

      <section className="my-10">
        <p className="label muted mb-4">Experience</p>
        <div className="divide-y divide-[var(--line)] border-t border-[var(--line)]">
          {experienceHistory.map(exp => (
            <div key={exp.organization} className="py-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-lg font-medium tracking-tight">
                  <Link href={exp.href} className="hover:underline underline-offset-4">
                    {exp.organization} — {exp.role}
                  </Link>
                </h2>
                <span className="text-xs muted">{exp.period}</span>
              </div>
              <p className="text-xs muted mt-1">{exp.location}</p>
              <p className="muted text-sm leading-6 mt-2.5">{exp.summary}</p>
              {exp.current && (
                <ul className="mt-3 grid gap-1.5 text-sm muted list-disc pl-5">
                  {profile.areasOfContribution.map(area => <li key={area}>{area}</li>)}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="my-10">
        <p className="label muted mb-4">Education</p>
        <div className="divide-y divide-[var(--line)] border-t border-[var(--line)]">
          {educationHistory.map(edu => (
            <div key={edu.institution} className="py-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-base font-medium tracking-tight">{edu.institution}</h2>
                <span className="text-xs muted">{edu.period}</span>
              </div>
              <p className="muted text-sm mt-1">{edu.program} · {edu.location}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="my-10">
        <p className="label muted mb-4">Technical Expertise</p>
        <div className="grid sm:grid-cols-2 gap-6 border-t border-[var(--line)] pt-5">
          {technicalExpertise.map(group => (
            <div key={group.category}>
              <h2 className="text-sm font-medium tracking-tight mb-1.5">{group.category}</h2>
              <p className="muted text-sm leading-6">{group.items.join(' · ')}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="my-10">
        <p className="label muted mb-4">Certifications</p>
        <div className="divide-y divide-[var(--line)] border-t border-[var(--line)]">
          {certificates.map(cert => (
            <button
              key={cert.id}
              type="button"
              className="archive-entry"
              onClick={() => setSelectedCert(cert)}
            >
              <span className="entry-thumb">
                <Image src={cert.image} alt={`${cert.issuer} ${cert.title}`} fill sizes="96px" />
              </span>
              <span className="entry-copy">
                <strong>{cert.issuer} · {cert.title}</strong>
                <span>{cert.date}</span>
              </span>
              <ArrowUpRight size={14} className="entry-arrow" aria-hidden="true" />
            </button>
          ))}
        </div>
      </section>

      <section className="my-10">
        <p className="label muted mb-4">Public Projects</p>
        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-3 border-t border-[var(--line)] pt-4">
          {entries.filter(e => e.kind === 'Project').map(proj => (
            <Link
              key={proj.slug}
              href={'/' + proj.slug}
              className="flex items-baseline justify-between gap-3 py-1.5 border-b border-[var(--line)]/60 text-sm hover:underline underline-offset-4"
            >
              <span className="font-medium">{proj.title}</span>
              <span className="muted text-xs">{proj.detail}</span>
            </Link>
          ))}
        </div>
      </section>

      <Link href="/graduation" className="block mt-10 mb-5">
        <div className="grid max-w-lg">
          {albums.graduation.frames?.map(({ image, alt }) => (
            <Image
              key={image.src}
              src={image}
              alt={alt}
              sizes="(max-width: 768px) 92vw, 512px"
              className="w-full h-auto rounded-xl"
            />
          ))}
        </div>
      </Link>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 max-w-lg">
        <Link href="/graduation" className="inline-flex items-center gap-2 hover:underline underline-offset-4">
          Graduation photograph <ArrowRight size={16} />
        </Link>
        <a className="action" href={mail}>
          Get in touch <ArrowUpRight size={16} />
        </a>
      </div>

      <dialog
        ref={certDialog}
        aria-label={selectedCert ? `${selectedCert.issuer} — ${selectedCert.title}` : 'Certificate'}
        className="milestone-dialog with-image"
        onCancel={() => setSelectedCert(null)}
        onClick={event => {
          if (event.target === certDialog.current) setSelectedCert(null)
        }}
      >
        {selectedCert && (
          <div>
            <header className="flex items-center justify-between">
              <h2 className="text-lg font-medium tracking-tight">
                {selectedCert.issuer} · {selectedCert.title}
              </h2>
              <button
                className="grid size-10 place-items-center rounded-full hover:bg-[var(--surface)] transition-colors"
                aria-label="Close"
                onClick={() => setSelectedCert(null)}
              >
                <X size={19} />
              </button>
            </header>
            <p className="muted text-sm leading-6">
              {selectedCert.detail} · {selectedCert.date}
            </p>
            <a
              href={selectedCert.image.src}
              target="_blank"
              rel="noreferrer"
              aria-label="Open original size in new tab"
            >
              <Image
                src={selectedCert.image}
                sizes="(max-width: 900px) 94vw, 880px"
                alt={`${selectedCert.issuer} ${selectedCert.title}`}
                className="mt-4 max-h-[68svh] w-full object-contain"
              />
            </a>
          </div>
        )}
      </dialog>
    </>
  )
}
