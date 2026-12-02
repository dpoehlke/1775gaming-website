import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Delete your 1775 Gaming account",
  description: "How to delete your 1775 Gaming account and the data linked to it.",
};

const MAILTO =
  "mailto:customer-service@1775gaming.com?subject=" +
  encodeURIComponent("Delete my 1775 Gaming account") +
  "&body=" +
  encodeURIComponent("Please delete my 1775 Gaming account and its data.\n\nAccount email: ");

export default function DeleteAccountPage() {
  return (
    <div className="min-h-[70vh] bg-marine-black text-white px-4 pt-16 pb-20 font-body">
      <div className="mx-auto w-full max-w-2xl">
        <h1 className="font-heading text-5xl">Delete your 1775 Gaming account</h1>
        <p className="mt-4 text-silver">
          Your 1775 Gaming account is shared by every 1775 Gaming app and game, including 1775 Live Translate.
          Deleting it removes it everywhere.
        </p>

        <h2 className="font-heading text-3xl mt-10">How to ask</h2>
        <ol className="mt-3 space-y-2 text-silver list-decimal list-inside">
          <li>
            Email{" "}
            <a className="underline" href={MAILTO}>customer-service@1775gaming.com</a> from the address on your account,
            with the subject &ldquo;Delete my 1775 Gaming account&rdquo;. In the Live Translate app you can also tap
            Settings › Account › Delete account.
          </li>
          <li>We confirm it&apos;s you, then delete the account within 30 days and email you when it&apos;s done.</li>
        </ol>

        <h2 className="font-heading text-3xl mt-10">What is deleted</h2>
        <ul className="mt-3 space-y-2 text-silver list-disc list-inside">
          <li>Your sign-in (email and password) and profile.</li>
          <li>Plans, purchases and remaining translation minutes linked to the account.</li>
          <li>Usage records (when translation ran and for how long).</li>
          <li>
            The unlock key for Live Translate recordings. Recordings saved on your phone can never be opened again after
            that, so delete them in the app or uninstall it.
          </li>
        </ul>

        <h2 className="font-heading text-3xl mt-10">What is kept, and for how long</h2>
        <ul className="mt-3 space-y-2 text-silver list-disc list-inside">
          <li>
            Payment records that tax law requires us to keep (date, amount, product), for up to 7 years. Card details are
            held by Stripe or Google Play, never by us.
          </li>
          <li>Live Translate never stores your audio or the translated text on our servers.</li>
        </ul>

        <p className="mt-10 rounded-lg border border-gold/40 bg-gold/10 p-4 text-sm">
          Deleting your account does <strong>not</strong> cancel a Google Play subscription. Cancel it first in Google
          Play › Subscriptions. Web subscriptions are canceled when we delete the account.
        </p>
      </div>
    </div>
  );
}
