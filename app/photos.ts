import type { StaticImageData } from 'next/image'
import type { Entry } from './content'
import photo3 from './photos/3.jpg'
import photo13 from './photos/13.jpg'
import photo14 from './photos/14.jpg'
import photo15 from './photos/15.jpg'
import photo16 from './photos/16.jpg'
import photo17 from './photos/17.jpg'
import photo18 from './photos/18.jpg'
import photo19 from './photos/19.jpg'
import photo20 from './photos/20.jpg'
import photo21 from './photos/21.jpg'
import photo22 from './photos/22.jpg'
import photo23 from './photos/23.jpg'
import photo24 from './photos/24.jpg'
import photo26 from './photos/26.jpg'
import photo28 from './photos/28.jpg'
import photo29 from './photos/29.jpg'
import photo30 from './photos/30.jpg'
import photo31 from './photos/31.jpg'
import photo32 from './photos/32.jpg'
import photo33 from './photos/33.jpg'
import photo34 from './photos/34.jpg'
import photo35 from './photos/35.jpg'
import photo36 from './photos/36.jpg'
import photo37 from './photos/37.jpg'
import photo38 from './photos/38.jpg'
import photo39 from './photos/39.jpg'
import photo40 from './photos/40.jpg'
import photo41 from './photos/41.jpg'
import photo42 from './photos/42.jpg'
import photo44 from './photos/44.jpg'
import photo50 from './photos/50.jpg'
import photo53 from './photos/53.jpg'
import photo54 from './photos/54.jpg'
import photo57 from './photos/57.jpg'
import sunset from './photos/sunset.jpg'

export type Frame = { image: StaticImageData; alt: string }

function album(slug: string, title: string, frames: Frame[]): Entry {
  return {
    kind: 'Photo', slug, title, frames, sections: [],
    detail: frames.length === 1 ? '1 photograph' : frames.length + ' photographs',
  }
}

export const albums = {
  sunset: album('sunset', 'Golden hour', [
    { image: sunset, alt: 'A right-facing profile silhouetted against a golden sunset' },
  ]),
  'skyline': album('skyline', 'Above the rooftops', [
    { image: photo54, alt: 'Golden clouds above rooftop antennas' },
    { image: photo41, alt: 'A strip of pink sky above the city at dusk' },
    { image: photo22, alt: 'A tower silhouetted against storm clouds' },
    { image: photo42, alt: 'Palm trees across a road at sunset' },
  ]),
  'graduation': album('graduation', 'Graduation day', [
    { image: photo3, alt: 'Dhanush receiving his degree on stage' },
  ]),
  'waterside': album('waterside', 'At the water’s edge', [
    { image: photo14, alt: 'A small boat crossing a calm lake' },
    { image: photo38, alt: 'Tree branches framing the shore at dusk' },
    { image: photo24, alt: 'Tiled roofs and green hills beneath heavy clouds' },
    { image: photo23, alt: 'Grass stems against a cloudy sky' },
  ]),
  'after-hours': album('after-hours', 'After hours', [
    { image: photo31, alt: 'Red lanterns above a dark dining room' },
    { image: photo16, alt: 'Warm lights over wooden tables' },
    { image: photo28, alt: 'A bar beneath an ornate ceiling' },
    { image: photo50, alt: 'Curtains and low lights in a dining room' },
    { image: photo32, alt: 'Two glasses on an outdoor table' },
  ]),
  'lines': album('lines', 'Lines and light', [
    { image: photo33, alt: 'A building with angular balconies in peach light' },
    { image: photo18, alt: 'Ceiling lights reflected in a polished floor' },
    { image: photo34, alt: 'A doorway opening onto a bright interior' },
    { image: photo36, alt: 'A circular mural in a sunlit lobby' },
  ]),
  'overhead': album('overhead', 'Looking up', [
    { image: photo20, alt: 'Birds flying in formation across a blue sky' },
    { image: photo13, alt: 'Birds perched on crossing wires' },
    { image: photo17, alt: 'Dark leaves against a pale sky' },
    { image: photo40, alt: 'A closer view of a flock in flight' },
    { image: photo37, alt: 'Palm fronds seen from below' },
  ]),
  'night-walk': album('night-walk', 'Night walk', [
    { image: photo35, alt: 'A tree illuminated by a streetlamp' },
    { image: photo26, alt: 'A lit path beside a hedge at night' },
    { image: photo44, alt: 'A narrow pavement beside a lit building' },
    { image: photo19, alt: 'A glowing sign among branches' },
    { image: photo21, alt: 'A tall streetlight above a distant building' },
  ]),
  'coffee': album('coffee', 'A table by the window', [
    { image: photo39, alt: 'A glass of coffee on a dark wooden table' },
    { image: photo29, alt: 'Empty chairs beside a large window' },
    { image: photo15, alt: 'A green field seen through tall windows' },
    { image: photo53, alt: 'Coffee with the café counter in the distance' },
    { image: photo57, alt: 'A glass beneath square ceiling lights' },
  ]),
  'kite': album('kite', 'Kite season', [
    { image: photo30, alt: 'People flying kites in the evening light' },
  ]),
}
