import { supabase } from "@/integrations/supabase/client";

export const ADMIN_EMAIL = "admin@gradeexplorer.local";
export const ADMIN_PASSWORD = "Admin@123";

export async function adminSignIn() {
  // try sign in; if user doesn't exist, sign up.
  let res = await supabase.auth.signInWithPassword({
    email: ADMIN_EMAIL,
    password: ADMIN_PASSWORD,
  });
  if (res.error) {
    const up = await supabase.auth.signUp({
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD,
      options: { data: { display_name: "Admin" } },
    });
    if (up.error) return { error: up.error.message };
    if (!up.data.session) {
      // need to sign in again (in case email confirmation off & session not auto)
      res = await supabase.auth.signInWithPassword({
        email: ADMIN_EMAIL,
        password: ADMIN_PASSWORD,
      });
      if (res.error) return { error: res.error.message };
    }
  }
  return { ok: true };
}
