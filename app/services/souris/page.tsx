import { FAQ_SERVICES } from '@/lib/faq-services'
import { SignaturePage } from '@/components/DatesPage'
import { secteurService } from '@/lib/secteurs'
import { pageMetadata } from '@/lib/seo'
import { maillageService } from '@/lib/maillage-services'
import ServicePageTemplate, { ServiceData } from '@/components/ServicePageTemplate'
import { VILLES_SOURIS } from '@/lib/villes-souris'
import { CONTENU_SOURIS } from '@/lib/contenu-nuisibles/souris'
import { FAQ_PLUS_SOURIS, GUIDE_PLUS_SOURIS, CHIFFRES_SOURIS, SOURCES_SOURIS } from '@/lib/service-plus/souris'

// Page service /services/souris (créée le 18/12/2026, demande de l'utilisateur) : jusque-là, les souris
// n'avaient que des pages ville (/souris/<ville>) rattachées à /services/deratisation.
// Partage des requêtes : /services/deratisation = « dératisation », rats ; ici = « souris dans la maison »,
// « traitement anti-souris », « exterminateur de souris ». Prix aligné sur la dératisation : dès 120 € TTC.
// Contenu : lib/contenu-nuisibles/souris.ts, lib/service-plus/souris.ts (chiffres et sources vérifiés le 18/12/2026).
const data: ServiceData = {
  badge: 'Logement · Commerce · Copropriété',
  devis: 'Devis gratuit souris',
  heroTitle: 'Traitement contre les souris',
  heroHighlight: 'Paris, Val-de-Marne et Hauts-de-Seine',
  heroDescription: 'Crottes dans les placards, emballages grignotés, grattements la nuit dans les cloisons : nos techniciens certifiés Certibiocide éliminent les souris et rebouchent leurs passages pour qu’elles ne reviennent pas.',
  heroPrices: [
    { price: '120', label: 'Appartement' },
    { price: 'Sur devis', label: 'Maison' },
    { price: 'Sur devis', label: 'Professionnels' },
  ],
  trustBar: ['Certibiocide', 'Postes sécurisés', 'Passages rebouchés', 'Garantie 1 an', '7j/7'],
  benefits: [
    { icon: 'search', title: 'Recherche des passages', text: 'Le technicien suit les crottes et les traces jusqu’aux entrées : gaines, tuyaux, bas de porte, coffrages, vide sanitaire.' },
    { icon: 'shield', title: 'Postes d’appâtage sécurisés', text: 'Appâts réservés aux professionnels, dans des postes fermés à clé, hors de portée des enfants et des animaux.' },
    { icon: 'repeat', title: 'Pièges et contrôle', text: 'Pièges mécaniques, connectés ou plaques posées sur les passages, puis contrôle des captures et second passage si besoin.' },
    { icon: 'home', title: 'Passages rebouchés', text: 'Une fois les souris éliminées, nous bouchons les accès : c’est ce qui évite une nouvelle infestation.' },
  ],
  process: [
    { title: 'Appel ou photo', text: 'Une photo des crottes ou des dégâts permet de confirmer qu’il s’agit de souris et non de rats. Devis gratuit.' },
    { title: 'Inspection', text: 'Recherche des zones de passage, des nids et des points d’entrée, pièce par pièce, y compris cave et combles.' },
    { title: 'Traitement', text: 'Postes d’appâtage sécurisés, pièges ou plaques sur les passages, selon les lieux, les enfants et les animaux présents.' },
    { title: 'Rebouchage et suivi', text: 'Accès bouchés, contrôle des captures, second passage si besoin. Garantie 1 an.' },
  ],
  contenu: CONTENU_SOURIS,
  chiffres: CHIFFRES_SOURIS,
  sources: SOURCES_SOURIS,
  guide: { sections: GUIDE_PLUS_SOURIS },
  chantier: {
    photos: ['souris11a', 'souris11b', 'souris11c'],
    titre: 'Un de nos chantiers souris : trois captures en quelques jours à Paris 11e',
    vignettes: 'Notre chantier souris à Paris 11e en images',
    lien: { href: '/blog/souris-plaque-engluee-paris-11', label: 'Lire le récit de ce chantier' },
  },
  pricing: [
    { label: 'Appartement', price: '120', description: 'Cuisine, placards, cloisons et faux plafonds', features: ['Recherche des passages', 'Postes sécurisés ou pièges', 'Passages rebouchés', 'Garantie 1 an'] },
    { label: 'Maison', price: 'Sur devis', description: 'Toutes les pièces, cave, combles et garage', features: ['Inspection complète', 'Second passage si besoin', 'Rebouchage des accès', 'Garantie 1 an'], highlight: true },
    { label: 'Professionnels', price: 'Sur devis', description: 'Restaurants, commerces, bureaux, copropriétés', features: ['Intervention planifiée', 'Attestation', 'Suivi', 'Contrat possible'], cta: 'Demander un devis' },
  ],
  avis: ['lauren', 'lina', 'christine'],
  // 5 questions de base (lib/faq-services.ts) + 12 (lib/service-plus/souris.ts) + 3 de saison = 20
  faq: [...FAQ_SERVICES['souris'], ...FAQ_PLUS_SOURIS],
  related: {
    extra: maillageService('/services/souris'),
    villes: { title: 'Traitement des souris par ville', links: VILLES_SOURIS.map((v) => ({ href: `/souris/${v.slug}`, label: `Souris ${v.a} (${v.code})` })) },
    guides: { title: 'Pour tout comprendre', links: [
      { href: '/blog/rat-ou-souris-comment-reconnaitre', label: 'Rat ou souris : comment les reconnaître' },
      { href: '/blog/souris-par-ou-entrent-elles', label: 'Par où entrent les souris' },
      { href: '/blog/souris-dans-les-murs-cloisons', label: 'Des souris dans les murs et les cloisons' },
      { href: '/blog/souris-dans-la-cuisine-que-faire', label: 'Des souris dans la cuisine : que faire' },
      { href: '/services/deratisation', label: 'Des rats plutôt que des souris : notre dératisation' },
    ] },
  },
  ctaTitle: 'Des souris chez vous ?\nOn s’en occupe.',
}

export const metadata = pageMetadata({
  title: 'Traitement anti-souris dès 120 € : maison, appartement',
  description: 'Souris dans la maison ? Exterminateur certifié : postes sécurisés, pièges, passages rebouchés. Dès 120 € TTC, garantie 1 an, devis gratuit.',
  path: '/services/souris',
})

export default function SourisPage() {
  return <ServicePageTemplate chemin="/services/souris" data={{ ...data, urgenceSection: 'souris', secteur: secteurService('/services/souris') }} signature={<SignaturePage chemin="/services/souris" nom={data.metaTitle} />} />
}
