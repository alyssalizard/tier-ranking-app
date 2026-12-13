import { useState } from 'react'
import Modal from '../ui/Modal.jsx'
import ColorPalette from '../ui/ColorPalette.jsx'
import { LIMITS } from '../../utils/constants.js'
import { cleanText, isValidText } from '../../utils/validation.js'
import Button from '../ui/Button.jsx'

function EditTierModal({ tier, onSave, onClose }) {
  const [name, setName] = useState(tier.name)
  const [color, setColor] = useState(tier.color)
  const isSaveDisabled = !isValidText(name, LIMITS.TIER_NAME)

  return (
    <Modal title="Edit Tier" onClose={onClose}>
      <div className="space-y-4">
        <label className="block text-sm font-medium text-ink">
          Tier name
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={LIMITS.TIER_NAME}
            className="mt-1 h-10 w-full rounded-lg border border-line bg-surface px-3 text-ink"
          />
        </label>

        <div>
          <p className="mb-2 text-sm font-medium text-ink">Color</p>
          <ColorPalette selected={color} onSelect={setColor} />
        </div>

        <div className="flex justify-end gap-3">
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button
            variant="primary"
            disabled={isSaveDisabled}
            onClick={() => onSave({ name: cleanText(name), color })}
          >
            Save
          </Button>
        </div>
      </div>
    </Modal>
  )
}

export default EditTierModal
