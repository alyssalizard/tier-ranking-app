import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import ItemChip from './ItemChip.jsx'

function SortableItemChip({ id, name, onClick, clickSuppressedRef }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id })

  function handleClick() {
    if (clickSuppressedRef?.current) {
      clickSuppressedRef.current = false
      return
    }

    onClick?.(id)
  }

  return (
    <span
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      onClick={handleClick}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.4 : 1,
      }}
      className="inline-flex touch-auto rounded-md"
    >
      <ItemChip name={name} />
    </span>
  )
}

export default SortableItemChip
