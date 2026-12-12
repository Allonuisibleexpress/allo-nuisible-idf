// Pages « Destruction de nid de guêpes à [ville] » (/destruction-nid-guepes/[ville]), 12/12/2026 : demande de l'utilisateur,
// les 202 pages /destruction-nid-frelon/[ville] ne visent que le frelon dans leur titre et leur H1. Ces pages visent la requête
// « nid de guêpes + ville » avec un texte propre aux guêpes (volet roulant, toiture, mur, sol, poliste), d'abord les 47 communes du 94.
// Faits : articles du blog (sources MNHN, UC IPM, université du Kentucky, Wikipédia, Assurance Maladie). Prix et garantie alignés
// sur la page service guêpes et frelons : dès 89 € TTC, garantie 3 mois. Pas de tiret long, pas de chiffre inventé.
import type { Ville, VilleServiceConfig } from '@/components/VilleServicePage'
import { VILLES_FRELONS } from '@/lib/villes-frelons'
import { REFONTE_GUEPES } from '@/lib/refonte-guepes'

export const CONFIG_GUEPES: VilleServiceConfig = {
  basePath: '/destruction-nid-guepes',
  garantie: '3 mois',
  titre: 'Nid de guêpes',
  serviceType: 'Destruction de nid de guêpes',
  pilier: { href: '/services/guepes-frelons', label: 'Guêpes et frelons', lien: 'notre service de destruction de nids de guêpes et de frelons' },
  centre: true,
  enBref: [
    'Allo Nuisible IDF détruit les nids de guêpes communes, de guêpes germaniques et de polistes : coffre de volet roulant, toiture, mur, faux plafond, haie ou sol.',
    'Le technicien identifie l’espèce et l’entrée du nid, puis injecte le produit directement par cette entrée, à la perche télescopique si le nid est en hauteur.',
    'Ne bouchez jamais l’entrée d’un nid caché dans un mur : les guêpes cherchent une autre sortie et peuvent ressortir à l’intérieur du logement.',
    'À partir de 89 € TTC pour un nid accessible, devis gratuit, garantie 3 mois.',
  ],
  cachettes: {
    titre: 'Où les guêpes cachent leur nid',
    items: [
      'Dans le coffre d’un volet roulant, au-dessus de la fenêtre',
      'Sous les tuiles et dans les combles',
      'Dans un trou de mur, une gaine ou un conduit d’aération',
      'Dans le sol d’une pelouse ou d’un talus',
      'Dans un abri de jardin, un cabanon ou un garage',
      'Sous un avant-toit, une gouttière ou une boîte aux lettres (polistes)',
    ],
    signes: 'Va-et-vient de guêpes qui volent tout droit vers le même point d’un mur, d’une toiture ou du sol et en ressortent, guêpes isolées dans une pièce fermée, bourdonnement derrière une cloison ou un plafond.',
  },
  methodes: [
    { titre: 'Identification', tag: 'Indispensable', texte: 'Guêpe commune, guêpe germanique, poliste ou frelon : l’entrée du nid et la couleur des insectes disent quelle colonie traiter et comment l’atteindre.', href: '/blog/nid-guepes-ou-frelons-reconnaitre' },
    { titre: 'Injection par l’entrée', tag: 'Traitement', texte: 'Le produit professionnel est envoyé directement dans l’entrée du nid, sans percer l’enveloppe. Les guêpes qui rentrent dans la journée sont touchées à leur tour.' },
    { titre: 'Perche télescopique', tag: 'En hauteur', texte: 'Pour un nid sous une toiture, dans un arbre ou un coffre de volet à l’étage : le traitement se fait à distance, depuis le sol ou une fenêtre.' },
    { titre: 'Nid caché dans le bâti', tag: 'Volet, mur, combles', texte: 'Coffre de volet roulant, trou de façade, faux plafond : le technicien traite par la fente utilisée par les guêpes, sans ouvrir la trappe côté pièce.', href: '/blog/guepes-coffre-volet-roulant' },
  ],
  encadre: {
    titre: 'En attendant le technicien',
    items: [
      'Ne touchez plus au volet roulant, à la haie ou au cabanon où entrent les guêpes.',
      'Fermez la fenêtre et la porte de la pièce concernée, gardez enfants et animaux à l’intérieur.',
      'Ne bouchez pas l’entrée du nid et ne pulvérisez pas d’insecticide au hasard.',
      'Pas de tondeuse, de taille-haie ni de nettoyeur haute pression près du point d’allées et venues.',
      'Envoyez-nous une photo, même prise de loin : elle permet en général d’identifier l’espèce.',
    ],
  },
  sections: [
    {
      titre: 'Guêpe commune, guêpe germanique ou poliste : les reconnaître',
      paras: ["Trois guêpes sociales construisent des nids autour des maisons d’Île-de-France. Leur nid n’a pas la même forme ni la même entrée (MNHN, UC IPM, Wikipédia) :"],
      table: {
        head: ['Espèce', 'Le nid', 'Où on le trouve'],
        rows: [
          ['Guêpe commune', 'Enveloppe de papier brunâtre, entrée très petite en bas', 'Sol, cavités de la maison, combles, coffres de volet'],
          ['Guêpe germanique', 'Enveloppe de papier grisâtre et fine, entrée très petite en bas', 'Sol, vides de murs et de plafonds, conduits d’aération'],
          ['Poliste', 'Pas d’enveloppe : alvéoles ouvertes vers le bas, en ombrelle', 'Avant-toits, volets, gouttières, boîtes aux lettres'],
        ],
      },
    },
    {
      titre: 'Un nid caché dans la maison : ne bouchez pas l’entrée',
      paras: [
        "Le **Muséum national d’Histoire naturelle** indique que les guêpes communes nichent **dans le sol ou dans des cavités d’habitation** : conduits d’aération, faux plafonds, **espace entre la fenêtre et le volet**. Elles choisissent des lieux **sombres, secs et dissimulés**. On ne voit donc pas le nid, seulement les guêpes qui entrent et sortent par une fente.",
        "Le réflexe de reboucher cette fente est le plus dangereux : l’université du Kentucky explique que des guêpes enfermées dans un mur peuvent **creuser vers l’intérieur** et ressortir dans la maison, par une prise, une plinthe ou un plafond. Le nid se traite **par son entrée**, tant qu’elle reste ouverte. Le cas du volet roulant est détaillé dans [guêpes dans le coffre de volet roulant](/blog/guepes-coffre-volet-roulant).",
      ],
    },
    {
      titre: 'Pourquoi les guêpes deviennent agressives en fin d’été',
      paras: [
        "Une colonie de guêpes **ne vit qu’une saison**. Une reine seule la fonde au printemps, les ouvrières l’agrandissent tout l’été, et la colonie **meurt à l’automne**. Seules les futures reines fécondées passent l’hiver, ailleurs. Le MNHN rappelle que les **nids vides ne sont jamais réutilisés**.",
        "En fin d’été, le nid est à son **maximum** et il reste moins de larves à nourrir : les ouvrières passent au **sucre** (fruits, boissons, poubelles). L’UC IPM note que le comportement défensif **augmente au fil de la saison**. Un nid dérangé en août ou en septembre réagit donc bien plus fort qu’en mai. Plus de détails dans [guêpes : tout savoir](/blog/guepes-tout-savoir).",
      ],
    },
    {
      titre: 'Nid de guêpes ou nid de frelons : la différence',
      paras: [
        "L’entrée du nid est le critère le plus fiable (MNHN) : **très petite et en bas** pour les guêpes communes, **large et en bas** pour le frelon européen, **petite et sur le côté** pour le frelon asiatique. Un nid de guêpes communes peut pourtant atteindre **1 m de diamètre** dans une cavité d’habitation, selon le MNHN : la taille ne suffit pas à trancher.",
        "La distinction compte pour la méthode et l’urgence. Un frelon asiatique niche en général très haut dans un arbre, alors que les guêpes s’installent dans le bâti, au ras du sol ou à hauteur d’homme. Tous les indices sont dans [nid de guêpes ou de frelons : les 6 indices](/blog/nid-guepes-ou-frelons-reconnaitre). Pour un nid de frelons, voir notre page [destruction de nid de frelons](/services/guepes-frelons).",
      ],
    },
    {
      titre: 'Piqûre de guêpe : quand appeler le 15',
      paras: [
        "Contrairement à l’abeille, la guêpe **ne laisse pas son dard** et peut **piquer plusieurs fois**. Une piqûre isolée est douloureuse mais en général sans gravité.",
        "L’Assurance Maladie demande d’appeler le **15 ou le 112** en cas de **piqûre dans la bouche ou la gorge**, de **piqûres multiples** (au-delà de 20 chez l’adulte, 4 ou 5 chez un enfant) ou de **signes d’allergie** : gonflement du visage, malaise, urticaire généralisée. Les gestes à faire sont dans [piqûre de guêpe ou de frelon : que faire](/blog/piqure-guepe-frelon-que-faire).",
      ],
    },
    {
      titre: 'Un nid découvert en hiver',
      paras: [
        "Un nid de guêpes trouvé en décembre dans un grenier ou un coffre de volet est **vide ou en fin de vie** : la colonie est morte à l’automne. Le MNHN juge **inutile de le détruire** à cette saison, et il ne sera pas réoccupé au printemps.",
        "Un nouveau nid peut en revanche apparaître au même type d’endroit l’année suivante, fondé par une autre reine. Surveillez les volets, les avant-toits et le cabanon **dès avril et mai**, quand le nid n’a encore que quelques cellules. Voir [nid de frelon ou de guêpes en hiver](/blog/nid-de-frelon-en-hiver).",
      ],
    },
  ],
  protocole: {
    titre: 'Notre intervention sur un nid de guêpes',
    etapes: [
      { titre: 'Photo et devis', texte: 'Une photo du nid ou du point d’allées et venues nous permet d’identifier l’espèce, l’accès et de fixer le prix. Devis gratuit.' },
      { titre: 'Repérage de l’entrée', texte: 'Le technicien observe la trajectoire des guêpes et localise l’entrée du nid, visible ou cachée dans le bâti.' },
      { titre: 'Sécurisation', texte: 'Tenue de protection intégrale, zone tenue à distance, fenêtres fermées côté pièce.' },
      { titre: 'Traitement du nid', texte: 'Injection du produit professionnel par l’entrée, à la perche télescopique si le nid est en hauteur.' },
      { titre: 'Après le passage', texte: 'Les guêpes encore dehors rentrent au nid et sont touchées. Nous vous disons quand l’activité doit cesser et si le nid peut être retiré.' },
      { titre: 'Garantie', texte: 'Garantie 3 mois sur la destruction du nid, attestation d’intervention pour les syndics et les professionnels.' },
    ],
  },
  publics: {
    titre: 'Particuliers, copropriétés, professionnels',
    cartes: [
      { titre: 'Particuliers', texte: 'Volet roulant, toiture, abri de jardin, pelouse : intervention 7j/7, véhicule discret sur simple demande.' },
      { titre: 'Copropriétés', texte: 'Nid en façade, sous la toiture ou dans les parties communes : intervention à la demande du syndic, attestation fournie.' },
      { titre: 'Professionnels', texte: 'Terrasses de restaurant, écoles, crèches, commerces : intervention planifiée pour éviter les piqûres du public.' },
    ],
  },
  guides: [
    { href: '/blog/nid-de-guepes-que-faire', label: 'Nid de guêpes : que faire ?' },
    { href: '/blog/guepes-coffre-volet-roulant', label: 'Guêpes dans le coffre de volet roulant' },
    { href: '/blog/nid-guepes-ou-frelons-reconnaitre', label: 'Nid de guêpes ou de frelons : les 6 indices' },
    { href: '/blog/guepes-tout-savoir', label: 'Guêpes : tout savoir' },
    { href: '/blog/piqure-guepe-frelon-que-faire', label: 'Piqûre de guêpe ou de frelon : que faire' },
    { href: '/blog/nid-guepes-sous-tuile-essonne', label: 'Un nid de guêpes sous une tuile' },
  ],
  sources: [
    { label: 'Wikipédia, Guêpe commune (Vespula vulgaris)', url: 'https://fr.wikipedia.org/wiki/Gu%C3%AApe_commune' },
    { label: 'Wikipédia, Guêpe germanique (Vespula germanica)', url: 'https://fr.wikipedia.org/wiki/Gu%C3%AApe_germanique' },
    { label: 'Wikipédia, Poliste', url: 'https://fr.wikipedia.org/wiki/Polistes' },
    { label: 'Assurance Maladie, piqûres de guêpes, d’abeilles, de frelons et de bourdons', url: 'https://www.ameli.fr/assure/sante/urgence/morsures-griffures-piqures/piqures-guepes-abeilles-frelons-bourdons' },
  ],
  maj: '2026-12-12',
  certification: 'Techniciens titulaires du Certibiocide, la certification obligatoire pour utiliser des insecticides professionnels.',
  autresTitre: 'Nid de guêpes dans d’autres villes',
  sectionsParPage: 3,
  localTitre: (a, nom) => `Nid de guêpes ${a} : ce qui est propre à ${nom}`,
}

const FAQ_COMMUNE = (a: string) => [
  { q: `Combien coûte la destruction d’un nid de guêpes ${a} ?`, a: 'À partir de 89 € TTC pour un nid accessible, dès 149 € TTC à la perche télescopique et dès 199 € TTC en toiture, combles ou cheminée. Le devis est gratuit et l’intervention est garantie 3 mois.' },
  { q: 'Puis-je détruire moi-même un nid de guêpes ?', a: 'C’est déconseillé. Bombe insecticide, jet d’eau ou feu provoquent une attaque groupée, et boucher l’entrée d’un nid caché dans un mur pousse les guêpes à ressortir à l’intérieur du logement. Un technicien en tenue intégrale traite le nid par son entrée.' },
  { q: 'Faut-il retirer le nid après le traitement ?', a: 'Pas toujours. Le nid traité est abandonné et une colonie ne réutilise jamais un nid vide. Nous le retirons quand il est accessible ; caché dans un mur ou un coffre de volet, il peut rester en place sans risque de réoccupation.' },
  { q: 'Un nid de guêpes découvert en hiver est-il dangereux ?', a: 'Non. La colonie meurt à l’automne et le nid n’est pas réoccupé. Il est inutile de le détruire en hiver. Surveillez en revanche le même endroit au printemps suivant.' },
]

export type VilleGuepes = Ville & { title: string }
// Une ville n'a sa page guêpes que lorsque son entrée écrite à la main existe dans lib/refonte-guepes.ts ;
// nom, article, code et villes proches viennent de la page frelons de la même ville.
export const VILLES_GUEPES: VilleGuepes[] = VILLES_FRELONS.filter((v) => REFONTE_GUEPES[v.slug]).map((v) => ({
  slug: v.slug, nom: v.nom, a: v.a, code: v.code, departement: v.departement, zoneHref: v.zoneHref,
  title: `Destruction nid de guêpes ${v.a}`,
  description: `Nid de guêpes ${v.a} : volet roulant, toiture, mur ou sol. Traitement par l’entrée du nid, garantie 3 mois. Dès 89 € TTC.`,
  contexte: [], proches: v.proches, faq: FAQ_COMMUNE(v.a),
}))

export function getVilleGuepes(slug: string) {
  return VILLES_GUEPES.find((x) => x.slug === slug)
}
