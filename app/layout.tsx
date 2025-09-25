import type { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from './components/ThemeProvider'
import { Web3Provider } from '../components/providers/Web3Provider'

export const metadata: Metadata = {
  title: 'Culinary Clicks',
  description: 'Clip, Cook, Connect: Your Live Culinary Studio',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider defaultTheme="base">
          <Web3Provider>
            {children}
          </Web3Provider>
        </ThemeProvider>
      </body>
    </html>
  )
}
