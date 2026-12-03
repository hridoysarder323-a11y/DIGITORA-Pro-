import { requireAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function Dashboard() {
  const { supabase } = await requireAdmin();
  const count = async (table: string, col?: string, val?: string | boolean) => {
    let q = supabase.from(table).select("*", { count: "exact", head: true });
    if (col) q = q.eq(col, val as string);
    return (await q).count ?? 0;
  };
  const [projects, services, posts, inquiries] = await Promise.all([
    count("portfolio_projects", "status", "published"),
    count("services"),
    count("blog_posts"),
    count("contact_inquiries", "status", "new"),
  ]);
  const { data: recent } = await supabase.from("contact_inquiries")
    .select("id,full_name,service_interest,status,created_at").order("created_at", { ascending: false }).limit(5);

  const stats = [["Published projects", projects], ["Services", services], ["Blog posts", posts], ["New inquiries", inquiries]];
  return (
    <>
      <h1>Dashboard</h1>
      <div className="grid" style={{ margin: "24px 0" }}>
        {stats.map(([label, n]) => (
          <div className="card" key={label as string}><div className="stat">{n}</div><p>{label}</p></div>
        ))}
      </div>
      <h2 style={{ fontSize: "1.2rem" }}>Recent inquiries</h2>
      {recent?.length ? (
        <ul>{recent.map((r) => <li key={r.id}>{r.full_name} ({r.status}) {r.service_interest ? `– ${r.service_interest}` : ""}</li>)}</ul>
      ) : <p>No inquiries yet.</p>}
    </>
  );
}
