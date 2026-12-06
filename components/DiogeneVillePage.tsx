// Page « Nettoyage syndrome de Diogène à [ville] » (06/12/2026). Même présentation que les pages ville refondues
// (dératisation, punaises, frelons) : hero avec photo de mairie, chantier réel en images et en vidéo, dossier local écrit à
// la main (lib/refonte-diogene.ts), FAQ propre à la ville, sources, maillage. Pages centrées.
import { Phone, Check, ShieldCheck } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import BandeauDevis from '@/components/BandeauDevis'
import AvisDefilants from '@/components/AvisDefilants'
import MaillageVille from '@/components/MaillageVille'
import VideosEnHaut from '@/components/VideosEnHaut'
import MediasChantier from '@/components/MediasChantier'
import { MiniaturesChantier } from '@/components/ContenuNuisible'
import { HeroVille, TarifsVille, AutresServicesVille, schemaPrestataire } from '@/components/VilleBlocs'
import { PunSociete, PunQuartiers, PunIntervention, PunCas, PunQuiPaie, PunLocal, PunBloc, PunEssentielVille, PunAttenteVille } from '@/components/RefontePunaises'
import { enrichi } from '@/components/ArticleService'
import { BoutonWhatsApp } from '@/components/LienWhatsApp'
import { SITE_URL } from '@/lib/seo'
import { codePostal } from '@/lib/codes-postaux'
import { CHANTIER_DIOGENE } from '@/lib/photos-chantiers'
import { autresServicesVille } from '@/lib/services-ville'
import { voisinesGaranties } from '@/lib/centres-villes'
import { parNom } from '@/lib/tri-villes'
import { DIOGENE, type VilleDiogene } from '@/lib/villes-diogene'
import type { RefontePun } from '@/lib/refonte-punaises'

const ACCENT = '#E8441A'
const PHONE = '07 68 07 72 19'
const PHONE_HREF = 'tel:+33768077219'
const card = { background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.08)' }
const brut = (t: string) => t.replace(/\*\*/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')

const DEPS: Record<string, { slug: string; dans: string }> = {
  '75': { slug: 'paris', dans: 'à Paris' }, '94': { slug: 'val-de-marne', dans: 'dans le Val-de-Marne' }, '92': { slug: 'hauts-de-seine', dans: 'dans les Hauts-de-Seine' },
  '93': { slug: 'seine-saint-denis', dans: 'en Seine-Saint-Denis' }, '91': { slug: 'essonne', dans: 'en Essonne' }, '78': { slug: 'yvelines', dans: 'dans les Yvelines' },
  '77': { slug: 'seine-et-marne', dans: 'en Seine-et-Marne' }, '95': { slug: 'val-d-oise', dans: 'dans le Val-d’Oise' },
}

export default function DiogeneVillePage({ v, villes, r }: { v: VilleDiogene; villes: VilleDiogene[]; r: RefontePun }) {
  const url = `${SITE_URL}${DIOGENE.base}/${v.slug}`
  const cp = codePostal(v.slug)
  const b = r.blocs!
  const autres = voisinesGaranties(villes, v.slug)
  const maj = new Date(r.maj).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
  const enBref = [
    `Intervention ${v.a} (${v.departement}, ${v.code}) et dans les communes voisines : ${v.proches.slice(0, 4).join(', ')}.`,
    'Débarras, tri, nettoyage approfondi, désinfection et traitement des nuisibles (rats, souris, cafards, punaises de lit) par la même équipe.',
    'Véhicule discret sur simple demande, tenue neutre, aucune information donnée aux voisins.',
    'Dès 24 € le m², débarras, nettoyage et désinfection compris. Visite et devis gratuits, le prix du devis est celui de la facture.',
  ]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: `${DIOGENE.label} ${v.a}`,
        serviceType: DIOGENE.label,
        url,
        description: v.description,
        areaServed: { '@type': 'City', name: v.nom, postalCode: cp || undefined, containedInPlace: { '@type': 'AdministrativeArea', name: v.departement } },
        provider: schemaPrestataire(),
        offers: {
          '@type': 'Offer', priceCurrency: 'EUR', availability: 'https://schema.org/InStock',
          priceSpecification: { '@type': 'UnitPriceSpecification', price: DIOGENE.prixNum, priceCurrency: 'EUR', unitText: 'm²', referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MTK' } },
          description: 'À partir de 24 € TTC le m², débarras, nettoyage et désinfection compris, prix confirmé par un devis gratuit après visite',
        },
      },
      { '@type': 'FAQPage', mainEntity: r.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: brut(f.a) } })) },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: DIOGENE.court, item: `${SITE_URL}${DIOGENE.service}` },
          { '@type': 'ListItem', position: 3, name: v.nom, item: url },
        ],
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      <main className="recit-centre">
        <HeroVille slug={v.slug} nom={v.nom} a={v.a} titre="Nettoyage syndrome de Diogène"
          fil={{ href: DIOGENE.service, label: DIOGENE.court }}
          prix={DIOGENE.prix} prixNote="le m², débarras, nettoyage et désinfection compris. Visite et devis gratuits."
          accroche={r.accroche} />
        <MiniaturesChantier a={v.a} ancre="#chantier-en-images" photos={CHANTIER_DIOGENE.photos} />

        <section className="px-4 pb-4" style={{ background: '#080808' }}>
          <div className="max-w-3xl mx-auto rounded-2xl p-6 md:p-7" style={{ background: 'rgba(232,68,26,0.07)', border: '1px solid rgba(232,68,26,0.25)' }}>
            <p className="text-xs font-bold uppercase tracking-widest mb-3 text-center" style={{ color: '#F0562A' }}>En bref</p>
            <ul className="space-y-2">
              {enBref.map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-white/85 text-sm md:text-base leading-relaxed">
                  <Check className="w-4 h-4 mt-1 flex-shrink-0" style={{ color: '#F0562A' }} /><span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <VideosEnHaut videos={CHANTIER_DIOGENE.videos} titre="Notre chantier Diogène à Maisons-Alfort en vidéo" lien={{ href: CHANTIER_DIOGENE.article, label: 'Lire le récit complet du chantier' }} />

        <BandeauDevis slug={v.slug} mot="nettoyage Diogène" a={v.a} prix={`${DIOGENE.prix} le m²`} />

        <PunEssentielVille r={r} />
        <PunSociete r={r} sur="Votre société de nettoyage Diogène" />
        <PunQuartiers r={r} />
        <PunLocal r={r} />

        <section id="chantier-en-images" className="py-14 md:py-20 px-4 scroll-mt-20" style={{ background: '#0d0d0d' }}>
          <div className="max-w-5xl mx-auto">
            <MediasChantier photos={CHANTIER_DIOGENE.photos} titre="Un chantier Diogène en images : Maisons-Alfort (94)" lien={{ href: CHANTIER_DIOGENE.article, label: 'Le récit du chantier' }} legendes={v.slug === CHANTIER_DIOGENE.ville} />
          </div>
        </section>

        <PunIntervention r={r} />
        <PunBloc b={b.methodes} sur="Le bon protocole" />
        <PunCas r={r} />
        <PunBloc b={b.pourquoi} sur="Nos engagements" bg="#0d0d0d" />
        <PunAttenteVille r={r} sur="Avant notre venue" />

        <TarifsVille titre={`Quel prix pour un nettoyage Diogène ${v.a}${cp ? ` (${cp})` : ''} ?`} prix={`${DIOGENE.prix} le m²`}
          intro={b.tarifsIntro}
          lignes={[
            { label: 'Logement encombré', prix: 'Dès 24 €/m²', detail: 'Débarras, nettoyage et désinfection compris' },
            { label: 'Insalubrité sévère', prix: 'Sur devis', detail: 'Nuisibles, moisissures, déchets organiques : prix fixé après la visite' },
            { label: 'Traitement des nuisibles', prix: 'Inclus au devis', detail: 'Rats, souris, cafards, punaises de lit : garantie 1 an' },
          ]}
          note="Visite et devis gratuits, sans engagement. Le prix du devis est celui de la facture, sans majoration le soir, le week-end ni les jours fériés." />

        <PunBloc b={b.urgence} sur="Situation urgente" bg="#0d0d0d" />
        <AvisDefilants depart={3} />
        <PunBloc b={b.garantie} sur="Nos garanties" />
        <PunBloc b={b.pros} sur="Bailleurs, syndics, tuteurs" bg="#0d0d0d" />
        <PunBloc b={b.prevention} sur="Après le chantier" />
        <PunQuiPaie r={r} />

        <section className="py-10 px-4" style={{ background: '#080808' }}>
          <p className="max-w-3xl mx-auto text-center text-white/75 leading-relaxed">{enrichi(b.mairieNote)}</p>
        </section>

        <section className="py-14 md:py-20 px-4" style={{ background: '#111' }}>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-black text-white mb-8 text-center">Vos questions : nettoyage Diogène {v.a}</h2>
            <div className="space-y-3">
              {r.faq.map((f) => (
                <details key={f.q} className="group rounded-xl px-5 py-4" style={card}>
                  <summary className="cursor-pointer list-none flex justify-between gap-4">
                    <h3 className="font-bold text-white text-base m-0">{f.q}</h3><span className="text-white/60 group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="text-white/65 text-sm leading-relaxed mt-3">{enrichi(f.a)}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 px-4" style={{ background: '#0d0d0d' }}>
          <div className="max-w-3xl mx-auto rounded-2xl p-6 md:p-7" style={card}>
            <div className="flex items-start gap-3 mb-4">
              <ShieldCheck className="w-6 h-6 flex-shrink-0" style={{ color: '#F0562A' }} />
              <div>
                <p className="text-white font-bold">Rédigé par Houssem Hattab, gérant d&apos;Allo Nuisible IDF, et notre équipe technique</p>
                <p className="text-white/55 text-sm">Techniciens titulaires du Certibiocide pour le traitement des nuisibles. Mis à jour le {maj}.</p>
              </div>
            </div>
            <p className="text-white/60 text-xs uppercase tracking-widest mb-2">Sources</p>
            <ul className="space-y-1">
              {r.sources.map((s) => (
                <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer" className="text-white/60 text-sm underline hover:text-white">{s.label}</a></li>
              ))}
            </ul>
          </div>
        </section>

        <MaillageVille basePath={DIOGENE.base} mot={DIOGENE.court} code={v.code} slug={v.slug} a={v.a} />
        <AutresServicesVille nom={v.nom} a={v.a} liens={autresServicesVille(v.slug, 'diogene')} />

        <section className="py-14 md:py-20 px-4" style={{ background: '#080808' }}>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl md:text-4xl font-black text-white mb-6">Nettoyage Diogène {v.a} ? Parlons-en, sans jugement</h2>
            <a href={PHONE_HREF} className="inline-flex items-center gap-2.5 font-black text-white px-8 py-4 rounded-2xl transition-all hover:brightness-110" style={{ background: ACCENT, boxShadow: '0 6px 28px rgba(232,68,26,0.4)' }}>
              <Phone className="w-5 h-5" /> {PHONE}
            </a>
            <BoutonWhatsApp />
            <p className="text-white/60 text-sm mt-8">
              Nous intervenons aussi à {v.proches.join(', ')}.{' '}
              {DEPS[v.code] && <a href={v.zoneHref} className="underline hover:text-white">Tous nos services {v.a}</a>}
            </p>
            {autres.length > 0 && (
              <div className="mt-10">
                <p className="text-white/60 text-xs uppercase tracking-widest mb-4">Nettoyage Diogène dans les villes voisines</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {parNom(autres).map((x) => (
                    <a key={x.slug} href={`${DIOGENE.base}/${x.slug}`} className="text-sm text-white/70 hover:text-white rounded-full px-3.5 py-1.5 transition-colors" style={{ border: '1px solid rgba(255,255,255,0.12)' }}>{x.nom}</a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
