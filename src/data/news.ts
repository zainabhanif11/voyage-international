import type { MediaName } from './media'

export type NewsPost = {
  slug: string
  title: string
  date: string
  isoDate: string
  categories: string[]
  image: MediaName
  imageAlt: string
  excerpt: string
  body: string[]
  credit?: string
}

export const posts: NewsPost[] = [
  {
    slug: 'edge-mohammed-bin-rashid-space-centre-to-enhance-expertise-in-the-space-sector',
    title:
      'EDGE, Mohammed Bin Rashid Space Centre to Enhance Expertise in the Space Sector',
    date: 'November 27, 2023',
    isoDate: '2023-11-27',
    categories: ['Events'],
    image: 'news-edge',
    imageAlt: 'EDGE and MBRSC representatives at the signing of the agreement',
    excerpt:
      'EDGE has signed a Memorandum of Understanding (MoU) with the Mohammed Bin Rashid Space Centre (MBRSC).',
    body: [
      'EDGE, one of the world’s leading advanced technology and defence groups, has signed a Memorandum of Understanding (MoU) with the Mohammed Bin Rashid Space Centre (MBRSC).',
      'This agreement establishes a collaborative framework for knowledge and data sharing, underlining EDGE’s commitment to expanding its expertise into the space sector and exemplifying the strength of local partnerships in the UAE.',
    ],
  },
  {
    slug: 'samsung-electronics-brand-value-ranks-5th-worldwide-in-2023-interbrand',
    title:
      'Samsung Electronics’ brand value ranks 5th worldwide in 2023: Interbrand',
    date: 'November 27, 2023',
    isoDate: '2023-11-27',
    categories: ['Events', 'News'],
    image: 'news-samsung',
    imageAlt:
      'Presenter holding phones in front of a Galaxy S23 Series display',
    excerpt:
      'The brand value of Samsung Electronics was ranked fifth worldwide in 2023, according to global brand consultancy Interbrand.',
    body: [
      'The brand value of Samsung Electronics was ranked fifth worldwide in 2023, according to a report released by global brand consultancy Interbrand on Tuesday.',
      'According to Interbrand’s list of the Best Global Brands for 2023, Samsung’s brand value was estimated at $91.4 billion, growing 4 percent from last year, making the company the fifth-biggest global brand after Apple, Microsoft, Amazon and Google.',
      'Interbrand’s Best Global Brands are listed according to the evaluation of each brand’s value, which is a result of a comprehensive analysis of the financial performance of the company, the influence of the brand on customer purchases and brand competitiveness.',
      'Samsung was the sole Korean firm listed among the top 20 brands. It marked the fourth consecutive year for the company to make it to the top five of the Interbrand list.',
      'According to Interbrand, Samsung Electronics’ evaluation was positively influenced by the consistent companywide improvement of the customer experience, increased level of connectivity through its wide-ranging product portfolio and its SmartThings platform, and its role as a leader in future innovative technologies, among others.',
      'Partnerships were also a major factor that drove Samsung’s brand value over the past year. Samsung said it is further strengthening its open partnerships to connect not only its own products but also various third-party devices through the SmartThings platform.',
    ],
    credit: 'Copyright © Korea Times Co.',
  },
]
