/* eslint-disable react-hooks/set-state-in-effect, react-hooks/exhaustive-deps */
import { useEffect, useState } from 'react'
import useAuth from './useAuth.js'
import useSaveStatus from './useSaveStatus.js'
import * as listsApi from '../lib/listsApi.js'
import { isAuthError } from '../lib/errors.js'

function useLists() {
  const { user, signOut } = useAuth()
  const { enqueue, whenSettled } = useSaveStatus()
  const [lists, setLists] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    let active = true
    setStatus('loading')
    fetchLists()

    async function fetchLists() {
      try {
        await whenSettled()
        const nextLists = await listsApi.fetchLists()
        if (!active) return
        setLists(nextLists)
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

    return () => {
      active = false
    }
  }, [user?.id])

  async function createList(title) {
    if (!user) return null
    const cleanedTitle = title.trim()
    if (!cleanedTitle) return null

    try {
      const created = await listsApi.createList(cleanedTitle, user.id)
      setLists((current) => [...current, created])
      return created.id
    } catch (error) {
      if (isAuthError(error)) {
        await signOut()
      }
      throw error
    }
  }

  function renameList(id, title) {
    const cleanedTitle = title.trim()
    if (!cleanedTitle) return
    setLists((current) => current.map((list) => list.id === id ? { ...list, title: cleanedTitle } : list))
    enqueue(() => listsApi.renameList(id, cleanedTitle))
  }

  function deleteList(id) {
    setLists((current) => current.filter((list) => list.id !== id))
    enqueue(() => listsApi.deleteList(id))
  }

  return { lists, status, createList, renameList, deleteList }
}

export default useLists
