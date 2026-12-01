// Copies every quote notification to extra Discord webhooks (e.g. the original/main channel).
// Set QUOTE_MIRROR_WEBHOOK_URLS in .env.local: one URL, or several separated by commas.
// A mirror failing never blocks or fails the customer's submission.

function mirrorUrls(): string[] {
  return (process.env.QUOTE_MIRROR_WEBHOOK_URLS || '')
    .split(',')
    .map((url) => url.trim())
    .filter((url) => /^https?:\/\//.test(url))
}

export async function mirrorQuoteToDiscord(body: Record<string, unknown>): Promise<void> {
  const urls = mirrorUrls()
  if (!urls.length) return
  await Promise.all(
    urls.map((url) =>
      fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        cache: 'no-store',
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(10_000),
      })
        .then(async (res) => {
          if (!res.ok) console.error(`Quote mirror webhook failed (${res.status}): ${await res.text().catch(() => '')}`)
        })
        .catch((error) => console.error('Quote mirror webhook error:', error)),
    ),
  )
}
