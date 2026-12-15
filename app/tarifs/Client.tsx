'use client'

import FaqBloc from '@/components/FaqBloc'
import { Phone, CheckCircle, ArrowRight } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { PestIcon, type PestKey } from '@/components/PestIcons'
import { prixHref } from '@/lib/prix-liens'
import { MARCHE_2027, RELEVE_PRIX_DATE, RELEVE_PRIX_NB, MOYENNE_MIN, statMarche, liste } from '@/lib/prix-marche-2027'

const LIGNES = MARCHE_2027.map((l) => ({ ...l, ...statMarche(l) }))
const SANS_MOYENNE = LIGNES.filter((l) => l.moyenne == null).map((l) => l.pour)
const AVEC_MOYENNE = LIGNES.filter((l) => l.moyenne != null)

const PHONE = '07 68 07 72 19'
const PHONE_HREF = 'tel:+33768077219'
const ACCENT = '#E8441A'
const WA = 'https://wa.me/33768077219'

// Prix « à partir de », alignés sur la grille publique d'Allo Nuisible Express (consultée le 30/10/2026).
// 15/12/2026 : page passée en « Prix des nuisibles 2027 » (demande de l'utilisateur) avec comparaison au prix moyen du marché (lib/prix-marche-2027.ts).
// price = montant de départ en euros ; null = « Sur devis » (cas complexes).
const services: { name: string; icon: string; href: string; tiers: { label: string; price: string | null; unit?: string; details: string; highlight?: boolean }[] }[] = [
  {
    name: 'Guêpes & Frelons',
    icon: 'guepes-frelons',
    href: '/services/guepes-frelons',
    tiers: [
      { label: 'Nid accessible', price: '89', details: 'Jusqu\'à 5 m environ : auvent, cabanon, haie' },
      { label: 'Nid en hauteur', price: '149', details: 'Perche télescopique', highlight: true },
      { label: 'Nid difficile d\'accès', price: '199', details: 'Toiture, combles, cheminée. Nacelle : sur devis' },
    ],
  },
  {
    name: 'Punaises de lit',
    icon: 'punaises-de-lit',
    href: '/services/punaises-de-lit',
    tiers: [
      { label: 'Studio ou T1', price: '290', details: '2 passages inclus, inspection de toutes les pièces' },
      { label: 'T2 ou T3', price: null, details: '2 passages inclus. Insecticide, cryogénie ou vapeur sèche', highlight: true },
      { label: 'T4, maison ou forte infestation', price: null, details: '2 passages inclus, prix après inspection' },
    ],
  },
  {
    name: 'Cafards & Blattes',
    icon: 'cafards-blattes',
    href: '/services/cafards-blattes',
    tiers: [
      { label: 'T1 ou T2', price: '120', details: 'Gel appât professionnel' },
      { label: 'Grand logement', price: null, details: 'Ou infestation marquée', highlight: true },
      { label: 'Local professionnel', price: null, details: 'Restaurant, commerce, attestation fournie' },
    ],
  },
  {
    name: 'Dératisation / Rongeurs',
    icon: 'deratisation',
    href: '/services/deratisation',
    tiers: [
      { label: 'Appartement', price: '120', details: 'Rats ou souris, postes sécurisés ou pièges' },
      { label: 'Commerce, restaurant', price: null, details: 'Attestation fournie', highlight: true },
      { label: 'Copropriété, contrat annuel', price: null, details: 'Parties communes, passages réguliers' },
    ],
  },
  {
    name: 'Fourmis',
    icon: 'fourmis',
    href: '/services/fourmis',
    tiers: [
      { label: 'Appartement', price: '120', details: 'Gel appât sur les pistes' },
      { label: 'Maison avec jardin', price: null, details: 'Intérieur et extérieur', highlight: true },
      { label: 'Fourmis charpentières', price: null, details: 'Bois, charpente. Supercolonie : sur devis' },
    ],
  },
  {
    name: 'Pigeons',
    icon: 'pigeons',
    href: '/services/pigeons',
    tiers: [
      { label: 'Balcon, rebord', price: '150', details: 'Pics ou filet anti-pigeons, pose comprise' },
      { label: 'Terrasse, corniches', price: null, details: 'Filet ou pics sur mesure', highlight: true },
      { label: 'Façade, toiture', price: null, details: 'Étude technique, nacelle si besoin' },
    ],
  },
  {
    name: 'Désinfection',
    icon: 'desinfection',
    href: '/services/desinfection',
    tiers: [
      { label: 'Studio ou T1', price: '150', details: 'Attestation fournie' },
      { label: 'T2 ou T3', price: null, details: 'Air et surfaces', highlight: true },
      { label: 'Maison, local professionnel', price: null, details: 'Selon la surface et la contamination' },
    ],
  },
  {
    name: 'Nettoyage syndrome de Diogène',
    icon: 'desinfection',
    href: '/services/nettoyage-diogene',
    tiers: [
      { label: 'Logement encombré', price: null, details: 'Débarras, nettoyage et désinfection compris' },
      { label: 'Insalubrité sévère', price: null, details: 'Nuisibles traités, garantie 1 an', highlight: true },
      { label: 'Bailleurs, syndics, tuteurs', price: null, details: 'Devis au nom du payeur, rapport remis' },
    ],
  },
  {
    name: 'Chenilles processionnaires',
    icon: 'chenilles',
    href: '/services/chenilles-processionnaires',
    tiers: [
      { label: 'Nid accessible', price: '89', details: 'Retrait et destruction du nid' },
      { label: 'Nid en hauteur', price: '149', details: 'Perche télescopique', highlight: true },
      { label: 'Grand arbre, nacelle', price: null, details: 'Selon la hauteur et le nombre de nids' },
    ],
  },
  {
    name: 'Puces',
    icon: 'acariens',
    href: '/services/puces',
    tiers: [
      { label: 'Appartement', price: '120', details: 'Sols, textiles et couchage de l\'animal' },
      { label: 'Maison', price: null, details: 'Toutes les pièces, garage et véranda', highlight: true },
      { label: 'Professionnels', price: null, details: 'Locations meublées, hôtels, pensions' },
    ],
  },
  {
    name: 'Acariens',
    icon: 'acariens',
    href: '/services/acariens',
    tiers: [
      { label: 'Une chambre', price: '120', details: 'Matelas, sommier et oreillers à la vapeur sèche' },
      { label: 'Logement complet', price: null, details: 'Literie, canapés, tapis, rideaux', highlight: true },
      { label: 'Professionnels', price: null, details: 'Hôtels, crèches, locations meublées' },
    ],
  },
  {
    name: 'Anthrènes',
    icon: 'anthrenes',
    href: '/services/anthrenes',
    tiers: [
      { label: 'Une pièce', price: '120', details: 'Recherche du foyer et traitement des textiles' },
      { label: 'Logement complet', price: null, details: 'Plusieurs pièces, tapis, dressings, combles', highlight: true },
      { label: 'Professionnels', price: null, details: 'Boutiques, hôtels, collections' },
    ],
  },
]

// Prix 2027 affichés en gros en haut de page (prix de départ de la grille ci-dessus).
const PRIX_GROS = [
  { n: 'Nid de guêpes, frelons', p: '89', href: '/tarifs/guepes-frelons' },
  { n: 'Punaises de lit', p: '290', href: '/tarifs/punaises-de-lit' },
  { n: 'Cafards, blattes', p: '120', href: '/tarifs/cafards' },
  { n: 'Rats, souris', p: '120', href: '/tarifs/deratisation' },
  { n: 'Fourmis', p: '120', href: '/tarifs/fourmis' },
  { n: 'Pigeons', p: '150', href: '/tarifs/pigeons' },
  { n: 'Puces', p: '120', href: '/tarifs/puces' },
  { n: 'Chenilles processionnaires', p: '89', href: '/tarifs/chenilles-processionnaires' },
  { n: 'Désinfection', p: '150', href: '/tarifs/desinfection' },
  { n: 'Acariens', p: '120', href: '/tarifs/acariens' },
  { n: 'Anthrènes', p: '120', href: '/tarifs/anthrenes' },
]

const guarantees = [
  'Devis gratuit confirmé avant intervention',
  'Tarif annoncé = tarif final, sans surprise',
  'RC Pro incluse sur toutes les interventions',
  'Garantie 1 an (3 mois pour les nids de guêpes et de frelons)',
  'Re-intervention gratuite si réapparition',
  'Intervention 7j/7 soirs et week-ends',
  'Aucune majoration la nuit, le week-end ni les jours fériés',
]

export default function TarifsPage({ signature }: { signature?: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main>

        {/* HERO */}
        <section className="relative pt-8 md:pt-12 pb-16 px-4 overflow-hidden" style={{ background: '#080808' }}>
          <div className="absolute inset-0 pointer-events-none" style={{
            background: 'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(232,68,26,0.15) 0%, transparent 65%)',
          }} />
          <div className="relative max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-2 mb-6" style={{ background: 'rgba(232,68,26,0.12)', border: '1px solid rgba(232,68,26,0.25)' }}>
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs font-black tracking-widest uppercase" style={{ color: '#F0562A' }}>Tarifs 2027 · Prix TTC · Devis gratuit</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-black text-white leading-tight mb-4 tracking-tight">
              Prix des nuisibles <span style={{ color: '#F0562A' }}>2027</span> : nos tarifs
            </h1>
            <p className="text-lg text-white/70 mb-8 leading-relaxed max-w-xl mx-auto">
              Nos <strong className="text-white">prix de départ TTC pour 2027</strong>, nuisible par nuisible, comparés au <strong className="text-white">prix moyen</strong> publié par d’autres entreprises d’Île-de-France. Le prix exact est confirmé par un devis gratuit avant toute intervention.
            </p>
            {/* Prix en gros */}
            <ul className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-9 text-left">
              {PRIX_GROS.map(({ n, p, href }) => (
                <li key={n}>
                  <a href={href} className="block rounded-2xl px-4 py-4 h-full transition-all hover:scale-[1.02]" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(232,68,26,0.3)' }}>
                    <span className="block text-white/80 text-sm font-bold mb-1">{n}</span>
                    <span className="block text-white/60 text-xs font-semibold">dès</span>
                    <span className="whitespace-nowrap"><span className="font-black text-3xl sm:text-4xl" style={{ color: '#F0562A' }}>{p} €</span><span className="text-white/60 text-xs font-semibold"> TTC</span></span>
                  </a>
                </li>
              ))}
              <li>
                <a href="#prix-moyen-2027" className="flex flex-col justify-center rounded-2xl px-4 py-4 h-full transition-all hover:scale-[1.02]" style={{ background: 'rgba(232,68,26,0.12)', border: '1px solid rgba(232,68,26,0.45)' }}>
                  <span className="block text-white text-sm font-black mb-1">Prix moyen du marché</span>
                  <span className="text-white/75 text-xs font-semibold leading-snug">Comparer nos prix 2027 à ceux des autres entreprises d’Île-de-France</span>
                </a>
              </li>
            </ul>
            <a href={PHONE_HREF} className="inline-flex items-center gap-2.5 font-black text-white px-8 py-4 rounded-2xl text-sm" style={{ background: ACCENT, boxShadow: '0 6px 28px rgba(232,68,26,0.4)' }}>
              <Phone className="w-4 h-4" />Devis gratuit : {PHONE}
            </a>
          </div>
        </section>

        {/* GARANTIES */}
        <div style={{ background: ACCENT }}>
          <div className="max-w-5xl mx-auto px-4 py-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {guarantees.map((g) => (
              <div key={g} className="flex items-center gap-1.5 text-white text-xs font-bold">
                <CheckCircle className="w-3.5 h-3.5 flex-shrink-0" />
                {g}
              </div>
            ))}
          </div>
        </div>

        {/* PRIX MOYEN 2027 : NOS PRIX FACE AU MARCHÉ */}
        <section id="prix-moyen-2027" className="py-16 md:py-20 px-4 scroll-mt-20" style={{ background: '#080808' }} aria-labelledby="titre-prix-moyen-2027">
          <div className="max-w-5xl mx-auto">
            <h2 id="titre-prix-moyen-2027" className="text-3xl sm:text-4xl font-black text-white text-center leading-tight mb-4">
              Prix moyen d’un traitement en <span style={{ color: '#F0562A' }}>2027</span> : nos prix face au marché
            </h2>
            <p className="text-white/70 text-center max-w-3xl mx-auto mb-10 leading-relaxed">
              Combien coûte un exterminateur en Île-de-France ? Le {RELEVE_PRIX_DATE}, nous avons relevé les prix de départ TTC publiés par {RELEVE_PRIX_NB} autres sociétés de désinsectisation et de dératisation d’Île-de-France, pour un logement de particulier. Voici, pour chaque nuisible, notre prix 2027, la moyenne de ces prix et la fourchette constatée. Chaque nuisible a sa page de prix détaillée : cliquez sur son nom.
            </p>
            <div className="overflow-x-auto rounded-2xl" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
              <table className="w-full text-sm text-left min-w-[680px]">
                <caption className="sr-only">Prix de départ 2027 par nuisible : notre prix, prix moyen et fourchette des prix publiés en Île-de-France</caption>
                <thead style={{ background: 'rgba(232,68,26,0.08)' }}>
                  <tr className="text-white">
                    <th scope="col" className="px-4 py-3 font-black">Nuisible</th>
                    <th scope="col" className="px-4 py-3 font-black">Notre prix 2027</th>
                    <th scope="col" className="px-4 py-3 font-black">Prix moyen du marché</th>
                    <th scope="col" className="px-4 py-3 font-black">Prix de départ publiés</th>
                  </tr>
                </thead>
                <tbody>
                  {LIGNES.map((l) => (
                    <tr key={l.slug} style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                      <th scope="row" className="px-4 py-4 text-white font-bold"><a href={`/tarifs/${l.slug}`} className="underline underline-offset-2">{l.nuisible}</a></th>
                      <td className="px-4 py-4"><span className="text-white/60 text-xs">dès </span><span className="font-black text-2xl" style={{ color: '#F0562A' }}>{l.notre} €</span></td>
                      <td className="px-4 py-4">{l.moyenne != null ? <span className="text-white font-bold text-lg">{l.moyenne} €</span> : <span className="text-white/60 text-xs">pas assez de prix publiés</span>}</td>
                      <td className="px-4 py-4 text-white/75">{l.nb >= 2 ? <>{l.min} à {l.max} € <span className="text-white/60 text-xs">({l.nb} entreprises)</span></> : l.nb === 1 ? <>{l.min} € <span className="text-white/60 text-xs">(une seule entreprise)</span></> : <span className="text-white/60 text-xs">aucun prix comparable</span>}{l.compare && <span className="block text-white/60 text-xs">{l.compare}</span>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-white/60 text-xs text-center mt-3 max-w-3xl mx-auto leading-relaxed">
              Prix TTC « à partir de » lus le {RELEVE_PRIX_DATE} sur les pages de prix publiques de {RELEVE_PRIX_NB} entreprises de lutte contre les nuisibles d’Île-de-France. Prix moyen : moyenne des prix de départ publiés, arrondie à l’euro, donnée seulement si au moins {MOYENNE_MIN} entreprises publient un prix comparable. Punaises de lit : prix du traitement complet quand l’entreprise affiche un prix par passage. Prix hors taxes et prix au mètre exclus.
            </p>

            <h3 className="text-2xl font-black text-white text-center mt-14 mb-6">Pourquoi notre prix est plus haut ou plus bas que la moyenne</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {LIGNES.map((l) => (
                <div key={l.slug} className="rounded-2xl p-5" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <p className="font-black text-white mb-1"><a href={`/tarifs/${l.slug}`} className="underline underline-offset-2">{l.nuisible}</a> : dès {l.notre} € <span className="text-white/60 font-semibold">{l.moyenne != null ? `(moyenne ${l.moyenne} €)` : '(pas de moyenne)'}</span></p>
                  <p className="text-xs font-bold mb-2" style={{ color: '#F0562A' }}>Compris : {l.inclus}</p>
                  <p className="text-white/70 text-sm leading-relaxed">{l.pourquoi}</p>
                </div>
              ))}
            </div>

            <h3 className="text-2xl font-black text-white text-center mt-14 mb-4">Traitement en urgence : le prix change-t-il ?</h3>
            <p className="text-white/70 text-center max-w-3xl mx-auto leading-relaxed">
              Non. Une intervention en urgence, le soir, le week-end ou un jour férié est facturée au même prix 2027 que le reste de la semaine : aucune majoration. Pour {liste(SANS_MOYENNE)}, trop peu d’entreprises publient un prix comparable pour calculer une moyenne fiable : nous affichons notre prix de départ, dans la grille ci-dessous.
            </p>
          </div>
        </section>

        {/* GRILLE TARIFS */}
        <section className="py-16 md:py-24 px-4" style={{ background: '#0d0d0d' }}>
          <h2 className="text-3xl sm:text-4xl font-black text-white text-center leading-tight mb-10">
            Grille des tarifs <span style={{ color: '#F0562A' }}>2027</span> de notre entreprise de désinsectisation
          </h2>
          <div className="max-w-6xl mx-auto space-y-8">
            {services.map(({ name, icon, href, tiers }) => (
              <div key={name} className="rounded-2xl overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.02)' }}>
                {/* Header service */}
                <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center justify-center w-10 h-10 rounded-xl flex-shrink-0" style={{ background: 'rgba(232,68,26,0.09)', border: '1px solid rgba(232,68,26,0.18)', color: '#F0562A' }}>
                      <PestIcon name={icon as PestKey} size={22} />
                    </span>
                    <h2 className="font-black text-white text-base">{name}</h2>
                  </div>
                  <div className="flex flex-wrap items-center justify-end gap-x-5 gap-y-2">
                    {prixHref(href) && (
                      <a href={prixHref(href)!} className="flex items-center gap-1.5 text-sm font-bold underline underline-offset-2 py-2" style={{ color: '#F0562A' }}>
                        Prix détaillé <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <a href={href} className="flex items-center gap-1.5 text-sm font-bold py-2 transition-all hover:opacity-80" style={{ color: '#F0562A' }}>
                      Voir le service <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
                {/* Tiers */}
                <div className="grid sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                  {tiers.map(({ label, price, unit, details, highlight }) => (
                    <div key={label} className="p-5 relative"
                      style={{ background: highlight ? 'rgba(232,68,26,0.05)' : 'transparent' }}>
                      {highlight && (
                        <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: `linear-gradient(90deg,transparent,${ACCENT},transparent)` }} />
                      )}
                      <p className="text-white/60 text-xs font-semibold mb-1.5 uppercase tracking-wide">{label}</p>
                      <p className="font-black mb-1.5" style={{ fontSize: '1.75rem', color: highlight ? ACCENT : '#fff', lineHeight: 1 }}>
                        {price ? (<><span className="text-white/60 text-sm font-semibold">dès </span>{price} €<span className="text-base">{unit}</span></>) : <span className="text-2xl">Sur devis</span>}
                      </p>
                      <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem', lineHeight: 1.5 }}>{details}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Note bas */}
          <div className="max-w-3xl mx-auto mt-10 rounded-2xl px-6 py-5 text-center" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.875rem', lineHeight: 1.75 }}>
              Prix TTC indicatifs « à partir de ». Le prix exact est établi sur place par le technicien, selon la superficie et le niveau d'infestation, puis confirmé par un devis écrit et gratuit avant l'intervention. Paiement possible par CB, virement ou espèces.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="relative py-20 px-4 overflow-hidden" style={{ background: ACCENT }}>
          <div className="absolute inset-0 opacity-[0.06] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle,#fff 1px,transparent 1px)', backgroundSize: '32px 32px' }} />
          <div className="relative max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4 leading-tight">Devis gratuit en 5 minutes</h2>
            <p className="text-white/75 text-base mb-10">Tarif confirmé avant intervention · 7j/7 · Aucune majoration nuit, week-end et jours fériés · Île-de-France</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a href={PHONE_HREF} className="inline-flex items-center gap-2.5 bg-white font-black px-9 py-4 rounded-2xl hover:scale-105 transition-all text-sm" style={{ color: '#B8330D' }}>
                <Phone className="w-4 h-4" />{PHONE}
              </a>
              <a href={WA} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 font-bold px-9 py-4 rounded-2xl border-2 border-white/80 text-white hover:bg-white/10 transition-all text-sm">
                WhatsApp <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>
        <FaqBloc page="/tarifs" titre="Nos tarifs : vos questions" items={[
          { q: 'Quels sont vos prix pour 2027 ?', a: 'En 2027 : nid de guêpes ou de frelons et chenilles processionnaires dès 89 € TTC, punaises de lit dès 290 € (2 passages inclus), cafards, rats, souris, fourmis, puces, acariens et anthrènes dès 120 €, pigeons et désinfection dès 150 €. Chaque nuisible a sa page de prix 2027 détaillée. Les cas plus lourds sont sur devis gratuit.' },
          { q: 'Quel est le prix moyen d’un traitement anti-nuisibles en Île-de-France ?', a: `D’après les prix de départ TTC publiés par ${RELEVE_PRIX_NB} entreprises franciliennes (relevé du ${RELEVE_PRIX_DATE}) : en moyenne ${liste(AVEC_MOYENNE.map((l) => `${l.moyenne} € pour ${l.pour}`))}. Le détail, nuisible par nuisible, est dans le tableau de cette page.` },
          { q: 'Pourquoi vos punaises de lit sont-elles plus chères que la moyenne ?', a: 'Notre prix de départ, 290 €, comprend toujours deux passages et une garantie d’un an. Certains prix de départ plus bas ne couvrent qu’un passage ; le deuxième passage, nécessaire pour les punaises nées des œufs, est alors facturé en plus.' },
          { q: 'Le devis est-il vraiment gratuit ?', a: 'Oui, gratuit et sans engagement. Vous connaissez le prix avant toute intervention, par téléphone ou après une photo envoyée sur WhatsApp.' },
          { q: 'Pourquoi des prix « à partir de » ?', a: 'Le prix dépend de la surface, de l’ampleur de l’infestation et de l’accès (hauteur d’un nid, nombre de pièces). Le prix de départ correspond au cas le plus simple ; le technicien confirme le tarif avant de commencer.' },
          { q: 'Vos prix sont-ils TTC ?', a: 'Oui, tous les prix affichés sont TTC.' },
          { q: 'Combien de passages sont inclus pour les punaises de lit ?', a: 'Deux passages sont toujours inclus, quelle que soit la méthode : insecticide, cryogénie, vapeur sèche ou protocole mixte.' },
          { q: 'Vos traitements sont-ils garantis ?', a: 'Oui, nos interventions sont garanties 1 an : si les nuisibles reviennent, notre technicien revient.' },
          { q: 'Les prix sont-ils les mêmes à Paris et dans le Val-de-Marne ?', a: 'Oui, nos prix de départ sont les mêmes à Paris et dans le Val-de-Marne.' },
          { q: 'Qui paie le traitement dans un logement loué ?', a: 'Le logement loué doit être exempt de toute infestation d’espèces nuisibles et parasites (loi du 6 juillet 1989, article 6). Prévenez votre propriétaire par écrit dès les premiers signes.' },
          { q: 'Le traitement écologique coûte-t-il plus cher ?', a: 'Le traitement écologique des punaises de lit par cryogénie commence au même prix, dès 290 € TTC avec 2 passages inclus. La dératisation sans raticide est établie sur devis gratuit, selon les accès à reboucher et le nombre de pièges.' },
        ]} />
              {signature}
            </main>
      <Footer />
    </>
  )
}
