import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { BackButton } from '../back-button'
import { ProfileContent } from '../profile-content'
import { ScrollToHash } from '../scroll-to-hash'
import { entries, about, github, mail } from '../content'
import { profile } from '../profile'

const pages = [about,...entries]
type Props = { params:Promise<{slug:string}> }
export const dynamicParams = false
export const generateStaticParams = ()=>pages.map(({slug})=>({slug}))

async function getEntry({params}:Props) {
  const {slug}=await params
  return pages.find(e=>e.slug===slug) ?? notFound()
}
export async function generateMetadata(props:Props){
  const item=await getEntry(props)
  const description = item===about
    ? `${profile.intro[0]} ${profile.intro[1]}`
    : (item.summary ?? item.sections[0]?.[1] ?? item.detail)
  return {
    title:item.title,
    description,
    openGraph:{title:item.title, description, type:'article'},
    twitter:{card:'summary', title:item.title, description},
  }
}

export default async function Detail(props:Props) {
  const item=await getEntry(props)
  const related=entries.filter(e=>e.kind===item.kind)
  const next=related[(related.indexOf(item)+1)%related.length]
  return <article className="max-w-[760px] pb-16">
    <ScrollToHash />
    <BackButton />
    <header className="mt-14 mb-10">
      <p className="label muted">{item===about?'Profile':item.kind}</p>
      <h1 className="mt-3 mb-4 text-4xl sm:text-5xl font-medium tracking-tight">{item===about?profile.name:item.title}</h1>
      <p className="muted">{item===about?`${profile.headline} · ${profile.location}`:item.detail}</p>
    </header>
    {item.frames && <div className="grid gap-8">
      {item.frames.map(({image,alt},i)=>
        <Image key={image.src} id={`photo-${i+1}`} src={image} alt={alt} priority={i===0}
          placeholder="blur" sizes="(max-width: 768px) 96vw, 760px"
          className="mx-auto w-auto max-h-[80svh] rounded-xl scroll-mt-24 sm:scroll-mt-8"/>
      )}
    </div>}
    {item.kind==='Photo' && !item.frames && <Image src={'/'+item.art} width={2848} height={2091} alt={item.title+' — monochrome portrait of Dhanush K'} priority sizes="(max-width: 768px) 96vw, 760px" className="w-full max-h-[75svh] object-contain bg-black rounded-xl"/>}
    {item!==about && item.sections.map(([heading,body])=><section key={heading} className="my-8 max-w-[630px]">
      <h2 className="text-xl tracking-tight font-medium mb-2">{heading}</h2>
      <p className="muted leading-7">{body}</p>
    </section>)}
    {item.repo && <a className="action" href={github+'/'+item.repo}>View on GitHub <ArrowUpRight size={16}/></a>}
    {item===about && <ProfileContent/>}
    <div className="mt-14 border-t border-[var(--line)] pt-6 text-sm">
      <Link href={next===item?'/about':'/'+next.slug} className="inline-flex items-center gap-2">
        {next===item?'About me':next.title} <ArrowRight size={16}/>
      </Link>
    </div>
  </article>
}
