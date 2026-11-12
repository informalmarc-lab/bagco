import Image from 'next/image'

// Real printed bags from the gallery. The list is rendered twice so the strip can loop without a gap.
const PHOTOS = [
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

export default function PhotoStrip() {
  return (
    <section aria-label="Printed bags from our gallery" className="overflow-hidden bg-[#1A1A1A] py-10 md:py-14">
      <div className="section-container flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
        <h2
          className="font-display text-3xl font-extrabold tracking-[-0.01em] sm:text-4xl"
          style={{ fontStretch: '78%', color: '#FFFFFF' }}
        >
          Printed bags, straight off the press.
        </h2>
        <p className="max-w-sm text-white/70">Photos from our gallery. One, two, and three color work on white paper.</p>
      </div>
      <div className="photo-strip mt-8">
        <ul className="photo-strip-track">
          {[0, 1].map((copy) =>
            PHOTOS.map((photo) => (
              <li key={`${copy}-${photo.src}`} aria-hidden={copy === 1 ? true : undefined} className="photo-strip-item">
                <Image
                  src={photo.src}
                  alt={copy === 0 ? photo.alt : ''}
                  width={260}
                  height={340}
                  sizes="260px"
                  className="h-[260px] w-[200px] rounded-lg object-cover sm:h-[340px] sm:w-[260px]"
                />
              </li>
            )),
          )}
        </ul>
      </div>
    </section>
  )
}
