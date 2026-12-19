import { createClient } from '@supabase/supabase-js';

export const SUPABASE_URL = 'https://qxojtaqselrgitdmmora.supabase.co';
export const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF4b2p0YXFzZWxyZ2l0ZG1tb3JhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTI4NDk2OTcsImV4cCI6MjEwODQyNTY5N30.uXue9bIJhkIbPqLXhqpIpf2W_rdKUT9v-sce4E310oo';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
