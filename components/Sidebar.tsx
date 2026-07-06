'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

export default function Sidebar() {
  const pathname = usePathname()

  const [role, setRole] = useState('alumni')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadUser()
  }, [])

  async function loadUser() {
    const { data: auth } = await supabase.auth.getUser()

    if (!auth.user) {
      setLoading(false)
      return
    }

    const { data } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', auth.user.id)
      .single()

    if (data) {
      setRole(data.role)
    }

    setLoading(false)
  }

  const links = [
    {
      name: 'Dashboard',
      href: '/dashboard',
    },
    {
      name: 'Profile',
      href: '/profile',
    },
    {
      name: 'Directory',
      href: '/directory',
    },
    {
      name: 'Announcements',
      href: '/announcements',
    },
    {
      name: 'Events',
      href: '/events',
    },
    {
      name: 'Inbox',
      href: '/chat',
    },
  ]

  return (
    <aside className="w-72 min-h-screen bg-white border-r shadow-sm">

      <div className="p-6 border-b">

        <div className="flex items-center gap-3">

          <img
            src="/logo.png"
            alt="School Logo"
            className="w-14 h-14 rounded-full object-cover"
          />

          <div>
            <h1 className="font-bold text-lg text-indigo-600">
              Alumni Portal
            </h1>

            <p className="text-sm text-gray-500">
              A.M.T. Jain Public School
            </p>
          </div>

        </div>

      </div>

      <nav className="p-4 space-y-2">

        {links.map((link) => (

          <Link
            key={link.href}
            href={link.href}
            className={`block rounded-lg px-4 py-3 transition font-medium

            ${
              pathname === link.href
                ? 'bg-indigo-600 text-white'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            {link.name}
          </Link>

        ))}

        {!loading && role === 'admin' && (

          <Link
            href="/admin"
            className={`block rounded-lg px-4 py-3 transition font-medium

            ${
              pathname === '/admin'
                ? 'bg-red-600 text-white'
                : 'text-red-600 hover:bg-red-50'
            }`}
          >
            Admin Panel
          </Link>

        )}

      </nav>

    </aside>
  )
}