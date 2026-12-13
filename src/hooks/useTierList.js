/* eslint-disable react-hooks/set-state-in-effect, react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react'
import { POOL_ID } from '../utils/constants.js'
import { buildBoard } from '../utils/boards.js'
import { buildItemRows, findContainer, getChangedContainerIds, moveItem, reorderWithin } from '../utils/reorder.js'
import { cleanText } from '../utils/validation.js'
import useAuth from './useAuth.js'
import useSaveStatus from './useSaveStatus.js'
import { isAuthError } from '../lib/errors.js'
import { fetchBoard, insertItem, updateItemName as apiUpdateItemName, deleteItem as apiDeleteItem, upsertItems, updateTier as apiUpdateTier } from '../lib/boardApi.js'
import { renameList as apiRenameList, setListShared as apiSetListShared } from '../lib/listsApi.js'

function useTierList(listId) {
  const { signOut } = useAuth()
  const { enqueue, whenSettled } = useSaveStatus()
  const [status, setStatus] = useState('loading')
  const [list, setList] = useState(null)
  const [tiers, setTiers] = useState([])
  const [itemsById, setItemsById] = useState({})
  const [containers, setContainersState] = useState({ [POOL_ID]: [] })

  useEffect(() => {
    let active = true
    setStatus('loading')

    async function load() {
      try {
        await whenSettled()
        const row = await fetchBoard(listId)
        if (!active) return
        if (!row) {
          setStatus('not-found')
          return
        }
        const board = buildBoard(row)
        setList(board.list)
        setTiers(board.tiers)
        setItemsById(board.itemsById)
        setContainersState(board.containers)
        setStatus('ready')
      } catch (error) {
        if (!active) return
        if (isAuthError(error)) {
          signOut()
        } else {
          setStatus('error')
        }
      }
    }

    load()
    return () => { active = false }
  }, [listId])

  function setContainers(valueOrUpdater) {
    setContainersState((current) => typeof valueOrUpdater === 'function' ? valueOrUpdater(current) : valueOrUpdater)
  }

  function persistContainers(next, prev) {
    const changed = getChangedContainerIds(prev, next)
    const rows = buildItemRows(listId, changed, next, itemsById)
    const rowsToSave = rows
    enqueue(() => upsertItems(rowsToSave))
  }

  function addItem(name) {
    const trimmedName = cleanText(name)
    if (!trimmedName || !list) return
    const id = crypto.randomUUID()
    const position = containers[POOL_ID].length
    setItemsById((current) => ({ ...current, [id]: { id, name: trimmedName } }))
    setContainersState((current) => ({ ...current, [POOL_ID]: [...current[POOL_ID], id] }))
    const row = { id, list_id: listId, tier_id: null, name: trimmedName, position }
    enqueue(() => insertItem(row))
  }

  function updateItemName(id, name) {
    const trimmedName = cleanText(name)
    if (!trimmedName) return
    setItemsById((current) => ({ ...current, [id]: { ...current[id], name: trimmedName } }))
    enqueue(() => apiUpdateItemName(id, trimmedName))
  }

  function deleteItem(id) {
    const prev = containers
    const containerId = findContainer(prev, id)
    const next = containerId
      ? { ...prev, [containerId]: prev[containerId].filter((itemId) => itemId !== id) }
      : prev
    setItemsById((current) => {
      const nextItems = { ...current }
      delete nextItems[id]
      return nextItems
    })
    setContainersState(next)
    enqueue(() => apiDeleteItem(id))
    persistContainers(next, prev)
  }

  function updateTier(id, { name, color }) {
    const trimmedName = cleanText(name)
    if (!trimmedName) return
    setTiers((current) => current.map((tier) => tier.id === id ? { ...tier, name: trimmedName, color } : tier))
    enqueue(() => apiUpdateTier(id, { name: trimmedName, color }))
  }

  function renameList(title) {
    const cleanedTitle = title.trim()
    if (!cleanedTitle || !list) return
    setList((current) => ({ ...current, title: cleanedTitle }))
    enqueue(() => apiRenameList(list.id, cleanedTitle))
  }

  function setShared(isShared) {
    if (!list) return
    setList((current) => ({ ...current, isShared }))
    enqueue(() => apiSetListShared(list.id, isShared))
  }

  function moveItemToContainer(itemId, toContainerId, overItemId) {
    const prev = containers
    const next = moveItem(prev, itemId, toContainerId, overItemId)
    setContainersState(next)
    persistContainers(next, prev)
  }

  function reorderItem(containerId, activeId, overId) {
    const prev = containers
    const next = reorderWithin(prev, containerId, activeId, overId)
    setContainersState(next)
    persistContainers(next, prev)
  }

  return { status, list, tiers, itemsById, containers, setContainers, persistContainers, addItem, updateItemName, deleteItem, updateTier, renameList, setShared, moveItemToContainer, reorderItem, renameItem: updateItemName }
}

export default useTierList
