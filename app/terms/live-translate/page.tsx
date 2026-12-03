import type { Metadata } from 'next'
import LegalDoc from '../../components/legal/LegalDoc'

export const metadata: Metadata = {
  title: '1775 Live Translate: Additional Terms',
  description: 'Additional terms for 1775 Live Translate: recording laws, Discreet mode, translation accuracy and liability.',
}

/**
 * App-specific terms. They add to the company-wide Terms of Service (/terms); where they
 * differ, these control for Live Translate. Not legal advice: have a lawyer review before launch.
 */
export default function LiveTranslateTermsPage() {
  return (
    <LegalDoc title='1775 Live Translate: Additional Terms' version='1.0' effective='December 2, 2026'>
      <p>
        These terms add to the <a href='/terms'>1775 Gaming Terms of Service</a> and the{' '}
        <a href='/privacy/live-translate.html'>Live Translate Privacy Policy</a> for the 1775 Live Translate
        apps (phone and watch) and plans. By using Live Translate you agree to them. If anything here conflicts
        with the general Terms, these terms control for Live Translate.
      </p>

      <h2>1. Recording laws are your responsibility</h2>
      <p>
        Live Translate can save recordings and transcripts of conversations, and it can keep running with the
        screen off and the phone locked (&ldquo;Discreet mode&rdquo;). <strong>Any recording you make must
        comply with every local, state, federal and international law that applies to you and to the people
        you record</strong>, including wiretapping, eavesdropping, interception, privacy and consent laws. Many
        places, including several U.S. states, require the consent of <em>every</em> person in a conversation
        before it is recorded.
      </p>
      <ul>
        <li>Get any consent the law requires before you record, and tell people you are using a translator.</li>
        <li>Don&rsquo;t record people where they have a reasonable expectation of privacy unless the law allows it.</li>
        <li>Don&rsquo;t use Live Translate to spy on, stalk, harass or secretly monitor anyone.</li>
        <li>
          Discreet mode is for your convenience and the privacy of your screen. It is not a way to hide recording:
          Android always shows its microphone indicator and our notification while the app is listening.
        </li>
      </ul>
      <p>
        You decide whether, when and where to use recording and Discreet mode. You use them at your own risk
        and your own judgment, and you alone are responsible for how you use them.
      </p>

      <h2>2. No endorsement; no claim to your recordings</h2>
      <p>
        1775 Gaming LLC and its owners, members, officers, employees, contractors and agents (the &ldquo;1775
        Gaming Parties&rdquo;) do not endorse, encourage or authorize any unlawful or harmful use of Live
        Translate. We make no claim of ownership to the recordings and transcripts you create, and we never
        receive them: they are stored only on your device. You are the sole owner and controller of them.
      </p>

      <h2>3. Liability for misuse</h2>
      <p className='uppercase text-sm'>
        To the fullest extent permitted by law, the 1775 Gaming Parties are not liable for any claim, loss,
        damage, fine, penalty or expense arising from your use or misuse of Live Translate, including any
        recording, interception or disclosure of a conversation, or any failure to obtain consent. This adds to
        the limitation of liability in the general Terms.
      </p>
      <p>
        You agree to defend, indemnify and hold harmless the 1775 Gaming Parties from any claim by anyone
        (including people you recorded or a government authority) that arises from your use of Live Translate in
        violation of these terms or of any law.
      </p>
      <p>
        Some places don&rsquo;t allow certain limits on liability; in those places these limits apply only as
        far as the law allows.
      </p>

      <h2>4. Machine translation can be wrong</h2>
      <p>
        Translations and transcripts are produced automatically and can be incomplete or wrong, can miss words,
        and can mistake who is speaking. Don&rsquo;t rely on Live Translate for medical, legal, financial, safety
        or emergency decisions, or as an official record. It is not a certified interpreter or a substitute for
        one, and it is not a medical device.
      </p>

      <h2>5. Plans, minutes and recordings</h2>
      <ul>
        <li>
          Pro is a monthly subscription that renews until you cancel (in Google Play for app purchases; through
          the link on <a href='/live-translate'>the Live Translate page</a> for web purchases). Lifetime is a
          one-time purchase for the life of the product. Top-up minutes never expire.
        </li>
        <li>
          Cloud minutes are counted while translation runs, rounded up to the minute. Monthly minutes reset on
          the 1st and don&rsquo;t roll over.
        </li>
        <li>
          Recordings open only while your account has an active Pro or Lifetime plan. If your plan ends, your
          recordings stay on your device but stay locked until a plan is active again. Deleting your 1775
          account makes them permanently unreadable. We cannot recover recordings from a lost, reset or
          replaced device, or after you uninstall the app.
        </li>
        <li>
          Refunds for Google Play purchases follow Google Play&rsquo;s policies. For web purchases, contact us.
        </li>
      </ul>

      <h2>6. Changes and contact</h2>
      <p>
        We may update these terms; we&rsquo;ll change the date above and, for material changes, tell you in the
        app before they take effect. Questions:{' '}
        <a href='mailto:customer-service@1775gaming.com'>customer-service@1775gaming.com</a> · (816) 200-1775 ·
        1775 Gaming LLC, Weatherby Lake, Missouri, USA.
      </p>
    </LegalDoc>
  )
}
