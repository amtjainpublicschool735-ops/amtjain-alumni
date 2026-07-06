'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import Sidebar from '@/components/Sidebar'
import Navbar from '@/components/Navbar'

export default function DashboardPage() {
  const [alumniCount, setAlumniCount] = useState(0)
  const [eventCount, setEventCount] = useState(0)
  const [announcementCount, setAnnouncementCount] = useState(0)

  const [announcements, setAnnouncements] = useState<any[]>([])
  const [events, setEvents] = useState<any[]>([])

  useEffect(() => {
    loadDashboard()
  }, [])

  async function loadDashboard() {
    const { count: alumni } = await supabase
      .from('profiles')
      .select('*', { count: 'exact', head: true })

    const { count: eventsCount } = await supabase
      .from('events')
      .select('*', { count: 'exact', head: true })

    const { count: announcementsCount } = await supabase
      .from('announcements')
      .select('*', { count: 'exact', head: true })

    setAlumniCount(alumni || 0)
    setEventCount(eventsCount || 0)
    setAnnouncementCount(announcementsCount || 0)

    const { data: latestAnnouncements } = await supabase
      .from('announcements')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(5)

    if (latestAnnouncements) {
      setAnnouncements(latestAnnouncements)
    }

    const { data: upcomingEvents } = await supabase
      .from('events')
      .select('*')
      .order('event_date', { ascending: true })
      .limit(5)

    if (upcomingEvents) {
      setEvents(upcomingEvents)
    }
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <div className="p-8">

          <h1 className="text-3xl font-bold mb-8">
            Alumni Dashboard
          </h1>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

            <div className="bg-white rounded-xl shadow p-6">
              <h2 className="text-4xl font-bold text-indigo-600">
                {alumniCount}
              </h2>
              <p className="text-gray-600 mt-2">
                Total Alumni
              </p>
            </div>

            <div className="bg-white rounded-xl shadow p-6">
              <h2 className="text-4xl font-bold text-green-600">
                {eventCount}
              </h2>
              <p className="text-gray-600 mt-2">
                Events
              </p>
            </div>

            <div className="bg-white rounded-xl shadow p-6">
              <h2 className="text-4xl font-bold text-orange-600">
                {announcementCount}
              </h2>
              <p className="text-gray-600 mt-2">
                Announcements
              </p>
            </div>

          </div>

          <div className="grid lg:grid-cols-2 gap-8">

            {/* Announcements */}
            <div className="bg-white rounded-xl shadow p-6">

              <h2 className="text-2xl font-bold mb-4">
                Recent Announcements
              </h2>

              <div className="space-y-4">
                {announcements.map((announcement) => (
                  <div
                    key={announcement.id}
                    className="border-b pb-3"
                  >
                    <h3 className="font-semibold">
                      {announcement.title}
                    </h3>

                    <p className="text-gray-600 text-sm">
                      {announcement.content}
                    </p>
                  </div>
                ))}
              </div>

            </div>

            {/* Events */}
            <div className="bg-white rounded-xl shadow p-6">

              <h2 className="text-2xl font-bold mb-4">
                Upcoming Events
              </h2>

              <div className="space-y-4">
                {events.map((event) => (
                  <div
                    key={event.id}
                    className="border-b pb-3"
                  >
                    <h3 className="font-semibold">
                      {event.title}
                    </h3>

                    <p className="text-indigo-600 text-sm">
                      {event.event_date}
                    </p>

                    <p className="text-gray-600 text-sm">
                      {event.location}
                    </p>
                  </div>
                ))}
              </div>

            </div>

          </div>

        </div>
      </div>
    </div>
  )
}