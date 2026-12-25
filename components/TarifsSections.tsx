'use client'
// Sections ajoutées à /tarifs le 18/12/2026 (demande : « fais mieux qu'Express tout en gardant 2027 »).
// Règles respectées : seul le premier palier affiche un prix « dès » (sauf guêpes, frelons et chenilles),
// jamais de surface ni de prix au mètre, aucun concurrent cité, sources publiques uniquement, pas de tiret long.
import { useState } from 'react'
import { ArrowRight, CheckCircle, AlertTriangle, MessageCircle } from '@/components/icones'

const WA = 'https://wa.me/33768077219'
const OR = '#F0562A'
const carte = { background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }
const lien = 'underline underline-offset-2 font-bold'

export type Palier = { label: string; price: string | null; details: string }
export type FicheTarif = {
  name: string; slug: string | null; href: string; tiers: Palier[]
  inclus: string[]; varie: string[]; conseil: { texte: string; href?: string; lienTexte?: string }
  guides: { href: string; label: string }[]
}

/* ------------------------------------------------------------------ */
/* En bref 2027                                                         */
/* ------------------------------------------------------------------ */
export function EnBref2027() {
  const chiffres = [
    { v: '11', t: 'nuisibles avec leur page de prix 2027' },
    { v: '8', t: 'entreprises d’Île-de-France dans notre relevé de prix' },
    { v: '1 an', t: 'de garantie (3 mois pour les nids de guêpes et de frelons)' },
    { v: '2', t: 'passages toujours inclus pour les punaises de lit' },
  ]
  return (
    <section className="py-14 px-4" style={{ background: '#0d0d0d' }} aria-labelledby="en-bref-2027">
      <div className="max-w-4xl mx-auto">
        <h2 id="en-bref-2027" className="text-2xl sm:text-3xl font-black text-white text-center mb-5">En bref : combien coûte un traitement anti-nuisibles en 2027 ?</h2>
        <div className="rounded-2xl p-6 md:p-7" style={{ background: 'rgba(232,68,26,0.07)', border: '1px solid rgba(232,68,26,0.3)' }}>
          <p className="text-white/85 leading-relaxed">
            En Île-de-France, notre société de désinsectisation et de dératisation applique en 2027 ces prix de départ TTC : <strong className="text-white">nid de guêpes ou de frelons et chenilles processionnaires dès 89 €</strong>, <strong className="text-white">cafards, rats, souris, fourmis, puces, acariens et anthrènes dès 120 €</strong>, <strong className="text-white">pigeons et désinfection dès 150 €</strong>, <strong className="text-white">punaises de lit dès 290 € avec 2 passages inclus</strong>. Le même prix s’applique en urgence, le soir et le week-end. Un devis écrit et détaillé est obligatoire avant toute dératisation ou désinsectisation : le nôtre est gratuit et vous le recevez avant le début du traitement.
          </p>
        </div>
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
          {chiffres.map((c) => (
            <li key={c.t} className="rounded-2xl p-4 text-center" style={carte}>
              <span className="block font-black text-3xl" style={{ color: OR }}>{c.v}</span>
              <span className="block text-white/70 text-xs mt-1 leading-snug">{c.t}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Estimateur en 2 clics                                                */
/* ------------------------------------------------------------------ */
export function Estimateur({ fiches }: { fiches: FicheTarif[] }) {
  const [i, setI] = useState<number | null>(null)
  const [j, setJ] = useState<number | null>(null)
  const f = i != null ? fiches[i] : null
  const p = f && j != null ? f.tiers[j] : null
  const message = f && p ? `Bonjour, je voudrais un devis : ${f.name}, ${p.label}. Voici une photo.` : 'Bonjour, je voudrais un devis. Voici une photo.'
  return (
    <section id="estimer-mon-prix" className="py-16 px-4 scroll-mt-20" style={{ background: '#080808' }} aria-labelledby="titre-estimateur">
      <div className="max-w-4xl mx-auto">
        <h2 id="titre-estimateur" className="text-3xl sm:text-4xl font-black text-white text-center leading-tight mb-3">
          Estimez le prix de votre <span style={{ color: OR }}>intervention</span> en 2 clics
        </h2>
        <p className="text-white/70 text-center max-w-2xl mx-auto mb-8">Choisissez le nuisible, puis votre situation : vous voyez tout de suite notre prix de départ 2027, ou ce qu’il faut pour un devis gratuit.</p>

        <fieldset className="mb-6">
          <legend className="text-white font-black mb-3 text-center w-full">1. Quel nuisible ?</legend>
          <div className="flex flex-wrap justify-center gap-2">
            {fiches.map((x, k) => (
              <button key={x.name} type="button" aria-pressed={i === k} onClick={() => { setI(k); setJ(null) }}
                className="rounded-full px-4 py-2 text-sm font-bold transition-all"
                style={i === k ? { background: '#E8441A', color: '#fff' } : { background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.85)', border: '1px solid rgba(255,255,255,0.12)' }}>
                {x.name}
              </button>
            ))}
          </div>
        </fieldset>

        {f && (
          <fieldset className="mb-6">
            <legend className="text-white font-black mb-3 text-center w-full">2. Votre situation</legend>
            <div className="grid sm:grid-cols-3 gap-3">
              {f.tiers.map((t, k) => (
                <button key={t.label} type="button" aria-pressed={j === k} onClick={() => setJ(k)}
                  className="rounded-2xl p-4 text-left transition-all"
                  style={j === k ? { background: 'rgba(232,68,26,0.15)', border: '2px solid #E8441A' } : { ...carte }}>
                  <span className="block text-white font-bold">{t.label}</span>
                  <span className="block text-white/60 text-xs mt-1">{t.details}</span>
                </button>
              ))}
            </div>
          </fieldset>
        )}

        <div aria-live="polite">
          {f && p && (
            <div className="rounded-2xl p-6 text-center" style={{ background: 'rgba(232,68,26,0.08)', border: '1px solid rgba(232,68,26,0.4)' }}>
              {p.price ? (
                <p className="text-white text-lg">Votre prix de départ 2027 : <span className="font-black text-3xl" style={{ color: OR }}>dès {p.price} € TTC</span></p>
              ) : (
                <p className="text-white text-lg font-bold">Ce cas se chiffre <span style={{ color: OR }}>sur devis gratuit</span> : le prix dépend de ce que le technicien voit.</p>
              )}
              <p className="text-white/70 text-sm mt-2">Le prix exact est confirmé par un devis écrit avant l’intervention. Envoyez une photo : un technicien vous répond avec une estimation.</p>
              <div className="flex flex-col sm:flex-row justify-center gap-3 mt-5">
                <a href={`${WA}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3 font-black text-white text-sm" style={{ background: '#0E7A3E' }}>
                  <MessageCircle className="w-4 h-4" />Envoyer une photo sur WhatsApp
                </a>
                {f.slug && <a href={`/tarifs/${f.slug}`} className="inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3 font-bold text-white text-sm" style={{ border: '1px solid rgba(255,255,255,0.3)' }}>Prix détaillé : {f.name.toLowerCase()} <ArrowRight className="w-4 h-4" /></a>}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Détail par nuisible                                                  */
/* ------------------------------------------------------------------ */
export function DetailParNuisible({ fiches }: { fiches: FicheTarif[] }) {
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {fiches.map((f) => (
        <article key={f.name} id={f.slug ? `prix-${f.slug}` : undefined} className="rounded-2xl overflow-hidden scroll-mt-20" style={{ border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.02)' }}>
          <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
            <h3 className="font-black text-white text-lg">Prix 2027 : {f.name.toLowerCase()}</h3>
            <div className="flex flex-wrap gap-x-5 gap-y-1">
              {f.slug && <a href={`/tarifs/${f.slug}`} className={`text-sm ${lien}`} style={{ color: OR }}>Prix détaillé</a>}
              <a href={f.href} className={`text-sm ${lien}`} style={{ color: OR }}>Voir le service</a>
            </div>
          </div>
          <div className="p-6 grid lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3 overflow-x-auto">
              <table className="w-full text-sm text-left">
                <caption className="sr-only">Prix 2027 selon la situation : {f.name}</caption>
                <thead>
                  <tr className="text-white/60 text-xs uppercase tracking-wide">
                    <th scope="col" className="py-2 pr-3 font-semibold">Votre situation</th>
                    <th scope="col" className="py-2 pr-3 font-semibold">Notre prix 2027</th>
                    <th scope="col" className="py-2 font-semibold">Précisions</th>
                  </tr>
                </thead>
                <tbody>
                  {f.tiers.map((t) => (
                    <tr key={t.label} style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                      <th scope="row" className="py-3 pr-3 text-white font-bold">{t.label}</th>
                      <td className="py-3 pr-3 whitespace-nowrap">{t.price ? <><span className="text-white/60 text-xs">dès </span><span className="font-black text-xl" style={{ color: OR }}>{t.price} €</span></> : <span className="k-tb">Sur devis</span>}</td>
                      <td className="py-3 text-white/65">{t.details}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-4 rounded-xl px-4 py-3 text-sm text-white/80" style={{ background: 'rgba(232,68,26,0.07)', border: '1px solid rgba(232,68,26,0.2)' }}>
                <strong className="text-white">Conseil avant notre passage : </strong>{f.conseil.texte}{f.conseil.href && <> <a href={f.conseil.href} className={lien} style={{ color: OR }}>{f.conseil.lienTexte}</a></>}
              </p>
            </div>
            <div className="lg:col-span-2 space-y-5">
              <div>
                <p className="text-white font-black text-sm mb-2">Compris dans le prix</p>
                <ul className="space-y-1.5">
                  {f.inclus.map((x) => <li key={x} className="flex gap-2 text-sm text-white/75"><CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: OR }} aria-hidden="true" />{x}</li>)}
                </ul>
              </div>
              <div>
                <p className="text-white font-black text-sm mb-2">Ce qui fait varier le prix</p>
                <ul className="list-disc pl-5 space-y-1 text-sm text-white/70">{f.varie.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
              {f.guides.length > 0 && (
                <div>
                  <p className="text-white font-black text-sm mb-2">Pour aller plus loin</p>
                  <ul className="space-y-1 text-sm">{f.guides.map((g) => <li key={g.href}><a href={g.href} className={lien} style={{ color: OR }}>{g.label}</a></li>)}</ul>
                </div>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Ce qui fait varier le prix (vue d'ensemble)                          */
/* ------------------------------------------------------------------ */
const FACTEURS = [
  ['Le nombre de pièces touchées', 'Une infestation limitée à la chambre ou à la cuisine se traite plus vite qu’un logement entier.', 'Punaises de lit, cafards, puces, acariens'],
  ['Le niveau d’infestation', 'Quelques individus ou une colonie installée depuis des mois : le temps de traitement et les produits ne sont pas les mêmes.', 'Tous les nuisibles'],
  ['L’accès', 'Un nid à hauteur d’homme se détruit en quelques minutes ; un nid en toiture demande une perche, parfois une nacelle.', 'Guêpes, frelons, chenilles, pigeons'],
  ['La méthode choisie', 'Insecticide, cryogénie, vapeur sèche, pièges sans raticide : chaque méthode a son temps de pose et son matériel.', 'Punaises de lit, rats, souris'],
  ['Le type de lieu', 'Un commerce ou un restaurant demande souvent une attestation et un suivi, une copropriété un traitement des parties communes.', 'Rats, cafards, désinfection'],
  ['Les accès à reboucher', 'Les trous et passages de canalisations par où entrent les rongeurs se rebouchent pour éviter leur retour.', 'Rats, souris'],
] as const

export function FacteursPrix() {
  return (
    <div className="max-w-5xl mx-auto mt-14">
      <h3 className="text-2xl font-black text-white text-center mb-3">Ce qui fait varier le prix d’une intervention, en un tableau</h3>
      <p className="text-white/70 text-center max-w-3xl mx-auto mb-6 text-sm leading-relaxed">Nos prix de départ couvrent le cas le plus simple. Voici ce qui fait monter le devis, et pour quels nuisibles. Le technicien vous l’explique avant de commencer : vous acceptez ou non, sans frais.</p>
      <div className="overflow-x-auto rounded-2xl" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
        <table className="w-full text-sm text-left min-w-[640px]">
          <caption className="sr-only">Les facteurs qui font varier le prix d’un traitement anti-nuisibles</caption>
          <thead style={{ background: 'rgba(232,68,26,0.08)' }}>
            <tr className="text-white"><th scope="col" className="px-4 py-3 font-black">Facteur</th><th scope="col" className="px-4 py-3 font-black">Pourquoi il compte</th><th scope="col" className="px-4 py-3 font-black">Nuisibles concernés</th></tr>
          </thead>
          <tbody>
            {FACTEURS.map(([a, b, c]) => (
              <tr key={a} style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <th scope="row" className="px-4 py-3 text-white font-bold">{a}</th><td className="px-4 py-3 text-white/70">{b}</td><td className="px-4 py-3 text-white/70">{c}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Devis, droits et arnaques                                            */
/* ------------------------------------------------------------------ */
const MENTIONS_DEVIS = [
  'La date de rédaction',
  'Le nom et l’adresse de l’entreprise',
  'Votre nom et l’adresse de l’intervention',
  'La nature exacte de la prestation',
  'Le détail, en quantité et en prix, de chaque prestation et de chaque produit',
  'Le taux horaire de main-d’œuvre TTC et la façon dont le temps est compté',
  'Les frais de déplacement, s’il y en a',
  'Le total HT et TTC, avec le taux de TVA',
  'La durée de validité de l’offre',
  'La mention « devis gratuit » ou, s’il est payant, son prix',
]

const ARNAQUES = [
  { t: 'Un prix « ferme » annoncé au téléphone, sans rien voir', d: 'Sans photo ni visite, un professionnel donne une fourchette. Le prix définitif se fixe après constat, sur un devis écrit.' },
  { t: 'Quelqu’un sonne chez vous sans que vous ayez appelé', d: 'Une intervention vendue à la porte est le scénario le plus courant des litiges. Après un démarchage, vous avez 14 jours pour vous rétracter.' },
  { t: 'Pas de devis écrit et détaillé', d: 'Il est obligatoire pour toute dératisation ou désinsectisation. Sans devis, l’entreprise risque une amende administrative jusqu’à 3 000 € (entrepreneur individuel) ou 15 000 € (société).' },
  { t: 'Le paiement en espèces exigé tout de suite', d: 'Un professionnel sérieux accepte un paiement traçable (carte, virement) et vous remet une facture.' },
  { t: 'Aucune certification Certibiocide', d: 'Elle est obligatoire pour utiliser des produits biocides professionnels contre les nuisibles. Demandez à la voir : nos techniciens la présentent.' },
  { t: 'Un diagnostic alarmiste sans preuve', d: 'Exigez de voir les traces : déjections, mues, insectes, nid. Un exterminateur honnête vous montre ce qu’il a trouvé avant de proposer un traitement.' },
  { t: 'Une garantie orale ou floue', d: 'La garantie doit être écrite, avec sa durée et le nuisible couvert. La nôtre : 1 an, 3 mois pour les nids de guêpes et de frelons.' },
]

export function DevisEtDroits() {
  return (
    <section className="py-16 md:py-20 px-4" style={{ background: '#080808' }} aria-labelledby="titre-devis-droits">
      <div className="max-w-5xl mx-auto">
        <h2 id="titre-devis-droits" className="text-3xl sm:text-4xl font-black text-white text-center leading-tight mb-4">
          Devis obligatoire : les <span style={{ color: OR }}>10 mentions</span> à vérifier avant de signer
        </h2>
        <p className="text-white/70 text-center max-w-3xl mx-auto mb-8 leading-relaxed">
          Les prestations de dératisation et de désinsectisation font partie des activités pour lesquelles un devis préalable est obligatoire (fiche officielle service-public.fr « Devis obligatoire : activités concernées »). Voici ce qu’il doit contenir, quelle que soit la société de lutte contre les nuisibles. Nos devis reprennent ces 10 points.
        </p>
        <ol className="grid sm:grid-cols-2 gap-3 counter-reset">
          {MENTIONS_DEVIS.map((m, k) => (
            <li key={m} className="flex gap-3 rounded-xl p-4 text-sm text-white/80" style={carte}>
              <span className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center font-black text-white text-xs" style={{ background: '#E8441A' }}>{k + 1}</span>{m}
            </li>
          ))}
        </ol>

        <h3 className="text-2xl font-black text-white text-center mt-14 mb-3">Vos droits, en clair</h3>
        <ul className="max-w-3xl mx-auto space-y-3 text-white/80 text-sm leading-relaxed">
          <li className="flex gap-2"><CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: OR }} aria-hidden="true" /><span><strong className="text-white">Le devis vous engage seulement quand vous le signez</strong>, avec la mention « bon pour travaux » ou « bon pour accord ». Avant, vous êtes libre.</span></li>
          <li className="flex gap-2"><CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: OR }} aria-hidden="true" /><span><strong className="text-white">14 jours pour vous rétracter</strong> si vous avez accepté un devis à la suite d’un démarchage. Ce délai ne s’applique pas à une intervention d’urgence que vous avez vous-même demandée.</span></li>
          <li className="flex gap-2"><CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: OR }} aria-hidden="true" /><span><strong className="text-white">Acompte ou arrhes</strong> : un acompte vous engage ; des arrhes vous permettent de renoncer en les perdant. Quand le devis ne précise rien, la somme versée compte comme des arrhes.</span></li>
          <li className="flex gap-2"><CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: OR }} aria-hidden="true" /><span><strong className="text-white">Un litige ?</strong> Signalez-le sur SignalConso, le service public de signalement des consommateurs.</span></li>
        </ul>

        <h3 id="arnaques" className="text-2xl font-black text-white text-center mt-14 mb-3 scroll-mt-20">Les 7 signes d’une arnaque aux nuisibles</h3>
        <p className="text-white/70 text-center max-w-3xl mx-auto mb-6 text-sm">Avant de choisir une société de dératisation ou de désinsectisation, surtout en urgence, vérifiez ces 7 points. Le détail est dans notre article <a href="/blog/arnaques-deratisation-nuisibles" className={lien} style={{ color: OR }}>arnaques à la dératisation et aux nuisibles</a>.</p>
        <ol className="grid md:grid-cols-2 gap-4">
          {ARNAQUES.map((a, k) => (
            <li key={a.t} className="rounded-2xl p-5" style={carte}>
              <p className="flex gap-2 font-black text-white mb-2"><AlertTriangle className="w-5 h-5 flex-shrink-0" style={{ color: OR }} aria-hidden="true" />{k + 1}. {a.t}</p>
              <p className="k-p7">{a.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Insectes qui ne valent pas un euro de traitement                     */
/* ------------------------------------------------------------------ */
const INUTILES = [
  { n: 'Fourmis volantes', d: 'Un essaimage dure quelques heures à quelques jours : on aspire les fourmis ailées et on repère d’où elles sortent.', href: '/blog/fourmis-volantes-maison' },
  { n: 'Araignée Nosferatu', d: 'Sa morsure est rare et bénigne : un verre et une feuille de papier suffisent pour la remettre dehors.', href: '/blog/araignee-vampire-nosferatu-dangereuse' },
  { n: 'Punaise diabolique', d: 'Elle ne pique pas et ne transmet rien. Elle cherche un abri à l’automne : on calfeutre et on aspire.', href: '/blog/punaise-diabolique' },
  { n: 'Punaise du colza', d: 'Une invasion passagère, inoffensive pour vous : elle repart d’elle-même.', href: '/blog/punaise-colza-invasion-idf-2026' },
  { n: 'Poisson d’argent', d: 'Inoffensif, il signale surtout de l’humidité : on aère et on assèche avant de penser au traitement.', href: '/blog/poisson-d-argent-maison-causes-solutions' },
  { n: 'Cafard de jardin', d: 'Il entre l’été par la fenêtre, attiré par la lumière, et ne s’installe pas dans un logement.', href: '/blog/insectes-qui-ressemblent-aux-cafards' },
  { n: 'Cloporte', d: 'Ce petit crustacé ne mord pas et n’abîme rien : il indique seulement un coin humide.' },
  { n: 'Scutigère', d: 'Ce mille-pattes rapide est inoffensif et même utile : il mange d’autres insectes.' },
  { n: 'Gendarme', d: 'Rouge et noir, il vit dehors sur les plantes et n’entre pas pour se nourrir.' },
]

export function InsectesInutiles() {
  return (
    <section className="py-16 px-4" style={{ background: '#0d0d0d' }} aria-labelledby="titre-inutiles">
      <div className="max-w-5xl mx-auto">
        <h2 id="titre-inutiles" className="text-3xl sm:text-4xl font-black text-white text-center leading-tight mb-4">
          9 insectes qui ne valent <span style={{ color: OR }}>pas un euro</span> de traitement
        </h2>
        <p className="text-white/70 text-center max-w-3xl mx-auto mb-8 leading-relaxed">Un exterminateur honnête vous dit aussi quand il ne faut rien payer. Pour ces espèces, un conseil suffit. Un doute ? Envoyez une photo sur WhatsApp : la réponse est gratuite.</p>
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {INUTILES.map((x) => (
            <li key={x.n} className="rounded-2xl p-5" style={carte}>
              <p className="font-black text-white mb-1">{x.href ? <a href={x.href} className={lien}>{x.n}</a> : x.n}</p>
              <p className="k-p7">{x.d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Qui paie + coût de ne rien faire                                     */
/* ------------------------------------------------------------------ */
export function QuiPaie() {
  const blocs = [
    { t: 'Locataire ou propriétaire', d: 'Le bailleur doit remettre un logement « exempt de toute infestation d’espèces nuisibles et parasites » (loi du 6 juillet 1989, article 6). Prévenez-le par écrit dès les premiers signes ; nous établissons le devis au nom de celui qui paie.', href: '/blog/nuisibles-location-copropriete-qui-paie', l: 'Location et copropriété : qui paie ?' },
    { t: 'Copropriété', d: 'Les caves, locaux poubelles et parties communes relèvent du syndicat des copropriétaires, représenté par le syndic (loi du 10 juillet 1965, article 18). Traiter tout l’immeuble en même temps évite que les nuisibles passent d’un logement à l’autre.', href: '/blog/nuisibles-location-copropriete-qui-paie', l: 'Nuisibles en copropriété' },
    { t: 'Assurance habitation', d: 'La prise en charge dépend de votre contrat : relisez les garanties et les exclusions avant d’engager les frais, et gardez le devis et la facture.', href: '/blog/nuisibles-assurance-habitation-prise-en-charge', l: 'Nuisibles et assurance habitation' },
    { t: 'Frelon asiatique', d: 'La loi du 14 mars 2025 organise la lutte contre le frelon asiatique par un plan national et des plans départementaux. Renseignez-vous auprès de votre mairie avant l’intervention.', href: '/blog/frelon-asiatique-loi-2025-qui-prevenir', l: 'Frelon asiatique : la loi de 2025' },
  ]
  const couts = [
    { v: '866 €', t: 'dépensés en moyenne par an par un ménage infesté par les punaises de lit, d’abord en nettoyage et en traitements (Anses, 2023).' },
    { v: '11 %', t: 'des ménages français auraient connu des punaises de lit entre 2017 et 2022 (Anses, 2023).' },
    { v: '8 semaines', t: 'l’âge auquel une femelle surmulot peut se reproduire, avec ensuite 3 à 5 portées par an (Ville de Paris).' },
    { v: '886', t: 'cas de leptospirose signalés en France en 2024, maladie dont le rat est le principal réservoir en ville ; 74 % des malades ont été hospitalisés (Santé publique France).' },
  ]
  return (
    <section className="py-16 md:py-20 px-4" style={{ background: '#080808' }} aria-labelledby="titre-qui-paie">
      <div className="max-w-5xl mx-auto">
        <h2 id="titre-qui-paie" className="text-3xl sm:text-4xl font-black text-white text-center leading-tight mb-8">
          Locataire, propriétaire, syndic : <span style={{ color: OR }}>qui paie</span> le traitement ?
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          {blocs.map((b) => (
            <div key={b.t} className="rounded-2xl p-5" style={carte}>
              <h3 className="font-black text-white mb-2">{b.t}</h3>
              <p className="text-white/70 text-sm leading-relaxed mb-3">{b.d}</p>
              <a href={b.href} className={`text-sm ${lien}`} style={{ color: OR }}>{b.l}</a>
            </div>
          ))}
        </div>

        <h3 className="text-2xl font-black text-white text-center mt-14 mb-3">Le vrai coût d’attendre avant d’appeler</h3>
        <p className="text-white/70 text-center max-w-3xl mx-auto mb-6 text-sm">Un traitement rapide coûte presque toujours moins cher qu’une infestation installée. Les chiffres publics le montrent.</p>
        <ul className="grid sm:grid-cols-2 gap-4">
          {couts.map((c) => (
            <li key={c.v} className="rounded-2xl p-5" style={carte}>
              <span className="block font-black text-3xl mb-1" style={{ color: OR }}>{c.v}</span>
              <span className="text-white/75 text-sm leading-relaxed">{c.t}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Index A à Z                                                          */
/* ------------------------------------------------------------------ */
const INDEX: [string, string, string | null][] = [
  ['Acarien de la poussière', 'dès 120 €', '/tarifs/acariens'],
  ['Anthrène des tapis', 'dès 120 €', '/tarifs/anthrenes'],
  ['Araignée Nosferatu', 'aucun traitement nécessaire', '/blog/araignee-vampire-nosferatu-dangereuse'],
  ['Blatte germanique (petit cafard)', 'dès 120 €', '/tarifs/cafards'],
  ['Blatte orientale (gros cafard noir)', 'dès 120 €', '/tarifs/cafards'],
  ['Cafard de jardin', 'aucun traitement nécessaire', '/blog/insectes-qui-ressemblent-aux-cafards'],
  ['Chenille processionnaire du pin', 'dès 89 €', '/tarifs/chenilles-processionnaires'],
  ['Chenille processionnaire du chêne', 'dès 89 €', '/tarifs/chenilles-processionnaires'],
  ['Désinfection d’un logement', 'dès 150 €', '/tarifs/desinfection'],
  ['Fourmi noire des jardins', 'dès 120 €', '/tarifs/fourmis'],
  ['Fourmi Tapinoma (supercolonie)', 'sur devis', '/blog/tapinoma-magnum-fourmi-invasive'],
  ['Fourmi charpentière', 'sur devis', '/tarifs/fourmis'],
  ['Fourmi volante', 'en général aucun traitement', '/blog/fourmis-volantes-maison'],
  ['Frelon asiatique', 'dès 89 €', '/tarifs/guepes-frelons'],
  ['Frelon européen', 'dès 89 €', '/tarifs/guepes-frelons'],
  ['Guêpe', 'dès 89 €', '/tarifs/guepes-frelons'],
  ['Logement encombré (syndrome de Diogène)', 'sur devis', '/services/nettoyage-diogene'],
  ['Mite alimentaire et mite des vêtements', 'dès 120 €', '/tarifs/mites'],
  ['Pigeon', 'dès 150 €', '/tarifs/pigeons'],
  ['Poisson d’argent', 'conseil gratuit sur photo', '/blog/poisson-d-argent-maison-causes-solutions'],
  ['Puce du chat et du chien', 'dès 120 €', '/tarifs/puces'],
  ['Punaise de lit', 'dès 290 € (2 passages inclus)', '/tarifs/punaises-de-lit'],
  ['Punaise diabolique', 'aucun traitement nécessaire', '/blog/punaise-diabolique'],
  ['Rat brun (surmulot)', 'dès 120 €', '/tarifs/deratisation'],
  ['Rat noir', 'dès 120 €', '/tarifs/deratisation'],
  ['Souris domestique', 'dès 120 €', '/tarifs/deratisation'],
]

export function IndexAZ() {
  return (
    <section className="py-16 px-4" style={{ background: '#0d0d0d' }} aria-labelledby="titre-index">
      <div className="max-w-4xl mx-auto">
        <h2 id="titre-index" className="text-3xl sm:text-4xl font-black text-white text-center leading-tight mb-4">
          Le prix de chaque nuisible, <span style={{ color: OR }}>de A à Z</span>
        </h2>
        <p className="text-white/70 text-center max-w-2xl mx-auto mb-8">25 nuisibles courants en Île-de-France, avec le prix de départ 2027 de notre société de dératisation et de désinsectisation. Touchez un nom pour voir le détail.</p>
        <div className="overflow-x-auto rounded-2xl" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
          <table className="w-full text-sm text-left">
            <caption className="sr-only">Prix 2027 par espèce de nuisible, de A à Z</caption>
            <thead style={{ background: 'rgba(232,68,26,0.08)' }}>
              <tr className="text-white"><th scope="col" className="px-4 py-3 font-black">Nuisible</th><th scope="col" className="px-4 py-3 font-black">Prix 2027</th></tr>
            </thead>
            <tbody>
              {INDEX.map(([n, p, h]) => (
                <tr key={n} style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                  <th scope="row" className="px-4 py-2.5 text-white font-semibold">{h ? <a href={h} className="underline underline-offset-2">{n}</a> : n}</th>
                  <td className="px-4 py-2.5" style={{ color: p.startsWith('dès') ? OR : 'rgba(255,255,255,0.7)' }}>{p}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Sources et méthode                                                   */
/* ------------------------------------------------------------------ */
const SOURCES = [
  { l: 'Service-public.fr, Devis obligatoire : activités concernées (dératisation et désinsectisation, mentions, amende, rétractation)', u: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F31144' },
  { l: 'Loi n° 89-462 du 6 juillet 1989 tendant à améliorer les rapports locatifs, article 6 (Légifrance)', u: 'https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000509310' },
  { l: 'Loi n° 65-557 du 10 juillet 1965 fixant le statut de la copropriété, article 18 (Légifrance)', u: 'https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000880200' },
  { l: 'Arrêté du 9 octobre 2013 relatif à l’exercice de l’activité d’utilisateur professionnel de produits biocides, Certibiocide (AIDA, Ineris)', u: 'https://aida.ineris.fr/reglementation/arrete-091013-relatif-conditions-dexercice-lactivite-dutilisateur-professionnel' },
  { l: 'Loi n° 2025-237 du 14 mars 2025 visant à endiguer la prolifération du frelon asiatique (AIDA, Ineris)', u: 'https://aida.ineris.fr/reglementation/loi-ndeg-2025-237-140325-visant-a-endiguer-proliferation-frelon-asiatique-a' },
  { l: 'Anses, avis du 3 juillet 2023 sur les punaises de lit, saisine 2021-SA-0147', u: 'https://www.vie-publique.fr/files/rapports/fichiers_joints/290435_AVIS.pdf' },
  { l: 'Santé publique France, Leptospirose en France en 2024', u: 'https://www.santepubliquefrance.fr/leptospirose/bulletin-national/leptospirose-en-france-en-2024-donnees-de-la-declaration-obligatoire' },
  { l: 'Ville de Paris, Comment Paris lutte contre les rats', u: 'https://www.paris.fr/pages/les-rats-a-paris-le-saviez-vous-6418' },
  { l: 'SignalConso, service public de signalement des consommateurs', u: 'https://signal.conso.gouv.fr/' },
]

export function SourcesMethode({ date, nb }: { date: string; nb: number }) {
  return (
    <section className="py-14 px-4" style={{ background: '#080808' }} aria-labelledby="titre-sources-tarifs">
      <div className="max-w-3xl mx-auto">
        <h2 id="titre-sources-tarifs" className="text-2xl font-black text-white text-center mb-4">Sources et méthode de nos prix 2027</h2>
        <p className="text-white/70 text-sm leading-relaxed mb-5">
          Nos prix sont ceux que nous appliquons en 2027 en Île-de-France, TTC, pour un particulier. Le prix moyen du marché vient d’un relevé fait le {date} sur les pages de prix publiques de {nb} entreprises franciliennes de lutte contre les nuisibles : prix TTC « à partir de », prix hors taxes et prix au mètre exclus, moyenne donnée seulement à partir de 3 prix comparables. Nous ne citons aucune entreprise. Les règles et chiffres officiels viennent de :
        </p>
        <ul className="space-y-2 text-sm list-disc pl-5">
          {SOURCES.map((s) => <li key={s.u} className="text-white/70"><a href={s.u} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 text-white/85">{s.l}</a></li>)}
        </ul>
      </div>
    </section>
  )
}
