import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
} from '@tanstack/react-router'
import { useEffect, type ReactNode } from 'react'

import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { NotFoundPage } from '@/components/error-pages'
import { company, offices } from '@/data/company'
import { siteUrl } from '@/data/seo'

import '@fontsource-variable/archivo/wdth.css'
import '@fontsource-variable/hanken-grotesk/index.css'
import '../styles/base.css'
import '../styles/layout.css'
import '../styles/sections.css'
import '../styles/pages.css'
import '../styles/motion.css'

const title = `${company.name} | Sea, Air, Road and Rail Freight`
const description =
  'Voyage International is an integrated logistics and transportation company founded in 2012 in Karachi, with offices in Dubai, Manchester and New Jersey.'

/**
 * Turns on the scroll-reveal starting state before first paint. If the app has
 * not started after five seconds, everything is shown anyway.
 */
const revealScript = `document.documentElement.classList.add('js');setTimeout(function(){if(!window.__appReady)document.documentElement.classList.remove('js')},5000)`

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title },
      { name: 'description', content: description },
      { name: 'theme-color', content: '#231d42' },
      { property: 'og:site_name', content: company.name },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:image', content: `${siteUrl}/og-image.jpg` },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
    links: [
      { rel: 'icon', type: 'image/png', href: '/favicon.png' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
    ],
    scripts: [
      {
        type: 'application/ld+json',
        children: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: company.name,
          url: siteUrl,
          logo: `${siteUrl}/media/voyage-international-logo.webp`,
          email: company.email,
          foundingDate: '2012',
          contactPoint: offices.map((office) => ({
            '@type': 'ContactPoint',
            telephone: office.phone.href.replace('tel:', ''),
            email: office.email,
            areaServed: office.country,
          })),
        }),
      },
    ],
  }),
  // Pages only change on deploy, and every deploy clears the CDN cache.
  headers: () => ({
    'Cache-Control': 'public, max-age=0, must-revalidate',
    'Netlify-CDN-Cache-Control':
      'public, durable, max-age=3600, stale-while-revalidate=86400',
  }),
  shellComponent: RootDocument,
  component: RootLayout,
  notFoundComponent: NotFoundPage,
})

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
        <script dangerouslySetInnerHTML={{ __html: revealScript }} />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}

function RootLayout() {
  useEffect(() => {
    ;(window as Window & { __appReady?: boolean }).__appReady = true
  }, [])

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
