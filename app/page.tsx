import Link from 'next/link'
import Gallery from './gallery'
import { Art } from './art'
import { entries } from './content'

export default function Home(){
  return <>
    <header className="intro">
      <h1>Hi, I’m Dhanush K, an AI Engineer Intern at <Link href="/trivitrondigital">Trivitrondigital.ai</Link> in Bengaluru. I work on applied AI, full-stack product engineering, and healthcare technology—and take photographs around the city. Here’s what I’m working on <Link href="/now">now</Link>.</h1>
      <time dateTime="2026-12-20">Updated December 20, 2026</time>
    </header>
    <Gallery>{entries.map(item=><Art key={item.slug} name={item.art}/>)}</Gallery>
  </>
}
