'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Sidebar from '@/components/Sidebar'
import Navbar from '@/components/Navbar'
import { supabase } from '@/lib/supabaseClient'

export default function AdminPage() {
  const router = useRouter()

  const [loading, setLoading] = useState(true)

  // Announcement States
  const [announcements, setAnnouncements] = useState<any[]>([])
  const [announcementTitle, setAnnouncementTitle] = useState('')
  const [announcementContent, setAnnouncementContent] = useState('')
  const [editingAnnouncement, setEditingAnnouncement] = useState<any>(null)

  // Event States
  const [events, setEvents] = useState<any[]>([])
  const [eventTitle, setEventTitle] = useState('')
  const [eventDescription, setEventDescription] = useState('')
  const [eventDate, setEventDate] = useState('')
  const [location, setLocation] = useState('')
  const [editingEvent, setEditingEvent] = useState<any>(null)

  useEffect(() => {
    checkAdmin()
  }, [])

  async function checkAdmin() {
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      router.push('/')
      return
    }

    const { data } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single()

    if (!data || data.role !== 'admin') {
      router.push('/dashboard')
      return
    }

    await loadAnnouncements()
    await loadEvents()

    setLoading(false)
  }

  async function loadAnnouncements() {
    const { data } = await supabase
      .from('announcements')
      .select('*')
      .order('created_at', { ascending: false })

    setAnnouncements(data || [])
  }

  async function loadEvents() {
    const { data } = await supabase
      .from('events')
      .select('*')
      .order('event_date', { ascending: true })

    setEvents(data || [])
  }

  async function createAnnouncement() {
    const {
      data: { user },
    } = await supabase.auth.getUser()

    const { error } = await supabase
      .from('announcements')
      .insert({
        title: announcementTitle,
        content: announcementContent,
        created_by: user?.id,
      })

    if (error) {
      alert(error.message)
      return
    }

    setAnnouncementTitle('')
    setAnnouncementContent('')

    loadAnnouncements()
  }

  async function updateAnnouncement() {
    if (!editingAnnouncement) return

    const { error } = await supabase
      .from('announcements')
      .update({
        title: announcementTitle,
        content: announcementContent,
      })
      .eq('id', editingAnnouncement.id)

    if (error) {
      alert(error.message)
      return
    }

    setEditingAnnouncement(null)
    setAnnouncementTitle('')
    setAnnouncementContent('')

    loadAnnouncements()
  }

  async function deleteAnnouncement(id: string) {
    if (!confirm('Delete this announcement?')) return

    await supabase
      .from('announcements')
      .delete()
      .eq('id', id)

    loadAnnouncements()
  }

  async function createEvent() {
    const { error } = await supabase
      .from('events')
      .insert({
        title: eventTitle,
        description: eventDescription,
        event_date: eventDate,
        location,
      })

    if (error) {
      alert(error.message)
      return
    }

    setEventTitle('')
    setEventDescription('')
    setEventDate('')
    setLocation('')

    loadEvents()
  }

  async function updateEvent() {
    if (!editingEvent) return

    const { error } = await supabase
      .from('events')
      .update({
        title: eventTitle,
        description: eventDescription,
        event_date: eventDate,
        location,
      })
      .eq('id', editingEvent.id)

    if (error) {
      alert(error.message)
      return
    }

    setEditingEvent(null)

    setEventTitle('')
    setEventDescription('')
    setEventDate('')
    setLocation('')

    loadEvents()
  }

  async function deleteEvent(id: string) {
    if (!confirm('Delete this event?')) return

    await supabase
      .from('events')
      .delete()
      .eq('id', id)

    loadEvents()
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        Loading...
      </div>
    )
  }

  return (
    <>
<div className="flex min-h-screen bg-gray-100">

    <Sidebar />

    <div className="flex-1">

        <Navbar />

        <div className="p-8 space-y-10">

            {/* Announcement Section */}

            <div className="bg-white rounded-2xl shadow p-6">

                <h2 className="text-2xl font-bold mb-5">
                    {editingAnnouncement
                        ? 'Edit Announcement'
                        : 'Create Announcement'}
                </h2>

                <input
                    className="w-full border rounded-lg p-3 mb-4"
                    placeholder="Announcement Title"
                    value={announcementTitle}
                    onChange={(e) =>
                        setAnnouncementTitle(e.target.value)
                    }
                />

                <textarea
                    className="w-full border rounded-lg p-3 mb-4"
                    rows={5}
                    placeholder="Announcement Content"
                    value={announcementContent}
                    onChange={(e) =>
                        setAnnouncementContent(e.target.value)
                    }
                />

                <button
                    onClick={
                        editingAnnouncement
                            ? updateAnnouncement
                            : createAnnouncement
                    }
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg"
                >
                    {editingAnnouncement
                        ? 'Update Announcement'
                        : 'Publish Announcement'}
                </button>

            </div>

            {/* Announcement List */}

            <div>

                <h2 className="text-2xl font-bold mb-5">
                    Announcements
                </h2>

                <div className="space-y-4">

                    {announcements.map((announcement) => (

                        <div
                            key={announcement.id}
                            className="bg-white rounded-xl shadow p-5"
                        >

                            <h3 className="font-bold text-xl">
                                {announcement.title}
                            </h3>

                            <p className="mt-3 text-gray-600">
                                {announcement.content}
                            </p>

                            <div className="flex gap-3 mt-5">

                                <button
                                    onClick={() => {

                                        setEditingAnnouncement(
                                            announcement
                                        )

                                        setAnnouncementTitle(
                                            announcement.title
                                        )

                                        setAnnouncementContent(
                                            announcement.content
                                        )
                                    }}
                                    className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() =>
                                        deleteAnnouncement(
                                            announcement.id
                                        )
                                    }
                                    className="bg-red-600 text-white px-4 py-2 rounded-lg"
                                >
                                    Delete
                                </button>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

            {/* Event Form */}

            <div className="bg-white rounded-2xl shadow p-6">

                <h2 className="text-2xl font-bold mb-5">

                    {editingEvent
                        ? 'Edit Event'
                        : 'Create Event'}

                </h2>

                <input
                    className="w-full border rounded-lg p-3 mb-4"
                    placeholder="Event Title"
                    value={eventTitle}
                    onChange={(e) =>
                        setEventTitle(e.target.value)
                    }
                />

                <input
                    type="date"
                    className="w-full border rounded-lg p-3 mb-4"
                    value={eventDate}
                    onChange={(e) =>
                        setEventDate(e.target.value)
                    }
                />

                <input
                    className="w-full border rounded-lg p-3 mb-4"
                    placeholder="Location"
                    value={location}
                    onChange={(e) =>
                        setLocation(e.target.value)
                    }
                />

                <textarea
                    className="w-full border rounded-lg p-3 mb-4"
                    rows={5}
                    placeholder="Description"
                    value={eventDescription}
                    onChange={(e) =>
                        setEventDescription(e.target.value)
                    }
                />

                <button
                    onClick={
                        editingEvent
                            ? updateEvent
                            : createEvent
                    }
                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg"
                >
                    {editingEvent
                        ? 'Update Event'
                        : 'Create Event'}
                </button>

            </div>

            {/* Event List */}

            <div>

                <h2 className="text-2xl font-bold mb-5">
                    Events
                </h2>

                <div className="space-y-4">

                    {events.map((event) => (

                        <div
                            key={event.id}
                            className="bg-white rounded-xl shadow p-5"
                        >

                            <h3 className="font-bold text-xl">
                                {event.title}
                            </h3>

                            <p className="text-gray-500 mt-2">
                                📅 {event.event_date}
                            </p>

                            <p className="text-gray-500">
                                📍 {event.location}
                            </p>

                            <p className="mt-3">
                                {event.description}
                            </p>

                            <div className="flex gap-3 mt-5">

                                <button
                                    onClick={() => {

                                        setEditingEvent(event)

                                        setEventTitle(event.title)

                                        setEventDescription(
                                            event.description
                                        )

                                        setEventDate(
                                            event.event_date
                                        )

                                        setLocation(event.location)

                                    }}
                                    className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() =>
                                        deleteEvent(event.id)
                                    }
                                    className="bg-red-600 text-white px-4 py-2 rounded-lg"
                                >
                                    Delete
                                </button>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </div>

    </div>

</div>
</>
)
}