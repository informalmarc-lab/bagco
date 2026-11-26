import reviewsData from '@/data/reviews.json'
import { Button, Card, Section, SectionHeading } from '@/components/ui'
import ReviewText from './ReviewText'

type Review = {
  name: string
  business: string
  location: string
  rating: number
  text: string
  /** "YYYY-MM" */
  date: string
  source: string
}

const REVIEW_URL = 'https://g.page/r/CeFybmqWVM26EAI/review'
const LONG_REVIEW = 280
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

/** "2026-09" -> "September 2026". Parsed by hand so the server time zone can never shift the month. */
function monthYear(date: string): string | null {
  const match = /^(\d{4})-(\d{2})/.exec(date)
  if (!match) return null
  const month = MONTHS[Number(match[2]) - 1]
  return month ? `${month} ${match[1]}` : null
}

const STAR = 'M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z'

function Stars({ rating }: { rating: number }) {
  const filled = Math.max(0, Math.min(5, Math.round(rating)))
  return (
    <svg role="img" aria-label={`${filled} out of 5 stars`} viewBox="0 0 100 20" className="h-5 w-[100px]">
      {Array.from({ length: 5 }, (_, i) => (
        <path
          key={i}
          d={STAR}
          transform={`translate(${i * 20} 0)`}
          className={i < filled ? 'fill-brand' : 'fill-none stroke-line-strong'}
          strokeWidth={i < filled ? undefined : 1.2}
        />
      ))}
    </svg>
  )
}

const externalLink = { target: '_blank', rel: 'noopener noreferrer' } as const
const NEW_TAB = <span className="sr-only"> (opens in a new tab)</span>

/** Homepage reviews from data/reviews.json. Renders nothing when no review qualifies. No review schema markup. */
export default function GoogleReviews() {
  const reviews = (reviewsData as Review[]).filter((r) => r.rating >= 4 && r.text.trim().length > 0)
  if (reviews.length === 0) return null

  return (
    <Section border="top" aria-labelledby="reviews-heading">
      <SectionHeading id="reviews-heading" title="What customers say" />
      <ul className={`mt-10 grid gap-5 md:grid-cols-2${reviews.length >= 3 ? ' lg:grid-cols-3' : ''}`}>
        {reviews.map((review, index) => {
          const when = monthYear(review.date)
          const location = review.location.trim()
          return (
            <Card as="li" key={`${review.name}-${index}`} className="flex flex-col">
              <Stars rating={review.rating} />
              <blockquote className="mt-4 flex flex-col text-lg text-body">
                {review.text.length > LONG_REVIEW ? (
                  <ReviewText text={review.text} />
                ) : (
                  <p className="whitespace-pre-line">{review.text}</p>
                )}
              </blockquote>
              <div className="mt-auto pt-6">
                <p className="font-bold text-ink">{review.name}</p>
                <p className="text-sm text-body">
                  {review.business}
                  {review.business && location ? ', ' : null}
                  {location}
                </p>
                <p className="mt-3 text-sm text-muted-text">
                  Google review
                  {when ? (
                    <>
                      {' · '}
                      <time dateTime={review.date}>{when}</time>
                    </>
                  ) : null}
                </p>
              </div>
            </Card>
          )
        })}
      </ul>
      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
        <Button variant="secondary" href={REVIEW_URL} {...externalLink}>
          Leave a review{NEW_TAB}
        </Button>
        <a
          href={REVIEW_URL}
          {...externalLink}
          className="font-semibold text-brand underline decoration-1 underline-offset-4 hover:text-ink"
        >
          See all our reviews on Google{NEW_TAB}
        </a>
      </div>
      <p className="mt-6 text-sm text-muted-text">Reviews from Google, shown word for word.</p>
    </Section>
  )
}
