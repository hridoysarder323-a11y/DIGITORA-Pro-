"use client";
import { useActionState } from "react";
import { submitInquiry, type ContactState } from "./actions";

export default function Contact() {
  const [state, action, pending] = useActionState<ContactState, FormData>(submitInquiry, {});
  return (
    <main className="wrap" style={{ padding: "64px 20px", maxWidth: 720 }}>
      <h1>Tell us about your project</h1>
      {state.ok ? (
        <p className="ok" role="status">Thank you. We have received your message and will reply soon.</p>
      ) : (
        <form action={action} style={{ display: "grid", gap: 16, marginTop: 24 }}>
          <input className="hp" name="website_hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <label>Full name<input name="full_name" required /></label>
          <label>Business email<input name="email" type="email" required /></label>
          <label>Company / website<input name="company" /></label>
          <label>Country<input name="country" /></label>
          <label>Service interested in<input name="service_interest" /></label>
          <label>Project budget (optional)<input name="budget" /></label>
          <label>Message<textarea name="message" rows={5} required /></label>
          {state.error && <p className="err" role="alert">{state.error}</p>}
          <button className="btn" disabled={pending}>{pending ? "Sending..." : "Send message"}</button>
        </form>
      )}
    </main>
  );
}
