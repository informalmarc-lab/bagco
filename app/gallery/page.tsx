'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { galleryAlt, galleryLabel } from '@/components/pages/info/galleryLabels'
import { contactPhone, contactTextHref } from '@/components/siteConfig'
import { Button, PageHero, Section, SectionHeading } from '@/components/ui'

type GalleryImage = { src: string; folder: string; name: string }

export default function GalleryPage() {
  const [images, setImages] = useState<GalleryImage[]>([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState<GalleryImage | null>(null)

  useEffect(() => {
    fetch('/api/gallery')
      .then((res) => res.json())
      .then((data) => setImages(data.images || []))
      .catch(() => setImages([]))
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => {
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null)
    }

    if (selected) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', onEscape)
    }

    return () => {
      document.body.style.overflow = 'unset'
      window.removeEventListener('keydown', onEscape)
    }
  }, [selected])

  return (
    <div>
      <PageHero
        eyebrow="Gallery"
        title="Production Gallery"
        lede="Browse real bag program imagery across catalog families and custom print work."
        actions={
          <>
            <Button size="lg" href="/makeyourquote" arrow>
              Get a price
            </Button>
            <Button size="lg" variant="secondary" href={contactTextHref}>
              Text {contactPhone}
            </Button>
          </>
        }
      />

      <Section aria-label="Gallery photos">
        {loading ? (
          <p className="rounded-xl border border-line bg-white p-6 text-center text-body" role="status" aria-live="polite">
            Loading gallery...
          </p>
        ) : images.length === 0 ? (
          <p className="rounded-xl border border-line bg-white p-6 text-center text-body" role="status" aria-live="polite">
            No gallery images are available yet.
          </p>
        ) : (
          <ul className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4">
            {images.map((img, idx) => (
              <li key={`${img.src}-${idx}`} className="min-w-0">
                <button
                  type="button"
                  onClick={() => setSelected(img)}
                  aria-label={`View larger: ${galleryAlt(img.folder)}`}
                  className="group block w-full overflow-hidden rounded-xl border border-line bg-white text-left transition-[border-color,box-shadow] hover:border-brand hover:shadow-card-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand motion-reduce:transition-none"
                >
                  <span className="relative block aspect-square bg-white">
                    <Image
                      src={img.src}
                      alt=""
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
                      sizes="(min-width: 1280px) 280px, (min-width: 768px) 33vw, 50vw"
                    />
                  </span>
                  <span className="block truncate border-t border-line px-3 py-2.5 text-sm font-semibold text-muted-text">
                    {galleryLabel(img.folder)}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </Section>

      <Section tone="white" border="top">
        <SectionHeading
          title="Need help choosing a program?"
          lede={<>Share your use case and we&apos;ll route you to the right catalog and quote path.</>}
        />
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/makeyourquote">Get a price</Button>
          <Button variant="secondary" href="/catalog">
            Browse catalogs
          </Button>
          <Button variant="secondary" href={contactTextHref}>
            Text {contactPhone}
          </Button>
        </div>
      </Section>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={galleryAlt(selected.folder)}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelected(null)
          }}
        >
          <button
            type="button"
            // eslint-disable-next-line jsx-a11y/no-autofocus -- move focus into the dialog when it opens
            autoFocus
            className="absolute right-4 top-4 min-h-[44px] rounded-lg border border-white/25 bg-white/10 px-4 text-sm font-bold text-white hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            onClick={() => setSelected(null)}
          >
            Close
          </button>
          <div className="relative h-[86vh] w-full max-w-6xl overflow-hidden rounded-xl">
            <Image
              src={selected.src}
              alt={galleryAlt(selected.folder)}
              fill
              className="object-contain"
              sizes="100vw"
              unoptimized
            />
          </div>
        </div>
      )}
    </div>
  )
}
