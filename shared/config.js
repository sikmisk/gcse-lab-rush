// =====================================================================
// GCSE Krillian: site settings
//
// This is the ONLY file you need to edit to turn on Supabase for
// online multiplayer (Hot Tube, Mitosis, Half-Life).
//
// 1. In Supabase, open your project, then Project Settings > API Keys
//    (or press the green "Connect" button at the top).
// 2. Copy the Project URL and the anon / publishable key.
// 3. Paste them between the quotes below and save (commit) the file.
//
// The anon / publishable key is meant to be public, so it is fine for it
// to be on GitHub. NEVER paste the "service_role" or "secret" key here.
//
// If you leave these empty, multiplayer still works: it falls back to
// free peer-to-peer connections (PeerJS), which work on most home Wi-Fi
// but are often blocked on school networks.
// =====================================================================
window.KRILLIAN_CONFIG = {
  supabaseUrl: "https://ogocwdkcyhmscbrkcvey.supabase.co",    // looks like "https://abcdefghijkl.supabase.co"
  supabaseAnonKey: "sb_publishable_MoktjcnvaCcIBSIW6VNO9A_WPghLNOW",  // a long string starting "eyJ..." or "sb_publishable_..."
};
