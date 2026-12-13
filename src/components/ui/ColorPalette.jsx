import { Check } from 'lucide-react'
import { getReadableTextColor } from '../../utils/color.js'
import { TIER_COLOR_PALETTE } from '../../utils/constants.js'

function ColorPalette({ colors = TIER_COLOR_PALETTE, selected, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2">
      {colors.map((color) => {
        const isSelected = selected === color
        return (
          <button
            key={color}
            type="button"
            aria-label={color}
            aria-pressed={isSelected}
            onClick={() => onSelect(color)}
            className={`flex h-8 w-8 items-center justify-center rounded-md ${isSelected ? 'ring-2 ring-ink ring-offset-2' : ''}`}
            style={{ backgroundColor: color }}
          >
            {isSelected ? (
              <Check size={16} strokeWidth={3} style={{ color: getReadableTextColor(color) }} />
            ) : null}
          </button>
        )
      })}
    </div>
  )
}

export default ColorPalette
