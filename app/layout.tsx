import type { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from './components/ThemeProvider'
import { Providers } from '@/components/providers'

export const metadata: Metadata = {
  title: 'Culinary Clicks - Live Culinary Studio',
  description: 'Clip, Cook, Connect: Your Live Culinary Studio. Join live cooking sessions, clip recipes, and engage with culinary creators.',
  keywords: 'cooking, live streaming, recipes, culinary, NFT, crypto, Base network',
  authors: [{ name: 'Culinary Clicks Team' }],
  openGraph: {
    title: 'Culinary Clicks - Live Culinary Studio',
    description: 'Clip, Cook, Connect: Your Live Culinary Studio',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <ThemeProvider defaultTheme="culinary">
            {children}
          </ThemeProvider>
        </Providers>
      </body>
    </html>
  )
}
