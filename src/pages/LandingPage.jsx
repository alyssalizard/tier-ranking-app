import { Navigate } from 'react-router-dom'
import useAuth from '../hooks/useAuth.js'
import LogoMark from '../components/ui/LogoMark.jsx'
import GoogleIcon from '../components/ui/GoogleIcon.jsx'
import Button from '../components/ui/Button.jsx'
import PageMessage from '../components/ui/PageMessage.jsx'

function LandingPage() {
  const { session, loading, signInWithGoogle } = useAuth()

  if (loading) return <PageMessage>Loading…</PageMessage>
  if (session) return <Navigate to="/lists" replace />

  return (
    <main className="flex min-h-screen items-center justify-center bg-canvas px-6 text-ink">
      <div className="flex flex-col items-center gap-8 text-center">
        <LogoMark size="lg" animated />
        <h1 className="text-6xl font-extrabold">Tier Ranker</h1>
        <Button variant="secondary" size="md" onClick={signInWithGoogle}>
          <GoogleIcon />
          Sign in with Google
        </Button>
      </div>
    </main>
  )
}

export default LandingPage
