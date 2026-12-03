"use server";
import { createClient } from "@/lib/supabase/server";

export type ContactState = { ok?: boolean; error?: string };

export async function submitInquiry(_: ContactState, form: FormData): Promise<ContactState> {
  if (form.get("website_hp")) return { ok: true }; // honeypot: silently drop bots

  const get = (k: string) => String(form.get(k) ?? "").trim();
  const full_name = get("full_name"), email = get("email"), message = get("message");
  if (full_name.length < 2) return { error: "Enter your full name." };
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return { error: "Enter a valid email address." };
  if (message.length < 10) return { error: "Write at least 10 characters." };

  const supabase = await createClient();
  const { error } = await supabase.from("contact_inquiries").insert({
    full_name, email, message,
    company: get("company") || null, country: get("country") || null,
    service_interest: get("service_interest") || null, budget: get("budget") || null,
  });
  if (error) return { error: "Could not send your message. Please try again." };
  return { ok: true };
}
