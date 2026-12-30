/** Company facts and contact details, taken from the original voyinternational.com. */

export const company = {
  name: 'Voyage International',
  email: 'Info@voyinternational.com',
  tagline: 'Moving Business Forward — Across Borders, Across Continents.',
  intro:
    'Founded in 2012 in Karachi, Pakistan, Voyage International is an integrated logistics and transportation company specializing in multimodal transport solutions, including sea, air, road, and rail freight services. With a commitment to delivering reliable and efficient supply chain solutions, the company has steadily expanded its presence across key international markets.',
}

export type PhoneLine = {
  region: string
  display: string
  href: string
  whatsapp: boolean
}

export const phoneLines: PhoneLine[] = [
  {
    region: 'UAE',
    display: '+971 50 7403598',
    href: 'https://wa.me/971507403598',
    whatsapp: true,
  },
  {
    region: 'United Kingdom',
    display: '+44 7307 063258',
    href: 'https://wa.me/447307063258',
    whatsapp: true,
  },
  {
    region: 'United States',
    display: '+1 908 5608 408',
    href: 'tel:+19085608408',
    whatsapp: false,
  },
  {
    region: 'Pakistan',
    display: '+92 213 4322087',
    href: 'tel:+922134322087',
    whatsapp: false,
  },
  {
    region: 'Pakistan',
    display: '+92 333 2682320',
    href: 'https://wa.me/923332682320',
    whatsapp: true,
  },
]

export type Office = {
  city: string
  country: string
  entity: string
  address: string[]
  phone: { display: string; href: string }
  email: string
}

export const offices: Office[] = [
  {
    city: 'Dubai',
    country: 'United Arab Emirates',
    entity: 'Voyage International Cargo LLC',
    address: [
      'Office No. 4-096, Malik Mohammad Saeed Harib,',
      'Port Saeed, Deira Dubai, United Arab Emirates.',
      'PO Box No. 114825',
    ],
    phone: { display: '+971 50 7403598', href: 'tel:+971507403598' },
    email: 'dubai.cargo@voyinternational.com',
  },
  {
    city: 'Manchester',
    country: 'United Kingdom',
    entity: 'Voyage International Cargo UK Ltd.',
    address: [
      'Office No. G-15, 3000 Aviator Way,',
      'Wythenshawe, M22 5TG, Manchester,',
      'near Manchester Airport. United Kingdom',
    ],
    phone: { display: '+44 7307 063258', href: 'tel:+447307063258' },
    email: 'Uk@voyinternational.com',
  },
  {
    city: 'Karachi',
    country: 'Pakistan',
    entity: 'Voyage International',
    address: [
      'Office No. 208, Progressive Square,',
      'Block-6, PECHS, Karachi, Pakistan',
    ],
    phone: { display: '+92 213 4322087', href: 'tel:+922134322087' },
    email: 'info@voyinternational.com',
  },
  {
    city: 'New Jersey',
    country: 'United States',
    entity: 'Voyage International LLC',
    address: [
      '3218 Village Drive, Wood Bridge Village,',
      'New Jersey 07001, United States',
    ],
    phone: { display: '+1 908 5608 408', href: 'tel:+19085608408' },
    email: 'info@voyinternational.com',
  },
]

export const capacityStats = [
  { value: 100, suffix: '+', label: 'TEUs /Month' },
  { value: 2000, suffix: '', label: 'KG/Month' },
  { value: 200, suffix: '+', label: 'Agents World Wide' },
  { value: 50, suffix: '+', label: 'Staff and Associates' },
]

export const portfolioStats = [
  { value: 600, suffix: '', label: 'Clients' },
  { value: 900000, suffix: '', label: 'Projects' },
  { value: 2000000, suffix: '', label: 'Cleared' },
]

export const milestones = [
  {
    marker: '2012',
    place: 'Karachi, Pakistan',
    text: 'Voyage International is founded as an integrated logistics and transportation company.',
  },
  {
    marker: '2013',
    place: 'Dubai, United Arab Emirates',
    text: 'Voyage International Cargo L.L.C. becomes the operational hub for the Middle East and global markets.',
  },
  {
    marker: 'FZC',
    place: 'Ajman, UAE',
    text: 'Voyage International FZC is launched as a general trading company.',
  },
  {
    marker: '2019',
    place: 'United Kingdom',
    text: 'Voyage International Cargo UK Ltd supports customers across the United Kingdom and Europe.',
  },
  {
    marker: '2024',
    place: 'New Jersey, United States',
    text: 'A branch office opens, further extending the company’s global footprint.',
  },
]
