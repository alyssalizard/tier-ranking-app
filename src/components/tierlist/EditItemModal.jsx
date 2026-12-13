import { useState } from 'react'
import ConfirmDialog from '../ui/ConfirmDialog.jsx'
import Modal from '../ui/Modal.jsx'
import TextInputForm from '../ui/TextInputForm.jsx'
import { LIMITS } from '../../utils/constants.js'
import Button from '../ui/Button.jsx'

function EditItemModal({ item, onSave, onDelete, onClose }) {
  const [confirmingDelete, setConfirmingDelete] = useState(false)

  if (!item) {
    return null
  }

  return (
    <>
      <Modal title="Edit Item" onClose={onClose}>
        <TextInputForm
          initialValue={item.name}
          maxLength={LIMITS.ITEM_NAME}
          submitLabel="Save"
          placeholder="Item name"
          autoFocus
          onSubmit={(value) => onSave(value)}
        >
          <Button variant="ghost-danger" onClick={() => setConfirmingDelete(true)}>Delete</Button>
        </TextInputForm>
      </Modal>
      {confirmingDelete ? (
        <ConfirmDialog
          title="Delete item"
          message="Delete this item?"
          onConfirm={() => {
            onDelete()
            setConfirmingDelete(false)
          }}
          onCancel={() => setConfirmingDelete(false)}
        />
      ) : null}
    </>
  )
}

export default EditItemModal
