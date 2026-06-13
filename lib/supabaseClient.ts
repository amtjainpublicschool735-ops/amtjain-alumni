// lib/supabaseClient.ts
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://nvinreoixvabyufaftjk.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im52aW5yZW9peHZhYnl1ZmFmdGprIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODEzMDQxNDUsImV4cCI6MjA5Njg4MDE0NX0.kMohOpuYMXbMt5_xN0Kh2qledxcYo0d59XPIhxT1L_E'

export const supabase = createClient(supabaseUrl, supabaseKey)