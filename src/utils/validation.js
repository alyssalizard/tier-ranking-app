export function cleanText(value = '') {
  return String(value).trim()
}

export function isValidText(value, maxLength) {
  const cleaned = cleanText(value)
  return cleaned.length >= 1 && cleaned.length <= maxLength
}
