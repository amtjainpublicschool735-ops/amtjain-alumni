'use client'

import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'

export default function Navbar() {
  const router = useRouter()

  async function signOut() {
    await supabase.auth.signOut()
    router.push('/')
  }

  return (
    <div className="bg-white shadow-sm h-16 flex items-center justify-between px-6">
      <h2 className="text-xl font-semibold text-gray-800">
        Alumni Network
      </h2>

      <button
        onClick={signOut}
        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
      >
        Sign Out
      </button>
    </div>
  )
}