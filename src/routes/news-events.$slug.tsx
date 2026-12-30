import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'
import { CallBand } from '@/components/CallBand'
import { Photo } from '@/components/Photo'
import { posts } from '@/data/news'
import { pageHead } from '@/data/seo'

export const Route = createFileRoute('/news-events/$slug')({
  loader: ({ params }) => {
    const post = posts.find(({ slug }) => slug === params.slug)
    if (!post) throw notFound()
    return post
  },
  head: ({ loaderData }) =>
    loaderData ? pageHead(loaderData.title, loaderData.excerpt) : {},
  component: PostPage,
})

function PostPage() {
  const post = Route.useLoaderData()
  return (
    <>
      <article className="container post">
        <Link to="/news-events" className="back-link">
          <ArrowLeft aria-hidden="true" /> News &amp; Events
        </Link>
        <h1>{post.title}</h1>
        <p className="post-meta">
          <time dateTime={post.isoDate}>{post.date}</time>
          <span>{post.categories.join(', ')}</span>
        </p>
        <Photo
          name={post.image}
          alt={post.imageAlt}
          sizes="(min-width: 900px) 800px, 100vw"
          className="notch"
          priority
        />
        {post.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {post.credit && <p className="post-credit">{post.credit}</p>}
      </article>
      <CallBand />
    </>
  )
}
