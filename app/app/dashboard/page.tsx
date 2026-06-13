// app/dashboard/page.tsx
'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { useRouter } from 'next/navigation'

export default function Dashboard() {
  const [user, setUser] = useState<any>(null)
  const [profiles, setProfiles] = useState<any[]>([])
  const router = useRouter()

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/')
      } else {
        setUser(user)
        fetchProfiles()
      }
    }
    getUser()
  }, [])

  const fetchProfiles = async () => {
    const { data } = await supabase.from('profiles').select('*')
    if (data) setProfiles(data)
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-indigo-600">Alumni Portal</h1>
            </div>
            <div className="flex items-center">
              <button onClick={handleLogout} className="text-sm text-gray-500 hover:text-gray-700">Sign Out</button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          
          {/* Welcome Card */}
          <div className="bg-white overflow-hidden shadow rounded-lg mb-6">
            <div className="p-5">
              <h3 className="text-lg font-medium text-gray-900">Welcome, {user?.email}</h3>
              <p className="mt-1 text-sm text-gray-500">Class of 2024 • Computer Science</p>
            </div>
          </div>

          {/* Alumni Directory */}
          <h2 className="text-xl font-bold text-gray-900 mb-4">Alumni Directory</h2>
          
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {/* Example Alumni Card 1 */}
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">JS</div>
                  <div className="ml-4">
                    <h3 className="text-sm font-medium text-gray-900">John Smith</h3>
                    <p className="text-xs text-gray-500">Class of 2020</p>
                  </div>
                </div>
                <p className="mt-4 text-sm text-gray-500">Software Engineer at Google</p>
              </div>
            </div>

            {/* Example Alumni Card 2 */}
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold">EW</div>
                  <div className="ml-4">
                    <h3 className="text-sm font-medium text-gray-900">Emily Wilson</h3>
                    <p className="text-xs text-gray-500">Class of 2021</p>
                  </div>
                </div>
                <p className="mt-4 text-sm text-gray-500">Data Analyst at Amazon</p>
              </div>
            </div>

            {/* Example Alumni Card 3 */}
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold">MJ</div>
                  <div className="ml-4">
                    <h3 className="text-sm font-medium text-gray-900">Michael Jordan</h3>
                    <p className="text-xs text-gray-500">Class of 2019</p>
                  </div>
                </div>
                <p className="mt-4 text-sm text-gray-500">Product Manager at Microsoft</p>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  )
}