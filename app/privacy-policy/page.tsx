import type { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'
import PrivacyPolicyContent from '@/app/components/legal/PrivacyPolicyContent'

export const revalidate = 3600 // re-check the database at most once per hour

export const metadata: Metadata = {
  title: 'Privacy Policy | 1775 Gaming',
  description: 'Privacy Policy for 1775 Gaming LLC websites, games and apps.',
  alternates: { canonical: '/privacy-policy' },
}

/**
 * Shows the active 'privacy-policy' row from legal_documents when one exists (lets the
 * policy be versioned without a deploy). Otherwise shows the built-in version, so
 * the page never renders empty.
 */
async function loadFromDatabase() {
  try {
    const supabase = createClient()
    const { data, error } = await supabase
      .from('legal_documents')
      .select('version, effective_date, content_html')
      .eq('document_type', 'privacy-policy')
      .eq('is_active', true)
      .maybeSingle()
    if (error || !data?.content_html) return null
    return data as { version: string; effective_date: string; content_html: string }
  } catch {
    return null
  }
}

export default async function PrivacyPolicyPage() {
  const data = await loadFromDatabase()
  if (!data) return <PrivacyPolicyContent />

  return (
    <main className='max-w-4xl mx-auto px-4 py-12'>
      <div className='text-sm text-gray-500 mb-4'>
        Version {data.version} — Effective {data.effective_date}
      </div>
      <div dangerouslySetInnerHTML={{ __html: data.content_html }} />
    </main>
  )
}
