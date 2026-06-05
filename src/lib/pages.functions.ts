import { createServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";

// Core internal helper to strictly verify admin status with Supabase
async function verifyAdminSession() {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) {
    throw new Error("Unauthorized: No active session found.");
  }

  // Query the user_roles table to see if this user actually has the admin role assigned
  const { data: hasRole, error } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", session.user.id)
    .eq("role", "admin")
    .maybeSingle();

  if (error || !hasRole) {
    throw new Error("Unauthorized: This account does not have administrator privileges.");
  }

  return session;
}

// 1. Check if user is an admin (Used by the frontend UI gate)
export const isAdmin = createServerFn("GET", async () => {
  try {
    await verifyAdminSession();
    return { isAdmin: true };
  } catch {
    return { isAdmin: false };
  }
});

// 2. Fallback check - Stripped of auto-promotion exploits
export const ensureAdminRole = createServerFn("POST", async () => {
  try {
    await verifyAdminSession();
    return { isAdmin: true };
  } catch {
    return { isAdmin: false };
  }
});

// 3. Secure List Pages Function
export const listPagesAdmin = createServerFn("GET", async () => {
  await verifyAdminSession();

  const { data, error } = await supabase
    .from("pages")
    .select(`*, files:page_files(*)`);
  
  if (error) throw error;
  return data || [];
});

// 4. Secure Upsert Page Function
export const upsertPage = createServerFn("POST", async (payload: { data: any }) => {
  await verifyAdminSession();

  const { data, error } = await supabase
    .from("pages")
    .upsert(payload.data)
    .select()
    .single();

  if (error) throw error;
  return data;
});

// 5. Secure Delete Page Function
export const deletePage = createServerFn("POST", async (payload: { data: { id: string } }) => {
  await verifyAdminSession();

  const { error } = await supabase
    .from("pages")
    .delete()
    .eq("id", payload.data.id);

  if (error) throw error;
  return { success: true };
});

// 6. Secure Register File Function
export const registerPageFile = createServerFn("POST", async (payload: { data: any }) => {
  await verifyAdminSession();

  const { data, error } = await supabase
    .from("page_files")
    .insert(payload.data)
    .select()
    .single();

  if (error) throw error;
  return data;
});

// 7. Secure Delete File Function
export const deletePageFile = createServerFn("POST", async (payload: { data: { id: string } }) => {
  await verifyAdminSession();

  const { error } = await supabase
    .from("page_files")
    .delete()
    .eq("id", payload.data.id);

  if (error) throw error;
  return { success: true };
});
