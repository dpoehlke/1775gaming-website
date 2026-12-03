import type { Metadata } from "next";
import DeleteAccountClient from "./DeleteAccountClient";

export const metadata: Metadata = {
  title: "Delete your 1775 Gaming account",
  description:
    "Permanently delete your 1775 Gaming account and the data linked to it. Deletion is immediate and cannot be undone.",
};

export default function DeleteAccountPage() {
  return (
    <div className="min-h-[70vh] bg-marine-black text-white px-4 pt-16 pb-20 font-body">
      <div className="mx-auto w-full max-w-2xl">
        <h1 className="font-heading text-5xl">Delete your 1775 Gaming account</h1>
        <p className="mt-4 text-silver">
          Your 1775 Gaming account is shared by every 1775 Gaming app and game, including 1775 Live Translate.
          Deleting it removes it everywhere, immediately.
        </p>

        <div className="mt-10">
          <DeleteAccountClient />
        </div>

        <h2 className="font-heading text-3xl mt-14">What is deleted</h2>
        <ul className="mt-3 space-y-2 text-silver list-disc list-inside">
          <li>Your sign-in (email, password and linked Google or Apple sign-in) and profile.</li>
          <li>Memberships, game access, plans, purchases and remaining translation minutes linked to the account.</li>
          <li>Usage records (when translation ran and for how long).</li>
          <li>
            The unlock key for Live Translate recordings. Recordings saved on your phone can never be opened again after
            that, so delete them in the app or uninstall it.
          </li>
          <li>Newsletter, beta sign-up and contact messages sent from the same email address.</li>
        </ul>

        <h2 className="font-heading text-3xl mt-10">What is kept, and for how long</h2>
        <ul className="mt-3 space-y-2 text-silver list-disc list-inside">
          <li>
            Payment records that tax law requires us to keep (date, product and payment reference), for up to 7 years,
            with your name and email removed. Card details are held by Stripe or Google Play, never by us.
          </li>
          <li>A record that an account was deleted and when, with no name or email, so we can answer questions about it.</li>
          <li>Live Translate never stores your audio or the translated text on our servers.</li>
        </ul>

        <p className="mt-10 rounded-lg border border-gold/40 bg-gold/10 p-4 text-sm">
          Deleting your account does <strong>not</strong>{" "}cancel an App Store or Google Play subscription. Cancel it first
          in your phone&apos;s subscription settings. Web subscriptions bought on 1775gaming.com are canceled
          automatically when you delete the account.
        </p>

        <p className="mt-6 text-sm text-silver/60">
          Suspended accounts and accounts that own a business service can&apos;t be deleted here. Email{" "}
          <a className="underline" href="mailto:customer-service@1775gaming.com?subject=Delete%20my%201775%20Gaming%20account">
            customer-service@1775gaming.com
          </a>{" "}
          and we&apos;ll handle it.
        </p>
      </div>
    </div>
  );
}
