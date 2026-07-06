'use client'

import { useEffect, useState } from 'react'
import Sidebar from '@/components/Sidebar'
import Navbar from '@/components/Navbar'
import { supabase } from '@/lib/supabaseClient'

export default function AnnouncementsPage() {
  const [announcements, setAnnouncements] = useState<any[]>([])

  useEffect(() => {
    fetchAnnouncements()
  }, [])

  async function fetchAnnouncements() {
    const { data, error } = await supabase
      .from('announcements')
      .select('*')
      .order('created_at', { ascending: false })

    if (!error && data) {
      setAnnouncements(data)
    }
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <div className="p-8">
          <h1 className="text-3xl font-bold mb-6">
            School Announcements
          </h1>

          <div className="space-y-4">
            {announcements.map((announcement) => (
              <div
                key={announcement.id}
                className="bg-white rounded-xl shadow p-5"
              >
                <h2 className="text-xl font-bold">
                  {announcement.title}
                </h2>

                <p className="mt-2 text-gray-600">
                  {announcement.content}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}