import { BRAND_BAR_COLORS } from '../../utils/constants.js'

function LogoMark({ size = 'sm', animated = false }) {
  const widths = ['100%', '85%', '70%', '55%', '40%']
  const isLarge = size === 'lg'

  return (
    <span
      aria-hidden="true"
      className={`flex flex-col gap-[2px] ${isLarge ? 'w-[112px]' : 'w-[24px]'}`}
    >
      {BRAND_BAR_COLORS.map((color, index) => (
        <span
          key={color}
          className={`block rounded-full ${isLarge ? 'h-[12px]' : 'h-[3px]'} ${animated ? 'origin-left animate-bar-in motion-reduce:animate-none' : ''}`}
          style={{
            width: widths[index],
            backgroundColor: color,
            animationDelay: animated ? `${index * 70}ms` : undefined,
          }}
        />
      ))}
    </span>
  )
}

export default LogoMark
