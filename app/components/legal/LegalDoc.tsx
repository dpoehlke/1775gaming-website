import type { ReactNode } from 'react'

/** Shared layout + typography for legal pages (dark site theme). */
export default function LegalDoc({
  title,
  version,
  effective,
  children,
}: {
  title: string
  version: string
  effective: string
  children: ReactNode
}) {
  return (
    <main className='max-w-3xl mx-auto px-4 py-12'>
      <h1 className='text-3xl md:text-4xl font-bold text-white mb-2'>{title}</h1>
      <p className='text-sm text-gray-500 mb-10'>
        Version {version} · Effective {effective} · 1775 Gaming LLC
      </p>
      <div
        className={[
          'text-gray-300 leading-relaxed space-y-4',
          '[&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-white [&_h2]:mt-10 [&_h2]:mb-3',
          '[&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-white [&_h3]:mt-6 [&_h3]:mb-2',
          '[&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1',
          '[&_a]:underline [&_a]:text-white',
          '[&_table]:w-full [&_table]:text-sm [&_td]:border [&_td]:border-white/15 [&_td]:p-2 [&_td]:align-top',
          '[&_th]:border [&_th]:border-white/15 [&_th]:p-2 [&_th]:text-left [&_th]:text-white',
        ].join(' ')}
      >
        {children}
      </div>
    </main>
  )
}
