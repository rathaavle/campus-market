// Provide stub Supabase env vars so supabase.ts doesn't throw at module-load
// time when running unit/property tests that don't need a real Supabase connection.
process.env.NEXT_PUBLIC_SUPABASE_URL = "https://test.supabase.co";
process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = "test-anon-key";
