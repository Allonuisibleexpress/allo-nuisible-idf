// Prix 2027 : nos prix de départ comparés aux prix de départ publiés par d'autres entreprises
// de lutte contre les nuisibles d'Île-de-France (demande de l'utilisateur du 15/12/2026 : « les vrais prix,
// le prix moyen, fie-toi à la concurrence », une page par nuisible).
// Relevé fait le 15/12/2026 sur les pages de prix publiques de 8 entreprises franciliennes.
// Détail, citations et adresses des pages : maquettes/outils/releve-prix-2027.md.
// Règles : prix TTC « à partir de » pour un particulier (studio, petit appartement, nid accessible) ;
// pour les punaises de lit, prix du traitement complet quand l'entreprise affiche un prix par passage
// et un nombre minimal de passages ; prix hors taxes et prix au mètre exclus ; notre partenaire exclu.
// RÈGLE ABSOLUE : aucun concurrent cité sur le site, ni nommé ni désigné (« une entreprise publie… ») ; seulement des
// chiffres agrégés (moyenne, fourchette, nombre). Moyenne et fourchette données seulement à partir de 3 prix.

export const RELEVE_PRIX_DATE = '15 décembre 2026'
export const RELEVE_PRIX_NB = 8
export const MOYENNE_MIN = 3

export type LigneMarche = {
  slug: string // page /tarifs/<slug>
  nuisible: string
  pour: string // « pour les punaises de lit », dans les phrases
  notre: number // notre prix de départ TTC
  prix: number[] // prix de départ TTC publiés par les entreprises du relevé (une valeur par entreprise)
  compare?: string // précision sur ce qui est comparé, si besoin
  inclus: string // ce que comprend notre prix de départ
  pourquoi: string // explication de notre prix face au marché
}

export const MARCHE_2027: LigneMarche[] = [
  {
    slug: 'punaises-de-lit', nuisible: 'Punaises de lit', pour: 'les punaises de lit', notre: 290, prix: [119, 170, 179, 249, 250, 300, 360, 440],
    compare: 'traitement complet, studio ou T1',
    inclus: 'Studio ou T1, 2 passages inclus, inspection de toutes les pièces, garantie 1 an',
    pourquoi: 'Notre prix de départ est un peu au-dessus de la moyenne relevée, parce qu’il couvre le traitement complet : deux passages et une garantie d’un an. Un prix affiché pour un seul passage paraît plus bas ; le deuxième passage, indispensable pour éliminer les punaises nées des œufs après le premier traitement, s’ajoute alors au prix.',
  },
  {
    slug: 'cafards', nuisible: 'Cafards et blattes', pour: 'les cafards', notre: 120, prix: [79, 99, 120, 120, 150, 186],
    inclus: 'T1 ou T2, gel appât professionnel, garantie 1 an',
    pourquoi: 'Notre prix de départ est sous la moyenne relevée. Il couvre un T1 ou un T2 traité au gel appât professionnel, avec une garantie d’un an. Un grand logement, une infestation installée ou un local professionnel passent sur devis gratuit, établi avant l’intervention.',
  },
  {
    slug: 'deratisation', nuisible: 'Rats et souris (dératisation)', pour: 'une dératisation', notre: 120, prix: [89, 99, 119, 140, 150, 150],
    inclus: 'Appartement, déplacement compris, postes sécurisés ou pièges, recherche des entrées, garantie 1 an',
    pourquoi: 'Notre prix de départ est sous la moyenne relevée et comprend le déplacement. Une maison avec cave et combles, un commerce ou une copropriété passent sur devis gratuit.',
  },
  {
    slug: 'guepes-frelons', nuisible: 'Nid de guêpes ou de frelons', pour: 'un nid de guêpes ou de frelons', notre: 89, prix: [89, 90, 95, 120, 199],
    inclus: 'Nid accessible détruit en un passage, garantie 3 mois',
    pourquoi: 'Notre prix de départ est au plus bas de la fourchette relevée. Il couvre un nid accessible ; un nid en hauteur, à la perche, démarre à 149 € et un nid en toiture, dans les combles ou une cheminée à 199 €. Une nacelle reste sur devis.',
  },
  {
    slug: 'fourmis', nuisible: 'Fourmis', pour: 'les fourmis', notre: 120, prix: [95, 99, 99, 150, 180],
    inclus: 'Appartement, gel appât sur les pistes, garantie 1 an',
    pourquoi: 'Notre prix de départ est légèrement sous la moyenne relevée. Il couvre un appartement traité au gel appât sur les pistes, avec une garantie d’un an. Une maison avec jardin ou des fourmis charpentières passent sur devis gratuit.',
  },
  {
    slug: 'puces', nuisible: 'Puces', pour: 'les puces', notre: 120, prix: [99, 170, 220],
    inclus: 'Appartement, sols, textiles et couchage de l’animal, garantie 1 an',
    pourquoi: 'Notre prix de départ est sous la moyenne relevée. Il couvre un appartement : sols, textiles et couchage de l’animal. Une maison entière, avec garage ou véranda, passe sur devis gratuit. L’animal lui-même se traite chez le vétérinaire, en même temps que le logement.',
  },
  {
    slug: 'anthrenes', nuisible: 'Anthrènes (insectes des textiles)', pour: 'les anthrènes (prix des mites des textiles)', notre: 120, prix: [99, 180, 200],
    compare: 'traitement des mites des textiles, insecte le plus proche',
    inclus: 'Une pièce, recherche du foyer et traitement des textiles, garantie 1 an',
    pourquoi: 'Les prix publiés ne distinguent pas les anthrènes : la comparaison porte sur le traitement des mites des textiles, l’insecte le plus proche. Notre prix de départ, pour une pièce, est sous cette moyenne. Plusieurs pièces, des tapis, des dressings ou des combles passent sur devis gratuit.',
  },
  // 25/12/2026 : mêmes prix relevés que la ligne « anthrènes », qui portait déjà sur le traitement des mites des textiles
  {
    slug: 'mites', nuisible: 'Mites (alimentaires et des vêtements)', pour: 'les mites', notre: 120, prix: [99, 180, 200],
    compare: 'traitement des mites des textiles',
    inclus: 'Une pièce, cuisine ou penderie, recherche du foyer, garantie 1 an',
    pourquoi: 'Notre prix de départ est sous la moyenne relevée pour les mites des textiles. Il couvre une pièce, cuisine ou penderie, recherche du foyer comprise. Un logement complet, des combles ou un local professionnel passent sur devis gratuit.',
  },
  {
    slug: 'desinfection', nuisible: 'Désinfection', pour: 'une désinfection', notre: 150, prix: [],
    inclus: 'Studio ou T1, attestation fournie',
    pourquoi: 'Trop peu d’entreprises publient un prix de départ comparable pour une désinfection : pas de prix moyen fiable. Notre prix de départ, 150 € TTC pour un studio, comprend l’attestation. Un logement plus grand ou un local professionnel passent sur devis gratuit.',
  },
  {
    slug: 'pigeons', nuisible: 'Pigeons (dépigeonnage)', pour: 'un dépigeonnage', notre: 150, prix: [],
    inclus: 'Balcon ou rebord, pics ou filet, pose comprise',
    pourquoi: 'Les prix de dépigeonnage publiés sont exprimés au mètre, ce qui ne se compare pas à un forfait : pas de prix moyen fiable. Notre forfait pour un balcon ou un rebord démarre à 150 € TTC, pose comprise ; une terrasse, des corniches ou une façade passent sur devis gratuit.',
  },
  {
    slug: 'chenilles-processionnaires', nuisible: 'Chenilles processionnaires', pour: 'les chenilles processionnaires', notre: 89, prix: [],
    inclus: 'Nid accessible, retrait et destruction du nid',
    pourquoi: 'Trop peu d’entreprises publient un prix pour les chenilles processionnaires : pas de prix moyen fiable. Notre prix de départ est de 89 € TTC pour un nid accessible et de 149 € pour un nid en hauteur, à la perche ; un grand arbre qui demande une nacelle passe sur devis gratuit.',
  },
  {
    slug: 'acariens', nuisible: 'Acariens', pour: 'les acariens', notre: 120, prix: [],
    inclus: 'Une chambre, matelas, sommier et oreillers à la vapeur sèche',
    pourquoi: 'Trop peu d’entreprises publient un prix pour un traitement anti-acariens : pas de prix moyen fiable. Notre prix de départ est de 120 € TTC pour une chambre (matelas, sommier et oreillers à la vapeur sèche) ; un logement complet, avec canapés, tapis et rideaux, passe sur devis gratuit.',
  },
]

export type StatMarche = { moyenne: number | null; min: number | null; max: number | null; nb: number }
export function statMarche(l: LigneMarche): StatMarche {
  // Règle absolue (15/12/2026) : aucun concurrent cité, même sans nom. Sous MOYENNE_MIN prix, rien n'est affiché
  // (un prix isolé désignerait une entreprise précise).
  const nb = l.prix.length
  if (nb < MOYENNE_MIN) return { moyenne: null, min: null, max: null, nb: 0 }
  return { moyenne: Math.round(l.prix.reduce((a, b) => a + b, 0) / nb), min: Math.min(...l.prix), max: Math.max(...l.prix), nb }
}
export const liste = (a: string[]) => (a.length > 1 ? `${a.slice(0, -1).join(', ')} et ${a[a.length - 1]}` : a.join(''))
export const marche2027 = (slug: string) => MARCHE_2027.find((l) => l.slug === slug)
