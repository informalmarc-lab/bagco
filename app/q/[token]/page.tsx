import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import ArtworkUploadForm from '@/components/ArtworkUploadForm'
import { contactEmail, contactEmailHref, contactPhone, contactPhoneHref, contactTextHref } from '@/components/siteConfig'
import { Button, Heading, PageHero, TextLink } from '@/components/ui'
import { listUploadsForRequest } from '@/lib/artworkUploads'
import { getRequestByToken, PROGRESS_LABELS, PROGRESS_STEPS } from '@/lib/quoteRequests/store'

export const dynamic = 'force-dynamic'

// Private, unlisted page per quote request. The token in the URL is the only key, so keep it out of
// search engines and referrer headers, and don't show the customer's email or phone on it.
export const metadata: Metadata = {
  title: 'Your quote request | Bag Supply Co',
  robots: { index: false, follow: false, nocache: true },
  referrer: 'no-referrer',
}

function fmtDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-US', { timeZone: 'America/New_York', month: 'long', day: 'numeric', year: 'numeric' })
}

export default async function QuoteRequestPage({ params }: { params: { token: string } }) {
  const request = await getRequestByToken(params.token)
  if (!request) notFound()

  const uploads = await listUploadsForRequest(request.id)
  const progress = request.progress || 'received'
  const currentStep = progress === 'closed' ? -1 : PROGRESS_STEPS.indexOf(progress)
  const first = request.customer.name.trim().split(/\s+/)[0] || ''
  const greetingName = first.length > 1 ? first.charAt(0).toUpperCase() + first.slice(1) : ''

  return (
    <div>
      <PageHero
        eyebrow={`Quote request ${request.id}`}
        title={greetingName ? `Hi ${greetingName}, here's your request.` : "Here's your quote request."}
        lede={`Submitted ${fmtDate(request.createdAt)}${request.customer.company ? ` for ${request.customer.company}` : ''}. Bookmark this page to check status or send artwork anytime.`}
      />

      <section className="section-container py-12 md:py-16">
        {/* Status tracker */}
        <div className="rounded-xl border border-line bg-white p-5 sm:p-7">
          <Heading level={2} size="step">
            Status
          </Heading>
          {progress === 'closed' ? (
            <p className="mt-4 text-body">This request is closed. Need bags? Text or call us and we&apos;ll pick it back up.</p>
          ) : (
            <ol className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-5">
              {PROGRESS_STEPS.map((step, i) => {
                const done = i < currentStep
                const current = i === currentStep
                return (
                  <li
                    key={step}
                    aria-current={current ? 'step' : undefined}
                    className={`flex items-center gap-3 rounded-lg border px-3.5 py-3 text-sm font-semibold sm:flex-col sm:text-center ${
                      current ? 'border-brand bg-brand text-white' : done ? 'border-brand/40 bg-brand/5 text-ink' : 'border-line text-body'
                    }`}
                  >
                    <span
                      className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold ${
                        current ? 'bg-white text-brand' : done ? 'bg-brand text-white' : 'bg-line text-body'
                      }`}
                    >
                      {done ? '✓' : i + 1}
                    </span>
                    {PROGRESS_LABELS[step]}
                  </li>
                )
              })}
            </ol>
          )}
          {progress === 'received' && (
            <p className="mt-4 text-sm text-body">We&apos;re putting together your formal quote. It will come by email from {contactEmail}.</p>
          )}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-12">
          <div className="grid min-w-0 gap-8">
            <div className="rounded-xl border border-line bg-white p-5 sm:p-7">
              <Heading level={2} size="step">
                What you asked for
              </Heading>
              <ul className="mt-4 list-disc space-y-1.5 pl-5 text-body">
                {request.detailLines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
                {request.notes && <li>Notes: {request.notes}</li>}
              </ul>
              {request.source === 'makeyourquote' && (
                <p className="mt-4 text-sm text-body">Your formal quote confirms final pricing, setup charges, and shipping.</p>
              )}
            </div>

            <div className="rounded-xl border border-line bg-white p-5 sm:p-7">
              <Heading level={2} size="step">
                Your artwork
              </Heading>
              {uploads.length === 0 ? (
                <p className="mt-3 text-body">No artwork yet. Upload your logo or print files below whenever they&apos;re ready.</p>
              ) : (
                <ul className="mt-4 divide-y divide-line rounded-lg border border-line text-sm">
                  {uploads.flatMap((u) =>
                    u.files.map((f) => (
                      <li key={`${u.id}-${f.storedAs}`} className="flex items-center justify-between gap-3 px-3.5 py-2.5">
                        <span className="min-w-0 truncate text-ink">{f.name}</span>
                        <span className="shrink-0 text-body">{fmtDate(u.createdAt)}</span>
                      </li>
                    )),
                  )}
                </ul>
              )}
            </div>

            <ArtworkUploadForm
              embedded
              initial={{ name: request.customer.name, company: request.customer.company, reference: request.id }}
            />
          </div>

          <aside className="min-w-0 self-start rounded-xl border border-line bg-white p-5 sm:p-7">
            <Heading level={2} size="step">
              Questions?
            </Heading>
            <p className="mt-3 text-body">
              Reply to your confirmation email to keep everything in one thread, or reach Marc directly.
            </p>
            <div className="mt-5 grid gap-3">
              <Button href={contactTextHref}>Text {contactPhone}</Button>
              <Button variant="secondary" href={contactPhoneHref}>
                Call us
              </Button>
            </div>
            <p className="mt-5 text-sm text-body">
              Email:{' '}
              <TextLink href={contactEmailHref} className="break-all">
                {contactEmail}
              </TextLink>
            </p>
          </aside>
        </div>
      </section>
    </div>
  )
}
