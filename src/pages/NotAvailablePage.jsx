import { Link } from 'react-router-dom'
import { buttonClasses } from '../components/ui/Button.jsx'

function NotAvailablePage({
  message = 'This tier list is not available.',
  linkTo = '/',
  linkLabel = 'Back to home',
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-canvas px-6 text-center text-ink">
      <div className="space-y-6">
        <p className="font-display text-4xl font-extrabold">{message}</p>
        <Link to={linkTo} className={buttonClasses({ variant: 'secondary' })}>
          {linkLabel}
        </Link>
      </div>
    </main>
  )
}

export default NotAvailablePage
