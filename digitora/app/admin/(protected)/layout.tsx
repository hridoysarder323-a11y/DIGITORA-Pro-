import Link from "next/link";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";

async function logout() {
  "use server";
  const { supabase } = await requireAdmin();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

const links = ["Dashboard", "Pages", "Services", "Portfolio", "Blog", "Pricing", "Testimonials", "Inquiries", "Media", "SEO", "Settings"];

export const metadata = { robots: { index: false, follow: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <div className="admin">
      <aside>
        <strong style={{ color: "#fff" }}>DIGITORA Admin</strong>
        <nav style={{ marginTop: 16 }}>
          {links.map((l) => (
            <Link key={l} href={l === "Dashboard" ? "/admin" : `/admin/${l.toLowerCase()}`}>{l}</Link>
          ))}
        </nav>
        <form action={logout}><button className="btn ghost" style={{ color: "#fff", marginTop: 16 }}>Log out</button></form>
      </aside>
      <main>{children}</main>
    </div>
  );
}
