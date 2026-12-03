"use client";

/**
 * Self-service deletion of a 1775 Gaming account.
 *
 * Flow: read the warning -> sign in with email + password (fresh, never stored) ->
 * tick both boxes, retype the account email and DELETE MY ACCOUNT -> the
 * account-delete Edge Function re-checks everything server-side, cancels any
 * Stripe subscription and deletes the account. Nothing is deleted until the
 * final button, and the server refuses a sign-in older than 15 minutes.
 */
import { useState } from "react";
import Link from "next/link";
import { createClient } from "@supabase/supabase-js";

const PLATFORM_URL = "https://ksizqvecclwvevfzdjnb.supabase.co";
const PLATFORM_KEY = "sb_publishable_ZIBA2VcS1-RgkLMAgvDppA_So4_UJ9l";
const FUNCTION_URL = `${PLATFORM_URL}/functions/v1/account-delete`;
const PHRASE = "DELETE MY ACCOUNT";

type Stage = "warning" | "signin" | "confirm" | "deleting" | "done";

const input =
  "w-full px-4 py-3 bg-white/5 border border-white/15 text-white placeholder:text-silver/30 font-body text-sm focus:outline-none focus:border-scarlet/70";

export default function DeleteAccountClient() {
  const [stage, setStage] = useState<Stage>("warning");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState<string | null>(null);
  const [accountEmail, setAccountEmail] = useState("");
  const [typedEmail, setTypedEmail] = useState("");
  const [typedPhrase, setTypedPhrase] = useState("");
  const [permanent, setPermanent] = useState(false);
  const [storeCanceled, setStoreCanceled] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function signIn(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const sb = createClient(PLATFORM_URL, PLATFORM_KEY, {
        auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
      });
      const { data, error: err } = await sb.auth.signInWithPassword({ email: email.trim(), password });
      if (err || !data.session) {
        setError(
          err?.message?.toLowerCase().includes("invalid")
            ? "That email and password don't match a 1775 Gaming account."
            : err?.message || "Sign-in failed. Try again."
        );
        return;
      }
      setToken(data.session.access_token);
      setAccountEmail(data.user?.email ?? email.trim());
      setPassword("");
      setStage("confirm");
    } finally {
      setBusy(false);
    }
  }

  const ready =
    permanent &&
    storeCanceled &&
    typedPhrase.trim() === PHRASE &&
    typedEmail.trim().toLowerCase() === accountEmail.toLowerCase();

  async function deleteAccount() {
    if (!ready || !token) return;
    setError("");
    setStage("deleting");
    try {
      const res = await fetch(FUNCTION_URL, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}`, apikey: PLATFORM_KEY, "Content-Type": "application/json" },
        body: JSON.stringify({
          confirm: typedPhrase.trim(),
          email: typedEmail.trim(),
          acknowledged_permanent: permanent,
          store_subscriptions_canceled: storeCanceled,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.deleted) {
        setToken(null);
        setStage("done");
        return;
      }
      if (data.code === "stale_sign_in" || data.code === "not_signed_in" || res.status === 401) {
        setToken(null);
        setStage("signin");
        setError(data.error || "Please sign in again.");
        return;
      }
      setError(data.error || "Something went wrong. Nothing was deleted. Please try again.");
      setStage("confirm");
    } catch {
      setError("We couldn't reach the server. Nothing was deleted. Check your connection and try again.");
      setStage("confirm");
    }
  }

  if (stage === "done") {
    return (
      <div className="border border-white/15 bg-charcoal p-8 space-y-3">
        <p className="font-heading text-3xl text-white">Your account has been deleted.</p>
        <p className="text-silver/75">
          Your 1775 Gaming account and the data linked to it are gone, and you&apos;ve been signed out. Apps on your
          devices will ask you to sign in again; you can uninstall them.
        </p>
        <Link href="/" className="inline-block text-gold underline underline-offset-4">
          Back to 1775 Gaming
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* ─── WARNING (always visible) ─── */}
      <div className="border-2 border-scarlet bg-scarlet/10 p-6 lg:p-8 space-y-4" role="alert">
        <p className="font-heading text-3xl lg:text-4xl text-scarlet tracking-wide">
          ⚠ WARNING: THIS IS PERMANENT
        </p>
        <p className="text-white font-semibold">
          Deleting your account cannot be undone and your account cannot be recovered. Not by you, and not by us,
          even if you contact support.
        </p>
        <ul className="list-disc list-inside space-y-1.5 text-silver/85">
          <li>You lose sign-in to every 1775 Gaming app and game that uses this account.</li>
          <li>
            Memberships, purchases, Live Translate minutes and Lifetime access are lost, with no refund for unused
            time or minutes.
          </li>
          <li>Live Translate recordings saved on your phone can never be opened again.</li>
          <li>Signing up again later with the same email creates a brand-new, empty account.</li>
        </ul>
      </div>

      {error && (
        <p className="border border-scarlet/50 bg-scarlet/10 px-4 py-3 text-sm text-white" role="alert">
          {error}
        </p>
      )}

      {stage === "warning" && (
        <div className="space-y-4">
          <p className="text-silver/75">
            To protect you, we ask you to sign in again before deleting. Nothing is deleted until the final red
            button.
          </p>
          <button
            type="button"
            onClick={() => setStage("signin")}
            className="px-6 py-3 border border-scarlet text-scarlet font-semibold text-sm uppercase tracking-widest hover:bg-scarlet/10"
          >
            I understand, continue
          </button>
        </div>
      )}

      {stage === "signin" && (
        <form onSubmit={signIn} className="space-y-4 max-w-md">
          <p className="font-heading text-2xl text-white">Step 1: Sign in to confirm it&apos;s you</p>
          <input
            type="email"
            required
            autoComplete="email"
            placeholder="Account email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={input}
          />
          <input
            type="password"
            required
            autoComplete="current-password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={input}
          />
          <button
            type="submit"
            disabled={busy}
            className="px-6 py-3 bg-white/10 border border-white/25 text-white font-semibold text-sm uppercase tracking-widest hover:bg-white/15 disabled:opacity-50"
          >
            {busy ? "Signing in…" : "Sign in"}
          </button>
          <p className="text-xs text-silver/55">
            Signed up with Google or Apple and never set a password? Set one first with{" "}
            <Link href="/account/reset-password" className="underline">
              Forgot password
            </Link>
            , then come back here. Can&apos;t sign in at all? Email{" "}
            <a className="underline" href="mailto:customer-service@1775gaming.com?subject=Delete%20my%201775%20Gaming%20account">
              customer-service@1775gaming.com
            </a>
            .
          </p>
        </form>
      )}

      {(stage === "confirm" || stage === "deleting") && (
        <div className="space-y-5 max-w-xl">
          <p className="font-heading text-2xl text-white">Step 2: Confirm permanent deletion</p>
          <p className="text-silver/75">
            Signed in as <span className="text-white font-semibold">{accountEmail}</span>.
          </p>

          <label className="flex items-start gap-3 text-sm text-silver/85">
            <input type="checkbox" className="mt-1 h-4 w-4 accent-red-600" checked={permanent} onChange={(e) => setPermanent(e.target.checked)} />
            <span>
              I understand my account will be <strong className="text-white">permanently deleted</strong> and{" "}
              <strong className="text-white">cannot be recovered</strong>.
            </span>
          </label>
          <label className="flex items-start gap-3 text-sm text-silver/85">
            <input type="checkbox" className="mt-1 h-4 w-4 accent-red-600" checked={storeCanceled} onChange={(e) => setStoreCanceled(e.target.checked)} />
            <span>
              I have canceled any subscription I bought through the <strong className="text-white">App Store</strong> or{" "}
              <strong className="text-white">Google Play</strong>{" "}(or I don&apos;t have one). Deleting my account does not
              cancel those, and I&apos;ll keep being charged if I don&apos;t. Web subscriptions are canceled for me.
            </span>
          </label>

          <div className="space-y-2">
            <label className="block text-sm text-silver/85">Type your account email</label>
            <input
              type="email"
              autoComplete="off"
              value={typedEmail}
              onChange={(e) => setTypedEmail(e.target.value)}
              placeholder={accountEmail}
              className={input}
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm text-silver/85">
              Type <span className="font-mono text-scarlet">{PHRASE}</span> to confirm
            </label>
            <input
              type="text"
              autoComplete="off"
              value={typedPhrase}
              onChange={(e) => setTypedPhrase(e.target.value)}
              className={input}
            />
          </div>

          <button
            type="button"
            onClick={deleteAccount}
            disabled={!ready || stage === "deleting"}
            className="w-full sm:w-auto px-8 py-4 bg-scarlet text-white font-bold text-sm uppercase tracking-widest hover:bg-red-700 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {stage === "deleting" ? "Deleting…" : "Permanently delete my account"}
          </button>
          <p className="text-xs text-silver/55">
            Changed your mind? Just close this page. Nothing has been deleted.
          </p>
        </div>
      )}
    </div>
  );
}
