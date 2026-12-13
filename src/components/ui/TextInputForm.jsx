import { useState } from 'react'
import Button from './Button.jsx'
import { cleanText, isValidText } from '../../utils/validation.js'

function TextInputForm({
  initialValue = '',
  maxLength,
  submitLabel,
  placeholder = '',
  onSubmit,
  resetOnSubmit = false,
  autoFocus = false,
  children,
  inline = false,
}) {
  const [value, setValue] = useState(initialValue)

  const trimmedValue = cleanText(value)
  const isSubmitDisabled = !isValidText(value, maxLength)

  function handleSubmit(event) {
    event.preventDefault()

    if (isSubmitDisabled) {
      return
    }

    onSubmit(trimmedValue)

    if (resetOnSubmit) {
      setValue('')
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={inline ? 'flex w-full items-center' : 'flex flex-wrap items-center gap-2'}
    >
      <input
        type="text"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        maxLength={maxLength}
        placeholder={placeholder}
        autoFocus={autoFocus}
        className={`h-10 min-w-0 flex-1 border border-line bg-surface px-3 text-ink placeholder:text-muted ${inline ? 'rounded-l-lg rounded-r-none' : 'rounded-lg'}`}
      />
      <div className={`flex items-center ${inline ? '' : 'gap-2'}`}>
        {inline ? null : children}
        <Button
          type="submit"
          variant="primary"
          disabled={isSubmitDisabled}
          className={inline ? 'rounded-l-none rounded-r-lg' : ''}
        >
          {submitLabel}
        </Button>
        {inline ? children : null}
      </div>
    </form>
  )
}

export default TextInputForm
