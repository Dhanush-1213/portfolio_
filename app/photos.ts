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
import n01 from './photos/n01.jpg'
import n02 from './photos/n02.jpg'
import n03 from './photos/n03.jpg'
import n04 from './photos/n04.jpg'
import n05 from './photos/n05.jpg'
import n06 from './photos/n06.jpg'
import n07 from './photos/n07.jpg'
import n08 from './photos/n08.jpg'
import n09 from './photos/n09.jpg'
import n10 from './photos/n10.jpg'
import n11 from './photos/n11.jpg'
import n12 from './photos/n12.jpg'
import n13 from './photos/n13.jpg'
import n14 from './photos/n14.jpg'
import n15 from './photos/n15.jpg'
import n16 from './photos/n16.jpg'
import n17 from './photos/n17.jpg'
import n18 from './photos/n18.jpg'
import n19 from './photos/n19.jpg'
import n20 from './photos/n20.jpg'
import n21 from './photos/n21.jpg'
import n22 from './photos/n22.jpg'
import n23 from './photos/n23.jpg'
import n24 from './photos/n24.jpg'
import n25 from './photos/n25.jpg'
import n26 from './photos/n26.jpg'
import n27 from './photos/n27.jpg'
import n28 from './photos/n28.jpg'
import n29 from './photos/n29.jpg'
import n30 from './photos/n30.jpg'
import n31 from './photos/n31.jpg'
import n32 from './photos/n32.jpg'
import n33 from './photos/n33.jpg'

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
  'golden-dusk': album('golden-dusk', 'Dusk and towers', [
    { image: n01, alt: 'A radio tower silhouetted against a blazing orange sunset' },
    { image: n26, alt: 'A radio mast against crimson and amber sunset clouds' },
    { image: n23, alt: 'Wide evening sky with scattered clouds and distant towers' },
    { image: n28, alt: 'Power pylons silhouetted against a pastel dusk sky' },
    { image: n08, alt: 'A tall transmission tower against warm evening clouds' },
    { image: n05, alt: 'Utility poles and power lines beneath a bright afternoon sun' },
  ]),
  'still-flora': album('still-flora', 'Close to the ground', [
    { image: n06, alt: 'A white butterfly resting on orange marigold blossoms' },
    { image: n07, alt: 'Red tree blossoms reaching across a clear blue sky' },
    { image: n20, alt: 'Green moss growing in a crevice of weathered stone' },
    { image: n03, alt: 'Fine green fern-like leaves in soft daylight' },
    { image: n29, alt: 'Cascading green leaves in close focus' },
    { image: n33, alt: 'Slender branches and young leaves against morning clouds' },
    { image: n04, alt: 'Freshly sunlit lawn grass' },
  ]),
  'grass-and-light': album('grass-and-light', 'Reeds and sky', [
    { image: n25, alt: 'Seed heads silhouetted against a bright amber sunset' },
    { image: n13, alt: 'Grass blades catching warm golden light by the water' },
    { image: n14, alt: 'Silhouetted reeds against a pale evening sky' },
    { image: n15, alt: 'A single grass stem swaying over blurred green fields' },
    { image: n09, alt: 'Thin wild grass stems silhouetted against grey clouds' },
  ]),
  'city-transit': album('city-transit', 'Streets and steel', [
    { image: n10, alt: 'Evening traffic passing beneath a steel pedestrian footbridge' },
    { image: n11, alt: 'Looking up through a steel footbridge truss toward striped clouds' },
    { image: n17, alt: 'Sunlight falling across a Namma Metro viaduct' },
    { image: n19, alt: 'A metro bridge framed by roadside trees in morning light' },
    { image: n22, alt: 'A sunlit residential facade with vines and utility wires' },
    { image: n31, alt: 'Parked two-wheelers along a wet street seen from above' },
    { image: n32, alt: 'Warm indoor lamps beneath a timber awning' },
  ]),
  'after-dark': album('after-dark', 'Evening glow', [
    { image: n16, alt: 'A glowing red-and-amber hanging lantern against a deep blue dusk' },
    { image: n30, alt: 'An illuminated apartment tower rising into the night sky' },
    { image: n12, alt: 'Vertical trail of warm streetlamp bokeh in the dark' },
    { image: n02, alt: 'Warm golden light across dark laptop keys' },
  ]),
  'open-sky': album('open-sky', 'Open sky', [
    { image: n21, alt: 'Bright white cumulus clouds drifting across a deep blue sky' },
    { image: n24, alt: 'High-altitude mackerel clouds streaked across blue sky' },
    { image: n27, alt: 'Lush treetops framed beneath bright midday clouds' },
    { image: n18, alt: 'Tree canopy branches silhouetted against a warm sky' },
  ]),
}
