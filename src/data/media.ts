import manifest from './media-manifest.json'

export type MediaName = keyof typeof manifest

type MediaEntry = { w: number; h: number; widths: number[] }

export const media: Record<MediaName, MediaEntry> = manifest

export function mediaUrl(name: MediaName, width?: number) {
  return `/media/${name}-${width ?? media[name].w}.webp`
}

export type GalleryPhoto = { name: MediaName; alt: string }

export const gallery: GalleryPhoto[] = [
  {
    name: 'project-cargo-banner',
    alt: 'Voyage crew holding a Project Cargo Handlers banner in front of a truck',
  },
  {
    name: 'crew-truck',
    alt: 'Three Voyage crew members in hi-vis vests beside a Voyage truck',
  },
  { name: 'truck-fleet', alt: 'Fleet of white trucks with the Voyage logo' },
  {
    name: 'conference-delegates',
    alt: 'Delegates at a regional logistics conference in 2015',
  },
  {
    name: 'container-loading',
    alt: 'Voyage team supervising the loading of a container',
  },
  {
    name: 'crew-forklift',
    alt: 'Voyage worker in a hard hat in front of a forklift',
  },
  {
    name: 'exhibition-banner',
    alt: 'Two Voyage representatives beside a Voyage exhibition banner',
  },
  {
    name: 'conference-meeting',
    alt: 'One-to-one meeting at an industry conference',
  },
  {
    name: 'warehouse-team',
    alt: 'Voyage staff in branded jackets inside a warehouse',
  },
  { name: 'crew-crate', alt: 'Voyage worker standing by a wooden crate' },
  {
    name: 'project-cargo-convoy',
    alt: 'Voyage crew with a banner in front of two container trucks',
  },
  {
    name: 'crated-equipment',
    alt: 'Voyage team checking wrapped equipment in storage',
  },
  { name: 'crew-crating', alt: 'Voyage worker securing timber crating' },
  { name: 'exhibition-hall', alt: 'Voyage stand in a busy exhibition hall' },
  {
    name: 'warehouse-cage',
    alt: 'Voyage staff member with a red cargo cage',
  },
  { name: 'crew-yard-pair', alt: 'Two Voyage workers in a truck yard' },
  { name: 'award', alt: 'Glass conference award in front of a Voyage banner' },
  {
    name: 'warehouse-picking',
    alt: 'Voyage staff sorting parcels in a warehouse',
  },
  { name: 'crew-yard', alt: 'Voyage worker beside a flatbed trailer' },
  { name: 'office-entrance', alt: 'Entrance to a Voyage office' },
  { name: 'office-floor', alt: 'Reception area of a Voyage office' },
  { name: 'office-desk', alt: 'Staff member at a desk in a Voyage office' },
  { name: 'office-meeting-room', alt: 'Voyage office meeting room' },
  {
    name: 'wca-listing',
    alt: 'Voyage International Cargo LLC listing in a WCA conference directory',
  },
  { name: 'brochures', alt: 'Voyage brochures and a branded gift bag' },
  { name: 'branded-caps', alt: 'Voyage branded caps and hard hats' },
  { name: 'branded-mug', alt: 'Voyage branded mug on a table' },
]
