import type { Metadata } from 'next'
import './globals.css'
import { ClientProviders } from '@/components/ClientProviders'

export const metadata: Metadata = {
  title: 'Ethylene-AI | Smart Agriculture Dashboard',
  description: 'AI-assisted decision support for citrus post-harvest management',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className="antialiased bg-gray-50 dark:bg-gray-900 transition-colors">
        <ClientProviders>
          {children}
        </ClientProviders>
      </body>
    </html>
  )
}

