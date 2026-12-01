'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState, type DragEvent } from 'react'
import { Heading } from '@/components/ui'
import { HoneypotField, TurnstileWidget, type TurnstileHandle } from '@/components/QuoteSpamGuard'

const FIELD = 'w-full min-w-0 rounded-lg px-3.5 py-2.5'
const LABEL = 'grid min-w-0 gap-1.5 text-sm font-semibold text-ink'
const LEGEND = 'text-lg font-bold text-ink'

const ACCEPTED = ['ai', 'eps', 'pdf', 'svg', 'png', 'jpg', 'jpeg', 'psd', 'tif', 'tiff', 'zip']
const MAX_FILES = 10
const MAX_FILE_BYTES = 50 * 1024 * 1024
const MAX_TOTAL_BYTES = 90 * 1024 * 1024

function fmtSize(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  return `${Math.max(1, Math.round(bytes / 1024))} KB`
}

function ext(name: string): string {
  const m = /\.([A-Za-z0-9]+)$/.exec(name)
  return m ? m[1].toLowerCase() : ''
}

type Props = {
  /** Prefill from the customer's request page. */
  initial?: { name?: string; company?: string; reference?: string }
  /** On the request page: show a short success note and refresh the file list instead of a full thank-you screen. */
  embedded?: boolean
}

export default function ArtworkUploadForm({ initial, embedded = false }: Props = {}) {
  const router = useRouter()
  const [form, setForm] = useState({
    name: initial?.name || '',
    company: initial?.company || '',
    email: '',
    phone: '',
    reference: initial?.reference || '',
    notes: '',
  })
  const [files, setFiles] = useState<File[]>([])
  const [dragging, setDragging] = useState(false)
  const [status, setStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle')
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState('')
  const [uploadId, setUploadId] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [turnstileToken, setTurnstileToken] = useState('')
  const turnstileRef = useRef<TurnstileHandle>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Links in our emails use /upload?ref=REQ-1001 so customers don't have to type it.
  useEffect(() => {
    const ref = new URLSearchParams(window.location.search).get('ref')
    if (ref) setForm((f) => ({ ...f, reference: ref.slice(0, 80) }))
  }, [])

  const addFiles = (incoming: FileList | File[]) => {
    setError('')
    const next = [...files]
    for (const file of Array.from(incoming)) {
      if (!ACCEPTED.includes(ext(file.name))) {
        setError(`"${file.name}" isn't an accepted file type.`)
        continue
      }
      if (file.size > MAX_FILE_BYTES) {
        setError(`"${file.name}" is over 50 MB. Email larger files to Marc.Castella@bagsupplyco.com.`)
        continue
      }
      if (next.some((f) => f.name === file.name && f.size === file.size)) continue
      next.push(file)
    }
    if (next.length > MAX_FILES) {
      setError(`Up to ${MAX_FILES} files per upload.`)
      next.length = MAX_FILES
    }
    setFiles(next)
  }

  const total = files.reduce((sum, f) => sum + f.size, 0)

  const onDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    setDragging(false)
    if (event.dataTransfer.files?.length) addFiles(event.dataTransfer.files)
  }

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    if (status === 'uploading') return
    if (!form.name.trim() || !form.email.trim()) return setError('Name and email are required.')
    if (!files.length) return setError('Please add at least one file.')
    if (total > MAX_TOTAL_BYTES) return setError('Files total over 90 MB. Split them into two uploads, or email them.')

    const data = new FormData()
    for (const [key, value] of Object.entries(form)) data.append(key, value)
    data.append('website', honeypot)
    data.append('turnstileToken', turnstileToken)
    for (const file of files) data.append('files', file, file.name)

    setStatus('uploading')
    setProgress(0)
    setError('')

    // XHR instead of fetch so we can show upload progress on big artwork files.
    const xhr = new XMLHttpRequest()
    xhr.open('POST', '/api/artwork-upload')
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) setProgress(Math.round((e.loaded / e.total) * 100))
    }
    xhr.onload = () => {
      turnstileRef.current?.reset()
      let json: { ok?: boolean; id?: string; error?: string } | null = null
      try {
        json = JSON.parse(xhr.responseText)
      } catch {
        /* non-JSON (e.g. proxy error page) */
      }
      if (xhr.status >= 200 && xhr.status < 300 && json?.ok) {
        setUploadId(json.id || '')
        setStatus('success')
        if (embedded) router.refresh()
      } else {
        setStatus('error')
        setError(
          json?.error ||
            (xhr.status === 413
              ? 'Files are too large. Keep the total under 90 MB, or email them instead.'
              : 'Upload failed. Please try again or email your files to Marc.Castella@bagsupplyco.com.'),
        )
      }
    }
    xhr.onerror = () => {
      turnstileRef.current?.reset()
      setStatus('error')
      setError('Upload failed. Check your connection and try again, or email your files to Marc.Castella@bagsupplyco.com.')
    }
    xhr.send(data)
  }

  if (status === 'success' && embedded) {
    return (
      <section className="rounded-xl border border-line bg-white p-5 sm:p-7" role="status" aria-live="polite">
        <Heading level={2} size="step">
          Files received
        </Heading>
        <p className="mt-3 text-body">
          Thanks — we got your {files.length === 1 ? 'file' : `${files.length} files`} and emailed a confirmation to {form.email}.
        </p>
        <button
          type="button"
          className="btn-secondary mt-5"
          onClick={() => {
            setFiles([])
            setForm((f) => ({ ...f, notes: '' }))
            setStatus('idle')
          }}
        >
          Upload another version
        </button>
      </section>
    )
  }

  if (status === 'success') {
    return (
      <section className="rounded-xl border border-line bg-white p-6 text-center sm:p-8" role="status" aria-live="polite">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand text-white">
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <Heading level={2} size="band" className="mt-5">
          Files received
        </Heading>
        <p className="mx-auto mt-3 max-w-md text-body">
          Thanks, {form.name.trim().split(/\s+/)[0]}. We got your {files.length === 1 ? 'file' : `${files.length} files`}
          {uploadId && uploadId !== 'UPL-0' ? ` (${uploadId})` : ''} and sent a confirmation to {form.email}. We&apos;ll follow up if
          anything needs to change.
        </p>
        <Link href="/" className="btn-primary mt-6">
          Back to Home
        </Link>
      </section>
    )
  }

  return (
    <section className="min-w-0 rounded-xl border border-line bg-white p-5 sm:p-7">
      <Heading level={2} size="step">
        Send your artwork
      </Heading>
      <p className="mt-3 text-body">
        Vector files (AI, EPS, PDF, SVG) print best. High-resolution PNG or JPG works too. Up to {MAX_FILES} files, 50 MB each.
      </p>

      <form onSubmit={submit} className="mt-6 grid gap-6" noValidate>
        <fieldset className="grid min-w-0 gap-4">
          <legend className={LEGEND}>Your details</legend>
          <div className="grid grid-cols-1 gap-4 pt-1 md:grid-cols-2">
            <label className={LABEL}>
              Name *
              <input className={FIELD} required autoComplete="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </label>
            <label className={LABEL}>
              Business
              <input className={FIELD} autoComplete="organization" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
            </label>
            <label className={LABEL}>
              Email *
              <input className={FIELD} type="email" required autoComplete="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </label>
            <label className={LABEL}>
              Phone
              <input className={FIELD} type="tel" autoComplete="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </label>
            <label className={`${LABEL} md:col-span-2 ${embedded ? 'hidden' : ''}`}>
              Quote request #, quote #, or PO # (if you have one)
              <input className={FIELD} placeholder="e.g. REQ-1042" value={form.reference} onChange={(e) => setForm({ ...form, reference: e.target.value })} />
            </label>
          </div>
        </fieldset>

        <div className="border-t border-line pt-6">
          <fieldset className="grid min-w-0 gap-4">
            <legend className={LEGEND}>Files</legend>
            <div
              role="button"
              tabIndex={0}
              onClick={() => inputRef.current?.click()}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && inputRef.current?.click()}
              onDragOver={(e) => {
                e.preventDefault()
                setDragging(true)
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={onDrop}
              className={`grid cursor-pointer place-items-center rounded-xl border-2 border-dashed p-8 text-center transition-colors ${
                dragging ? 'border-brand bg-brand/5' : 'border-line-strong hover:border-brand'
              }`}
            >
              <p className="font-semibold text-ink">Drag files here or click to choose</p>
              <p className="mt-1 text-sm text-body">{ACCEPTED.map((e) => e.toUpperCase()).join(', ')}</p>
              <input
                ref={inputRef}
                type="file"
                multiple
                accept={ACCEPTED.map((e) => `.${e}`).join(',')}
                className="hidden"
                onChange={(e) => {
                  if (e.target.files) addFiles(e.target.files)
                  e.target.value = ''
                }}
              />
            </div>
            {files.length > 0 && (
              <ul className="divide-y divide-line rounded-lg border border-line">
                {files.map((file, i) => (
                  <li key={`${file.name}-${i}`} className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-sm">
                    <span className="min-w-0 truncate text-ink">{file.name}</span>
                    <span className="flex shrink-0 items-center gap-3 text-body">
                      {fmtSize(file.size)}
                      <button
                        type="button"
                        aria-label={`Remove ${file.name}`}
                        className="font-bold text-brand hover:underline"
                        onClick={() => setFiles(files.filter((_, j) => j !== i))}
                        disabled={status === 'uploading'}
                      >
                        Remove
                      </button>
                    </span>
                  </li>
                ))}
                <li className="px-3.5 py-2 text-right text-xs text-body">Total {fmtSize(total)} of 90 MB</li>
              </ul>
            )}
            <label className={LABEL}>
              Notes (colors, which file is final, anything we should know)
              <textarea className={FIELD} rows={4} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
            </label>
          </fieldset>
        </div>

        {error && (
          <p role="alert" className="rounded-lg border border-red-300 bg-red-50 px-3.5 py-2.5 text-sm text-red-800">
            {error}
          </p>
        )}

        {status === 'uploading' && (
          <div aria-live="polite">
            <div className="h-2 overflow-hidden rounded-full bg-line">
              <div className="h-full bg-brand transition-[width]" style={{ width: `${progress}%` }} />
            </div>
            <p className="mt-2 text-sm text-body">{progress < 100 ? `Uploading… ${progress}%` : 'Processing…'}</p>
          </div>
        )}

        <button type="submit" disabled={status === 'uploading'} className="btn-primary w-full justify-center disabled:pointer-events-none disabled:opacity-70">
          {status === 'uploading' ? 'Uploading…' : 'Upload Artwork'}
        </button>
      </form>

      <HoneypotField value={honeypot} onChange={setHoneypot} />
      <TurnstileWidget ref={turnstileRef} action="artwork_upload" onToken={setTurnstileToken} />
    </section>
  )
}
