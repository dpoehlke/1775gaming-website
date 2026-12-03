import type { Metadata } from "next";
import LiveTranslateCheckout from "./LiveTranslateCheckout";

export const metadata: Metadata = {
  title: "1775 Live Translate — plans & pricing",
  description:
    "Live speech translation straight into your earbuds or Bluetooth hearing aids. Conversation mode, watch control and cloud translation minutes.",
};

const FEATURES = [
  { title: "Listen mode", body: "Everything around you, translated into your language, in your earbuds or hearing aids. Free trial included." },
  { title: "Conversation mode", body: "Share one pair of earbuds: you hear them in your language in the left ear, they hear you in theirs in the right." },
  { title: "Watch control", body: "Start, stop and read captions on your Wear OS watch. Keep the phone in your pocket." },
  { title: "Works with the screen off", body: "Keeps translating in the background, with a Stop button in your notifications." },
];

export default function LiveTranslatePage() {
  return (
    <div className="min-h-[70vh] bg-marine-black text-white px-4 pt-16 pb-20 font-body">
      <div className="mx-auto w-full max-w-5xl">
        <p className="text-gold uppercase tracking-widest text-sm">1775 Gaming · Android + Wear OS</p>
        <h1 className="font-heading text-5xl md:text-6xl mt-2">1775 Live Translate</h1>
        <p className="mt-4 text-lg text-silver max-w-2xl">
          Hear any language in your own, live, straight into your earbuds or Bluetooth hearing aids.
        </p>

        <div className="grid gap-4 sm:grid-cols-2 mt-10">
          {FEATURES.map((f) => (
            <div key={f.title} className="rounded-xl bg-charcoal p-5 border border-white/10">
              <h2 className="font-heading text-2xl tracking-wide">{f.title}</h2>
              <p className="mt-2 text-silver">{f.body}</p>
            </div>
          ))}
        </div>

        <h2 className="font-heading text-4xl mt-14">Plans</h2>
        <p className="text-silver mt-2">
          Buy here or in the app. It&apos;s the same 1775 Gaming account either way, so a plan bought on the web works in
          the Android app as soon as you sign in.
        </p>
        <LiveTranslateCheckout />

        <p className="text-xs text-silver/70 mt-10 max-w-3xl">
          Cloud minutes are counted only while translation is running, rounded up to the minute. Monthly minutes reset on
          the 1st and don&apos;t roll over; top-up minutes never expire. Pro renews monthly until you cancel. Translation is
          machine-generated and can be wrong: don&apos;t rely on it for medical, legal or emergency decisions. Questions:{" "}
          <a className="underline" href="mailto:customer-service@1775gaming.com">customer-service@1775gaming.com</a>.{" "}
          <a className="underline" href="/terms/live-translate">Terms</a> ·{" "}
          <a className="underline" href="/privacy/live-translate.html">Privacy</a>
        </p>
      </div>
    </div>
  );
}
