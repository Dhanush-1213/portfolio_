'use client'

import Image, { type StaticImageData } from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Art } from './art'
import graduation from './photos/3.jpg'
import oracle from './credentials/oracle.jpg'
import hackerRank from './credentials/hackerrank.jpg'

type Milestone = {
  id: string
  kind: string
  title: string
  detail: string
  date?: string
  href?: string
  art?: string
  image?: StaticImageData
  description?: string
}

export const milestones: Milestone[] = [
  { id: 'trivitrondigital', kind: 'Experience', title: 'Trivitrondigital.ai', detail: 'AI Engineer Intern', date: 'Oct 2026 – Present', href: '/trivitrondigital' },
  { id: 'degree', kind: 'Graduation', title: 'Class of 2026', detail: 'PES University', image: graduation },
  { id: 'research', kind: 'Experience', title: 'PI Labs', detail: 'Research intern', date: 'Jan – May 2026', href: '/pi-labs' },
  { id: 'clinical', kind: 'Research', title: 'CKD IntelliCare', detail: 'Explainable machine learning', href: '/ckd-intellicare', art: 'pulse' },
  {
    id: 'pes', kind: 'Education', title: 'PES University', detail: 'B.Tech · CSE (AI & ML)', date: '2022 – 2026',
    description: 'I studied computer science and engineering with a focus on artificial intelligence and machine learning. My projects included a computer vision classifier and a simulation of a robotic arm sorting boxes by color.'
  },
  {
    id: 'oracle', kind: 'Certification', title: 'Oracle Cloud', detail: 'DevOps Professional', date: 'Oct 2025', image: oracle,
    description: 'Oracle Cloud Infrastructure 2025 Certified DevOps Professional · October 27, 2025'
  },
  {
    id: 'hackerrank', kind: 'Certification', title: 'HackerRank', detail: 'Problem Solving (Intermediate)', date: 'Apr 2024', image: hackerRank,
    description: 'Problem Solving (Intermediate) · April 20, 2024'
  },
  { id: 'robotics', kind: 'Robotics', title: 'UR5e Robot Sorter', detail: 'Color sorting in Webots', href: '/robot-sorting', art: 'sorter' },
  {
    id: 'college', kind: 'Education', title: 'Mahesh PU College', detail: 'Tumkur', date: '2019 – 2021',
    description: 'I completed my pre-university studies at Mahesh Pre-University College in Tumkur before moving to Bengaluru to study computer science.'
  },
  { id: 'vision', kind: 'Computer vision', title: 'Tomato Leaf Detection', detail: 'Image classification', href: '/leaf', art: 'leaf' },
  {
    id: 'school', kind: 'Education', title: 'Jnanavardhaka Vidya Mandira', detail: 'Chelur', date: '2018 – 2019',
    description: 'I completed Class 10 at Jnanavardhaka Vidya Mandira in Chelur in 2019.'
  },
]

export function MilestoneCard({ item, flipId }: { item: Milestone; flipId?: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const { id, kind, title, detail, date, image, art, href, description } = item
  const style = 'card milestone ' + id
  const label = kind + ' — ' + title
  const content = <>
    <span className="visual">
      {image && <Image src={image} alt="" fill sizes="220px" />}
      {art && <Art name={art} />}
    </span>
    <span className="category">{kind}</span>
    <ArrowUpRight size={15} className="corner" aria-hidden="true" />
    <span className="caption">
      <strong>{title}</strong>
      <span>{detail}</span>
      {date && <span>{date}</span>}
    </span>
  </>

  if (href) return <Link href={href} className={style} data-flip={flipId} aria-label={label}>{content}</Link>
  return <>
    <button className={style} data-flip={flipId} aria-label={label} aria-haspopup="dialog"
      onClick={() => dialog.current?.showModal()}>{content}</button>
    <dialog ref={dialog} aria-label={label} className={'milestone-dialog' + (image ? ' with-image' : '')}
      onClick={event => { if (event.target === dialog.current) dialog.current.close() }}>
      <div>
        <header className="flex items-center justify-between">
          <h2 className="text-lg font-medium tracking-tight">{title}</h2>
          <button className="grid size-10 place-items-center rounded-full hover:bg-[var(--surface)] transition-colors" aria-label="Close" onClick={() => dialog.current?.close()}><X size={19} /></button>
        </header>
        <p className="muted text-sm leading-6">{description ?? detail}</p>
        {image && <a href={image.src} target="_blank" rel="noreferrer" aria-label="Open original size in new tab">
          <Image src={image} sizes="(max-width: 900px) 94vw, 880px" alt={label} className="mt-4 max-h-[68svh] w-full object-contain" />
        </a>}
      </div>
    </dialog>
  </>
}

type Certificate = {
  id: string
  issuer: string
  title: string
  date: string
  detail: string
  image: StaticImageData
}

const certificates: Record<'hackerrank' | 'oracle', Certificate> = {
  hackerrank: {
    id: 'hackerrank',
    issuer: 'HackerRank',
    title: 'Problem Solving (Intermediate)',
    date: 'April 20, 2024',
    detail: 'Verified algorithmic problem-solving and data structures credential.',
    image: hackerRank,
  },
  oracle: {
    id: 'oracle',
    issuer: 'Oracle Cloud Infrastructure',
    title: '2025 Certified DevOps Professional',
    date: 'October 27, 2025',
    detail: 'Oracle Cloud Infrastructure 2025 Certified DevOps Professional.',
    image: oracle,
  },
}

type StoryProject = {
  slug: string
  title: string
  stack: string
  summary: string
  art: string
}

const universityProjects: StoryProject[] = [
  {
    slug: 'leaf',
    title: 'Tomato Leaf Detection',
    stack: 'TensorFlow · Computer Vision',
    summary: 'Convolutional image classifier predicting plant disease categories from leaf photographs.',
    art: 'leaf',
  },
  {
    slug: 'robot-sorting',
    title: 'UR5e Robot Sorter',
    stack: 'Webots · Python · Robotics',
    summary: 'Simulated UR5e arm with a three-finger Robotiq gripper sorting colored boxes on a conveyor.',
    art: 'sorter',
  },
  {
    slug: 'mini-compiler',
    title: 'Mini Compiler',
    stack: 'C · Flex · Bison',
    summary: 'Compiler front end for a C-like language generating an AST and intermediate representation.',
    art: 'syntax',
  },
  {
    slug: 'supply-chain',
    title: 'Supply Chain',
    stack: 'React · Express · MySQL',
    summary: 'Transactional inventory, order processing, and shipment tracking with role-based access.',
    art: 'boxes',
  },
  {
    slug: 'predictive-maintenance',
    title: 'Predictive Maintenance',
    stack: 'scikit-learn · FastAPI · React',
    summary: 'Industrial sensor failure prediction pipeline surfaced through a live equipment health dashboard.',
    art: 'signal',
  },
  {
    slug: 'drone-ops',
    title: 'Drone Ops',
    stack: 'Python · Streamlit · NumPy',
    summary: 'Fleet scheduling dashboard matching pilots and aircraft while flagging overlapping mission windows.',
    art: 'radar',
  },
  {
    slug: 'riderflow',
    title: 'RiderFlow',
    stack: 'Kafka · Redis · Socket.IO',
    summary: 'Distributed ride dispatch engine using Redis geo-lookups, Kafka events, and real-time updates.',
    art: 'route',
  },
  {
    slug: 'reservations',
    title: 'Inventory Reservations',
    stack: 'Next.js · Prisma · Supabase',
    summary: 'Warehouse checkout system using conditional database writes for atomic ten-minute stock holds.',
    art: 'stock',
  },
]

const chapters = [
  { id: 'chapter-school', year: '2018–19', label: 'Class 10' },
  { id: 'chapter-puc', year: '2019–21', label: 'Pre-University' },
  { id: 'chapter-pes', year: '2022–26', label: 'PES University' },
  { id: 'chapter-pilabs', year: '2026', label: 'PI Labs' },
  { id: 'chapter-graduation', year: '2026', label: 'Graduation' },
  { id: 'chapter-trivitron', year: 'Oct 2026–', label: 'Trivitrondigital.ai' },
]

export function JourneyStory({ compact = false }: { compact?: boolean }) {
  const [activeChapter, setActiveChapter] = useState(chapters[0].id)
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null)
  const certDialog = useRef<HTMLDialogElement>(null)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const chapterEls = Array.from(root.querySelectorAll<HTMLElement>('[data-chapter]'))

    const revealObserver = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    )

    const spyObserver = new IntersectionObserver(
      entries => {
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]?.target instanceof HTMLElement && visible[0].target.dataset.chapter) {
          setActiveChapter(visible[0].target.dataset.chapter)
        }
      },
      { threshold: 0.2, rootMargin: '-15% 0px -55% 0px' }
    )

    for (const el of chapterEls) {
      revealObserver.observe(el)
      spyObserver.observe(el)
    }
    return () => {
      revealObserver.disconnect()
      spyObserver.disconnect()
    }
  }, [compact])

  useEffect(() => {
    const node = certDialog.current
    if (!node) return
    if (selectedCert && !node.open) node.showModal()
    else if (!selectedCert && node.open) node.close()
  }, [selectedCert])

  function jumpTo(id: string) {
    setActiveChapter(id)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div ref={rootRef} className={'journey-story' + (compact ? ' is-compact' : '')}>
      <header className="journey-lead">
        <p className="journey-kicker">THE JOURNEY · 2018 — PRESENT</p>
        <h2>A journey of learning, building, and becoming.</h2>
      </header>

      <nav className="journey-rail" aria-label="Journey chapters">
        {chapters.map(ch => (
          <button
            key={ch.id}
            type="button"
            className={activeChapter === ch.id ? 'is-active' : undefined}
            onClick={() => jumpTo(ch.id)}
          >
            <span className="rail-year">{ch.year}</span>
            <span>{ch.label}</span>
          </button>
        ))}
      </nav>

      <div className="journey-chapters">
        <section id="chapter-school" data-chapter="chapter-school" className="chapter">
          <div className="chapter-meta">
            <span>2018 – 2019</span>
            <span className="chapter-place">Chelur</span>
          </div>
          <div className="chapter-body">
            <h3>Jnanavardhaka Vidya Mandira</h3>
            <p className="chapter-subtitle">Class 10 · Secondary School</p>
            <p className="chapter-prose">
              Completed Class 10 in 2019 in Chelur before moving for pre-university studies.
            </p>
          </div>
        </section>

        <section id="chapter-puc" data-chapter="chapter-puc" className="chapter">
          <div className="chapter-meta">
            <span>2019 – 2021</span>
            <span className="chapter-place">Tumkur</span>
          </div>
          <div className="chapter-body">
            <h3>Mahesh Pre-University College</h3>
            <p className="chapter-subtitle">Class 12 · Pre-University (PUC)</p>
            <p className="chapter-prose">
              Completed pre-university studies in Tumkur before moving to Bengaluru to study computer science.
            </p>
          </div>
        </section>

        <section id="chapter-pes" data-chapter="chapter-pes" className="chapter">
          <div className="chapter-meta">
            <span>2022 – 2026</span>
            <span className="chapter-place">Bengaluru</span>
          </div>
          <div className="chapter-body">
            <h3>PES University</h3>
            <p className="chapter-subtitle">B.Tech · Computer Science &amp; Engineering (AI &amp; ML)</p>
            <p className="chapter-prose">
              Studied computer science and engineering with a specialization in artificial intelligence and machine learning, building projects across computer vision, robotics simulation, compilers, distributed systems, and applied ML.
            </p>

            <div className="chapter-block">
              <div className="block-heading">
                <span>April 20, 2024</span>
                <span>Certification</span>
              </div>
              <button
                type="button"
                className="archive-entry"
                onClick={() => setSelectedCert(certificates.hackerrank)}
              >
                <span className="entry-thumb">
                  <Image src={hackerRank} alt="HackerRank Problem Solving (Intermediate) certificate" fill sizes="96px" />
                </span>
                <span className="entry-copy">
                  <strong>HackerRank · Problem Solving (Intermediate)</strong>
                  <span>Verified algorithmic problem-solving credential.</span>
                </span>
                <ArrowUpRight size={14} className="entry-arrow" aria-hidden="true" />
              </button>
            </div>

            <div className="chapter-block">
              <div className="block-heading">
                <span>Selected Projects</span>
                <span>{universityProjects.length}</span>
              </div>
              <div className="project-stream">
                {universityProjects.map(proj => (
                  <Link key={proj.slug} href={'/' + proj.slug} className="project-item">
                    <span className={'project-art ' + proj.slug}>
                      <Art name={proj.art} />
                    </span>
                    <span className="project-info">
                      <strong>{proj.title}</strong>
                      <span className="project-stack">{proj.stack}</span>
                      {!compact && <span className="project-summary">{proj.summary}</span>}
                    </span>
                    <ArrowUpRight size={14} className="entry-arrow" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="chapter-block">
              <div className="block-heading">
                <span>October 27, 2025</span>
                <span>Certification</span>
              </div>
              <button
                type="button"
                className="archive-entry"
                onClick={() => setSelectedCert(certificates.oracle)}
              >
                <span className="entry-thumb">
                  <Image src={oracle} alt="Oracle Cloud Infrastructure 2025 Certified DevOps Professional certificate" fill sizes="96px" />
                </span>
                <span className="entry-copy">
                  <strong>Oracle Cloud · DevOps Professional</strong>
                  <span>Oracle Cloud Infrastructure 2025 Certified DevOps Professional.</span>
                </span>
                <ArrowUpRight size={14} className="entry-arrow" aria-hidden="true" />
              </button>
            </div>

            <div className="chapter-block">
              <div className="block-heading">
                <span>Undergraduate Research</span>
                <span>Explainable ML</span>
              </div>
              <Link href="/ckd-intellicare" className="archive-entry">
                <span className="entry-thumb is-art ckd-intellicare">
                  <Art name="pulse" />
                </span>
                <span className="entry-copy">
                  <strong>CKD IntelliCare</strong>
                  <span className="project-stack">XGBoost · LightGBM · Streamlit</span>
                  {!compact && (
                    <span>
                      Separates chronic kidney disease risk estimation from rule-based eGFR staging, excluding eGFR-derived inputs to reduce target leakage.
                    </span>
                  )}
                </span>
                <ArrowUpRight size={14} className="entry-arrow" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section id="chapter-pilabs" data-chapter="chapter-pilabs" className="chapter">
          <div className="chapter-meta">
            <span>Jan – May 2026</span>
            <span className="chapter-place">PESU Intelligence Lab</span>
          </div>
          <div className="chapter-body">
            <h3>PI Labs</h3>
            <p className="chapter-subtitle">Research Intern · Explainable Machine Learning</p>
            <p className="chapter-prose">
              Built a research prototype for chronic kidney disease risk prediction and staging on the UCI CKD dataset, comparing XGBoost, LightGBM, and a soft-voting ensemble with five-fold cross-validation. Excluded eGFR-derived features to reduce target leakage and paired SHAP global importance with LIME local explanations in Streamlit.
            </p>
            <div className="chapter-links">
              <Link href="/pi-labs" className="editorial-link">
                <span>Internship notes</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
              <Link href="/leakage" className="editorial-link secondary">
                <span>When the answer hides in the features</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section id="chapter-graduation" data-chapter="chapter-graduation" className="chapter">
          <div className="chapter-meta">
            <span>2026</span>
            <span className="chapter-place">PES University</span>
          </div>
          <div className="chapter-body">
            <h3>Class of 2026</h3>
            <p className="chapter-subtitle">B.Tech Graduation · Bengaluru</p>
            <Link href="/graduation" className="graduation-frame">
              <Image
                src={graduation}
                alt="Dhanush receiving his degree on stage at PES University"
                sizes="(max-width: 830px) 92vw, 440px"
                placeholder="blur"
                className="graduation-photo"
              />
              <span className="graduation-caption">
                <span>Receiving the B.Tech degree on stage · PES University</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </span>
            </Link>
          </div>
        </section>

        <section id="chapter-trivitron" data-chapter="chapter-trivitron" className="chapter chapter-finale">
          <div className="chapter-meta">
            <span className="chapter-current"><span className="current-dot" aria-hidden="true" /> Oct 2026 – Present</span>
            <span className="chapter-place">Bengaluru · Healthcare Tech</span>
          </div>
          <div className="chapter-body">
            <h3>Trivitrondigital.ai</h3>
            <p className="chapter-subtitle">AI Engineer Intern</p>
            <p className="chapter-prose">
              Contributing to digital technology solutions in the healthcare domain—working across applied artificial intelligence, full-stack application development, responsive human-centered interfaces, workflow automation, technical exploration, pilot readiness, and software refinement.
            </p>
            <div className="chapter-links">
              <Link href="/trivitrondigital" className="editorial-link">
                <span>Role overview</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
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
                className="grid size-10 place-items-center"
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
    </div>
  )
}
