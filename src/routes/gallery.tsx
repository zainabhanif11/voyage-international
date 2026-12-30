import { createFileRoute } from '@tanstack/react-router'
import { ContactSection } from '@/components/ContactSection'
import { Gallery } from '@/components/Gallery'
import { PageHero } from '@/components/PageHero'
import { gallery } from '@/data/media'
import { pageHead } from '@/data/seo'

export const Route = createFileRoute('/gallery')({
  head: () =>
    pageHead(
      'Gallery',
      'Photos of the Voyage International team, trucks, warehouses, offices and events.',
    ),
  component: GalleryPage,
})

function GalleryPage() {
  return (
    <>
      <PageHero title="Gallery" image="crew-forklift" />
      <section className="section">
        <div className="container">
          <Gallery photos={gallery} layout="full" />
        </div>
      </section>
      <ContactSection />
    </>
  )
}
