import { createFileRoute, notFound, redirect } from '@tanstack/react-router'
import { posts } from '@/data/news'

/**
 * Addresses from the previous WordPress site that no longer have a page.
 * Anything else that reaches this route is a 404.
 */
export const Route = createFileRoute('/$')({
  beforeLoad: ({ params }) => {
    const path = (params._splat ?? '').replace(/\/+$/, '')

    if (path === 'air-end-sea-charter')
      throw redirect({ to: '/air-and-sea-charter', statusCode: 301 })
    if (path === 'faq') throw redirect({ to: '/contact', statusCode: 301 })
    if (path.startsWith('category/'))
      throw redirect({ to: '/news-events', statusCode: 301 })

    const post = posts.find(({ slug }) => path === `2023/11/27/${slug}`)
    if (post)
      throw redirect({
        to: '/news-events/$slug',
        params: { slug: post.slug },
        statusCode: 301,
      })

    throw notFound()
  },
})
