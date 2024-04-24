
import { createClient } from '@supabase/supabase-js';

//const supabaseUrl = `${process.env.SUPABASE_URL}` as string;
const supabaseUrl = 'https://qsyevgkpdfujmkiecfxe.supabase.co'
//const supabaseAnonKey = `${process.env.SUPABASE_ANON_KEY}`
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFzeWV2Z2twZGZ1am1raWVjZnhlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MTM0MDg5MDYsImV4cCI6MjAyODk4NDkwNn0.XT9RmSqHyXjpnIhFEbcmOPRf5DhqEQqeGC2vfYWLQks'

const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default supabase;