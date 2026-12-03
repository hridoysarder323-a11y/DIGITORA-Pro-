import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export const revalidate = 60;

export default async function Home() {
  const supabase = await createClient();
  const [{ data: services }, { data: packages }, { data: testimonials }, { data: settings }] = await Promise.all([
    supabase.from("services").select("slug,title,short_description").eq("is_published", true).order("sort_order"),
    supabase.from("pricing_packages").select("*").eq("is_visible", true).order("sort_order"),
    supabase.from("testimonials").select("*").eq("is_published", true).order("sort_order"),
    supabase.from("site_settings").select("key,value").in("key", ["general", "footer"]),
  ]);
  const general = settings?.find((s) => s.key === "general")?.value ?? {};
  const footer = settings?.find((s) => s.key === "footer")?.value ?? {};

  return (
    <>
      <header className="site"><div className="wrap">
        <strong>{general.site_name ?? "DIGITORA"}</strong>
        <nav style={{ display: "flex", gap: 20 }}>
          <a href="#services">Services</a><a href="#pricing">Pricing</a><Link href="/contact">Contact</Link>
        </nav>
      </div></header>

      <div className="hero"><div className="wrap" style={{ padding: "80px 20px" }}>
        <h1 style={{ fontSize: "clamp(2.2rem,5vw,3.8rem)" }}>Grow Your Business. Dominate the Digital World.</h1>
        <p>From SEO and social media marketing to online reputation management, DIGITORA helps businesses build a powerful digital presence and achieve measurable growth.</p>
        <p style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Link className="btn" href="/contact">Get a Free Consultation</Link>
          <a className="btn ghost" style={{ color: "#fff", borderColor: "#3A4770" }} href="#services">Explore Our Services</a>
        </p>
      </div></div>

      <section id="services"><div className="wrap">
        <h2>Services</h2>
        {services?.length ? (
          <div className="grid" style={{ marginTop: 28 }}>
            {services.map((s) => (
              <article className="card" key={s.slug}>
                <h3>{s.title}</h3><p>{s.short_description}</p>
                <p><Link href={`/services/${s.slug}`}>Learn more</Link></p>
              </article>
            ))}
          </div>
        ) : <p>No services published yet. Add them in the admin panel.</p>}
      </div></section>

      {!!testimonials?.length && (
        <section><div className="wrap">
          <h2>Testimonials</h2>
          <div className="grid" style={{ marginTop: 28 }}>
            {testimonials.map((t) => (
              <figure className="card" key={t.id} style={{ margin: 0 }}>
                <blockquote style={{ margin: 0 }}>{t.quote}</blockquote>
                <figcaption><strong>{t.client_name}</strong>{t.designation ? `, ${t.designation}` : ""}</figcaption>
              </figure>
            ))}
          </div>
        </div></section>
      )}

      <section id="pricing"><div className="wrap">
        <h2>Pricing</h2>
        {packages?.length ? (
          <div className="grid" style={{ marginTop: 28 }}>
            {packages.map((p) => (
              <article className="card" key={p.id} style={p.is_popular ? { borderColor: "var(--blue)", borderWidth: 2 } : undefined}>
                <h3>{p.name}</h3>
                <p className="stat">{p.price != null ? `${p.currency} ${p.price}` : "Custom"}<small style={{ fontSize: ".9rem" }}> / {p.billing_period}</small></p>
                <p>{p.description}</p>
                <ul>{(p.features as string[]).map((f) => <li key={f}>{f}</li>)}</ul>
                <Link className="btn" href={p.cta_url ?? "/contact"}>{p.cta_label}</Link>
              </article>
            ))}
          </div>
        ) : <p>No packages published yet.</p>}
      </div></section>

      <footer style={{ background: "var(--navy)", color: "#B6C2DA", padding: 24 }}>
        <div className="wrap">{footer.copyright ?? "© DIGITORA. All rights reserved."}</div>
      </footer>
    </>
  );
}
