import { Link, createFileRoute } from '@tanstack/react-router'
import { Photo } from '@/components/Photo'
import { Reveal } from '@/components/Reveal'
import { ServiceLayout } from '@/components/ServiceLayout'
import { posts } from '@/data/news'
import { pageHead } from '@/data/seo'

export const Route = createFileRoute('/news-events/')({
  head: () =>
    pageHead('News & Events', 'News and events from Voyage International.'),
  component: NewsPage,
})

function NewsPage() {
  return (
    <ServiceLayout title="News & Events" image="conference-meeting">
      <div className="post-list">
        {posts.map((post) => (
          <Reveal as="article" key={post.slug}>
            <Link to="/news-events/$slug" params={{ slug: post.slug }}>
              <Photo name={post.image} alt={post.imageAlt} />
              <div>
                <p className="post-meta">
                  <time dateTime={post.isoDate}>{post.date}</time>
                  <span>{post.categories.join(', ')}</span>
                </p>
                <h2>{post.title}</h2>
                <p>{post.excerpt}</p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </ServiceLayout>
  )
}
