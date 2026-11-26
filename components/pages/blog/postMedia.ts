// Presentational extras for the blog: a topic label and a real bag photo per post.
// Used by the blog index cards and the BlogPostTemplate hero. No copy or data from the posts lives here.

export type BlogPhoto = {
  src: string
  alt: string
  /** photo = real portrait photo (object-cover). product = studio render on white (object-contain). */
  variant: 'photo' | 'product'
}

export type BlogPostMedia = {
  /** Short topic label shown above the title (eyebrow) and on the index card. */
  category: string
  image: BlogPhoto
}

export const BLOG_POST_MEDIA = {
  'how-many-pharmacy-bags-per-case': {
    category: 'Pharmacy',
    image: {
      src: '/catalog/college/5d0fb47c15_IMG_7802_0bb307e3.JPG',
      alt: 'White pharmacy bag printed in blue',
      variant: 'photo',
    },
  },
  'rx-bag-sizes-chart': {
    category: 'Pharmacy',
    image: {
      src: '/catalog/college/9acd5c99b5_IMG_4838_73d5801d.JPG',
      alt: 'Pharmacy bag printed in blue and red',
      variant: 'photo',
    },
  },
  'dispensary-exit-bag-requirements': {
    category: 'Dispensary',
    image: {
      src: '/catalog/dispensary/9541eff883_CBC-DMC11_2d1052ec.png',
      alt: 'White paper dispensary bag printed in black with a Medical Marijuana Natural Product design',
      variant: 'product',
    },
  },
  'child-resistant-vs-standard-pharmacy-bags': {
    category: 'Pharmacy',
    image: {
      src: '/catalog/college/71cb72d0df_IMG_5764_074d3561.JPG',
      alt: 'Pharmacy bag printed in blue with a message panel',
      variant: 'photo',
    },
  },
  'how-to-order-custom-printed-paper-bags': {
    category: 'Ordering',
    image: {
      src: '/catalog/custom/3-color/CBC-25-FC3C.webp',
      alt: 'White paper #25 bag printed with a sample 3 color logo',
      variant: 'product',
    },
  },
  'veterinary-bag-sizes-guide': {
    category: 'Vet clinics',
    image: {
      src: '/catalog/college/b17ff53b9d_IMG_2783_16a40da2.JPG',
      alt: 'Veterinary pharmacy bag printed in navy',
      variant: 'photo',
    },
  },
  'buying-direct-vs-distributor-pharmacy-bags': {
    category: 'Pharmacy',
    image: {
      src: '/catalog/college/0c261d4577_IMG_3100_9a36126e.JPG',
      alt: 'Pharmacy bag printed in two colors with a mascot logo',
      variant: 'photo',
    },
  },
  'custom-bag-lead-times': {
    category: 'Ordering',
    image: {
      src: '/catalog/custom/2-color/CBC-26-FC2C.webp',
      alt: 'White paper #26 bag printed with a sample 2 color logo',
      variant: 'product',
    },
  },
} satisfies Record<string, BlogPostMedia>

export type BlogPostSlug = keyof typeof BLOG_POST_MEDIA
