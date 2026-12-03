import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

/** Server-side gate: user must be signed in AND hold the 'admin' role. */
export async function requireAdmin() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const { data: role } = await supabase
    .from("user_roles").select("role")
    .eq("user_id", user.id).eq("role", "admin").maybeSingle();

  if (!role) {
    await supabase.auth.signOut();
    redirect("/admin/login?error=unauthorized");
  }
  return { supabase, user };
}
