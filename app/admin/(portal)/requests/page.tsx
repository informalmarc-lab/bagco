import type { Metadata } from 'next'
import AdminRequestStatus from '@/components/admin/AdminRequestStatus'
import { listUploadsForRequest } from '@/lib/artworkUploads'
import { requestPageUrl } from '@/lib/quoteRequests'
import { listRequests } from '@/lib/quoteRequests/store'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Quote Requests | BagSupplyCo Admin', robots: { index: false, follow: false } }

const EMAIL_LABEL: Record<string, string> = { sent: 'Sent', queued: 'Queued', failed: 'FAILED', skipped: 'Not sent' }

export default async function AdminRequestsPage() {
  const requests = await listRequests()
  const rows = await Promise.all(requests.map(async (r) => ({ r, uploads: (await listUploadsForRequest(r.id)).length })))

  return (
    <div className="space-y-6">
      <header>
        <h1 className="heading-serif text-4xl font-black text-[#1E4D2B]">Quote Requests</h1>
        <p className="mt-2 max-w-3xl text-sm text-[#5F4D33]">
          Every website quote request. Changing the status updates the customer&apos;s private request page right away.
        </p>
      </header>

      {rows.length === 0 ? (
        <p className="text-sm text-[#5F4D33]">No requests yet.</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-[#E6DCCB] bg-white">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-[#F3ECE0] text-xs uppercase tracking-wide text-[#5F4D33]">
              <tr>
                <th className="px-3 py-2">Request</th>
                <th className="px-3 py-2">Customer</th>
                <th className="px-3 py-2">Asked for</th>
                <th className="px-3 py-2">Email</th>
                <th className="px-3 py-2">Artwork</th>
                <th className="px-3 py-2">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFE7DA] align-top">
              {rows.map(({ r, uploads }) => {
                const url = requestPageUrl(r)
                return (
                  <tr key={r.id}>
                    <td className="px-3 py-2 font-semibold">
                      {r.id}
                      <div className="text-xs font-normal text-[#5F4D33]">
                        {new Date(r.createdAt).toLocaleString('en-US', { timeZone: 'America/New_York', dateStyle: 'short', timeStyle: 'short' })}
                      </div>
                      {url && (
                        <a href={url} target="_blank" rel="noreferrer" className="text-xs text-[#1E4D2B] underline">
                          Customer page
                        </a>
                      )}
                    </td>
                    <td className="px-3 py-2">
                      {r.customer.name}
                      {r.customer.company && <div className="text-xs text-[#5F4D33]">{r.customer.company}</div>}
                      <div className="text-xs">
                        <a href={`mailto:${r.customer.email}`} className="underline">
                          {r.customer.email}
                        </a>
                      </div>
                      {r.customer.phone && <div className="text-xs">{r.customer.phone}</div>}
                    </td>
                    <td className="max-w-xs px-3 py-2 text-xs">{r.summary}</td>
                    <td className={`px-3 py-2 text-xs ${r.email.status === 'failed' ? 'font-bold text-red-700' : ''}`}>
                      {EMAIL_LABEL[r.email.status] || r.email.status}
                    </td>
                    <td className="px-3 py-2 text-xs">{uploads ? `${uploads} upload${uploads > 1 ? 's' : ''}` : '—'}</td>
                    <td className="px-3 py-2">
                      <AdminRequestStatus id={r.id} initial={r.progress || 'received'} />
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
