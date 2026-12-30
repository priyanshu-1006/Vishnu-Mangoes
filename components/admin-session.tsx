"use client";

import { LogIn, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";

export function AdminLogin() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const data = new FormData(event.currentTarget);
    setError("");
    setBusy(true);
    try {
      const response = await fetch("/api/admin/session", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: data.get("password") }),
      });
      if (!response.ok) {
        setError((await response.json()).error ?? "Couldn’t sign in.");
        return;
      }
      router.refresh();
    } catch {
      setError("Couldn’t connect. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return <form className="admin-login admin-panel" onSubmit={signIn}>
    <label htmlFor="owner-password">Admin password</label>
    <input id="owner-password" type="password" name="password" maxLength={512} autoComplete="current-password" required />
    {error && <p className="checkout-error" role="alert">{error}</p>}
    <button className="button button-primary" type="submit" disabled={busy}><LogIn size={18} aria-hidden="true" />{busy ? "Signing in…" : "Sign in"}</button>
  </form>;
}

export function AdminLogout() {
  const router = useRouter();
  const [error, setError] = useState("");

  async function signOut() {
    setError("");
    try {
      const response = await fetch("/api/admin/session", { method: "DELETE" });
      if (!response.ok) throw new Error();
      router.refresh();
    } catch {
      setError("Couldn’t sign out. Try again.");
    }
  }

  return <div><button className="button button-outline" type="button" onClick={signOut}><LogOut size={17} aria-hidden="true" /> Sign out</button>
    {error && <p className="checkout-error" role="alert">{error}</p>}</div>;
}
