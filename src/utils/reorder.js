import { arrayMove } from '@dnd-kit/sortable'
import { POOL_ID } from './constants.js'

export function getChangedContainerIds(prev, next) {
  const ids = new Set([...Object.keys(prev), ...Object.keys(next)])
  return [...ids].filter((id) => {
    const prevIds = prev[id] ?? []
    const nextIds = next[id] ?? []
    return prevIds.length !== nextIds.length || prevIds.some((itemId, index) => itemId !== nextIds[index])
  })
}

export function buildItemRows(listId, containerIds, containers, itemsById) {
  return containerIds.flatMap((containerId) =>
    (containers[containerId] ?? []).map((itemId, position) => ({
      id: itemId,
      list_id: listId,
      tier_id: containerId === POOL_ID ? null : containerId,
      name: itemsById[itemId]?.name,
      position,
    })).filter((row) => row.name != null),
  )
}

export function buildContainers(pool, tiers) {
  return {
    [POOL_ID]: pool.map((item) => item.id),
    ...Object.fromEntries(
      tiers.map((tier) => [tier.id, tier.items.map((item) => item.id)]),
    ),
  }
}

export function findContainer(containers, itemOrContainerId) {
  if (Object.hasOwn(containers, itemOrContainerId)) {
    return itemOrContainerId
  }

  return Object.keys(containers).find((containerId) =>
    containers[containerId].includes(itemOrContainerId),
  )
}

export function moveItem(containers, itemId, toContainerId, overItemId) {
  const fromContainerId = findContainer(containers, itemId)
  if (!fromContainerId || !Object.hasOwn(containers, toContainerId)) {
    return Object.fromEntries(
      Object.entries(containers).map(([id, ids]) => [id, [...ids]]),
    )
  }

  const nextContainers = Object.fromEntries(
    Object.entries(containers).map(([id, ids]) => [id, [...ids]]),
  )
  nextContainers[fromContainerId] = nextContainers[fromContainerId].filter(
    (id) => id !== itemId,
  )

  const targetItems = nextContainers[toContainerId]
  const overIndex = targetItems.indexOf(overItemId)
  const insertIndex =
    overItemId == null || Object.hasOwn(containers, overItemId)
      ? targetItems.length
      : overIndex === -1
        ? targetItems.length
        : overIndex

  targetItems.splice(insertIndex, 0, itemId)
  return nextContainers
}

export function reorderWithin(containers, containerId, activeId, overId) {
  const items = containers[containerId]
  if (!items) {
    return Object.fromEntries(
      Object.entries(containers).map(([id, ids]) => [id, [...ids]]),
    )
  }

  const fromIndex = items.indexOf(activeId)
  const toIndex = items.indexOf(overId)
  if (fromIndex === -1 || toIndex === -1 || fromIndex === toIndex) {
    return Object.fromEntries(
      Object.entries(containers).map(([id, ids]) => [id, [...ids]]),
    )
  }

  return {
    ...containers,
    [containerId]: arrayMove(items, fromIndex, toIndex),
  }
}
