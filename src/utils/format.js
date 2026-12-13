export function getTierLabelSize(name) {
  const length = String(name).trim().length
  if (length <= 2) return 'text-5xl'
  if (length <= 5) return 'text-3xl'
  if (length <= 10) return 'text-xl'
  return 'text-base leading-tight'
}
