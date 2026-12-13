import { use } from 'react'
import { SaveStatusContext } from '../context/SaveStatusContext.jsx'

export default function useSaveStatus() {
  return use(SaveStatusContext)
}
