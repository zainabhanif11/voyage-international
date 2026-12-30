import {
  Apple,
  BadgeCheck,
  Car,
  Fuel,
  Gem,
  Globe,
  Handshake,
  HeartHandshake,
  Lightbulb,
  Newspaper,
  PackageOpen,
  Pill,
  Plane,
  Presentation,
  ShieldCheck,
  Ship,
  Stamp,
  TriangleAlert,
  Truck,
  Forklift,
  Users,
  Warehouse,
  type LucideIcon,
} from 'lucide-react'
import type { MediaName } from './media'

/** Every division that has its own page, in the original site's order. */
export type DivisionPath =
  | '/shipping-logistics'
  | '/project-handling'
  | '/air-and-sea-charter'
  | '/memberships'
  | '/general-trading'
  | '/quality-inspectors'
  | '/corporate-social-responsibilities'
  | '/consultants'
  | '/news-events'
  | '/contact'

export type Division = {
  to: DivisionPath
  title: string
  icon: LucideIcon
  points: string[]
}

export const divisions: Division[] = [
  {
    to: '/shipping-logistics',
    title: 'Shipping & Logistics',
    icon: Ship,
    points: [
      'Seamless Global Transport',
      'Tailored Logistic Solutions',
      'Efficient Freight Management',
      'Customs Clearance Expertise',
      'Integrated Supply Chain',
    ],
  },
  {
    to: '/project-handling',
    title: 'Project Handling',
    icon: Forklift,
    points: [
      'End-to-End Project Solutions',
      'Proactive Management Excellence',
      'Specialized Logistics Support',
      'Meticulous Planning & Execution',
      'Timely Project Deliveries',
    ],
  },
  {
    to: '/air-and-sea-charter',
    title: 'Air & Sea Charter Handling',
    icon: Plane,
    points: [],
  },
  {
    to: '/memberships',
    title: 'Memberships',
    icon: Handshake,
    points: [
      'Premier Industry Networks',
      'Collaborative Affiliations',
      'Exclusive Partnerships',
      'Professional Associations',
      'Global Network Access',
    ],
  },
  {
    to: '/general-trading',
    title: 'General Trading',
    icon: Globe,
    points: [
      'Diverse Product Sourcing',
      'Global Trading Expertise',
      'Strategic Supply Chains',
      'Market-Specific Insights',
      'Reliable Trading Partnerships',
    ],
  },
  {
    to: '/quality-inspectors',
    title: 'Quality Inspectors',
    icon: BadgeCheck,
    points: [
      'Rigorous Quality Checks',
      'Experienced Inspection Teams',
      'Stringent Compliance Standards',
      'Product Integrity Assurance',
      'Independent Quality Assessments',
    ],
  },
  {
    to: '/corporate-social-responsibilities',
    title: 'Corporate Social Responsibilities',
    icon: HeartHandshake,
    points: [
      'Community Engagement Initiatives',
      'Sustainable Business Practices',
      'Environmental Conservation Efforts',
      'Social Impact Programs',
      'Ethical Corporate Citizenship',
    ],
  },
  {
    to: '/consultants',
    title: 'Consultants',
    icon: Lightbulb,
    points: [
      'Expert Advisory Services',
      'Strategic Business Consulting',
      'Industry-Specific Solutions',
      'Customized Advisory Support',
      'Proven Consultative Expertise',
    ],
  },
  {
    to: '/news-events',
    title: 'News & Events',
    icon: Newspaper,
    points: [
      'Industry Updates & Trends',
      'Event Highlights & Insights',
      'Breaking News Coverage',
      'Sector-Specific Reports',
      'Exclusive Event Invitations',
    ],
  },
  {
    to: '/contact',
    title: 'Global Offices & Contacts',
    icon: Users,
    points: [
      'Worldwide Office Presence',
      'Extensive Global Reach',
      'Local Market Expertise',
      'Responsive Contact Network',
      'Efficient Communication Channels',
    ],
  },
]

export type FreightService = {
  title: string
  icon: LucideIcon
  points: string[]
}

/** The three transport modes, shown large with photography. */
export const transportModes: (FreightService & { image: MediaName })[] = [
  {
    title: 'Air Freight',
    icon: Plane,
    image: 'aircraft',
    points: [
      'Air Freight – Import & Export',
      'Air Charters',
      'Cross Country Air Shipments',
      'Air-Air Transshipments',
      'Air-Sea Transshipments',
    ],
  },
  {
    title: 'Sea Freight',
    icon: Ship,
    image: 'ship-docked',
    points: [
      'Import & Export (FCL & LCL)',
      'Cross Country Trade',
      'RORO Movements',
      'Sea-Sea Transshipments',
      'Sea-Air Transshipments',
    ],
  },
  {
    title: 'Land Transport',
    icon: Truck,
    image: 'truck-fleet',
    points: [
      'Safe, efficient, economical & sustainable',
      'Chilled and frozen goods',
      'Hazardous chemicals',
      'Air-Air Transshipments',
      'Temperature-sensitive products movements',
    ],
  },
]

export const specialistServices: FreightService[] = [
  {
    title: 'Auto Logistics',
    icon: Car,
    points: [
      'New and preowned vehicle movements',
      'Lashing & Crating Services',
      'Cross Trade services',
      'Logistics Facility in Free zone',
    ],
  },
  {
    title: 'Exhibition Logistics',
    icon: Presentation,
    points: [
      'Materials Loading and Collection',
      'Clearance, Transportation, Unpacking',
      'Climate Controlled warehousing',
      'Fragile and Valuable goods movement',
    ],
  },
  {
    title: 'Project Logistics',
    icon: Forklift,
    points: [
      'Heavy Machineries Movement',
      'Bulk and generic materials',
      'Moving Plant units',
      'Construction equipment',
    ],
  },
  {
    title: 'Pharma & Healthcare',
    icon: Pill,
    points: [
      'Safe & Secure Transport',
      'Temperature controlled products',
      'Vaccine shipments',
      'Surgical and lab supplies',
    ],
  },
  {
    title: 'Fresh',
    icon: Apple,
    points: [
      'Food and Beverages movements',
      'Temperature controlled Storage',
      'Smooth Customs clearance',
      'Regular shipments of Fresh & packed foods',
    ],
  },
  {
    title: 'Packing & Crating',
    icon: PackageOpen,
    points: [
      'Fragile and oversized goods packing',
      'Unpacking and repacking',
      'Lashing & securing',
      'Cargo Insurance',
    ],
  },
  {
    title: 'Warehousing',
    icon: Warehouse,
    points: [
      'General Warehousing',
      'Temperature Controlled warehouses',
      'Open yard Facility',
      'Automated Stock/Inventory Control',
      'Inspections and controls as per client stated Criteria',
    ],
  },
  {
    title: 'Customs Clearance',
    icon: Stamp,
    points: [
      'Well experienced Operation team',
      'Fast and real time services',
      'Import, Export, Reexport, Transshipment',
    ],
  },
  {
    title: 'Mall & Luxury Logistics',
    icon: Gem,
    points: [
      'Dedicated and Trained Team',
      'Luxury Goods Special Handling',
      'Delivery as per Mall allotted time slots.',
    ],
  },
  {
    title: 'Energy & Oil Field Logistics',
    icon: Fuel,
    points: [
      'Specialized Planning and Management Team',
      'Over Gauge & Heavy Lift handling',
      'Multimodal Transportation',
    ],
  },
  {
    title: 'Military & War Zone Logistics',
    icon: ShieldCheck,
    points: [
      'Regulatory Permits and Approvals',
      'Special Protected Movements',
      'Dedicated and Experienced Team',
    ],
  },
  {
    title: 'Dangerous Goods',
    icon: TriangleAlert,
    points: [
      'Compressed oxygen cylinders',
      'Explosive and Radioactive materials',
      'Flammable Liquids',
      'Temperature controlled Storage',
    ],
  },
]

export const seaFreightOptions = [
  'FCL (Full Container Load)',
  'LCL (Less Container Load)',
  'Reefer (Refrigerated containers)',
  'Break-bulk',
  'RO/RO (Roll on/Roll off)',
  'SOC (Shipper Owned Containers)',
  'Opentop Container',
  'Flat Rack Container',
]

export const airFreightOptions = [
  'Airfreight Operations (Export & Import airport handling)',
  'Express / Un-accompanied baggage',
  'Console / Deconsole of shipments',
  'Bulk freighter services',
]

/** Options for the "Service interest" field on the contact form. */
export const serviceInterests = [
  ...transportModes.map((s) => s.title),
  ...specialistServices.map((s) => s.title),
  'Air & Sea Charter Handling',
  'General Trading',
  'Quality Inspectors',
  'Consultants',
  'Other',
]
