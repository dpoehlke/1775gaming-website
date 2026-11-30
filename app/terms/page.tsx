import type { Metadata } from 'next'
import { createClient } from '@/lib/supabase/server'
import TermsContent from '@/app/components/legal/TermsContent'

export const revalidate = 3600 // re-check the database at most once per hour

export const metadata: Metadata = {
  title: 'Terms of Service | 1775 Gaming',
  description: 'Terms of Service for 1775 Gaming LLC websites, games and apps.',
  alternates: { canonical: '/terms' },
}

/**
 * Shows the active 'terms' row from legal_documents when one exists (lets the
 * policy be versioned without a deploy). Otherwise shows the built-in version, so
 * the page never renders empty.
 */
async function loadFromDatabase() {
  try {
    const supabase = createClient()
    const { data, error } = await supabase
      .from('legal_documents')
      .select('version, effective_date, content_html')
      .eq('document_type', 'terms')
      .eq('is_active', true)
      .maybeSingle()
    if (error || !data?.content_html) return null
    return data as { version: string; effective_date: string; content_html: string }
  } catch {
    return null
  }
}

export default async function TermsPage() {
  const data = await loadFromDatabase()
  if (!data) return <TermsContent />

  return (
    <main className='max-w-4xl mx-auto px-4 py-12'>
      <div className='text-sm text-gray-500 mb-4'>
        Version {data.version} — Effective {data.effective_date}
      </div>
      <div dangerouslySetInnerHTML={{ __html: data.content_html }} />
    </main>
  )
}
