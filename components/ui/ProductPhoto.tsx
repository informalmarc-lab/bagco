import Image from 'next/image'
import type { CSSProperties } from 'react'
import { cx } from './cx'

export type PhotoFit = 'cover' | 'contain'
export type PhotoFrame = 'portrait' | 'square'

type ProductPhotoProps = {
  src: string
  alt: string
  /**
   * Max width of the frame in px. Default 210 for the 3:5 portrait frame, 260 for the square frame.
   * 190, 210, 240 and 260 map to classes; other values are set inline.
   */
  maxWidth?: number
  /** portrait (default) = 3:5 frame (homepage bag renders). square = 1:1 (catalog photos, landscape artwork). */
  frame?: PhotoFrame
  /** cover (default) fills the frame and may crop. contain shows the whole image (catalog shots, landscape artwork). */
  fit?: PhotoFit
  /** CSS object-position, e.g. "64% 50%". */
  objectPosition?: string
  sizes?: string
  /** Scale 1.03 on hover of the nearest `group` parent (e.g. a link Card). Default true. */
  zoomOnHover?: boolean
  /** Wrap in the white well with a bottom hairline (card top). Default true. */
  framed?: boolean
  /** Only for the first, above-the-fold image. Images are lazy by default. */
  priority?: boolean
  className?: string
}

const MAX_WIDTH_CLASS: Record<number, string> = {
  190: 'max-w-[190px]',
  210: 'max-w-[210px]',
  240: 'max-w-[240px]',
  260: 'max-w-[260px]',
}

/** A product render (white bag on white) in a 3:5 (or square) frame, next/image `fill` so there is no layout shift. */
export default function ProductPhoto({
  src,
  alt,
  frame = 'portrait',
  fit = 'cover',
  maxWidth = frame === 'square' ? 260 : 210,
  objectPosition,
  sizes = '(min-width: 640px) 30vw, 80vw',
  zoomOnHover = true,
  framed = true,
  priority,
  className,
}: ProductPhotoProps) {
  const widthClass = MAX_WIDTH_CLASS[maxWidth]
  const frameStyle: CSSProperties | undefined = widthClass ? undefined : { maxWidth }
  const box = (
    <div
      className={cx(
        'relative mx-auto w-full overflow-hidden',
        frame === 'square' ? 'aspect-square' : 'aspect-[3/5]',
        widthClass,
        !framed && className,
      )}
      style={frameStyle}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        style={objectPosition ? { objectPosition } : undefined}
        className={cx(
          fit === 'contain' ? 'object-contain' : 'object-cover',
          zoomOnHover && 'transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none',
        )}
      />
    </div>
  )
  if (!framed) return box
  return <div className={cx('border-b border-line bg-white px-5 py-5', className)}>{box}</div>
}

type GalleryPhotoProps = {
  src: string
  alt: string
  width?: number
  height?: number
  sizes?: string
  /** Display size classes. Default is the homepage photo strip: 200x260, 260x340 from sm. */
  className?: string
}

/** A real photo (gallery/strip): rounded-lg, object-cover, fixed width/height to avoid layout shift. Lazy by default. */
export function GalleryPhoto({
  src,
  alt,
  width = 260,
  height = 340,
  sizes = '260px',
  className = 'h-[260px] w-[200px] sm:h-[340px] sm:w-[260px]',
}: GalleryPhotoProps) {
  return <Image src={src} alt={alt} width={width} height={height} sizes={sizes} className={cx(className, 'rounded-lg object-cover')} />
}
