import type { Metadata } from 'next'
import { DM_Sans } from 'next/font/google'
import './globals.css'

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-dm-sans',
})

export const metadata: Metadata = {
  title: 'SideQuest — Bali 2026',
  description: "A curated cohort of 15 MBAs. 9 days. Bali. May 2026.",
  openGraph: {
    title: 'SideQuest — Bali 2026',
    description: "15 seats. 9 days. Wharton's first cohort.",
    url: 'https://thesidequest.co/bali',
    siteName: 'SideQuest',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={dmSans.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
