'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import Sidebar from '@/components/Sidebar'
import Navbar from '@/components/Navbar'
import Link from 'next/link'

export default function DirectoryPage() {
  const [profiles, setProfiles] = useState<any[]>([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadProfiles()
  }, [])

  async function loadProfiles() {
    setLoading(true)

    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      setLoading(false)
      return
    }

    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .neq('id', user.id)
      .order('graduation_year', { ascending: false })

    if (error) {
      console.error(error)
      setLoading(false)
      return
    }

    setProfiles(data || [])
    setLoading(false)
  }

  const filteredProfiles = profiles.filter((profile) => {
    const searchText = search.toLowerCase()

    return (
      profile.full_name?.toLowerCase().includes(searchText) ||
      profile.major?.toLowerCase().includes(searchText) ||
      String(profile.graduation_year).includes(searchText)
    )
  })

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <div className="p-8">

          <h1 className="text-3xl font-bold text-gray-800 mb-6">
            Alumni Directory
          </h1>

          <input
            type="text"
            placeholder="Search by name, major or graduation year..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white border rounded-xl px-4 py-3 mb-8 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          {loading ? (
            <div className="text-center text-gray-500 py-10">
              Loading alumni...
            </div>
          ) : filteredProfiles.length === 0 ? (
            <div className="text-center text-gray-500 py-10">
              No alumni found.
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

              {filteredProfiles.map((profile) => (

                <div
                  key={profile.id}
                  className="bg-white rounded-2xl shadow hover:shadow-lg transition p-6"
                >

                  <div className="flex items-center gap-4">

                    {profile.avatar_url ? (
                      <img
                        src={profile.avatar_url}
                        alt={profile.full_name}
                        className="w-16 h-16 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-xl">
                        {profile.full_name?.charAt(0).toUpperCase()}
                      </div>
                    )}

                    <div>

                      <h2 className="font-bold text-lg">
                        {profile.full_name}
                      </h2>

                      <p className="text-gray-500 text-sm">
                        Class of {profile.graduation_year}
                      </p>

                    </div>

                  </div>

                  <div className="mt-5">

                    <p className="font-medium text-gray-800">
                      {profile.major || 'No major specified'}
                    </p>

                    <p className="text-gray-500 mt-2 text-sm line-clamp-3">
                      {profile.bio || 'No bio added yet.'}
                    </p>

                  </div>

                  <Link
                    href={`/chat/${profile.id}`}
                    className="mt-6 block text-center bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-xl transition"
                  >
                    Message
                  </Link>

                </div>

              ))}

            </div>
          )}

        </div>
      </div>
    </div>
  )
}