import { LIMITS } from '../../utils/constants.js'
import TextInputForm from '../ui/TextInputForm.jsx'

function AddItemForm({ onAdd }) {
  return (
    <TextInputForm
      maxLength={LIMITS.ITEM_NAME}
      submitLabel="Add"
      placeholder="Add an item..."
      onSubmit={onAdd}
      resetOnSubmit
      inline
    />
  )
}

export default AddItemForm
