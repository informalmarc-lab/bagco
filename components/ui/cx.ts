/** Join class names, skipping empty values. No dedupe or conflict resolution: keep variants non-overlapping. */
export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ')
}
