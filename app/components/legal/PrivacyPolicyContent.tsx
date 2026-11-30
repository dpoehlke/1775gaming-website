import LegalDoc from './LegalDoc'

export const PRIVACY_VERSION = '1.0'
export const PRIVACY_EFFECTIVE = 'November 30, 2026'

/** Company-wide privacy policy. Shown when no active row exists in legal_documents. */
export default function PrivacyPolicyContent() {
  return (
    <LegalDoc title='Privacy Policy' version={PRIVACY_VERSION} effective={PRIVACY_EFFECTIVE}>
      <p>
        This policy explains what information 1775 Gaming LLC (&ldquo;1775 Gaming&rdquo;,
        &ldquo;we&rdquo;) collects across our website (www.1775gaming.com), our 1775 account, our
        games and our apps, and what we do with it. Some apps have their own short policy with
        extra detail. Those are linked below and take priority for that app.
      </p>

      <h2>The short version</h2>
      <ul>
        <li>We collect what we need to run the services you use, and nothing for advertising.</li>
        <li>We don&rsquo;t sell your personal information or share it for cross-app ad targeting.</li>
        <li>Some features use AI providers (such as Anthropic and Google) to process content you send them.</li>
        <li>You can ask us to access or delete your data at any time: <a href='mailto:legal@1775gaming.com'>legal@1775gaming.com</a>.</li>
      </ul>

      <h2>What we collect</h2>
      <table>
        <thead>
          <tr><th>Where</th><th>What</th><th>Why</th></tr>
        </thead>
        <tbody>
          <tr>
            <td>Website visits</td>
            <td>Pages viewed, device and browser type, approximate location from IP address, collected through Google Analytics cookies</td>
            <td>Understand which pages are useful and fix problems</td>
          </tr>
          <tr>
            <td>Contact form, newsletter, beta signup</td>
            <td>Name, email, your message, and for beta signups your age range, device and interests</td>
            <td>Reply to you, send the updates you asked for, pick beta testers</td>
          </tr>
          <tr>
            <td>1775 account</td>
            <td>Email address, password (stored hashed by our provider) or your Google / Apple sign-in identifier, display name</td>
            <td>Sign you in across 1775 games and apps, account security, enforcing our Terms</td>
          </tr>
          <tr>
            <td>Games</td>
            <td>Gameplay data such as characters, progress, inventory, chat messages and purchases</td>
            <td>Run the game, save your progress, moderation, support</td>
          </tr>
          <tr>
            <td>Location features</td>
            <td>Your device location, only in games that offer location features (for example AR routes) and only when you allow it</td>
            <td>Show nearby game content</td>
          </tr>
          <tr>
            <td>Purchases and subscriptions</td>
            <td>What you bought and when. Payment card details are handled by the app store or payment processor, not by us.</td>
            <td>Deliver what you paid for, refunds, accounting</td>
          </tr>
          <tr>
            <td>Business products (e.g. After-Hours Lead Kit)</td>
            <td>Messages that website visitors send to a business&rsquo;s chat, and the contact details they choose to leave</td>
            <td>Provide the service to that business. We act on the business&rsquo;s behalf for this data.</td>
          </tr>
        </tbody>
      </table>

      <h2>App-specific policies</h2>
      <ul>
        <li><a href='/privacy/live-translate.html'>1775 Live Translate</a> (speech translation app for Android and Wear OS)</li>
      </ul>

      <h2>AI features</h2>
      <p>
        Some features send the content you provide (for example a chat message or speech you
        ask us to translate) to an AI provider to generate a response. Today we use Anthropic
        (Claude) and Google (Gemini). These providers process that content to deliver the
        feature under their own commercial terms. We don&rsquo;t use your content to train AI models.
      </p>

      <h2>Who we share data with</h2>
      <p>Only service providers that run our services for us, under contracts that limit how they use it:</p>
      <ul>
        <li>Supabase (database, sign-in, server functions)</li>
        <li>Vercel (website hosting)</li>
        <li>Google Analytics (website statistics)</li>
        <li>AI providers listed above</li>
        <li>Email delivery providers, for messages you asked for</li>
        <li>Apple App Store, Google Play and payment processors, for purchases</li>
      </ul>
      <p>
        We may also disclose information if the law requires it, to protect people&rsquo;s safety, or as
        part of a sale or merger of the business (you would be told first).
      </p>

      <h2>Children and teens</h2>
      <p>
        Our games and apps are intended for people aged 13 and older. We don&rsquo;t knowingly collect
        personal information from children under 13. If you believe a child under 13 has given us
        information, email <a href='mailto:legal@1775gaming.com'>legal@1775gaming.com</a> and we will delete it.
      </p>
      <p>
        Players aged 13–17 should have a parent or guardian&rsquo;s permission. Where a game offers it, the
        <a href='/omniverse/parentportal'> Parent Safety Portal</a> lets a parent manage chat filtering
        and other safety settings.
      </p>

      <h2>How long we keep data</h2>
      <ul>
        <li>Account and game data: while your account is active, and up to 90 days after you delete it (backups).</li>
        <li>Contact form, newsletter and beta signups: until you unsubscribe or ask us to delete them.</li>
        <li>Purchase records: as long as tax and accounting law requires.</li>
        <li>Website analytics: according to Google Analytics retention settings (14 months maximum).</li>
      </ul>

      <h2>Your choices and rights</h2>
      <ul>
        <li>Access, correct or delete your data, or get a copy of it: email <a href='mailto:legal@1775gaming.com'>legal@1775gaming.com</a>. We reply within 30 days.</li>
        <li>Unsubscribe from emails using the link in any email.</li>
        <li>Block analytics cookies in your browser settings or with Google&rsquo;s opt-out add-on.</li>
        <li>Turn off location or microphone access at any time in your device settings.</li>
      </ul>
      <p>
        Depending on where you live (for example California or the EU/UK), you may have additional
        rights under local law. We honor those requests through the same email address, and we
        won&rsquo;t treat you differently for using them.
      </p>

      <h2>Security</h2>
      <p>
        Data is encrypted in transit (HTTPS), access is limited to people who need it, and passwords are
        stored hashed by our authentication provider. No system is perfectly secure. If a breach affects
        your information, we will tell you as the law requires.
      </p>

      <h2>Where data is processed</h2>
      <p>
        We&rsquo;re based in the United States and our providers mainly process data in the United States.
        By using our services from elsewhere, you understand your data will be processed there.
      </p>

      <h2>Changes</h2>
      <p>
        If we change this policy, we&rsquo;ll update the version and date at the top. For significant
        changes we&rsquo;ll also notify you in the affected app or by email.
      </p>

      <h2>Contact</h2>
      <p>
        1775 Gaming LLC, Weatherby Lake, Missouri, USA<br />
        Privacy requests: <a href='mailto:legal@1775gaming.com'>legal@1775gaming.com</a><br />
        Customer service: <a href='mailto:customer-service@1775gaming.com'>customer-service@1775gaming.com</a> · (816) 200-1775
      </p>
    </LegalDoc>
  )
}
