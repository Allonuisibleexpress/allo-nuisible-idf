import { FAQ_SERVICES } from '@/lib/faq-services'
import { SignaturePage } from '@/components/DatesPage'
import { secteurService } from '@/lib/secteurs'
import { pageMetadata } from '@/lib/seo'
import { maillageService } from '@/lib/maillage-services'
import { METHODES_CHENILLES, GUIDE_CHENILLES } from '@/lib/contenu-services/exterieur'
// 22/12/2026 : page complétée (tableau, guide, chiffres, sources, questions)
import { TABLEAU_CHENILLES, GUIDE_PLUS_CHENILLES, CHIFFRES_CHENILLES, SOURCES_CHENILLES, FAQ_PLUS_CHENILLES } from '@/lib/service-plus/chenilles'
import ServicePageTemplate, { ServiceData } from '@/components/ServicePageTemplate'
import { VILLES_CHENILLES, GUIDES_CHENILLES } from '@/lib/villes-chenilles'

// Méthodes présentées : uniquement celles sans certification spécifique (retrait des nids, écopièges,
// pièges à phéromones, conseils). Le Bacillus thuringiensis (produit phytosanitaire, Certiphyto) n'est pas annoncé.
const data: ServiceData = {
  badge: 'Pins · Chênes · Retrait des nids · Écopièges',
  devis: 'Devis gratuit chenilles processionnaires',
  heroTitle: 'Traitement chenilles processionnaires',
  heroHighlight: 'Protégez votre jardin',
  heroDescription: 'Retrait et destruction des nids, écopièges sur les troncs, pièges à phéromones et conseils de prévention, par des techniciens équipés contre les poils urticants.',
  heroPrices: [
    { price: '89', label: 'Nid accessible' },
    { price: '149', label: 'Nid en hauteur' },
    { price: 'Sur devis', label: 'Grand arbre' },
  ],
  trustBar: ['Équipement de protection', 'Pins et chênes', 'Écopièges', 'Pièges à phéromones', 'Conseils de prévention'],
  benefits: [
    { icon: 'shield', title: 'Intervention protégée', text: 'Les poils urticants des chenilles provoquent démangeaisons et irritations des yeux et des voies respiratoires. Nos techniciens interviennent avec combinaison, gants, masque et lunettes.' },
    { icon: 'search', title: 'Retrait des nids', text: 'Repérage et coupe des nids dans les pins, les cèdres et les chênes, en hauteur si besoin, puis destruction sécurisée pour que les poils ne se dispersent pas.' },
    { icon: 'net', title: 'Écopièges et phéromones', text: 'Colliers posés sur le tronc pour capturer les chenilles qui descendent en procession, et pièges à phéromones en été contre les papillons qui pondent.' },
  ],
  process: [
    { title: 'Diagnostic', text: 'Identification de l\'espèce (processionnaire du pin ou du chêne), comptage des nids, repérage des arbres touchés et des accès. Devis gratuit.' },
    { title: 'Retrait des nids', text: 'Coupe et destruction des nids, de préférence en hiver pour la processionnaire du pin, avant que les chenilles ne descendent des arbres.' },
    { title: 'Écopièges et pièges', text: 'Pose d\'écopièges sur les troncs avant la descente des chenilles, et de pièges à phéromones l\'été pour limiter la ponte de l\'année suivante.' },
    { title: 'Conseils et suivi', text: 'Calendrier d\'intervention pour l\'année suivante, conseils de prévention (nichoirs à mésanges, choix des essences) et suivi des arbres.' },
  ],
  chantier: {
    videos: [
      { src: '/chantiers/chenilles-processionnaires-retrait-nids-video.mp4', legende: 'Versailles (78) : retrait de nids de chenilles processionnaires à la perche télescopique, dans un pin puis dans des cèdres, avec le commentaire du technicien', banniere: true, apercu: 3 },
    ],
    titre: 'En vidéo à Versailles (78) : nids de chenilles processionnaires retirés en hauteur, sans nacelle',
    vignettes: 'Nos nids retirés à Versailles, en vidéo',
  },
  methodes: METHODES_CHENILLES,
  tableau: TABLEAU_CHENILLES,
  chiffres: CHIFFRES_CHENILLES,
  sources: SOURCES_CHENILLES,
  guide: { sections: [...GUIDE_PLUS_CHENILLES, ...GUIDE_CHENILLES.sections] },
  pricing: [
    { label: 'Jardin', price: '89', description: 'Nid accessible', features: ['Diagnostic', 'Retrait des nids', 'Écopièges si besoin', 'Conseils de prévention'] },
    { label: 'Grand terrain', price: '149', description: 'Nid en hauteur, perche télescopique', features: ['Diagnostic complet', 'Retrait des nids en hauteur', 'Écopièges et pièges à phéromones', 'Calendrier annuel'], highlight: true },
    { label: 'Copropriété', price: 'Sur devis', description: 'Résidences, espaces verts', features: ['Intervention coordonnée', 'Sécurisation des zones', 'Rapport d\'intervention', 'Suivi saisonnier'], cta: 'Demander un devis' },
  ],
  faq: [...FAQ_SERVICES['chenilles-processionnaires'], ...FAQ_PLUS_CHENILLES],
  related: {
    extra: maillageService('/services/chenilles-processionnaires'),
    villes: { title: 'Chenilles processionnaires par ville', links: VILLES_CHENILLES.map((v) => ({ href: `/chenilles-processionnaires/${v.slug}`, label: `Chenilles processionnaires ${v.a} (${v.code})` })) },
    guides: { title: 'Nos guides', links: Object.entries(GUIDES_CHENILLES).map(([slug, label]) => ({ href: `/blog/${slug}`, label })) },
  },
  ctaTitle: 'Des chenilles processionnaires ?\nOn intervient rapidement.',
}

export const metadata = pageMetadata({
  title: 'Chenilles processionnaires : nids retirés dès 89 €',
  description: 'Chenilles processionnaires du pin et du chêne : retrait des nids, écopièges, pièges à phéromones et prévention, par des techniciens équipés. Devis gratuit.',
  path: '/services/chenilles-processionnaires',
})

export default function ChenillesPage() {
  return <ServicePageTemplate chemin="/services/chenilles-processionnaires" data={{ ...data, urgenceSection: 'chenilles', secteur: secteurService('/services/chenilles-processionnaires') }} signature={<SignaturePage chemin="/services/chenilles-processionnaires" nom={data.metaTitle} />} />
}
