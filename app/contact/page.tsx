// Page Contact (06/12/2026, demande de l'utilisateur : « je n'ai pas de formulaire de contact »).
// Formulaire relié à l'envoi par e-mail (lib/envoi-formulaire.ts), coordonnées, téléphone, WhatsApp.
import { SignaturePage } from '@/components/DatesPage'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Contact from '@/components/Contact'
import FaqBloc from '@/components/FaqBloc'
import { Phone, PhoneCall } from '@/components/icones'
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
        <FaqBloc page="/contact" titre="Nous contacter : vos questions" items={[
          { q: 'En combien de temps suis-je rappelé ?', a: 'Vous indiquez votre créneau dans le formulaire de rappel : un technicien vous rappelle sur ce créneau. Par téléphone ou par WhatsApp, nous répondons sous 5 minutes, 7j/7.' },
          { q: 'Le devis est-il gratuit ?', a: 'Oui. Le devis est gratuit et sans engagement, par téléphone, sur photo envoyée par WhatsApp ou après une visite. Le prix annoncé est celui de la facture, sans majoration la nuit, le week-end ni les jours fériés.' },
          { q: 'Que faire en cas d’urgence ?', a: 'Appelez directement le 07 68 07 72 19 : c’est le plus rapide. Pour un nid de guêpes ou de frelons, nous intervenons sous 1 heure en urgence. Rats, souris, cafards, punaises de lit : le technicien fixe le traitement et le rendez-vous pendant l’appel.' },
          { q: 'Dans quelles villes intervenez-vous ?', a: 'À Paris et dans toute l’Île-de-France : Val-de-Marne, Hauts-de-Seine, Seine-Saint-Denis, Essonne, Yvelines, Seine-et-Marne et Val-d’Oise. Notre société de lutte contre les nuisibles est basée à Saint-Maurice (94).' },
          { q: 'Quelles informations donner pour obtenir un prix précis ?', a: 'Le nuisible ou ce que vous observez (traces, bruits, piqûres), votre ville, le type de logement et, si possible, une photo. Avec ces éléments, le technicien propose le traitement adapté et son prix.' },
          { q: 'Puis-je envoyer une photo du nuisible ?', a: 'Oui, par WhatsApp au 07 68 07 72 19. Une photo nette de l’insecte, des traces ou du nid aide le technicien à l’identifier et à préparer l’intervention.' },
          { q: 'Vos interventions sont-elles discrètes ?', a: 'Oui. Sur simple demande, notre exterminateur de nuisibles se déplace avec un véhicule discret (banalisé). Précisez-le dans le formulaire ou au téléphone.' },
          { q: 'Que deviennent les informations du formulaire ?', a: 'Elles servent uniquement à vous rappeler et à préparer votre devis. Elles ne sont jamais vendues ni utilisées à des fins publicitaires, comme l’indique notre politique de confidentialité.' },
        ]} />
        <SignaturePage chemin="/contact" />
      </main>
      <Footer />
    </>
  )
}
