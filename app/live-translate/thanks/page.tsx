import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Thank you — 1775 Live Translate",
  robots: { index: false, follow: false },
};

export default function ThanksPage() {
  return (
    <div className="min-h-[70vh] bg-marine-black text-white px-4 pt-16 pb-20 font-body">
      <div className="mx-auto w-full max-w-xl text-center">
        <h1 className="font-heading text-5xl">Thank you!</h1>
        <p className="mt-4 text-lg text-silver">
          Your purchase is being added to your 1775 Gaming account. It usually takes a few seconds.
        </p>
        <ol className="mt-8 text-left space-y-3 text-silver list-decimal list-inside">
          <li>Open 1775 Live Translate on your Android phone.</li>
          <li>Sign in with the same 1775 Gaming account you just used.</li>
          <li>Your plan and minutes appear under Settings › Account.</li>
        </ol>
        <p className="mt-8 text-sm text-silver">
          A receipt is on its way to your email. Anything wrong? Write to{" "}
          <a className="underline" href="mailto:customer-service@1775gaming.com">customer-service@1775gaming.com</a>.
        </p>
        <a href="/live-translate" className="inline-block mt-8 rounded-lg bg-white/10 px-5 py-3 hover:bg-white/20">
          Back to Live Translate
        </a>
      </div>
    </div>
  );
}
