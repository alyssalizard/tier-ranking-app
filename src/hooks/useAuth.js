import { use } from 'react'
import { AuthContext } from '../context/AuthContext.jsx'

export default function useAuth() {
  return use(AuthContext)
}
