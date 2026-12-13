import { SortableContext, rectSortingStrategy } from '@dnd-kit/sortable'
import { useDroppable } from '@dnd-kit/core'
import AddItemForm from './AddItemForm.jsx'
import SortableItemChip from './SortableItemChip.jsx'

function SortablePoolItems({ containerId, items, onItemClick, clickSuppressedRef }) {
  const { isOver, setNodeRef } = useDroppable({ id: containerId })
  const containerClass = `flex min-h-16 flex-wrap items-center gap-2 ${
    isOver ? 'bg-focus/10 ring-2 ring-inset ring-focus' : ''
  }`

  return (
    <div ref={setNodeRef} className={containerClass}>
      {items.length > 0 ? (
        <SortableContext
          items={items.map((item) => item.id)}
          strategy={rectSortingStrategy}
        >
          {items.map((item) => (
            <SortableItemChip
              key={item.id}
              id={item.id}
              name={item.name}
              onClick={onItemClick}
              clickSuppressedRef={clickSuppressedRef}
            />
          ))}
        </SortableContext>
      ) : (
        <p className="mx-auto text-center text-sm text-muted">
          No items yet. Add an item to get started.
        </p>
      )}
    </div>
  )
}

function UnrankedPool({ items, containerId, onAddItem, onItemClick, clickSuppressedRef }) {
  return (
    <section
      aria-label="Unranked items"
      className="rounded-[10px] bg-sunken p-4"
    >
      <div className="mb-3 flex items-center justify-between gap-4">
        <span className="text-base font-semibold">Unranked pool</span>
        <div className="w-[360px]"><AddItemForm onAdd={onAddItem} /></div>
      </div>
      <SortablePoolItems
        containerId={containerId}
        items={items}
        onItemClick={onItemClick}
        clickSuppressedRef={clickSuppressedRef}
      />
    </section>
  )
}

export default UnrankedPool
