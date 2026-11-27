import { GalleryPhoto, Section, SectionHeading } from '@/components/ui'

// Owner-approved university pharmacy bag photos. Paths and alt text copied from components/home/PhotoStrip.tsx
// (its list is not exported). Keep the two lists in sync if the gallery changes.
const PHARMACY_PHOTOS = [
  { src: '/catalog/college/0c261d4577_IMG_3100_9a36126e.JPG', alt: 'Pharmacy bag printed in two colors with a mascot logo' },
  { src: '/catalog/college/2a56934302_IMG_5873_42848391.JPG', alt: 'White pharmacy bag printed in orange and green' },
  { src: '/catalog/college/5d0fb47c15_IMG_7802_0bb307e3.JPG', alt: 'White pharmacy bag printed in blue' },
  { src: '/catalog/college/6a3bf0ca6d_IMG_2723_b72a1add.JPG', alt: 'Student health pharmacy bag printed in green' },
  { src: '/catalog/college/6ada3d1226_IMG_8018_e99d208a.JPG', alt: 'Health pharmacy bag printed in orange and blue' },
  { src: '/catalog/college/6ea5349515_IMG_8976_634f0efa.JPG', alt: 'Student health center pharmacy bag with phone number' },
  { src: '/catalog/college/71cb72d0df_IMG_5764_074d3561.JPG', alt: 'Pharmacy bag printed in blue with a message panel' },
  { src: '/catalog/college/920f061697_IMG_6825_f7f9a970.JPG', alt: 'University student pharmacy bag printed in navy and orange' },
  { src: '/catalog/college/9acd5c99b5_IMG_4838_73d5801d.JPG', alt: 'Pharmacy bag printed in blue and red' },
  { src: '/catalog/college/b17ff53b9d_IMG_2783_16a40da2.JPG', alt: 'Veterinary pharmacy bag printed in navy' },
]

/** Static photo grid of real printed pharmacy bags (homepage photo-strip look, no motion). Images lazy-load. */
export default function PharmacyPhotoGrid() {
  return (
    <Section tone="dark" aria-labelledby="pharmacy-photos-heading">
      <SectionHeading
        id="pharmacy-photos-heading"
        tone="white"
        title="Printed for pharmacies"
        lede="Photos from our gallery. One, two, and three color work on white paper bags."
      />
      <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-5">
        {PHARMACY_PHOTOS.map((photo) => (
          <li key={photo.src} className="min-w-0">
            <GalleryPhoto
              src={photo.src}
              alt={photo.alt}
              sizes="(min-width: 1024px) 20vw, 45vw"
              className="aspect-[13/17] h-auto w-full"
            />
          </li>
        ))}
      </ul>
    </Section>
  )
}
