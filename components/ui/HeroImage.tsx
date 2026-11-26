import Image from 'next/image'
import { cx } from './cx'

type HeroImageProps = {
  src: string
  alt: string
  /**
   * product = square studio render on a white well (object-contain, padded).
   * photo   = real portrait photo (3:4, object-cover).
   */
  variant?: 'product' | 'photo'
  /** Default true: the hero image is the one above-the-fold image. Pass false if the page has an earlier one. */
  priority?: boolean
  sizes?: string
  className?: string
}

/** PageHero `aside` image in a fixed-aspect box (no layout shift), 280 -> 340 -> 400px wide, rounded-card. */
export default function HeroImage({
  src,
  alt,
  variant = 'product',
  priority = true,
  sizes = '(min-width: 1024px) 400px, (min-width: 640px) 340px, 280px',
  className,
}: HeroImageProps) {
  return (
    <div
      className={cx(
        'relative mx-auto w-full max-w-[280px] overflow-hidden rounded-card sm:max-w-[340px] lg:max-w-[400px]',
        variant === 'product' ? 'aspect-square bg-white' : 'aspect-[3/4]',
        className,
      )}
    >
      <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className={variant === 'product' ? 'object-contain p-6' : 'object-cover'} />
    </div>
  )
}
