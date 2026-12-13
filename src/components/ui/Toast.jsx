import Button from './Button.jsx'

function Toast({
  message,
  actionLabel,
  onAction,
  actionDisabled = false,
}) {
  return (
    <div
      role="alert"
      className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-4 rounded-[10px] bg-ink px-4 py-3 text-white shadow-lg"
    >
      <span className="text-sm font-medium text-white">{message}</span>
      <Button variant="secondary" size="sm" onClick={onAction} disabled={actionDisabled}>
        {actionLabel}
      </Button>
    </div>
  )
}

export default Toast
