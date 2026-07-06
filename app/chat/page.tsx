'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { useRouter } from 'next/navigation'
import Sidebar from '@/components/Sidebar'
import Navbar from '@/components/Navbar'

export default function InboxPage() {
  const [users, setUsers] = useState<any[]>([])
  const [currentUserId, setCurrentUserId] = useState('')
  const router = useRouter()

  useEffect(() => {
    init()
  }, [])

  async function init() {
    const { data: authData } = await supabase.auth.getUser()

    if (!authData?.user?.id) return
    setCurrentUserId(authData.user.id)

    const { data } = await supabase
      .from('profiles')
      .select('*')
      .neq('id', authData.user.id)

    if (data) setUsers(data)
  }

  function openChat(userId: string) {
    router.push(`/chat/${userId}`)
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <div className="p-8">
          <h1 className="text-3xl font-bold mb-6">
            Messages
          </h1>

          <div className="bg-white rounded-xl shadow divide-y">

            {users.map((user) => (
              <div
                key={user.id}
                onClick={() => openChat(user.id)}
                className="p-4 flex items-center justify-between cursor-pointer hover:bg-gray-50"
              >

                <div className="flex items-center gap-3">

                  <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center font-bold text-indigo-600">
                    {user.full_name?.charAt(0)}
                  </div>

                  <div>
                    <p className="font-semibold">
                      {user.full_name}
                    </p>

                    <p className="text-sm text-gray-500">
                      Class of {user.graduation_year}
                    </p>
                  </div>

                </div>

                <span className="text-indigo-600 text-sm">
                  Chat →
                </span>

              </div>
            ))}

          </div>

        </div>
      </div>
    </div>
  )
}