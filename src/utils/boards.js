import { POOL_ID } from './constants.js'

export function buildBoard(row) {
  const tiers = [...(row.tiers ?? [])]
    .sort((a, b) => a.position - b.position)
    .map((tier) => ({ id: tier.id, name: tier.name, color: tier.color }))

  const tierIds = new Set(tiers.map((tier) => tier.id))
  const itemsById = {}
  const containers = { [POOL_ID]: [] }
  tiers.forEach((tier) => {
    containers[tier.id] = []
  })

  const sourceItems = row.items ?? []
  for (const item of [...sourceItems].sort((a, b) => a.position - b.position)) {
    itemsById[item.id] = { id: item.id, name: item.name }
    const containerId = item.tier_id && tierIds.has(item.tier_id) ? item.tier_id : POOL_ID
    containers[containerId].push(item.id)
  }

  for (const containerId of Object.keys(containers)) {
    containers[containerId].sort((a, b) => {
      const itemA = sourceItems.find((item) => item.id === a)
      const itemB = sourceItems.find((item) => item.id === b)
      return (itemA?.position ?? 0) - (itemB?.position ?? 0)
    })
  }

  return {
    list: {
      id: row.id,
      title: row.title,
      isShared: row.is_shared,
      shareId: row.share_id,
    },
    tiers,
    itemsById,
    containers,
  }
}

export function buildSharedView(raw) {
  if (raw == null) {
    return null
  }

  const tiers = [...(raw.tiers ?? [])]
    .sort((a, b) => a.position - b.position)
    .map((tier) => ({
      id: tier.id,
      name: tier.name,
      color: tier.color,
      items: [...(raw.items ?? [])]
        .filter((item) => item.tier_id === tier.id)
        .sort((a, b) => a.position - b.position)
        .map((item) => ({ id: item.id, name: item.name })),
    }))

  return {
    title: raw.title,
    ownerName: raw.owner_name ?? 'Unknown',
    tiers,
  }
}
