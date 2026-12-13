import Modal from '../ui/Modal.jsx'
import TextInputForm from '../ui/TextInputForm.jsx'
import { LIMITS } from '../../utils/constants.js'

function ListTitleModal({
  title,
  initialValue = '',
  submitLabel,
  onSubmit,
  onClose,
  errorMessage = '',
}) {
  return (
    <Modal title={title} onClose={onClose}>
      <TextInputForm
        initialValue={initialValue}
        maxLength={LIMITS.LIST_TITLE}
        submitLabel={submitLabel}
        placeholder="List title"
        autoFocus
        onSubmit={onSubmit}
      />
      {errorMessage ? (
        <p className="mt-3 text-sm text-danger">{errorMessage}</p>
      ) : null}
    </Modal>
  )
}

export default ListTitleModal
