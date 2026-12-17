import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { isAdminEmail } from "@/lib/admin";

/**
 * Garde d'accès admin pour les Server Components. À appeler EN PREMIER dans
 * chaque `page.tsx` sous /admin, avant toute lecture en service role.
 *
 * Le layout seul ne suffit pas : lors d'une navigation client, Next peut
 * rendre une page sans ré-exécuter son layout. Une page qui lit la base en
 * service role sans vérifier elle-même l'accès serait donc exposée à tout
 * utilisateur connecté.
 */
export async function requireAdmin(returnTo = "/admin") {
  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect(`/login?redirect=${encodeURIComponent(returnTo)}`);
  }
  if (!isAdminEmail(user.email)) {
    redirect("/");
  }
  return user;
}
