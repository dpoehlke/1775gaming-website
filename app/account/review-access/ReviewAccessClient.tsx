"use client";

/**
 * Admin switch for review accounts. Sign in with a platform-admin 1775 account (session kept in
 * memory only), then call the platform functions review_access_status / review_access /
 * review_access_register. Every call is checked server-side (is_platform_admin).
 */
import { useState } from "react";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const PLATFORM_URL = "https://ksizqvecclwvevfzdjnb.supabase.co";
const PLATFORM_KEY = "sb_publishable_ZIBA2VcS1-RgkLMAgvDppA_So4_UJ9l";

type Row = {
  email: string;
  label: string;
  on: boolean;
  active_until: string | null;
  suspended_now: boolean;
  updated_at: string;
};

const input =
  "w-full px-4 py-3 bg-white/5 border border-white/15 text-white placeholder:text-silver/30 font-body text-sm focus:outline-none focus:border-scarlet/70";
const button = "px-4 py-2 font-semibold transition disabled:opacity-50";

function when(iso: string | null) {
  return iso ? new Date(iso).toLocaleString([], { dateStyle: "medium", timeStyle: "short" }) : "—";
}

export default function ReviewAccessClient() {
  const [sb, setSb] = useState<SupabaseClient | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rows, setRows] = useState<Row[]>([]);
  const [days, setDays] = useState(14);
  const [newEmail, setNewEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [note, setNote] = useState("");

  async function call(fn: string, args?: Record<string, unknown>, client = sb) {
    if (!client) return;
    setError("");
    setBusy(true);
    try {
      const { data, error: err } = await client.rpc(fn, args ?? {});
      if (err) {
        setError(err.message.includes("Forbidden") ? "This account isn't a 1775 platform admin." : err.message);
        return;
      }
      setRows((data as Row[]) ?? []);
    } finally {
      setBusy(false);
    }
  }

  async function signIn(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const client = createClient(PLATFORM_URL, PLATFORM_KEY, {
      auth: { persistSession: false, autoRefreshToken: true, detectSessionInUrl: false },
    });
    const { error: err } = await client.auth.signInWithPassword({ email: email.trim(), password });
    setPassword("");
    setBusy(false);
    if (err) {
      setError("Sign-in failed. Check the email and password.");
      return;
    }
    setSb(client);
    await call("review_access_status", undefined, client);
  }

  if (!sb) {
    return (
      <form onSubmit={signIn} className="space-y-3 max-w-md">
        <input className={input} type="email" placeholder="Admin email" value={email}
          onChange={(e) => setEmail(e.target.value)} autoComplete="username" required />
        <input className={input} type="password" placeholder="Password" value={password}
          onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required />
        <button className={`${button} bg-scarlet hover:bg-red-700`} disabled={busy}>
          {busy ? "Signing in…" : "Sign in"}
        </button>
        {error && <p className="text-scarlet">{error}</p>}
      </form>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3">
        <label className="text-silver text-sm" htmlFor="days">Turn on for</label>
        <input id="days" className={`${input} w-24`} type="number" min={1} max={90} value={days}
          onChange={(e) => setDays(Math.max(1, Math.min(90, Number(e.target.value) || 14)))} />
        <span className="text-silver text-sm">days (1–90), then it locks itself</span>
      </div>

      {rows.length === 0 && <p className="text-silver">No review accounts registered yet. Add one below.</p>}
      <div className="space-y-4">
        {rows.map((r) => (
          <div key={r.email} className="rounded-xl bg-charcoal border border-white/10 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-semibold">{r.email}</p>
                <p className="text-sm text-silver">{r.label}</p>
              </div>
              <span className={`text-sm font-semibold px-3 py-1 rounded-full ${r.on ? "bg-green-700/40 text-green-200" : "bg-white/10 text-silver"}`}>
                {r.on ? `ON until ${when(r.active_until)}` : r.suspended_now ? "OFF (locked)" : "OFF"}
              </span>
            </div>
            <div className="mt-4 flex gap-3">
              <button className={`${button} bg-green-700 hover:bg-green-600`} disabled={busy}
                onClick={() => call("review_access", { p_email: r.email, p_on: true, p_days: days })}>
                {r.on ? `Extend ${days} days` : `Turn on (${days} days)`}
              </button>
              <button className={`${button} bg-white/10 hover:bg-white/20`} disabled={busy || !r.on}
                onClick={() => call("review_access", { p_email: r.email, p_on: false })}>
                Turn off now
              </button>
            </div>
            <p className="mt-2 text-xs text-silver">Last changed {when(r.updated_at)}</p>
          </div>
        ))}
      </div>

      <form
        className="space-y-3 max-w-md"
        onSubmit={async (e) => {
          e.preventDefault();
          await call("review_access_register", { p_email: newEmail.trim(), p_label: "Google Play review" });
          setNote("Registered. It starts OFF; turn it on before you submit a build for review.");
          setNewEmail("");
        }}
      >
        <p className="text-sm text-silver">
          Add a review account. Create it first on the 1775 platform: at{" "}
          <a className="underline" href="/live-translate">1775gaming.com/live-translate</a> click any plan, choose
          &ldquo;Create account&rdquo; with a password from your password manager, confirm the email, then close checkout
          without paying. Then register it here:
        </p>
        <input className={input} type="email" placeholder="review account email" value={newEmail}
          onChange={(e) => setNewEmail(e.target.value)} required />
        <button className={`${button} bg-white/10 hover:bg-white/20`} disabled={busy}>Register</button>
      </form>

      {error && <p className="text-scarlet">{error}</p>}
      {note && !error && <p className="text-green-300 text-sm">{note}</p>}
      <button className="text-sm underline text-silver" onClick={() => { void sb.auth.signOut(); setSb(null); setRows([]); }}>
        Sign out
      </button>
    </div>
  );
}
