'use client'

import FaqBloc from '@/components/FaqBloc'
import { Phone, CheckCircle, ArrowRight } from '@/components/icones'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { EnBref2027, Estimateur, DetailParNuisible, FacteursPrix, DevisEtDroits, InsectesInutiles, QuiPaie, IndexAZ, SourcesMethode, type FicheTarif } from '@/components/TarifsSections'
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
const services: FicheTarif[] = [
  {
    name: 'Guêpes & Frelons', slug: 'guepes-frelons', href: '/services/guepes-frelons',
    tiers: [
      { label: 'Nid accessible', price: '89', details: 'Jusqu\'à 5 m environ : auvent, cabanon, haie' },
      { label: 'Nid en hauteur', price: '149', details: 'Perche télescopique' },
      { label: 'Nid difficile d\'accès', price: '199', details: 'Toiture, combles, cheminée. Nacelle : sur devis' },
    ],
    inclus: ['Guêpes, frelon asiatique et frelon européen', 'Destruction du nid en un passage', 'Retour si l’activité dure plus de 48 h', 'Garantie 3 mois si un nouveau nid se forme'],
    varie: ['La hauteur et l’accès du nid', 'Un nid dans un mur, un coffre de volet ou une cheminée', 'Le nombre de nids'],
    conseil: { texte: 'ne bouchez jamais l’entrée du nid : les insectes cherchent une autre sortie, parfois vers l’intérieur. Restez à distance en attendant le technicien.', href: '/blog/nid-de-guepes-que-faire', lienTexte: 'Nid de guêpes : que faire ?' },
    guides: [{ href: '/blog/frelon-asiatique-tout-savoir', label: 'Frelon asiatique : tout savoir' }, { href: '/destruction-nid-guepes/val-de-marne', label: 'Destruction de nid dans le Val-de-Marne' }],
  },
  {
    name: 'Punaises de lit', slug: 'punaises-de-lit', href: '/services/punaises-de-lit',
    tiers: [
      { label: 'Studio ou T1', price: '290', details: '2 passages inclus, inspection de toutes les pièces' },
      { label: 'T2 ou T3', price: null, details: '2 passages inclus. Insecticide, cryogénie ou vapeur sèche' },
      { label: 'T4, maison ou forte infestation', price: null, details: '2 passages inclus, prix après inspection' },
    ],
    inclus: ['2 passages, le second pour les punaises nées des œufs', 'Inspection de toutes les pièces', 'Méthode au choix : insecticide, cryogénie ou vapeur sèche', 'Véhicule discret (banalisé) sur demande', 'Garantie 1 an'],
    varie: ['Le nombre de pièces touchées', 'Le niveau d’infestation : literie seule ou tout le logement', 'La méthode choisie', 'L’encombrement du logement'],
    conseil: { texte: 'ne déplacez pas votre matelas ni vos affaires dans une autre pièce, vous risquez d’y emporter les punaises. N’utilisez pas de fumigène.', href: '/blog/preparer-logement-traitement-punaises-de-lit', lienTexte: 'Préparer son logement avant le traitement' },
    guides: [{ href: '/services/cryogenie-punaises-de-lit', label: 'La cryogénie, sans insecticide' }, { href: '/blog/fumigene-punaises-de-lit', label: 'Fumigène contre les punaises : pourquoi éviter' }],
  },
  {
    name: 'Cafards & Blattes', slug: 'cafards', href: '/services/cafards-blattes',
    tiers: [
      { label: 'T1 ou T2', price: '120', details: 'Gel appât professionnel' },
      { label: 'Grand logement', price: null, details: 'Ou infestation marquée' },
      { label: 'Local professionnel', price: null, details: 'Restaurant, commerce, attestation fournie' },
    ],
    inclus: ['Gel appât professionnel dans les zones chaudes (cuisine, salle de bain)', 'Identification de l’espèce', 'Conseils pour couper l’eau et la nourriture aux blattes', 'Garantie 1 an'],
    varie: ['L’espèce : blatte germanique ou orientale', 'Le nombre de pièces touchées', 'Un immeuble entier, avec gaines et vide-ordures'],
    conseil: { texte: 'évitez les bombes et les fumigènes avant notre passage : ils dispersent les blattes dans les murs et rendent le traitement plus long.', href: '/blog/fumigene-anti-cafard', lienTexte: 'Fumigène anti-cafard : le piège' },
    guides: [{ href: '/blog/cafards-appartement-causes-solutions', label: 'Cafards en appartement : causes et solutions' }, { href: '/cafards/val-de-marne', label: 'Traitement des cafards dans le Val-de-Marne' }],
  },
  {
    name: 'Dératisation / Rongeurs', slug: 'deratisation', href: '/services/deratisation',
    tiers: [
      { label: 'Appartement', price: '120', details: 'Rats ou souris, postes sécurisés ou pièges' },
      { label: 'Commerce, restaurant', price: null, details: 'Attestation fournie' },
      { label: 'Copropriété, contrat annuel', price: null, details: 'Parties communes, passages réguliers' },
    ],
    inclus: ['Déplacement compris', 'Recherche des entrées des rongeurs', 'Postes d’appâtage sécurisés ou pièges, selon votre choix', 'Garantie 1 an'],
    varie: ['Rats ou souris', 'Le nombre d’accès à reboucher', 'Une maison avec cave, combles et jardin', 'Le choix d’une dératisation sans raticide'],
    conseil: { texte: 'ne touchez jamais les crottes à mains nues et ne les balayez pas à sec : le rat est le principal réservoir de la leptospirose en ville.', href: '/blog/crottes-de-rat-ou-de-souris-reconnaitre', lienTexte: 'Crottes de rat ou de souris ?' },
    guides: [{ href: '/services/deratisation-ecologique', label: 'Dératisation sans raticide' }, { href: '/blog/un-rat-vu-combien-en-tout', label: 'Un rat vu : combien en tout ?' }],
  },
  {
    name: 'Fourmis', slug: 'fourmis', href: '/services/fourmis',
    tiers: [
      { label: 'Appartement', price: '120', details: 'Gel appât sur les pistes' },
      { label: 'Maison avec jardin', price: null, details: 'Intérieur et extérieur' },
      { label: 'Fourmis charpentières', price: null, details: 'Bois, charpente. Supercolonie : sur devis' },
    ],
    inclus: ['Identification de l’espèce', 'Gel appât posé sur les pistes', 'Recherche du nid et des points d’entrée', 'Garantie 1 an'],
    varie: ['L’espèce de fourmi', 'Un nid à l’intérieur ou dehors', 'La présence d’une colonie à plusieurs reines'],
    conseil: { texte: 'ne pulvérisez pas d’insecticide sur les pistes : vous tuez les ouvrières visibles sans atteindre la reine, et la colonie se disperse.', href: '/blog/fourmis-dans-la-cuisine-se-debarrasser', lienTexte: 'Fourmis dans la cuisine' },
    guides: [{ href: '/fourmis', label: 'Les 11 espèces de fourmis d’Île-de-France' }],
  },
  {
    name: 'Pigeons', slug: 'pigeons', href: '/services/pigeons',
    tiers: [
      { label: 'Balcon, rebord', price: '150', details: 'Pics ou filet anti-pigeons, pose comprise' },
      { label: 'Terrasse, corniches', price: null, details: 'Filet ou pics sur mesure' },
      { label: 'Façade, toiture', price: null, details: 'Étude technique, nacelle si besoin' },
    ],
    inclus: ['Diagnostic des zones de pose', 'Fourniture et pose des pics ou du filet', 'Garantie 1 an'],
    varie: ['La hauteur et l’accès', 'Le dispositif : pics ou filet', 'Le besoin d’une nacelle'],
    conseil: { texte: 'nettoyez les fientes avec des gants et un masque, en les humidifiant d’abord : leurs poussières sèches irritent les voies respiratoires.', href: '/blog/depigeonnage-balcon-filet-nettoyage', lienTexte: 'Dépigeonnage d’un balcon' },
    guides: [{ href: '/blog/nid-de-pigeon-balcon-enlever', label: 'Nid de pigeon sur le balcon' }],
  },
  {
    name: 'Désinfection', slug: 'desinfection', href: '/services/desinfection',
    tiers: [
      { label: 'Studio ou T1', price: '150', details: 'Attestation fournie' },
      { label: 'T2 ou T3', price: null, details: 'Air et surfaces' },
      { label: 'Maison, local professionnel', price: null, details: 'Selon la surface et la contamination' },
    ],
    inclus: ['Traitement de l’air et des surfaces', 'Attestation de désinfection', 'Garantie 1 an'],
    varie: ['La taille du logement ou du local', 'Le type de contamination', 'Une désinfection après dératisation'],
    conseil: { texte: 'aérez et retirez ce qui peut l’être avant notre arrivée ; signalez-nous toute personne fragile dans le logement.' },
    guides: [],
  },
  {
    name: 'Nettoyage syndrome de Diogène', slug: null, href: '/services/nettoyage-diogene',
    tiers: [
      { label: 'Logement encombré', price: null, details: 'Débarras, nettoyage et désinfection compris' },
      { label: 'Insalubrité sévère', price: null, details: 'Nuisibles traités, garantie 1 an' },
      { label: 'Bailleurs, syndics, tuteurs', price: null, details: 'Devis au nom du payeur, rapport remis' },
    ],
    inclus: ['Débarras et évacuation', 'Nettoyage et désinfection', 'Traitement des nuisibles, garanti 1 an', 'Rapport remis au payeur'],
    varie: ['Le volume à évacuer', 'La présence de rongeurs ou d’insectes', 'L’étage et l’accès'],
    conseil: { texte: 'quand des rats sont présents, la dératisation se fait avant de vider le logement, pour qu’ils ne partent pas chez les voisins.', href: '/blog/deratisation-logement-syndrome-diogene', lienTexte: 'Vidéo : Diogène et rats' },
    guides: [],
  },
  {
    name: 'Chenilles processionnaires', slug: 'chenilles-processionnaires', href: '/services/chenilles-processionnaires',
    tiers: [
      { label: 'Nid accessible', price: '89', details: 'Retrait et destruction du nid' },
      { label: 'Nid en hauteur', price: '149', details: 'Perche télescopique' },
      { label: 'Grand arbre, nacelle', price: null, details: 'Selon la hauteur et le nombre de nids' },
    ],
    inclus: ['Retrait et destruction des nids', 'Équipement contre les poils urticants', 'Conseils pour l’année suivante'],
    varie: ['La hauteur de l’arbre', 'Le nombre de nids', 'Pin ou chêne'],
    conseil: { texte: 'ne touchez ni les chenilles ni le nid, même vide : les poils urticants atteignent la peau, les yeux et surtout la gueule des chiens.', href: '/blog/chenilles-processionnaires-cycle-dangers', lienTexte: 'Chenilles : cycle et dangers' },
    guides: [{ href: '/blog/chenilles-processionnaires-traitement-prevention', label: 'Traitement et prévention' }],
  },
  {
    name: 'Puces', slug: 'puces', href: '/services/puces',
    tiers: [
      { label: 'Appartement', price: '120', details: 'Sols, textiles et couchage de l\'animal' },
      { label: 'Maison', price: null, details: 'Toutes les pièces, garage et véranda' },
      { label: 'Professionnels', price: null, details: 'Locations meublées, hôtels, pensions' },
    ],
    inclus: ['Sols, tapis, canapés et couchage de l’animal', 'Conseils pour l’animal', 'Garantie 1 an'],
    varie: ['La taille du logement', 'La présence d’un animal', 'Un parquet ancien, plein d’interstices'],
    conseil: { texte: 'faites traiter votre animal chez le vétérinaire le même jour que le logement, sinon les puces reviennent.', href: '/blog/puces-maison-sans-animal', lienTexte: 'Des puces sans animal ?' },
    guides: [],
  },
  {
    name: 'Mites', slug: 'mites', href: '/services/mites',
    tiers: [
      { label: 'Une pièce', price: '120', details: 'Cuisine ou penderie, recherche du foyer comprise' },
      { label: 'Logement complet', price: null, details: 'Cuisine, dressings, tapis, combles, cave' },
      { label: 'Professionnels', price: null, details: 'Restaurants, épiceries, hôtels, boutiques' },
    ],
    inclus: ['Identification de l’espèce sur photo', 'Recherche du foyer', 'Traitement des fentes et des cachettes', 'Garantie 1 an'],
    varie: ['Mite alimentaire ou mite des vêtements', 'Le nombre de pièces', 'Les tapis et textiles fragiles'],
    conseil: { texte: 'photographiez le papillon avant de tout vider : l’espèce dit où chercher le foyer.', href: '/blog/mites-alimentaires-ou-mites-des-vetements-difference', lienTexte: 'Quelle mite avez-vous ?' },
    guides: [],
  },
  {
    name: 'Acariens', slug: 'acariens', href: '/services/acariens',
    tiers: [
      { label: 'Une chambre', price: '120', details: 'Matelas, sommier et oreillers à la vapeur sèche' },
      { label: 'Logement complet', price: null, details: 'Literie, canapés, tapis, rideaux' },
      { label: 'Professionnels', price: null, details: 'Hôtels, crèches, locations meublées' },
    ],
    inclus: ['Vapeur sèche sur matelas, sommier et oreillers', 'Conseils d’aération et de lavage', 'Garantie 1 an'],
    varie: ['Le nombre de chambres', 'Les canapés, tapis et rideaux à traiter'],
    conseil: { texte: 'aérez la chambre chaque jour et lavez draps et taies à haute température : c’est ce qui fait durer le résultat.', href: '/blog/acariens-matelas', lienTexte: 'Acariens du matelas' },
    guides: [],
  },
  {
    name: 'Anthrènes', slug: 'anthrenes', href: '/services/anthrenes',
    tiers: [
      { label: 'Une pièce', price: '120', details: 'Recherche du foyer et traitement des textiles' },
      { label: 'Logement complet', price: null, details: 'Plusieurs pièces, tapis, dressings, combles' },
      { label: 'Professionnels', price: null, details: 'Boutiques, hôtels, collections' },
    ],
    inclus: ['Recherche du foyer (plinthes, tapis, nids d’oiseaux)', 'Traitement des textiles', 'Garantie 1 an'],
    varie: ['Le nombre de pièces', 'Les tapis, dressings et combles'],
    conseil: { texte: 'ne jetez pas vos textiles avant notre passage : ils nous aident à trouver le foyer. Passez l’aspirateur le long des plinthes.', href: '/blog/anthrenes-origine-traitement', lienTexte: 'Anthrènes : origine et traitement' },
    guides: [],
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
  { n: 'Mites', p: '120', href: '/tarifs/mites' },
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

        <EnBref2027 />
        <Estimateur fiches={services} />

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
                      <td className="px-4 py-4 text-white/75">{l.moyenne != null ? <>{l.min} à {l.max} € <span className="text-white/60 text-xs">({l.nb} entreprises)</span>{l.compare && <span className="block text-white/60 text-xs">{l.compare}</span>}</> : <span className="text-white/60 text-xs">pas de fourchette fiable</span>}</td>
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
                  <p className="k-p7">{l.pourquoi}</p>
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
          <p className="text-white/70 text-center max-w-3xl mx-auto -mt-4 mb-10 leading-relaxed">Pour chaque nuisible : le prix de départ 2027, ce qui passe sur devis, ce qui est compris, ce qui fait varier le prix et le conseil de nos techniciens avant le traitement. En urgence, le prix reste le même.</p>
          <DetailParNuisible fiches={services} />
          <FacteursPrix />

          {/* Note bas */}
          <div className="max-w-3xl mx-auto mt-10 rounded-2xl px-6 py-5 text-center" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.875rem', lineHeight: 1.75 }}>
              Prix TTC indicatifs « à partir de ». Le prix exact est établi sur place par le technicien, selon la superficie et le niveau d'infestation, puis confirmé par un devis écrit et gratuit avant l'intervention. Paiement possible par CB, virement ou espèces.
            </p>
          </div>
        </section>

        <DevisEtDroits />
        <InsectesInutiles />
        <QuiPaie />
        <IndexAZ />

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
          { q: 'Un traitement en urgence coûte-t-il plus cher ?', a: 'Non. Une intervention en urgence, le soir, le week-end ou un jour férié est facturée au même prix 2027 que le reste de la semaine. Pour un nid de frelons qui menace, appelez directement le 07 68 07 72 19.' },
          { q: 'Combien coûte un exterminateur en Île-de-France ?', a: `Selon notre relevé du ${RELEVE_PRIX_DATE} auprès de ${RELEVE_PRIX_NB} entreprises franciliennes, le prix de départ moyen tourne autour de 120 à 130 € pour les cafards, les rats, les souris et les fourmis, et autour de 260 € pour un traitement complet des punaises de lit. Nos prix 2027 sont dans le tableau de cette page.` },
          { q: 'Un devis est-il obligatoire avant une dératisation ou une désinsectisation ?', a: 'Oui. Les prestations de dératisation et de désinsectisation font partie des activités pour lesquelles un devis écrit et détaillé est obligatoire avant l’intervention (fiche service-public.fr « Devis obligatoire »). Sans devis, l’entreprise risque une amende administrative jusqu’à 3 000 € pour un entrepreneur individuel et 15 000 € pour une société.' },
          { q: 'Que doit contenir le devis d’une entreprise de désinsectisation ?', a: 'La date, le nom et l’adresse de l’entreprise, votre nom et le lieu de l’intervention, la nature exacte de la prestation, le détail en quantité et en prix de chaque prestation et produit, le taux horaire TTC, les frais de déplacement s’il y en a, les totaux HT et TTC, la durée de validité et la mention gratuit ou payant.' },
          { q: 'Peut-on annuler un traitement signé après un démarchage à domicile ?', a: 'Oui : après un démarchage, vous avez 14 jours pour vous rétracter. Ce délai ne s’applique pas à une intervention d’urgence que vous avez vous-même demandée.' },
          { q: 'Pourquoi les prix varient-ils autant d’une société de dératisation à l’autre ?', a: 'Parce que tout le monde n’affiche pas la même chose : un passage ou le traitement complet, le déplacement compris ou non, une garantie écrite ou pas. Comparez des devis sur la même base : nombre de passages, garantie, produits ou méthode, et prix TTC.' },
          { q: 'Pouvez-vous me donner un prix sur photo ?', a: 'Oui. Envoyez une photo sur WhatsApp au 07 68 07 72 19 : un technicien identifie le nuisible et vous donne une estimation. Le prix exact est confirmé par un devis écrit avant l’intervention.' },
          { q: 'Faut-il payer pour des fourmis volantes ou une araignée ?', a: 'Pas toujours. Fourmis volantes, araignée Nosferatu, punaise diabolique, poisson d’argent ou cloporte ne justifient en général aucun traitement : un conseil suffit. Envoyez une photo, la réponse est gratuite.' },
          { q: 'Fournissez-vous une attestation pour un commerce ou un bailleur ?', a: 'Oui pour les commerces, restaurants, désinfections et chantiers de syndrome de Diogène : une attestation ou un rapport est remis. Pour un logement loué, le devis peut être établi au nom de celui qui paie.' },
          { q: 'Le traitement écologique coûte-t-il plus cher ?', a: 'Le traitement écologique des punaises de lit par cryogénie commence au même prix, dès 290 € TTC avec 2 passages inclus. La dératisation sans raticide est établie sur devis gratuit, selon les accès à reboucher et le nombre de pièges.' },
        ]} />
        <SourcesMethode date={RELEVE_PRIX_DATE} nb={RELEVE_PRIX_NB} />
              {signature}
            </main>
      <Footer />
    </>
  )
}
