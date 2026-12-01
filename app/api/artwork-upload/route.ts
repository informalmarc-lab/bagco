import { NextResponse } from 'next/server'
import {
  ALLOWED_EXTENSIONS,
  MAX_FILE_BYTES,
  MAX_FILES,
  MAX_TOTAL_BYTES,
  extensionOf,
  handleUpload,
} from '@/lib/artworkUploads'
import { guardSubmission } from '@/lib/quoteRequests'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function bad(error: string, status = 400) {
  return NextResponse.json({ error }, { status })
}

function text(form: FormData, key: string, max = 300): string {
  const value = form.get(key)
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

export async function POST(request: Request) {
  const declared = Number(request.headers.get('content-length') || 0)
  if (declared > MAX_TOTAL_BYTES + 1024 * 1024) return bad('Files are too large. Keep the total under 90 MB, or email them instead.', 413)

  let form: FormData
  try {
    form = await request.formData()
  } catch {
    return bad('Upload failed. Please try again.')
  }

  const guard = await guardSubmission(request, {
    honeypot: form.get('website'),
    turnstileToken: form.get('turnstileToken'),
    action: 'artwork_upload',
  })
  if (guard.action === 'silent-accept') return NextResponse.json({ ok: true, id: 'UPL-0' })
  if (guard.action === 'reject') return bad(guard.error, guard.status)

  const name = text(form, 'name', 120)
  const email = text(form, 'email', 200)
  if (!name) return bad('Name is required.')
  if (!EMAIL_REGEX.test(email)) return bad('A valid email is required.')

  const files = form.getAll('files').filter((f): f is File => typeof f === 'object' && f !== null && 'arrayBuffer' in f && f.size > 0)
  if (!files.length) return bad('Please attach at least one file.')
  if (files.length > MAX_FILES) return bad(`Up to ${MAX_FILES} files per upload.`)

  let total = 0
  for (const file of files) {
    const ext = extensionOf(file.name)
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      return bad(`"${file.name}" isn't an accepted file type. Accepted: ${ALLOWED_EXTENSIONS.map((e) => e.toUpperCase()).join(', ')}.`)
    }
    if (file.size > MAX_FILE_BYTES) return bad(`"${file.name}" is over 50 MB.`, 413)
    total += file.size
  }
  if (total > MAX_TOTAL_BYTES) return bad('Files are too large. Keep the total under 90 MB, or email them instead.', 413)

  try {
    const record = await handleUpload({
      name,
      email,
      company: text(form, 'company', 160),
      phone: text(form, 'phone', 40),
      reference: text(form, 'reference', 80),
      notes: text(form, 'notes', 2000),
      files,
    })
    return NextResponse.json({ ok: true, id: record.id })
  } catch (error) {
    console.error('Artwork upload failed:', error)
    return bad('We could not save your files. Please try again or email them to Marc.Castella@bagsupplyco.com.', 500)
  }
}
