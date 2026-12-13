/* eslint-disable react-refresh/only-export-components */
export function buttonClasses({ variant = 'secondary', size = 'md' } = {}) {
  const base = 'inline-flex items-center justify-center gap-2 rounded-lg font-semibold whitespace-nowrap transition-colors disabled:cursor-not-allowed disabled:opacity-50'
  const sizes = {
    md: 'h-10 px-4 text-sm',
    sm: 'h-8 px-3 text-sm',
  }
  const variants = {
    primary: 'bg-ink text-white hover:bg-ink/90',
    secondary: 'bg-surface text-ink border border-line hover:bg-canvas',
    danger: 'bg-danger text-white hover:bg-danger/90',
    ghost: 'text-ink hover:bg-sunken',
    'ghost-danger': 'text-ink hover:bg-sunken hover:text-danger',
  }
  return `${base} ${sizes[size]} ${variants[variant]}`
}

function Button({ variant, size, type = 'button', className = '', children, ...rest }) {
  return (
    <button
      type={type}
      className={`${buttonClasses({ variant, size })} ${className}`}
      {...rest}
    >
      {children}
    </button>
  )
}

export default Button
