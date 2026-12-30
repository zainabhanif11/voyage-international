import { company } from './company'

/** Where the site is published. Update this when a custom domain is added. */
export const siteUrl = 'https://voyage-international.netlify.app'

/** Title, description and social tags for a page. */
export function pageHead(title: string, description: string) {
  const fullTitle = `${title} | ${company.name}`
  return {
    meta: [
      { title: fullTitle },
      { name: 'description', content: description },
      { property: 'og:title', content: fullTitle },
      { property: 'og:description', content: description },
    ],
  }
}
