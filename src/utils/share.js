export function buildShareUrl(
  shareId,
  origin = typeof window !== 'undefined' ? window.location.origin : '',
) {
  return `${origin}/s/${shareId}`
}
