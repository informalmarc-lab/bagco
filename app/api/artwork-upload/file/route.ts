import fs from 'fs'
import { Readable } from 'stream'
import { NextResponse } from 'next/server'
import { filePathFor, getUpload, verifyDownload } from '@/lib/artworkUploads'

export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'

// Signed, expiring links from Marc's notification email. No login needed; the signature is the key.
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams
  const uploadId = params.get('u') || ''
  const storedAs = params.get('f') || ''
  if (!verifyDownload(uploadId, storedAs, params.get('exp') || '', params.get('sig') || '')) {
    return NextResponse.json({ error: 'This link is invalid or has expired.' }, { status: 404 })
  }

  const upload = await getUpload(uploadId)
  const file = upload?.files.find((f) => f.storedAs === storedAs) // only files listed in the record; no path tricks
  if (!upload || !file) return NextResponse.json({ error: 'File not found.' }, { status: 404 })

  const filePath = filePathFor(upload, file)
  try {
    await fs.promises.access(filePath)
  } catch {
    return NextResponse.json({ error: 'File not found.' }, { status: 404 })
  }

  const stream = Readable.toWeb(fs.createReadStream(filePath)) as ReadableStream
  return new NextResponse(stream, {
    headers: {
      'Content-Type': 'application/octet-stream',
      'Content-Length': String(file.size),
      'Content-Disposition': `attachment; filename*=UTF-8''${encodeURIComponent(file.name)}`,
      'Cache-Control': 'private, no-store',
      'X-Robots-Tag': 'noindex',
    },
  })
}
