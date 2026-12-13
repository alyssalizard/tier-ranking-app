import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Header from '../components/layout/Header.jsx'
import ListTitleModal from '../components/lists/ListTitleModal.jsx'
import ShareModal from '../components/tierlist/ShareModal.jsx'
import TierList from '../components/tierlist/TierList.jsx'
import NotAvailablePage from './NotAvailablePage.jsx'
import useTierList from '../hooks/useTierList.js'
import Button, { buttonClasses } from '../components/ui/Button.jsx'
import PageMessage from '../components/ui/PageMessage.jsx'
import { ArrowLeft, Pencil, Share2 } from 'lucide-react'

function ListEditorPage() {
  const { listId } = useParams()
  const tierList = useTierList(listId)

  if (tierList.status === 'loading') {
    return <PageMessage>Loading…</PageMessage>
  }

  if (tierList.status === 'not-found') {
    return (
      <NotAvailablePage
        message="This tier list is not available."
        linkTo="/lists"
        linkLabel="Back to my lists"
      />
    )
  }

  if (tierList.status === 'error') {
    return (
      <NotAvailablePage
        message="Couldn't load this tier list."
        linkTo="/lists"
        linkLabel="Back to my lists"
      />
    )
  }

  return <ListEditorContent key={listId} {...tierList} />
}

function ListEditorContent({
  list,
  tiers,
  itemsById,
  containers,
  addItem,
  updateItemName,
  deleteItem,
  updateTier,
  moveItemToContainer,
  reorderItem,
  renameList,
  setShared,
}) {
  const [isRenaming, setIsRenaming] = useState(false)
  const [isShareOpen, setIsShareOpen] = useState(false)

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Header>
        <Button variant="primary" size="sm" onClick={() => setIsShareOpen(true)}>
          <Share2 size={14} />
          Share
        </Button>
      </Header>
      <main className="mx-auto max-w-[1120px] space-y-6 px-4 py-8">
        <Link to="/lists" className={buttonClasses({ variant: 'ghost', size: 'sm' })}>
          <ArrowLeft size={16} />
          Back to lists
        </Link>
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <h1 className="text-4xl">{list.title}</h1>
            <Button variant="ghost" size="sm" onClick={() => setIsRenaming(true)}>
              <Pencil size={14} />
              Rename
            </Button>
          </div>
        </div>

        <TierList
          tiers={tiers}
          itemsById={itemsById}
          containers={containers}
          onAddItem={addItem}
          onRenameItem={updateItemName}
          onDeleteItem={deleteItem}
          onUpdateTier={updateTier}
          onMoveItem={moveItemToContainer}
          onReorderItem={reorderItem}
        />
      </main>

      {isRenaming ? (
        <ListTitleModal
          title="Rename list"
          initialValue={list.title}
          submitLabel="Save"
          onSubmit={(value) => {
            renameList(value)
            setIsRenaming(false)
          }}
          onClose={() => setIsRenaming(false)}
        />
      ) : null}

      {isShareOpen ? (
        <ShareModal
          shareId={list.shareId}
          isShared={list.isShared}
          onToggle={(next) => setShared(next)}
          onClose={() => setIsShareOpen(false)}
        />
      ) : null}
    </div>
  )
}

export default ListEditorPage
