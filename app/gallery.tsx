'use client'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, X } from 'lucide-react'
import { entries, type Entry } from './content'
import { profile } from './profile'
import { ProfileContent } from './profile-content'
import { albums } from './photos'
import { MilestoneCard, milestones } from './journey'

import type { StaticImageData } from 'next/image'

type Photo = { src: StaticImageData | string; alt: string; album: Entry }
type Tile = { index: number; photos: Photo[]; medium?: boolean }

const photographs: Photo[] = entries.flatMap<Photo>(album => {
  if (album.kind !== 'Photo') return []
  return album.frames?.map(frame => ({ src: frame.image, alt: frame.alt, album }))
    ?? [{ src: '/' + album.art, alt: album.title, album }]
})

function photo(slug: keyof typeof albums | 'side-light', frame = 0) {
  const image = photographs.filter(p => p.album.slug === slug)[frame]
  if (!image) throw new Error('Missing photograph: ' + slug + '/' + frame)
  return image
}

function tile(...photos: Photo[]): Tile {
  return { index: -1, photos }
}

function medium(...photos: Photo[]): Tile {
  return { ...tile(...photos), medium: true }
}

function story(slug: string): Tile {
  const index = entries.findIndex(item => item.slug === slug)
  if (index < 0) throw new Error('Missing entry: ' + slug)
  return { index, photos: [] }
}

// Each ten-card group balances four medium photographs with six small tiles.
const showcase: Tile[] = [
  medium(photo('waterside')),
  story('trivitrondigital'),
  tile(photo('golden-dusk', 2), photo('after-dark', 1), photo('grass-and-light', 1), photo('still-flora')),
  medium(photo('side-light')),
  story('ckd-intellicare'),
  story('drone-ops'),
  medium(photo('after-hours'), photo('after-hours', 1), photo('after-hours', 4), photo('after-hours', 2)),
  medium(photo('golden-dusk', 1)),
  tile(photo('after-dark', 3)),
  story('robot-sorting'),

  tile(photo('city-transit', 4)),
  medium(photo('after-dark')),
  medium(photo('sunset')),
  story('predictive-maintenance'),
  story('leakage'),
  story('mini-compiler'),
  medium(photo('night-walk'), photo('night-walk', 4), photo('night-walk', 1), photo('night-walk', 3)),
  medium(photo('grass-and-light')),
  story('pi-labs'),
  tile(photo('coffee', 1)),

  medium(photo('city-transit')),
  tile(photo('overhead', 1), photo('overhead', 2), photo('overhead', 4), photo('overhead')),
  medium(photo('lines', 3), photo('lines', 2)),
  story('leaf'),
  story('inventory'),
  story('supply-chain'),
  medium(photo('skyline')),
  medium(photo('coffee', 4)),
  tile(photo('open-sky')),
  story('reservations'),
]
const archive = photographs.filter(image => image.album.slug !== 'graduation').map(image => tile(image))
const listing = entries.map((_, index): Tile => ({ index, photos: [] }))

const filters = ['All', 'About', 'Projects', 'Photos']
const replacements = new Map([
  ['leakage', milestones.find(item => item.id === 'pes')],
  ['inventory', milestones.find(item => item.id === 'oracle')],
])
export default function Gallery({ children }: { children: ReactNode[] }) {
  const [filter, setFilter] = useState('All')
  const [list, setList] = useState(false)
  const [activePhoto, setActivePhoto] = useState<Photo | null>(null)
  const photoDialog = useRef<HTMLDialogElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const home = !list && filter === 'All'
  const visible = home ? showcase : list || filter !== 'Photos' ? listing : archive

  useEffect(() => {
    function restore() {
      const params = new URLSearchParams(location.search)
      const show = params.get('show')
      setFilter(show === 'journey' ? 'About' : filters.find(f => f.toLowerCase() === show) ?? 'All')
      setList(params.get('view') === 'list')
    }
    restore()
    window.addEventListener('popstate', restore)
    return () => window.removeEventListener('popstate', restore)
  }, [])

  useEffect(() => {
    const node = photoDialog.current
    if (!node) return
    if (activePhoto && !node.open) node.showModal()
    else if (!activePhoto && node.open) node.close()
  }, [activePhoto])
  function update(next: string, compact: boolean) {
    const url = new URL(location.href)
    if (next === 'All') url.searchParams.delete('show')
    else url.searchParams.set('show', next.toLowerCase())
    if (compact) url.searchParams.set('view', 'list')
    else url.searchParams.delete('view')
    if (url.href !== location.href) window.history.pushState(null, '', url)

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const root = containerRef.current
    if (reduced || !root) {
      setFilter(next)
      setList(compact)
      return
    }

    const vh = window.innerHeight
    const firstRects = new Map<string, DOMRect>()
    for (const el of root.querySelectorAll<HTMLElement>('[data-flip]')) {
      const id = el.dataset.flip
      if (!id) continue
      const r = el.getBoundingClientRect()
      if (r.bottom >= 0 && r.top <= vh && r.width > 0 && r.height > 0) {
        firstRects.set(id, r)
      }
    }

    flushSync(() => {
      setFilter(next)
      setList(compact)
    })

    const nextRoot = containerRef.current
    if (!nextRoot) return

    // Batch all DOM reads before starting animations to avoid layout thrashing.
    const targets: { el: HTMLElement; first?: DOMRect; last: DOMRect }[] = []
    for (const el of nextRoot.querySelectorAll<HTMLElement>('[data-flip]')) {
      for (const anim of el.getAnimations()) anim.cancel()
      const last = el.getBoundingClientRect()
      if (last.bottom < -80 || last.top > vh + 120 || last.width === 0 || last.height === 0) continue
      const id = el.dataset.flip
      targets.push({ el, first: id ? firstRects.get(id) : undefined, last })
    }

    let enterIndex = 0
    for (const { el, first, last } of targets) {
      if (first) {
        const dx = first.left - last.left
        const dy = first.top - last.top
        if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
          el.style.willChange = 'transform, opacity'
          const anim = el.animate(
            [
              { opacity: 0.25, transform: `translate3d(${dx}px, ${dy}px, 0) scale(0.97)` },
              { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
            ],
            { duration: 560, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
          )
          anim.onfinish = () => { el.style.willChange = '' }
        }
      } else {
        const delay = Math.min(enterIndex * 28, 220)
        enterIndex++
        el.style.willChange = 'transform, opacity'
        const anim = el.animate(
          [
            { opacity: 0, transform: 'translate3d(0, 18px, 0) scale(0.985)' },
            { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' },
          ],
          { duration: 520, delay, fill: 'backwards', easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
        )
        anim.onfinish = () => { el.style.willChange = '' }
      }
    }
  }

  const usedNames = new Set<string>()
  function flipId(name: string): string | undefined {
    if (usedNames.has(name)) return undefined
    usedNames.add(name)
    return name
  }

  function renderEntry(i: number) {
    const item = entries[i]
    const { kind, slug, title, detail, summary } = item
    if (filter !== 'All' && filter !== kind && filter !== kind + 's') return null
    if (filter === 'Photos' && slug === 'graduation') return null
    const milestone = replacements.get(slug)
    if (milestone) return <MilestoneCard item={milestone} key={slug} flipId={flipId(slug)} />
    const cover = kind === 'Photo' ? photographs.find(image => image.album === item) : null
    if (kind === 'Photo' && !cover) return null
    if (filter === 'Photos' && cover) {
      return <button key={slug} type="button" onClick={() => setActivePhoto(cover)}
        className={'card ' + kind + ' ' + slug} data-flip={flipId(slug)} aria-label={kind + ' — ' + title}>
        <div className="visual"><Image src={cover.src} fill sizes="48px" alt="" /></div>
        <div className="category">Photo</div>
        {list && <ArrowUpRight className="arrow" size={16} />}
        <div className="caption">
          <h2>{title}</h2>
          <p>{detail}</p>
        </div>
      </button>
    }
    return <Link key={slug} href={'/' + slug} className={'card ' + kind + ' ' + slug} data-flip={flipId(slug)} aria-label={kind + ' — ' + title}>
      {cover
        ? <div className="visual"><Image src={cover.src} fill sizes="48px" alt="" /></div>
        : <div className="visual">{children[i]}</div>}
      <div className="category">{kind === 'Journal' ? 'Post' : kind}</div>
      {list && <ArrowUpRight className="arrow" size={16} />}
      <div className="caption">
        <h2>{title}</h2>
        {!list && summary && <p>{summary}</p>}
        <p>{detail}</p>
      </div>
    </Link>
  }

  const listGroups = list && filter === 'All' ? [
    { label: 'Photos', indices: entries.map((e, i) => e.kind === 'Photo' ? i : -1).filter(i => i >= 0) },
    { label: 'Projects', indices: entries.map((e, i) => e.kind === 'Project' ? i : -1).filter(i => i >= 0) },
    { label: 'Experience & Posts', indices: entries.map((e, i) => (e.kind === 'Experience' || e.kind === 'Journal') ? i : -1).filter(i => i >= 0) },
  ] : null

  return <>
    <div className="toolbar" id="collection" tabIndex={-1}>
      <nav aria-label="Filter collection">
        {filters.map(f => <button key={f} aria-pressed={f === filter} onClick={() => update(f, list)}>{f === 'All' ? 'Everything' : f}</button>)}
      </nav>
      {filter !== 'About' && <button className={'switch' + (list ? ' is-list' : '')} aria-label={list ? 'Switch to grid view' : 'Switch to list view'} aria-pressed={list} onClick={() => update(filter, !list)}>
        <svg className="layout-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect className="sq-tl" x="3.5" y="3.5" width="7" height="7" rx="1.75"/>
          <rect className="sq-tr" x="13.5" y="3.5" width="7" height="7" rx="1.75"/>
          <rect className="sq-bl" x="3.5" y="13.5" width="7" height="7" rx="1.75"/>
          <rect className="sq-br" x="13.5" y="13.5" width="7" height="7" rx="1.75"/>
        </svg>
      </button>}
    </div>
    {filter === 'About' ? <article className="max-w-[760px] pb-16">
      <header className="mb-8">
        <p className="label muted">Profile</p>
        <h2 className="mt-3 mb-2 text-3xl sm:text-4xl font-medium tracking-tight">{profile.name}</h2>
        <p className="muted">{profile.headline} · {profile.location}</p>
      </header>
      <ProfileContent />
    </article> : listGroups ? <div ref={containerRef} className="rows-grouped">
      {listGroups.map(group => (
        <section key={group.label} className="rows-group">
          <h3 className="rows-heading">
            <span>{group.label}</span>
            <span>{group.indices.length}</span>
          </h3>
          <div className="rows">
            {group.indices.map(renderEntry)}
          </div>
        </section>
      ))}
    </div> : <div ref={containerRef} className={list ? 'rows' : home ? 'tiles showcase' : 'tiles'}>
      {visible.map(({ index: i, photos, medium }, position) => {
        if (photos.length) {
          if (filter !== 'All' && filter !== 'Photos') return null
          return <div className={medium
            ? 'card Photo medium' : 'card Photo'} key={photos[0].alt} data-flip={flipId(photos[0].album.slug)}>
            <div className={'visual mosaic count-' + photos.length}>
              {photos.map((photo, j) => {
                const small = photos.length > 1 && !(photos.length === 3 && j === 2)
                if (filter === 'Photos') {
                  return <button key={photo.alt} type="button" onClick={() => setActivePhoto(photo)}
                    aria-label={photo.alt} aria-haspopup="dialog" className={photo.album.slug}>
                    <Image src={photo.src} alt={photo.alt} fill priority={position === 0}
                      sizes={small ? '(max-width:560px) 25vw, 160px' : '(max-width:560px) 50vw, 320px'} />
                  </button>
                }
                const frameIndex = photo.album.frames?.findIndex(f => f.image === photo.src) ?? -1
                const href = frameIndex > 0 ? `/${photo.album.slug}#photo-${frameIndex + 1}` : `/${photo.album.slug}`
                return <Link key={photo.alt} href={href} scroll={!href.includes('#')}
                  aria-label={`${photo.album.title} — ${photo.alt}`}
                  className={photo.album.slug}>
                  <Image src={photo.src} alt={photo.alt} fill priority={position === 0}
                    sizes={small ? '(max-width:560px) 25vw, 160px' : '(max-width:560px) 50vw, 320px'} />
                </Link>
              })}
            </div>
          </div>
        }
        return renderEntry(i)
      })}
    </div>}
    {home && <div className="archive-link">
      <button onClick={() => {
        update('Photos', false)
        document.getElementById('collection')?.focus()
      }}>View all {photographs.length} photographs →</button>
    </div>}
    <dialog
      ref={photoDialog}
      className="photo-dialog"
      aria-label={activePhoto?.alt ?? 'Photograph'}
      onCancel={() => setActivePhoto(null)}
      onClick={event => {
        if (event.target === photoDialog.current) setActivePhoto(null)
      }}
    >
      {activePhoto && (
        <>
          <button
            type="button"
            className="photo-dialog-close"
            aria-label="Close photograph"
            onClick={() => setActivePhoto(null)}
          >
            <X size={20} />
          </button>
          <div className="photo-dialog-frame">
            <Image src={activePhoto.src} alt={activePhoto.alt} fill sizes="95vw" loading="eager" />
          </div>
        </>
      )}
    </dialog>
  </>
}
