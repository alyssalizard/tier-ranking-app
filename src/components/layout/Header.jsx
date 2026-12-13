import { Link } from 'react-router-dom'
import useAuth from '../../hooks/useAuth.js'
import LogoMark from '../ui/LogoMark.jsx'
import Button from '../ui/Button.jsx'

function Header({ children }) {
  const { user, signOut } = useAuth()
  const metadata = user?.user_metadata ?? {}
  const name = metadata.full_name ?? metadata.name ?? user?.email ?? 'User'
  const avatar = metadata.avatar_url ?? metadata.picture
  const initial = name.trim().charAt(0).toUpperCase()

  return (
    <header className="h-14 border-b border-line bg-surface">
      <div className="mx-auto flex h-full max-w-[1120px] items-center justify-between px-4">
        <Link to="/lists" className="flex items-center gap-2 text-ink">
          <LogoMark />
          <span className="font-display text-2xl font-extrabold">Tier Ranker</span>
        </Link>
        <div className="flex items-center gap-3">
          {children}
          {avatar ? (
            <img src={avatar} alt="" referrerPolicy="no-referrer" className="h-8 w-8 rounded-full object-cover" />
          ) : (
            <div aria-label={name} className="flex h-8 w-8 items-center justify-center rounded-full bg-sunken text-sm font-bold text-ink">
              {initial}
            </div>
          )}
          <span className="text-sm font-medium">{name}</span>
          <Button variant="ghost" size="sm" onClick={signOut}>Sign out</Button>
        </div>
      </div>
    </header>
  )
}

export default Header
