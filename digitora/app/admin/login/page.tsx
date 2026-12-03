"use client";
import { useActionState } from "react";
import { login } from "./actions";

export default function AdminLogin() {
  const [state, action, pending] = useActionState(login, {} as { error?: string });
  return (
    <main className="wrap" style={{ maxWidth: 400, padding: "96px 20px" }}>
      <h1>Admin sign in</h1>
      <form action={action} style={{ display: "grid", gap: 16, marginTop: 24 }}>
        <label>Email<input name="email" type="email" required autoComplete="email" /></label>
        <label>Password<input name="password" type="password" required autoComplete="current-password" /></label>
        {state.error && <p className="err" role="alert">{state.error}</p>}
        <button className="btn" disabled={pending}>{pending ? "Signing in..." : "Sign in"}</button>
      </form>
    </main>
  );
}
