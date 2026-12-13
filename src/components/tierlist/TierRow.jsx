import { SortableContext, rectSortingStrategy } from '@dnd-kit/sortable'
import { useDroppable } from '@dnd-kit/core'
import ItemChip from './ItemChip.jsx'
import SortableItemChip from './SortableItemChip.jsx'
import { Pencil } from 'lucide-react'
import { getReadableTextColor } from '../../utils/color.js'
import { getTierLabelSize } from '../../utils/format.js'

function SortableTierItems({ containerId, items, onItemClick, clickSuppressedRef }) {
  const { isOver, setNodeRef } = useDroppable({ id: containerId })
  const containerClass = `flex min-h-24 flex-1 flex-wrap content-start gap-2 bg-well p-3 ${
    isOver ? 'bg-focus/10 ring-2 ring-inset ring-focus' : ''
  }`

  return (
    <div ref={setNodeRef} className={containerClass}>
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
    </div>
  )
}

function TierRow({
  name,
  color,
  items,
  containerId,
  onLabelClick,
  onItemClick,
  readOnly = false,
  clickSuppressedRef,
}) {
  return (
    <div className="flex border-b border-line last:border-b-0">
      {readOnly ? (
        <div
          className={`flex w-[120px] shrink-0 items-center justify-center break-words p-2 text-center font-display font-extrabold ${getTierLabelSize(name)}`}
          style={{ backgroundColor: color, color: getReadableTextColor(color) }}
        >
          {name}
        </div>
      ) : (
        <button
          type="button"
          onClick={onLabelClick}
          aria-label={`Edit tier ${name}`}
          className={`relative group flex w-[120px] shrink-0 items-center justify-center break-words p-2 text-center font-display font-extrabold hover:brightness-95 ${getTierLabelSize(name)}`}
          style={{ backgroundColor: color, color: getReadableTextColor(color) }}
        >
          {name}
          <Pencil
            size={14}
            className="absolute right-1.5 top-1.5 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
            style={{ color: getReadableTextColor(color) }}
          />
        </button>
      )}
      {readOnly ? (
        <div className="flex min-h-24 flex-1 flex-wrap content-start gap-2 bg-well p-3">
          {items.map((item) => (
            <ItemChip key={item.id} name={item.name} readOnly />
          ))}
        </div>
      ) : (
        <SortableTierItems
          containerId={containerId}
          items={items}
          onItemClick={onItemClick}
          clickSuppressedRef={clickSuppressedRef}
        />
      )}
    </div>
  )
}

export default TierRow
