export function getReadableTextColor(hex) {
  const value = String(hex).replace('#', '')
  const expanded = value.length === 3
    ? value.split('').map((character) => character + character).join('')
    : value

  const channels = [0, 2, 4].map((index) => {
    const channel = Number.parseInt(expanded.slice(index, index + 2), 16) / 255
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4
  })

  const luminance = 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2]

  const luminanceForHex = (hex) => {
    const rgb = hex.slice(1).match(/.{2}/g).map((part) => Number.parseInt(part, 16) / 255)
    const linear = rgb.map((channel) => channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4)
    return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2]
  }
  const contrast = (candidate) => {
    const candidateLuminance = luminanceForHex(candidate)
    return (Math.max(luminance, candidateLuminance) + 0.05) / (Math.min(luminance, candidateLuminance) + 0.05)
  }

  return contrast('#1f2433') >= contrast('#ffffff') ? '#1f2433' : '#ffffff'
}
