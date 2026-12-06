// Page Contact (06/12/2026, demande de l'utilisateur : « je n'ai pas de formulaire de contact »).
// Formulaire relié à l'envoi par e-mail (lib/envoi-formulaire.ts), coordonnées, téléphone, WhatsApp.
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Contact from '@/components/Contact'
import { Phone, PhoneCall } from 'lucide-react'
import { BoutonWhatsApp } from '@/components/LienWhatsApp'
import { pageMetadata, SITE_URL } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Contact Allo Nuisible IDF : rappel gratuit 7j/7',
  description: 'Contactez Allo Nuisible IDF : formulaire de rappel gratuit, téléphone 07 68 07 72 19, WhatsApp. Punaises de lit, rats, souris, cafards, frelons, 7j/7.',
  path: '/contact',
})

export default function ContactPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'ContactPage', name: 'Contact Allo Nuisible IDF', url: `${SITE_URL}/contact` },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Contact', item: `${SITE_URL}/contact` },
      ] },
    ],
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <main>
        <section className="px-4 pt-32 pb-14 text-center" style={{ background: '#080808' }}>
          <div className="max-w-3xl mx-auto">
            <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: '#F0562A' }}>Rappel gratuit, 7j/7</p>
            <h1 className="text-4xl md:text-5xl font-black text-white leading-tight">Contactez <span style={{ color: '#F0562A' }}>Allo Nuisible IDF</span></h1>
            <p className="text-lg text-white/75 mt-5">Punaises de lit, rats, souris, cafards, nid de guêpes ou de frelons : remplissez le <strong className="text-white">formulaire de rappel</strong>, un technicien Certibiocide vous rappelle pour comprendre la situation et vous donner le prix. Vous pouvez aussi appeler ou envoyer une photo sur WhatsApp.</p>
            <div className="flex flex-wrap justify-center gap-3 mt-7">
              <a href="tel:+33768077219" className="inline-flex items-center gap-2 font-black text-white px-6 py-4 rounded-xl" style={{ background: '#E8441A' }}><Phone className="w-5 h-5" aria-hidden="true" />07 68 07 72 19</a>
              <a href="#contact" className="inline-flex items-center gap-2 font-black text-white px-6 py-4 rounded-xl" style={{ border: '1.5px solid rgba(255,255,255,0.3)' }}><PhoneCall className="w-5 h-5" aria-hidden="true" />Être rappelé</a>
              <BoutonWhatsApp />
            </div>
          </div>
        </section>
        <Contact />
      </main>
      <Footer />
    </>
  )
}
