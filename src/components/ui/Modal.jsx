import { useEffect } from 'react'
import { X } from 'lucide-react'
import Button from './Button.jsx'

function Modal({ title, onClose, children }) {
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 animate-fade-in motion-reduce:animate-none"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-md rounded-[14px] bg-surface p-6 shadow-xl animate-pop-in motion-reduce:animate-none"
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="text-3xl">{title}</h2>
          <Button variant="ghost" size="sm" onClick={onClose} aria-label="Close" className="px-2">
            <X size={18} />
          </Button>
        </div>
        {children}
      </div>
    </div>
  )
}

export default Modal
