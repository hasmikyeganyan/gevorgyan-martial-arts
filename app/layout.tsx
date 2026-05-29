import type { Metadata } from 'next'
import { Bebas_Neue, DM_Sans } from 'next/font/google'
import './globals.css'

const bebasNeue = Bebas_Neue({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-bebas',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Gevorgyan Martial Arts Academy — Los Angeles / North Hollywood',
  description:
    'Professional martial arts training for kids, teens, and adults in Los Angeles. WKF Olympic Karate, Self-Defense, Kids Karate, and more. Building discipline, confidence, and strength since day one.',
  keywords: [
    'martial arts Los Angeles',
    'karate North Hollywood',
    'kids karate LA',
    'WKF Olympic karate',
    'self defense Los Angeles',
    'Gevorgyan Martial Arts Academy',
    'martial arts for kids',
    'adult karate LA',
  ],
  openGraph: {
    title: 'Gevorgyan Martial Arts Academy',
    description: 'Build Discipline. Confidence. Strength. — Los Angeles',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bebasNeue.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  )
}
