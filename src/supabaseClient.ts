import { createClient } from '@supabase/supabase-js'

// Remplacez par vos propres URL et clé Anon Supabase
const supabaseUrl = 'https://fzdjmqkxuyuujelpnljr.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ6ZGptcWt4dXl1dWplbHBubGpyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDU4NTQ2OTMsImV4cCI6MjA2MTQzMDY5M30.bQjEEm8WdtUGXVbYQ_nu8xh1vxEcaaEtItm2GZSWZfY'

// Créez et exportez le client Supabase
export const supabase = createClient(supabaseUrl, supabaseAnonKey)
