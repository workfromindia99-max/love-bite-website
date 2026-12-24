// LOVE BITE - Supabase Connection
(() => {
  const SUPABASE_URL = "https://fjkwcruwogyhtesnteah.supabase.com";
  const SUPABASE_KEY = "sb_publishable_ByKiZwCPfWh8SbK354fiQg_6hklf9be";

  if (!window.supabase?.createClient) {
    console.error("Supabase library not loaded");
    return;
  }

  window.LOVE_BITE_SUPABASE = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
  );

  console.log("LOVE BITE Supabase connected");
})();
