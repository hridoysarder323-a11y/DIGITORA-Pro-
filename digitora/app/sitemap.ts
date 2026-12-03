import type { MetadataRoute } from "next";
import { createClient } from "@/lib/supabase/server";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const supabase = await createClient();
  const [{ data: s }, { data: b }] = await Promise.all([
    supabase.from("services").select("slug,updated_at").eq("is_published", true),
    supabase.from("blog_posts").select("slug,updated_at").eq("status", "published"),
  ]);
  return [
    { url: base }, { url: `${base}/contact` },
    ...(s ?? []).map((x) => ({ url: `${base}/services/${x.slug}`, lastModified: x.updated_at })),
    ...(b ?? []).map((x) => ({ url: `${base}/blog/${x.slug}`, lastModified: x.updated_at })),
  ];
}
