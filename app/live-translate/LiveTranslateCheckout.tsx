"use client";

/**
 * Plan cards + Stripe Checkout for 1775 Live Translate.
 * Sign-in uses the shared 1775 account SDK (same account as the Android app), then the
 * Supabase function `stripe-checkout` creates a Checkout Session for that account.
 * Fulfilment happens server-side in `stripe-webhook`; this page never grants anything.
 */
import { useEffect, useState } from "react";

const FUNCTIONS = "https://ksizqvecclwvevfzdjnb.supabase.co/functions/v1";
const PUBLISHABLE_KEY = "sb_publishable_ZIBA2VcS1-RgkLMAgvDppA_So4_UJ9l";
const SDK = "/sdk/v1/1775-account.js";

type Product = "pro" | "lifetime" | "topup";

const PLANS: { id: Product; name: string; price: string; per: string; points: string[]; highlight?: boolean }[] = [
  {
    id: "pro", name: "Pro", price: "$12.99", per: "/ month", highlight: true,
    points: ["Conversation (split-ear) mode", "Watch control", "240 cloud minutes every month", "Cancel anytime"],
  },
  {
    id: "lifetime", name: "Lifetime", price: "$129.99", per: "one time",
    points: ["Every paid feature, forever", "30 cloud minutes every month", "Add minutes any time"],
  },
  {
    id: "topup", name: "120 minutes", price: "$7.99", per: "top-up",
    points: ["For any plan, including the free trial", "Used after your monthly minutes", "Never expire"],
  },
];

type Account1775 = {
  gate: (opts: { game: string; name: string; version: string }) => Promise<unknown>;
  client: { auth: { getSession: () => Promise<{ data: { session: { access_token: string } | null } }> } } | null;
};

declare global {
  interface Window { Account1775?: Account1775 }
}

function loadSdk(): Promise<Account1775> {
  if (window.Account1775) return Promise.resolve(window.Account1775);
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = SDK;
    s.async = true;
    s.onload = () => (window.Account1775 ? resolve(window.Account1775) : reject(new Error("Sign-in didn't load.")));
    s.onerror = () => reject(new Error("Sign-in didn't load. Check your connection."));
    document.head.appendChild(s);
  });
}

async function accessToken(): Promise<string> {
  const sdk = await loadSdk();
  await sdk.gate({ game: "live-translate", name: "1775 Live Translate", version: "web" });
  const res = await sdk.client?.auth.getSession();
  const token = res?.data.session?.access_token;
  if (!token) throw new Error("Please sign in to your 1775 Gaming account.");
  return token;
}

async function callCheckout(body: Record<string, string>): Promise<string> {
  const token = await accessToken();
  const r = await fetch(`${FUNCTIONS}/stripe-checkout`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}`, apikey: PUBLISHABLE_KEY },
    body: JSON.stringify(body),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.url) throw new Error(j.error || `Checkout failed (HTTP ${r.status}).`);
  return j.url as string;
}

export default function LiveTranslateCheckout() {
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [canceled, setCanceled] = useState(false);

  useEffect(() => {
    setCanceled(new URLSearchParams(window.location.search).get("canceled") === "1");
  }, []);

  async function go(body: Record<string, string>, key: string) {
    setError("");
    setBusy(key);
    try {
      window.location.assign(await callCheckout(body));
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
      setBusy(null);
    }
  }

  return (
    <div className="mt-6">
      {canceled && (
        <p className="mb-4 rounded-lg border border-gold/40 bg-gold/10 p-3 text-sm">
          Checkout canceled. You weren&apos;t charged.
        </p>
      )}
      <div className="grid gap-4 md:grid-cols-3">
        {PLANS.map((p) => (
          <div
            key={p.id}
            className={`rounded-xl p-6 border flex flex-col ${p.highlight ? "border-scarlet bg-charcoal" : "border-white/10 bg-charcoal"}`}
          >
            <h3 className="font-heading text-3xl tracking-wide">{p.name}</h3>
            <p className="mt-2">
              <span className="text-4xl font-bold">{p.price}</span> <span className="text-silver">{p.per}</span>
            </p>
            <ul className="mt-4 space-y-2 text-silver flex-1">
              {p.points.map((x) => <li key={x}>✓ {x}</li>)}
            </ul>
            <button
              type="button"
              disabled={busy !== null}
              onClick={() => go({ product: p.id }, p.id)}
              className={`mt-6 rounded-lg px-4 py-3 font-semibold transition disabled:opacity-50 ${p.highlight ? "bg-scarlet hover:bg-red-700" : "bg-white/10 hover:bg-white/20"}`}
            >
              {busy === p.id ? "Opening checkout…" : p.id === "topup" ? "Buy minutes" : `Get ${p.name}`}
            </button>
          </div>
        ))}
      </div>
      {error && <p className="mt-4 text-scarlet">{error}</p>}
      <p className="mt-4 text-sm text-silver">
        Subscribed on the web?{" "}
        <button type="button" className="underline" disabled={busy !== null} onClick={() => go({ action: "portal" }, "portal")}>
          Manage or cancel your subscription
        </button>
        . Subscribed in the app? Manage it in Google Play › Subscriptions.
      </p>
    </div>
  );
}
