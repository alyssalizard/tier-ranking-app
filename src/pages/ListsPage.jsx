import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Header from '../components/layout/Header.jsx'
import ListTitleModal from '../components/lists/ListTitleModal.jsx'
import ConfirmDialog from '../components/ui/ConfirmDialog.jsx'
import useLists from '../hooks/useLists.js'
import Button from '../components/ui/Button.jsx'
import PageMessage from '../components/ui/PageMessage.jsx'
import { Plus, Pencil, Trash2 } from 'lucide-react'

function ListsPage() {
  const navigate = useNavigate()
  const { lists, status, createList, renameList, deleteList } = useLists()
  const [isCreating, setIsCreating] = useState(false)
  const [renamingListId, setRenamingListId] = useState(null)
  const [deletingListId, setDeletingListId] = useState(null)
  const [createError, setCreateError] = useState('')

  const deletingList = lists.find((list) => list.id === deletingListId) ?? null

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Header />
      <main className="mx-auto max-w-[720px] px-4 py-10">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h1 className="text-4xl">My Lists</h1>
          <Button
            variant="primary"
            onClick={() => {
              setCreateError('')
              setIsCreating(true)
            }}
          >
            <Plus size={16} />
            Create list
          </Button>
        </div>

        {status === 'loading' ? (
          <PageMessage>Loading…</PageMessage>
        ) : status === 'error' ? (
          <PageMessage>Couldn't load your lists.</PageMessage>
        ) : lists.length > 0 ? (
          <ul className="divide-y divide-line overflow-hidden rounded-[10px] border border-line bg-surface">
            {lists.map((list) => (
              <li
                key={list.id}
                className="flex items-center gap-3 px-4 py-3 hover:bg-canvas"
              >
                <Link
                  to={`/lists/${list.id}`}
                  className="min-w-0 flex-1 truncate font-medium text-ink"
                >
                  {list.title}
                </Link>
                <div className="flex shrink-0 gap-2">
                  <Button variant="ghost" size="sm" onClick={() => setRenamingListId(list.id)}>
                    <Pencil size={14} />
                    Rename
                  </Button>
                  <Button variant="ghost-danger" size="sm" onClick={() => setDeletingListId(list.id)}>
                    <Trash2 size={14} />
                    Delete
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="rounded-[10px] border border-dashed border-line bg-surface p-10 text-center text-muted">
            No lists yet. Create your first one!
          </p>
        )}
      </main>

      {isCreating ? (
        <ListTitleModal
          title="Create list"
          submitLabel="Create"
          onSubmit={async (value) => {
            try {
              const nextId = await createList(value)
              setCreateError('')
              setIsCreating(false)
              if (nextId) {
                navigate(`/lists/${nextId}`)
              }
            } catch {
              setCreateError("Couldn't create list. Please try again.")
            }
          }}
          onClose={() => setIsCreating(false)}
          errorMessage={createError}
        />
      ) : null}

      {renamingListId ? (
        <ListTitleModal
          title="Rename list"
          initialValue={
            lists.find((list) => list.id === renamingListId)?.title ?? ''
          }
          submitLabel="Save"
          onSubmit={(value) => {
            renameList(renamingListId, value)
            setRenamingListId(null)
          }}
          onClose={() => setRenamingListId(null)}
        />
      ) : null}

      {deletingListId && deletingList ? (
        <ConfirmDialog
          title="Delete list?"
          message={`Delete ${deletingList.title}?`}
          onConfirm={() => {
            deleteList(deletingListId)
            setDeletingListId(null)
          }}
          onCancel={() => setDeletingListId(null)}
        />
      ) : null}
    </div>
  )
}

export default ListsPage
