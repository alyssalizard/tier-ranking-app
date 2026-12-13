import { useRef, useState } from 'react'
import {
  DndContext,
  DragOverlay,
  PointerSensor,
  pointerWithin,
  rectIntersection,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import ItemChip from './ItemChip.jsx'
import TierRow from './TierRow.jsx'
import UnrankedPool from './UnrankedPool.jsx'
import EditItemModal from './EditItemModal.jsx'
import EditTierModal from './EditTierModal.jsx'
import { POOL_ID } from '../../utils/constants.js'
import { findContainer } from '../../utils/reorder.js'

function pointerOrRectIntersection(args) {
  const pointerCollisions = pointerWithin(args)
  return pointerCollisions.length > 0
    ? pointerCollisions
    : rectIntersection(args)
}

function TierList({
  tiers,
  itemsById,
  containers,
  onAddItem,
  onMoveItem,
  onReorderItem,
  onRenameItem,
  onDeleteItem,
  onUpdateTier,
}) {
  const [activeId, setActiveId] = useState(null)
  const [editingItemId, setEditingItemId] = useState(null)
  const [editingTierId, setEditingTierId] = useState(null)
  const clickSuppressedRef = useRef(false)
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 5 },
    }),
  )

  function getItems(containerId) {
    return containers[containerId].map((itemId) => itemsById[itemId])
  }

  function handleDragStart({ active }) {
    clickSuppressedRef.current = true
    setActiveId(active.id)
  }

  function handleDragOver({ active, over }) {
    if (!over) {
      return
    }

    const activeContainer = findContainer(containers, active.id)
    const overContainer = findContainer(containers, over.id)
    if (activeContainer && overContainer && activeContainer !== overContainer) {
      onMoveItem(active.id, overContainer, over.id)
    }
  }

  function handleDragEnd({ active, over }) {
    if (over) {
      const activeContainer = findContainer(containers, active.id)
      const overContainer = findContainer(containers, over.id)
      if (
        activeContainer &&
        activeContainer === overContainer &&
        active.id !== over.id
      ) {
        onReorderItem(activeContainer, active.id, over.id)
      }
    }

    setActiveId(null)
    setTimeout(() => {
      clickSuppressedRef.current = false
    }, 0)
  }

  function handleDragCancel() {
    setActiveId(null)
    setTimeout(() => {
      clickSuppressedRef.current = false
    }, 0)
  }

  function handleEditItemSave(itemId, name) {
    onRenameItem(itemId, name)
    setEditingItemId(null)
  }

  function handleDeleteItem(itemId) {
    onDeleteItem(itemId)
    setEditingItemId(null)
  }

  function handleEditTierSave(tierId, nextTier) {
    onUpdateTier(tierId, nextTier)
    setEditingTierId(null)
  }

  const editingItem = editingItemId ? itemsById[editingItemId] : null
  const editingTier = editingTierId
    ? tiers.find((tier) => tier.id === editingTierId) ?? null
    : null

  return (
    <>
      <DndContext
        sensors={sensors}
        collisionDetection={pointerOrRectIntersection}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
        onDragCancel={handleDragCancel}
      >
        <div className="space-y-6">
          <UnrankedPool
            containerId={POOL_ID}
            items={getItems(POOL_ID)}
            onAddItem={onAddItem}
            onItemClick={(itemId) => setEditingItemId(itemId)}
            clickSuppressedRef={clickSuppressedRef}
          />
          <section aria-label="Tier rankings" className="mt-6 overflow-hidden rounded-[10px] border border-line bg-surface">
            {tiers.map((tier) => (
              <TierRow
                key={tier.id}
                containerId={tier.id}
                name={tier.name}
                color={tier.color}
                items={getItems(tier.id)}
                onLabelClick={() => setEditingTierId(tier.id)}
                onItemClick={(itemId) => setEditingItemId(itemId)}
                clickSuppressedRef={clickSuppressedRef}
              />
            ))}
          </section>
        </div>
        <DragOverlay>
          {activeId && itemsById[activeId] ? (
            <span className="rotate-2 cursor-grabbing shadow-lg">
              <ItemChip name={itemsById[activeId].name} />
            </span>
          ) : null}
        </DragOverlay>
      </DndContext>

      {editingItem ? (
        <EditItemModal
          item={editingItem}
          onSave={(name) => handleEditItemSave(editingItem.id, name)}
          onDelete={() => handleDeleteItem(editingItem.id)}
          onClose={() => setEditingItemId(null)}
        />
      ) : null}

      {editingTier ? (
        <EditTierModal
          tier={editingTier}
          onSave={(nextTier) => handleEditTierSave(editingTier.id, nextTier)}
          onClose={() => setEditingTierId(null)}
        />
      ) : null}
    </>
  )
}

export default TierList
