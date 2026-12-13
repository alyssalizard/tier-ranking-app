import { useParams } from 'react-router-dom'
import TierRow from '../components/tierlist/TierRow.jsx'
import useSharedList from '../hooks/useSharedList.js'
import NotAvailablePage from './NotAvailablePage.jsx'
import PageMessage from '../components/ui/PageMessage.jsx'

function SharedListPage() {
  const { shareId } = useParams()
  const { status, data: sharedList } = useSharedList(shareId)

  if (status === 'loading') {
    return <PageMessage>Loading…</PageMessage>
  }

  if (status === 'error') {
    return <NotAvailablePage message="Couldn't load this tier list." />
  }

  if (status === 'not-found' || !sharedList) {
    return (
      <NotAvailablePage message="This tier list is not available." />
    )
  }

  return (
    <main className="min-h-screen bg-canvas px-4 py-10 text-ink">
      <div className="mx-auto max-w-[1120px] space-y-6">
        <header>
          <h1 className="text-5xl">{sharedList.title}</h1>
          <p className="mt-2 text-sm text-muted">
            by {sharedList.ownerName}
          </p>
        </header>
        <section aria-label="Tier rankings" className="overflow-hidden rounded-[10px] border border-line bg-surface">
          {sharedList.tiers.map((tier) => (
            <TierRow
              key={tier.id}
              containerId={tier.id}
              name={tier.name}
              color={tier.color}
              items={tier.items}
              readOnly
            />
          ))}
        </section>
      </div>
    </main>
  )
}

export default SharedListPage
