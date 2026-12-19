import { createClient } from '@supabase/supabase-js';

export const SUPABASE_URL = 'https://wfuqvpaywzhgervrophd.supabase.co';
export const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndmdXF2cGF5d3poZ2VydnJvcGhkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc2Njk1MTEsImV4cCI6MjExMzI0NTUxMX0.Y-wNyO7keq-W7WcGWPXZq5q8nuSt9uc9VKnYQN8ujw4';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
