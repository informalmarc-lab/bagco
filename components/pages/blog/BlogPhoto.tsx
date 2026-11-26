import Image from 'next/image'
import { cx } from '@/components/ui'
import type { BlogPhoto as BlogPhotoData } from './postMedia'

type BlogPhotoProps = {
  image: BlogPhotoData
  /** Fixed-ratio frame so nothing shifts while the image loads. */
  aspect?: 'portrait' | 'landscape'
  sizes: string
  priority?: boolean
  /** Decorative duplicate (e.g. a card thumbnail next to its own title): alt="". */
  decorative?: boolean
  zoomOnHover?: boolean
  className?: string
}

/** A real bag photo (object-cover) or a studio render on a white well (object-contain) in a sized box. */
export default function BlogPhoto({
  image,
  aspect = 'portrait',
  sizes,
  priority = false,
  decorative = false,
  zoomOnHover = false,
  className,
}: BlogPhotoProps) {
  const isProduct = image.variant === 'product'
  return (
    <div
      className={cx(
        'relative w-full overflow-hidden bg-white',
        aspect === 'portrait' ? 'aspect-[3/4]' : 'aspect-[4/3]',
        className,
      )}
    >
      <Image
        src={image.src}
        alt={decorative ? '' : image.alt}
        fill
        priority={priority}
        sizes={sizes}
        className={cx(
          isProduct ? 'object-contain p-6' : 'object-cover',
          zoomOnHover &&
            'transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none',
        )}
      />
    </div>
  )
}
