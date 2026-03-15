import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/types/supabase";

// Browser client — safe to use in Client Components
export function createBrowserClient() {
  return createClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
