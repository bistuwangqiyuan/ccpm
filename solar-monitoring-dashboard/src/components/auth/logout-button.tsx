'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'

export function LogoutButton() {
  const [loading, setLoading] = useState(false)
  const { signOut, user } = useAuth()

  const handleSignOut = async () => {
    setLoading(true)
    try {
      await signOut()
    } catch (error) {
      console.error('Error signing out:', error)
    } finally {
      setLoading(false)
    }
  }

  if (!user) return null

  return (
    <button
      onClick={handleSignOut}
      disabled={loading}
      className="bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-md disabled:opacity-50"
    >
      {loading ? 'Signing Out...' : 'Sign Out'}
    </button>
  )
}