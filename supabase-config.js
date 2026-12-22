// supabase-config.js - Shared config for all pages
const SUPABASE_URL = 'https://rtmvynyboetb1ddx1hnf.supabase.co';
const SUPABASE_KEY = 'sb_publishable_tBdvT6Tu7vI3qeAQ74Qctw_5GLyJ0Y_';

// Use window.supabase to avoid "Unexpected identifier" error
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
