import LegalDoc from './LegalDoc'

export const TERMS_VERSION = '1.0'
export const TERMS_EFFECTIVE = 'November 30, 2026'

/** Company-wide terms of service. Shown when no active row exists in legal_documents. */
export default function TermsContent() {
  return (
    <LegalDoc title='Terms of Service' version={TERMS_VERSION} effective={TERMS_EFFECTIVE}>
      <p>
        These terms are an agreement between you and 1775 Gaming LLC (&ldquo;1775 Gaming&rdquo;,
        &ldquo;we&rdquo;) covering our website, the 1775 account, and our games and apps (together,
        the &ldquo;Services&rdquo;). By using the Services you agree to these terms and our{' '}
        <a href='/privacy-policy'>Privacy Policy</a>. If you don&rsquo;t agree, please don&rsquo;t use the Services.
      </p>

      <h2>1. Who can use the Services</h2>
      <p>
        You must be at least 13 years old. If you&rsquo;re under 18, you need a parent or
        guardian&rsquo;s permission, and they agree to these terms for you. Business products are for
        businesses and their authorized users.
      </p>

      <h2>2. Your 1775 account</h2>
      <ul>
        <li>Give accurate information and keep your sign-in details secure. You&rsquo;re responsible for activity on your account.</li>
        <li>One person per account. Don&rsquo;t sell, share or transfer accounts.</li>
        <li>Tell us right away if you think your account has been compromised.</li>
      </ul>

      <h2>3. Acceptable use</h2>
      <p>Don&rsquo;t:</p>
      <ul>
        <li>cheat, exploit bugs, or use bots or unauthorized tools in our games;</li>
        <li>harass, threaten, or post hateful, sexual or illegal content, or anything involving minors that is inappropriate;</li>
        <li>impersonate others or misrepresent your affiliation;</li>
        <li>attack, overload, scrape or reverse-engineer the Services, or get around usage limits or security;</li>
        <li>use the Services to break the law or anyone else&rsquo;s rights.</li>
      </ul>
      <p>We may remove content and suspend or ban accounts that break these rules.</p>

      <h2>4. Purchases, subscriptions and virtual items</h2>
      <ul>
        <li>Prices are shown before you buy. Purchases through Apple or Google follow their payment and refund rules.</li>
        <li>Subscriptions renew automatically until you cancel in the store or account where you subscribed. Canceling stops the next renewal; the current period isn&rsquo;t refunded unless the law or the store requires it.</li>
        <li>Virtual items and in-game currency are a limited license to use in the game. They have no cash value, can&rsquo;t be exchanged for money, and may change as games are balanced or updated.</li>
        <li>Some purchases (for example a one-time &ldquo;lifetime&rdquo; unlock) include a stated monthly usage allowance for cloud features. Extra usage may be sold separately.</li>
      </ul>

      <h2>5. AI features</h2>
      <p>
        Some features use artificial intelligence, for example AI-driven characters, chat, or speech
        translation. AI output can be wrong, incomplete or unexpected. Don&rsquo;t rely on it for
        medical, legal, financial, safety or other important decisions. Translations are an aid, not
        a certified translation. You&rsquo;re responsible for how you use AI output.
      </p>

      <h2>6. Recording and other people</h2>
      <p>
        Apps that listen through your microphone (such as 1775 Live Translate) pick up the people
        around you. Follow local laws about recording and consent, and let people know you&rsquo;re
        using a translator.
      </p>

      <h2>7. Your content</h2>
      <p>
        You keep ownership of content you create or upload. You give us a license to host, store,
        display and process it as needed to run the Services. Only share content you have the
        right to share.
      </p>

      <h2>8. Our content</h2>
      <p>
        The Services, including games, characters, artwork, music, software and the 1775 Gaming
        name and logos, belong to 1775 Gaming or our licensors. We give you a personal,
        non-transferable, revocable license to use them for their intended purpose.
      </p>

      <h2>9. Changes and availability</h2>
      <p>
        We&rsquo;re a small studio and the Services change: features may be added, changed or
        retired, and beta products may be unstable. We&rsquo;ll give reasonable notice before
        shutting down a paid service where we can.
      </p>

      <h2>10. Ending your use</h2>
      <p>
        You can stop using the Services and delete your account at any time. We can suspend or end
        your access if you break these terms, if required by law, or to protect other users or the
        Services.
      </p>

      <h2>11. Disclaimers</h2>
      <p>
        THE SERVICES ARE PROVIDED &ldquo;AS IS&rdquo; AND &ldquo;AS AVAILABLE&rdquo;, WITHOUT WARRANTIES OF
        ANY KIND, TO THE EXTENT THE LAW ALLOWS. 1775 Live Translate and our other apps are not
        medical devices and are not a substitute for hearing aids, interpreters or professional advice.
      </p>

      <h2>12. Limitation of liability</h2>
      <p>
        TO THE EXTENT THE LAW ALLOWS, 1775 GAMING IS NOT LIABLE FOR INDIRECT, INCIDENTAL, SPECIAL OR
        CONSEQUENTIAL DAMAGES, OR LOST PROFITS OR DATA. OUR TOTAL LIABILITY FOR ANY CLAIM IS LIMITED
        TO THE GREATER OF THE AMOUNT YOU PAID US IN THE 12 MONTHS BEFORE THE CLAIM OR US $50. Some
        places don&rsquo;t allow these limits, so they may not apply to you.
      </p>

      <h2>13. Governing law and disputes</h2>
      <p>
        These terms are governed by the laws of the State of Missouri, USA, without regard to
        conflict-of-law rules. Before filing a claim, contact us so we can try to resolve it
        informally. Disputes will be handled in the state or federal courts located in Missouri,
        unless the law where you live gives you the right to bring them locally.
      </p>

      <h2>14. Changes to these terms</h2>
      <p>
        We may update these terms. We&rsquo;ll change the version and date above, and for significant
        changes we&rsquo;ll notify you in the app or by email. Continuing to use the Services after a
        change means you accept the new terms.
      </p>

      <h2>15. Contact</h2>
      <p>
        1775 Gaming LLC, Weatherby Lake, Missouri, USA<br />
        Legal: <a href='mailto:legal@1775gaming.com'>legal@1775gaming.com</a><br />
        Customer service: <a href='mailto:customer-service@1775gaming.com'>customer-service@1775gaming.com</a> · (816) 200-1775
      </p>
    </LegalDoc>
  )
}
