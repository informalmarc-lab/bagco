import { NextResponse } from 'next/server'
import { requireAdminApiSession } from '@/lib/admin/apiAuth'
import { PROGRESS_STEPS, updateRequest, type RequestProgress } from '@/lib/quoteRequests/store'

const ALLOWED: RequestProgress[] = [...PROGRESS_STEPS, 'closed']

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  if (!requireAdminApiSession()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const body = (await request.json().catch(() => ({}))) as { progress?: string }
  if (!body.progress || !ALLOWED.includes(body.progress as RequestProgress)) {
    return NextResponse.json({ error: 'Invalid status.' }, { status: 400 })
  }
  const updated = await updateRequest(params.id, (r) => {
    r.progress = body.progress as RequestProgress
    r.progressUpdatedAt = new Date().toISOString()
  })
  if (!updated) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  return NextResponse.json({ ok: true, progress: updated.progress })
}
