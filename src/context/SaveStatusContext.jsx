/* eslint-disable react-refresh/only-export-components, react-hooks/set-state-in-effect */
import { createContext, useCallback, useEffect, useRef, useState } from 'react'
import useAuth from '../hooks/useAuth.js'
import { isAuthError } from '../lib/errors.js'

export const SaveStatusContext = createContext(null)

export function SaveStatusProvider({ children }) {
  const { session, signOut } = useAuth()
  const queueRef = useRef([])
  const runningRef = useRef(false)
  const haltedRef = useRef(false)
  const waitersRef = useRef([])
  const [hasError, setHasError] = useState(false)
  const [isRetrying, setIsRetrying] = useState(false)

  const resolveWaiters = useCallback(() => {
    waitersRef.current.forEach((resolve) => resolve())
    waitersRef.current = []
  }, [])

  const processQueue = useCallback(async () => {
    if (runningRef.current) return
    runningRef.current = true

    while (queueRef.current.length > 0) {
      try {
        await queueRef.current[0]()
        queueRef.current.shift()
      } catch (error) {
        if (isAuthError(error)) {
          queueRef.current = []
          haltedRef.current = false
          setHasError(false)
          await signOut()
          break
        }

        haltedRef.current = true
        setHasError(true)
        break
      }
    }

    runningRef.current = false
    if (queueRef.current.length === 0) {
      setHasError(false)
    }
    resolveWaiters()
  }, [resolveWaiters, signOut])

  const enqueue = useCallback((write) => {
    queueRef.current.push(write)
    if (!haltedRef.current) {
      processQueue()
    }
  }, [processQueue])

  const retry = useCallback(async () => {
    if (!haltedRef.current || runningRef.current) return
    setIsRetrying(true)
    haltedRef.current = false
    await processQueue()
    setIsRetrying(false)
  }, [processQueue])

  const whenSettled = useCallback(() => {
    if (!runningRef.current) return Promise.resolve()
    return new Promise((resolve) => waitersRef.current.push(resolve))
  }, [])

  useEffect(() => {
    if (session === null) {
      queueRef.current = []
      haltedRef.current = false
      setHasError(false)
      setIsRetrying(false)
    }
  }, [session])

  return (
    <SaveStatusContext value={{ hasError, isRetrying, enqueue, retry, whenSettled }}>
      {children}
    </SaveStatusContext>
  )
}
