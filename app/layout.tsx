import type { Metadata } from 'next'
import { SITE_URL, SITE_NAME } from '@/lib/seo'
import { Inter } from 'next/font/google'
import './globals.css'
import './theme-clair.css' // aperçu fond blanc, inactif sauf si APERCU_CLAIR=1 au moment de la construction
import GlobalRdvButton from '@/components/GlobalRdvButton'
import WhatsAppFlottant from '@/components/WhatsAppFlottant'
import RappelFlottant from '@/components/RappelFlottant'
import ChoixDevis from '@/components/ChoixDevis'
import RevealManager from '@/components/RevealManager'
import SommairePage from '@/components/SommairePage'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Lutte contre les nuisibles 7j/7 en Île-de-France',
  description: 'Entreprise certifiée de dératisation, désinsectisation et désinfection en Île-de-France. Interventions 7j/7 et 24h/24. Punaises de lit, cafards, rongeurs, guêpes. Devis gratuit.',
  keywords: 'nuisible, Île-de-France, Paris, dératisation, désinsectisation, punaises de lit, cafards, rongeurs, guêpes',
  openGraph: { siteName: SITE_NAME, locale: 'fr_FR', type: 'website' },
  // 07/12/2026 : autorise Google à afficher nos photos en grand, des extraits complets et des aperçus vidéo (Google Images, Discover)
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  // Validation du site sur Pinterest (compte « allonuisibleidf », 14/11/2026)
  // + validation du site dans Bing Webmaster Tools (06/12/2026) : ne pas retirer la balise msvalidate.01
  other: { 'p:domain_verify': '7c61f4adfef92a829607ee102c4daebf', 'msvalidate.01': '6717DAF4DBF8048B75EAB8F410916B14', 'trustpilot-one-time-domain-verification-id': 'e1534841-f3a1-4c39-be41-29577b4ae7c0' },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={`${inter.variable}${process.env.APERCU_CLAIR === '1' ? ' theme-clair' : ''}`}>
      <body>
        {children}
        <SommairePage />
        <GlobalRdvButton />
        <WhatsAppFlottant />
        <RappelFlottant />
        <ChoixDevis />
        <RevealManager />
      </body>
    </html>
  )
}
