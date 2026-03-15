import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/types/supabase";

// Server client — use in Server Components and Route Handlers only
export function createServerClient() {
  return createClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
