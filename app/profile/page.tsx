'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import Sidebar from '@/components/Sidebar'
import Navbar from '@/components/Navbar'

export default function ProfilePage() {
  const [loading, setLoading] = useState(true)
  const [userId, setUserId] = useState('')

  const [fullName, setFullName] = useState('')
  const [graduationYear, setGraduationYear] = useState('')
  const [major, setMajor] = useState('')
  const [bio, setBio] = useState('')
  const [avatarUrl, setAvatarUrl] = useState('')

  useEffect(() => {
    loadProfile()
  }, [])

  async function loadProfile() {
    const { data: authData } = await supabase.auth.getUser()

    if (!authData.user) {
      setLoading(false)
      return
    }

    setUserId(authData.user.id)

    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', authData.user.id)
      .single()

    if (!error && data) {
      setFullName(data.full_name || '')
      setGraduationYear(String(data.graduation_year || ''))
      setMajor(data.major || '')
      setBio(data.bio || '')
      setAvatarUrl(data.avatar_url || '')
    }

    setLoading(false)
  }

  async function saveProfile() {
    const { error } = await supabase
      .from('profiles')
      .update({
        full_name: fullName,
        graduation_year: Number(graduationYear),
        major,
        bio,
        avatar_url: avatarUrl,
      })
      .eq('id', userId)

    if (error) {
      alert(error.message)
      return
    }

    alert('Profile updated successfully!')
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        Loading...
      </div>
    )
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <div className="max-w-3xl mx-auto p-8">

          <div className="bg-white rounded-xl shadow-lg p-8">

            <h1 className="text-3xl font-bold text-indigo-600 mb-6">
              Edit Profile
            </h1>

            <div className="space-y-5">

              <div>
                <label className="block font-medium mb-1">
                  Full Name
                </label>

                <input
                  className="w-full border rounded-lg p-3"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>

              <div>
                <label className="block font-medium mb-1">
                  Graduation Year
                </label>

                <input
                  type="number"
                  className="w-full border rounded-lg p-3"
                  value={graduationYear}
                  onChange={(e) =>
                    setGraduationYear(e.target.value)
                  }
                />
              </div>

              <div>
                <label className="block font-medium mb-1">
                  Major
                </label>

                <input
                  className="w-full border rounded-lg p-3"
                  value={major}
                  onChange={(e) => setMajor(e.target.value)}
                />
              </div>

              <div>
                <label className="block font-medium mb-1">
                  Avatar URL
                </label>

                <input
                  className="w-full border rounded-lg p-3"
                  value={avatarUrl}
                  onChange={(e) =>
                    setAvatarUrl(e.target.value)
                  }
                />
              </div>

              {avatarUrl && (
                <img
                  src={avatarUrl}
                  alt="Avatar"
                  className="w-24 h-24 rounded-full border object-cover"
                />
              )}

              <div>
                <label className="block font-medium mb-1">
                  Bio
                </label>

                <textarea
                  className="w-full border rounded-lg p-3 h-32"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                />
              </div>

              <button
                onClick={saveProfile}
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg"
              >
                Save Profile
              </button>

            </div>

          </div>

        </div>
      </div>
    </div>
  )
}