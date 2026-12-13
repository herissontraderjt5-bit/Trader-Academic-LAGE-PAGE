import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL =
  import.meta.env.VITE_SUPABASE_URL || 'https://xtvlcdwlwsczrbiezuvz.supabase.co';
const SUPABASE_PUBLISHABLE_KEY =
  import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable__5mZDiGNnMxoqVGMBKlXNQ_4pF4x2Z5';

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
