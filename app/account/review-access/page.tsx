import type { Metadata } from "next";
import ReviewAccessClient from "./ReviewAccessClient";

export const metadata: Metadata = {
  title: "Review access — 1775 Gaming admin",
  robots: { index: false, follow: false },
};

/** Admin-only switch for store-review / tester accounts. The server checks admin rights on every call. */
export default function ReviewAccessPage() {
  return (
    <div className="min-h-[70vh] bg-marine-black text-white px-4 pt-16 pb-20 font-body">
      <div className="mx-auto w-full max-w-2xl">
        <h1 className="font-heading text-5xl">Review access</h1>
        <p className="mt-4 text-silver">
          Turn store-review accounts (like the one Google Play reviewers sign in with) on and off. On = full paid
          access to every 1775 Gaming app for a set number of days, then the account locks itself. Off = locked now.
          Platform admins only.
        </p>
        <div className="mt-10">
          <ReviewAccessClient />
        </div>
      </div>
    </div>
  );
}
