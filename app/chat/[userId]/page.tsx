'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'
import { useParams } from 'next/navigation'
import Sidebar from '@/components/Sidebar'
import Navbar from '@/components/Navbar'

export default function PrivateChatPage() {
  const params = useParams()
  const userId = params.userId as string

  const [messages, setMessages] = useState<any[]>([])
  const [message, setMessage] = useState('')
  const [currentUserId, setCurrentUserId] = useState('')

  useEffect(() => {
    getUser()
  }, [])

  useEffect(() => {
    if (!currentUserId || !userId) return

    loadMessages()

    const channel = supabase
      .channel(`private-chat-${currentUserId}-${userId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'chat_messages',
        },
        (payload) => {
          const msg: any = payload.new

          const relevant =
            (msg.sender_id === currentUserId &&
              msg.receiver_id === userId) ||
            (msg.sender_id === userId &&
              msg.receiver_id === currentUserId)

          if (!relevant) return

          setMessages((prev) => {
            if (prev.find((m) => m.id === msg.id)) {
              return prev
            }

            return [...prev, msg]
          })
        }
      )

    channel.subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [currentUserId, userId])

  async function getUser() {
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (user) {
      setCurrentUserId(user.id)
    }
  }

  async function loadMessages() {
    const { data, error } = await supabase
      .from('chat_messages')
      .select('*')
      .or(
        `and(sender_id.eq.${currentUserId},receiver_id.eq.${userId}),and(sender_id.eq.${userId},receiver_id.eq.${currentUserId})`
      )
      .order('created_at', { ascending: true })

    if (error) {
      console.error(error)
      return
    }

    setMessages(data || [])
  }

  async function sendMessage() {
    if (!message.trim()) return

    const text = message

    setMessage('')

    const { error } = await supabase
      .from('chat_messages')
      .insert({
        sender_id: currentUserId,
        receiver_id: userId,
        message: text,
      })

    if (error) {
      console.error(error)
      setMessage(text)
    }
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <div className="p-8 flex flex-col h-[90vh]">

          <h1 className="text-3xl font-bold mb-6">
            Private Chat
          </h1>

          <div className="flex-1 bg-white rounded-xl shadow p-5 overflow-y-auto space-y-3">

            {messages.length === 0 && (
              <p className="text-gray-500 text-center">
                No messages yet.
              </p>
            )}

            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`max-w-md px-4 py-3 rounded-xl ${
                  msg.sender_id === currentUserId
                    ? 'bg-indigo-600 text-white ml-auto'
                    : 'bg-gray-200 text-black'
                }`}
              >
                {msg.message}
              </div>
            ))}

          </div>

          <div className="flex gap-3 mt-5">

            <input
              className="flex-1 border rounded-xl px-4 py-3"
              placeholder="Type your message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  sendMessage()
                }
              }}
            />

            <button
              onClick={sendMessage}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 rounded-xl"
            >
              Send
            </button>

          </div>

        </div>
      </div>
    </div>
  )
}