import './globals.css'
import type { Metadata } from 'next'
import { Inter, Instrument_Sans } from 'next/font/google'

const inter = Inter({ subsets: ['latin'] })
const instrumentSans = Instrument_Sans({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'SaluLink Chronic Treatment App',
  description: 'Medical specialist documentation and chronic treatment management app',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  )
}
