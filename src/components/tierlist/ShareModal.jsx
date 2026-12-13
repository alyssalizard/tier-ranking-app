import { Link } from 'react-router-dom'
import useCopyToClipboard from '../../hooks/useCopyToClipboard.js'
import Modal from '../ui/Modal.jsx'
import ToggleSwitch from '../ui/ToggleSwitch.jsx'
import { buildShareUrl } from '../../utils/share.js'
import Button from '../ui/Button.jsx'

function ShareModal({ shareId, isShared, onToggle, onClose }) {
  const shareUrl = buildShareUrl(shareId)
  const { copied, error, copy } = useCopyToClipboard()

  async function handleCopy() {
    if (!isShared) {
      return
    }

    await copy(shareUrl)
  }

  return (
    <Modal title="Share" onClose={onClose}>
      <div className="space-y-4">
        <ToggleSwitch
          label="Enable sharing"
          checked={isShared}
          onChange={onToggle}
        />

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-ink">
            Link
          </span>
          <input
            type="text"
            readOnly
            value={shareUrl}
            disabled={!isShared}
            className="h-10 w-full rounded-lg border border-line bg-surface px-3 text-sm text-ink read-only:cursor-default disabled:cursor-not-allowed disabled:bg-sunken disabled:text-muted"
          />
        </label>

        <div className="flex items-center justify-end gap-3">
          <Button variant="secondary" onClick={handleCopy} disabled={!isShared}>
            {copied ? 'Copied!' : error ? "Couldn't copy" : 'Copy to clipboard'}
          </Button>

          {isShared ? (
            <Link
              to={`/s/${shareId}`}
              onClick={onClose}
              className="text-sm font-medium text-focus hover:text-focus/90"
            >
              Open
            </Link>
          ) : null}
        </div>
      </div>
    </Modal>
  )
}

export default ShareModal
