import { GERANT } from '@/lib/seo'
import { SignaturePage } from '@/components/DatesPage'
import FaqLien from '@/components/FaqLien'
import { ENTREPRISE } from '@/lib/entreprise'
import { pageMetadata } from '@/lib/seo'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import NosNuisibles from '@/components/NosNuisibles'
import AvantApres from '@/components/AvantApres'
import PourquoiNous from '@/components/PourquoiNous'
import QuiSommesNous from '@/components/QuiSommesNous'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import PhotosChantiers from '@/components/PhotosChantiers'
import AvisDefilants from '@/components/AvisDefilants'
import { AVIS_DEFILANTS } from '@/lib/avis-defilants'
import { NOTE_GOOGLE, FICHE_GOOGLE_URL } from '@/lib/avis-google'
import AccueilVilles from '@/components/AccueilVilles'
import VillesParDepartement from '@/components/VillesParDepartement'
import { CHAINE_YOUTUBE, PAGE_FACEBOOK, COMPTE_INSTAGRAM, COMPTE_PINTEREST, COMPTE_TIKTOK } from '@/lib/youtube'

export const metadata = pageMetadata({
  title: 'Allo Nuisible IDF : punaises de lit, rats, cafards 7j/7',
  description: 'Punaises de lit, rats, cafards, frelons à Paris et en Île-de-France. Basés à Saint-Maurice, près de Maisons-Alfort et Charenton : 7j/7, devis gratuit.',
  path: '',
})

// Fiche entreprise complète (lib/entreprise.ts) + passages lisibles par les assistants vocaux (22/11/2026)
// Avis clients déclarés aux moteurs, sur l'accueil uniquement (07/12/2026, demande du gérant) : la note et le nombre d'avis
// de la fiche Google (lib/avis-google.ts) et les avis 5 étoiles du bandeau défilant, mot pour mot (lib/avis-defilants.ts),
// avec Google indiqué comme lieu de publication. Rappel : Google ne garantit pas d'étoiles pour des avis repris d'un autre
// site (raison du retrait du 13/11/2026 sur les autres pages) ; pour revenir en arrière, supprimer aggregateRating et review.
const localBusiness = {
  '@context': 'https://schema.org',
  ...ENTREPRISE,
  aggregateRating: { '@type': 'AggregateRating', ratingValue: NOTE_GOOGLE.note.replace(',', '.'), bestRating: '5', worstRating: '1', reviewCount: String(NOTE_GOOGLE.nombre) },
  review: AVIS_DEFILANTS.map((a) => ({
    '@type': 'Review',
    name: a.sujet,
    author: { '@type': 'Person', name: a.auteur },
    reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5', worstRating: '1' },
    reviewBody: a.texte,
    publisher: { '@type': 'Organization', name: 'Google', url: FICHE_GOOGLE_URL },
  })),
}
const pageAccueil = {
  '@context': 'https://schema.org', '@type': 'WebPage', '@id': 'https://allonuisibleidf.fr/#accueil', url: 'https://allonuisibleidf.fr',
  name: 'Allo Nuisible IDF : lutte contre les nuisibles à Paris et en Île-de-France', inLanguage: 'fr-FR',
  about: { '@id': 'https://allonuisibleidf.fr/#entreprise' },
  speakable: { '@type': 'SpeakableSpecification', xpath: ['/html/head/title', "/html/head/meta[@name='description']/@content"] },
}

const FAQ_ACCUEIL = [
  { q: 'Combien coûte une dératisation ?', a: 'À partir de 120 € TTC pour un appartement, rats ou souris, avec postes sécurisés ou pièges et colmatage des accès. Commerces et copropriétés : sur devis. Le devis est gratuit.' },
  { q: 'Quel est le prix d’un traitement contre les punaises de lit ?', a: 'À partir de 290 € TTC pour un studio ou un T1, deux passages inclus, par insecticide, cryogénie ou vapeur sèche. Pour un logement plus grand, le prix est fixé après inspection.' },
  { q: 'Pouvez-vous intervenir le jour même ?', a: 'Oui, très souvent. Nous répondons 7j/7 et intervenons rapidement à Paris et dans le Val-de-Marne, depuis notre base de Saint-Maurice.' },
  { q: 'Est-ce plus cher la nuit, le week-end ou les jours fériés ?', a: 'Non, aucune majoration : le prix est le même 7 jours sur 7, de jour comme de nuit, jours fériés compris. Il est annoncé dans le devis gratuit, avant l’intervention.' },
  { q: 'Vos traitements sont-ils garantis ?', a: 'Oui, nos interventions sont garanties 1 an : si les nuisibles reviennent, notre technicien revient sans supplément.' },
  { q: 'Vos techniciens sont-ils certifiés ?', a: 'Oui, nos techniciens sont titulaires du Certibiocide, la certification obligatoire pour utiliser des insecticides et des raticides professionnels.' },
  { q: 'Dans quelles villes intervenez-vous ?', a: 'À Paris et dans tout le Val-de-Marne : Saint-Maurice, Maisons-Alfort, Charenton-le-Pont, Créteil, Vincennes, Saint-Maur-des-Fossés, Ivry-sur-Seine et bien d’autres, ainsi que dans une partie de l’Île-de-France.' },
  { q: 'Proposez-vous des traitements écologiques, sans produit chimique ?', a: 'Oui, quand c’est possible : cryogénie et vapeur sèche contre les punaises de lit, dératisation sans raticide ni poison (pièges et colmatage des accès), vapeur sèche contre les acariens et les anthrènes. Écologique veut dire ici : aucun biocide déposé chez vous.' },
  { q: 'Combien coûte la destruction d’un nid de guêpes ou de frelons ?', a: 'À partir de 89 € TTC, intervention en général sous 1 heure, perche jusqu’à 23 m. La destruction de nid est garantie 3 mois.' },
]
const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ_ACCUEIL.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageAccueil) }} />
      <Navbar />
      <main>
        <Hero />
        <NosNuisibles />

        {/* Bande orange (foncée pour le contraste du texte blanc, 19/11/2026) */}
        <div style={{ background: '#B8330D' }}>
          <div className="max-w-5xl mx-auto px-4 py-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-center">
            <span className="text-white font-black text-xl">+1 500 clients</span>
            <span className="hidden sm:inline text-white/60">·</span>
            <span className="text-white font-medium text-sm">satisfaits en Île-de-France</span>
            <span className="hidden sm:inline text-white/60">·</span>
            <span className="text-white font-bold text-sm">Note Google 4,8/5</span>
            <span className="hidden sm:inline text-white/60">·</span>
            <span className="text-white font-bold text-sm">7j/7 · 24h/24</span>
          </div>
        </div>

        {/* Garantie 1 an */}
        <section style={{ background: '#141414', padding: '52px 16px' }}>
          <div className="max-w-2xl mx-auto">
            <div style={{
              borderRadius: '22px', padding: '40px 36px', textAlign: 'center',
              position: 'relative', overflow: 'hidden',
              background: 'rgba(232,68,26,0.05)', border: '1.5px solid rgba(232,68,26,0.25)',
            }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg,transparent,#E8441A,transparent)' }} />
              <p style={{ color: '#FF7A52', fontSize: '10.5px', fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', marginBottom: '8px' }}>
                Garantie résultat
              </p>
              <div style={{ fontSize: 'clamp(56px,15vw,88px)', fontWeight: 900, color: '#F0562A', lineHeight: 0.88, marginBottom: '14px' }}>
                1 an
              </div>
              <p style={{ color: 'white', fontSize: '17px', fontWeight: 800, marginBottom: '10px', lineHeight: 1.35 }}>
                Si les nuisibles reviennent, on revient sans frais.
              </p>
              <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13px', lineHeight: 1.75, maxWidth: '420px', margin: '0 auto 24px' }}>
                Toute intervention est garantie 1 an (3 mois pour la destruction d’un nid de guêpes ou de frelons). En cas de réapparition, notre technicien revient sans aucun supplément.
              </p>
              <a href="tel:+33768077219"
                className="inline-flex items-center gap-2 font-bold text-white px-6 py-3 rounded-full text-sm"
                style={{ background: '#E8441A', boxShadow: '0 4px 20px rgba(232,68,26,0.3)' }}>
                Appeler pour un devis gratuit
              </a>
            </div>
          </div>
        </section>

        <AccueilVilles />
        <VillesParDepartement />
        <QuiSommesNous />
        <PourquoiNous />
        <AvantApres />
        <PhotosChantiers photos={['cryoFoyer', 'litCryo', 'nidGuepes', 'toit']} />
        <AvisDefilants fond="#111" />

        {/* FAQ */}
        <section className="py-16 md:py-24 px-4" style={{ background: '#0d0d0d' }}>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-3 text-center">Vos questions, <span style={{ color: '#F0562A' }}>nos réponses</span></h2>
            <p className="text-white/55 text-center mb-10">Prix, délais, garantie : l’essentiel avant d’appeler.</p>
            <div className="space-y-3">
              {FAQ_ACCUEIL.map((f, i, liste) => (
                <details key={f.q} className="group rounded-xl px-5 py-4" style={{ background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <summary className="cursor-pointer font-bold text-white list-none flex justify-between gap-4">
                    {f.q}<span className="text-white/60 group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="text-white/65 text-sm leading-relaxed mt-3">{f.a}</p>
                  <FaqLien wa={i === liste.length - 1} q={f.q} a={f.a} ctx={{ page: '/' }} />
                </details>
              ))}
            </div>
          </div>
        </section>

        <Contact />
        <SignaturePage chemin="/" id="https://allonuisibleidf.fr/#accueil" />
      </main>
      <Footer />
    </>
  )
}
