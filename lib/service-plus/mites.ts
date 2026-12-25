// Page service /services/mites (25/12/2026) : méthodes, guide, FAQ, chiffres et sources. Mites alimentaires ET mites des vêtements.
// Chaque chiffre vient d'une page déjà citée et vérifiée dans nos articles sur les mites. Aucune entreprise, aucun média, aucune personne.
import type { BlocChiffres, BlocSources } from '@/components/ChiffresSources'
import type { BlocMethodes, GuideService } from '@/components/MethodesService'
import type { RefontePun } from '@/lib/refonte-punaises'
import { PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, EH_MITES, WIKI_PDB, REG_852, SP_DECENT } from '@/lib/refonte-mites-commun'

export const ESPECES_MITES: NonNullable<RefontePun['especes']> = {
  titre: 'Mite alimentaire ou mite des vêtements : reconnaître la vôtre en photos',
  intro: 'Deux papillons de la taille d’un ongle, deux nourritures, deux traitements. La pièce où vous le voyez donne déjà un indice ; les ailes confirment. Notre comparatif complet : [les 7 différences entre les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
  items: [
    { nom: 'La mite alimentaire (pyrale des fruits secs)', texte: 'Ailes **grises à la base, cuivrées au bout**. Elle vole le soir dans la cuisine et pond dans la farine, les céréales, les fruits secs, le chocolat, les croquettes ou les graines. Nom scientifique : Plodia interpunctella.', photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** au repos, avec ses ailes en deux couleurs.' } },
    { nom: 'La mite des vêtements (teigne)', texte: '**Dorée, unie, de 7 à 10 mm**, elle fuit la lumière et reste dans les plis des tissus. L’adulte ne mange pas : ce sont ses larves qui trouent la laine, la soie, la fourrure, le feutre et les plumes. Nom scientifique : Tineola bisselliella.', photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements**, petit papillon doré qui préfère l’obscurité.' } },
    { nom: 'Les traces dans la cuisine', texte: 'Un papillon mort sur une étagère, des **fils de soie** dans un paquet, des grumeaux, une petite chenille claire de **12 à 14 mm** qui monte vers le plafond pour y tisser son cocon : le foyer est dans un aliment, tout près.', photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** trouvée sur une surface : il faut alors ouvrir chaque paquet.' } },
    { nom: 'Les traces dans la laine', texte: 'Trous irréguliers, zones rasées, **tubes de soie**, petites crottes de la couleur du tissu, surtout aux cols et aux revers. Si vous trouvez plutôt des mues velues, il s’agit d’[anthrènes](/services/anthrenes), un autre insecte des textiles.', photo: { ...PH_DEGATS, legende: 'Un **lainage attaqué** par des larves de mites : fibres rongées et petites crottes sombres.' } },
  ],
}

export const METHODES_MITES: BlocMethodes = {
  titre: 'Traitement anti-mites : toutes nos méthodes, avec ou sans insecticide',
  intro: 'Une mite se traite **à partir de son foyer**. Nous le cherchons d’abord, puis nous choisissons la méthode selon l’espèce, la pièce et ce qu’il faut protéger : **des aliments** d’un côté, **des textiles** de l’autre.',
  methodes: [
    { nom: 'Recherche du foyer', titre: 'D’où viennent les mites chez vous ?', accroche: 'C’est l’étape qui décide de tout : **un seul paquet ou un seul tapis oublié** relance l’infestation.',
      etapes: ['Cuisine : **chaque paquet**, étagères dessus et dessous, trous de fixation, angles du plafond, réserves au garage.', 'Textiles : penderies, **dessous des tapis**, fauteuils, cartons, literie en plumes.', 'Combles et façade : **nid d’oiseau abandonné**, source classique de mites des vêtements.'],
      pourquoi: 'L’université du Kentucky le rappelle : **tuer les papillons ne règle rien** si l’aliment ou le textile infesté reste en place.',
      limites: 'Un foyer situé chez un voisin ou dans une partie commune fermée demande l’accord du gestionnaire.', ideal: 'Mites qui reviennent après un grand tri.' },
    { nom: 'Aspiration', titre: 'Aspirer œufs, larves et cocons dans les fentes', accroche: 'Un geste simple, fait **là où l’éponge ne va pas**.',
      etapes: ['Embout fin dans les **charnières, trous d’étagère, plinthes** et rainures.', 'Tapis aspirés **sur les deux faces**, meubles déplacés.', 'Sac fermé et **sorti du logement** aussitôt.'],
      pourquoi: 'Elle retire une partie des stades cachés et prépare le support pour la vapeur ou le produit.',
      limites: 'Seule, elle laisse des cocons collés dans les angles.', ideal: 'Première étape de tous nos traitements.' },
    { nom: 'Vapeur sèche', titre: 'Traiter les mites par la chaleur, sans produit', accroche: 'Une vapeur **très chaude et peu humide**, passée lentement sur les supports qui la tolèrent.',
      etapes: ['**Étagères vidées**, joints, dessous de tiroirs, plinthes.', '**Tapis, moquettes, fauteuils** après un essai discret.', 'Séchage et aération avant de ranger.'],
      pourquoi: 'La chaleur agit sur les œufs, les larves et les cocons **au contact**, sans déposer d’insecticide près de vos aliments.',
      limites: 'Pas d’effet dans la durée : il faut couvrir tout le foyer. À éviter sur la soie et les laines fines.', ideal: 'Cuisines, familles avec enfants, tapis.' },
    { nom: 'Froid', titre: 'Le froid pour la laine, la soie et la fourrure', accroche: 'La réponse aux **textiles que la chaleur abîmerait**.',
      etapes: ['Pièces emballées dans un **sac étanche**.', 'Congélation **au moins deux semaines entre −18 et −20 °C** pour un textile (English Heritage).', 'Retour à température ambiante **sac fermé**, puis nettoyage.'],
      pourquoi: 'Le froid prolongé tue œufs et larves **sans mouiller ni chauffer** la fibre.',
      limites: 'Il demande du temps et ne traite que ce qui est dans le sac, pas l’armoire.', ideal: 'Manteaux, fourrures, pulls fins, objets en feutre.' },
    { nom: 'Insecticide ciblé', titre: 'Insecticide professionnel : dans les fentes, jamais sur vos affaires', accroche: 'Appliqué par un technicien **Certibiocide**, seulement quand l’infestation est étendue.',
      etapes: ['Placards vidés, denrées et vaisselle mises à l’abri.', 'Application **dans les fentes, derrière les meubles, le long des plinthes**.', '**Délai de retour** et nettoyage expliqués sur place.'],
      pourquoi: 'Il atteint les larves dispersées dans des recoins que la vapeur ne touche pas.',
      limites: 'L’université du Kentucky déconseille de pulvériser **vêtements et literie** : nous ne le faisons pas, et nous ne traitons jamais un aliment.', ideal: 'Penderies et moquettes très touchées, locaux professionnels.' },
    { nom: 'Pièges à phéromones', titre: 'Des pièges pour surveiller, pas pour éliminer', accroche: 'Ils disent **si des mites volent encore**, et lesquelles.',
      etapes: ['Un piège **adapté à l’espèce** : ceux de la cuisine n’attirent pas la mite des vêtements.', 'Relevé des captures après le traitement.', 'Nouveau contrôle si elles repartent à la hausse.'],
      pourquoi: 'Ils confirment que le foyer a bien été supprimé.',
      limites: 'Ils n’attirent que les **mâles** : femelles, œufs et larves continuent leur cycle.', ideal: 'Suivi après traitement, réserves de commerces.' },
  ],
}

export const GUIDE_MITES: GuideService = {
  sections: [
    { titre: 'Mites alimentaires : pourquoi elles reviennent après un grand ménage', texte: [
      'Vous avez tout jeté, lavé les étagères, et trois semaines plus tard un papillon passe devant la lampe. L’explication tient dans leur cycle : la larve arrivée à maturité **quitte l’aliment** et grimpe vers un angle de mur, une charnière ou un trou d’étagère pour y tisser son cocon. Le placard paraît propre, les cocons sont toujours là.',
      'L’autre raison est un **foyer hors du placard**. L’université du Kentucky cite les croquettes pour chien, les graines pour oiseaux et les décorations en épis ou en fleurs séchées. Notre article [mites alimentaires dans la cuisine](/blog/mites-alimentaires-cuisine) passe en revue les aliments concernés.' ],
      liste: ['Ouvrez **tous** les paquets, même neufs.', 'Pensez au garage, à la cave et au placard de l’animal.', 'Rangez le reste en **bocaux de verre** ou en boîtes épaisses à joint.'] },
    { titre: 'Mites des vêtements : la penderie n’est pas toujours le foyer', texte: [
      'Un vêtement porté chaque semaine est rarement attaqué. Les larves préfèrent **ce qui ne bouge pas** : le manteau d’un autre hiver, l’écharpe au fond d’un sac, le bord du tapis sous un meuble lourd. Elles aiment aussi les traces de transpiration, qui leur apportent ce que la laine seule ne contient pas.',
      'Quand les trous reviennent malgré un tri de la penderie, le foyer est ailleurs : tapis roulé à la cave, fauteuil rembourré de crin, **nid d’oiseau** dans la toiture. C’est cette enquête que nous menons, et c’est elle qui fait durer le résultat. Pour comprendre l’insecte : [mites des vêtements, origine et prévention](/blog/mites-vetements-origine-traitement-prevention).' ] },
    { titre: 'Boules antimites, cèdre, lavande : ce qu’il faut en penser', texte: [
      'Les anciennes boules contenaient du **naphtalène** ou du **paradichlorobenzène**. Ce dernier est interdit comme biocide dans l’Union européenne depuis 2008 : une boîte retrouvée chez un parent ne se remet pas en service. Le **cèdre**, lui, est rarement efficace selon l’université du Kentucky, car un placard n’est pas assez étanche pour concentrer son huile.',
      'Quant aux sachets parfumés, nous n’avons trouvé aucune source publique solide qui leur prête un effet sur des larves installées. Contre une infestation, il faut un **traitement du foyer**, pas une odeur.' ] },
    { titre: 'Restaurants, épiceries, hôtels, boutiques : les mites chez les professionnels', texte: [
      'Dans une réserve alimentaire, une seule palette infestée met le stock en cause. Le **règlement (CE) n° 852/2004** demande aux exploitants de maîtriser les organismes nuisibles : nous inspectons les lots, traitons les fentes sans toucher aux denrées, posons des pièges de suivi et remettons une **attestation**.',
      'Un hôtel surveille ses moquettes et ses couvertures ; une boutique ou un atelier de retouche, ses rouleaux de laine et ses portants. Nous intervenons **hors des heures d’ouverture**, sur devis. Voir nos solutions pour les [professionnels](/professionnels).' ] },
    { titre: 'Mites en appartement : voisins, bailleur, syndic', texte: [
      'La mite alimentaire **vole** et peut passer d’une cuisine à l’autre par une fenêtre ou une gaine. Si vos réserves sont en bocaux et que des papillons arrivent encore, prévenez les voisins : deux logements traités ensemble donnent un meilleur résultat qu’un seul traité deux fois.',
      'Pour des mites apportées par les courses, le traitement est en général à la charge de l’occupant. Si elles étaient là **à votre arrivée**, écrivez au propriétaire avec des photos datées : un logement décent ne doit pas être envahi par des animaux nuisibles (service-public.fr). Le détail : [qui paie en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie).' ] },
  ],
}

export const FAQ_PLUS_MITES: { q: string; a: string }[] = [
  { q: 'Comment se débarrasser définitivement des mites alimentaires ?', a: 'En supprimant leur foyer : l’aliment infesté, puis les cocons cachés dans les angles et les trous d’étagère. Nous ouvrons chaque paquet avec vous, aspirons, passons la vapeur sèche et vérifions les réserves hors de la cuisine. Ensuite, tout ce qui est farine, céréales et fruits secs reste en bocal fermé.' },
  { q: 'Comment éliminer les mites des vêtements dans une armoire ?', a: 'On vide l’armoire, on lave ou on fait nettoyer tous les textiles atteints et leurs voisins, on aspire les angles et les rainures, puis nous traitons les fentes à la vapeur sèche ou avec un insecticide ciblé. Les pièces fragiles passent au froid, deux semaines au moins.' },
  { q: 'Les mites sont-elles dangereuses pour la santé ?', a: 'Elles ne piquent pas et ne sont pas connues pour transmettre de maladie. La mite des vêtements peut provoquer des réactions allergiques chez des personnes sensibles, et un aliment souillé par des larves ne se consomme pas. En cas de symptôme, demandez l’avis d’un médecin.' },
  { q: 'Combien de temps vit une mite ?', a: 'La mite alimentaire peut boucler son cycle en 25 jours dans une cuisine chaude, selon l’université du Kentucky. La mite des vêtements met entre un mois et deux ans, selon la température et la nourriture.' },
  { q: 'Pourquoi y a-t-il des petits vers au plafond de la cuisine ?', a: 'Ce sont des larves de mite alimentaire. Une fois nourries, elles quittent le paquet et montent dans l’angle du mur et du plafond pour se transformer en papillon. Le foyer est en dessous, dans un placard ou une réserve.' },
  { q: 'Faut-il jeter tous les aliments ?', a: 'Non. On jette ce qui est infesté et ce qui était mal fermé à côté. Les conserves et les bocaux bien fermés se gardent. Le sac de déchets sort du logement tout de suite.' },
  { q: 'Un vêtement troué par les mites peut-il être sauvé ?', a: 'Le trou se répare chez un professionnel de la retouche ; notre rôle est d’arrêter les larves avant le suivant. Lavage à chaud, nettoyage à sec, vapeur ou froid : la méthode dépend de l’étiquette du vêtement.' },
  { q: 'Quelle différence entre une mite et un anthrène ?', a: 'La mite est un papillon ; sa larve est lisse et laisse des fils de soie. L’anthrène est un petit coléoptère rond ; sa larve est velue et laisse des mues. Les deux trouent la laine, mais le foyer ne se cherche pas au même endroit. Une photo suffit pour vous répondre.' },
  { q: 'Le traitement des mites se fait-il sans insecticide ?', a: 'Oui, quand le foyer est bien délimité : tri, aspiration, vapeur sèche et froid peuvent traiter une cuisine ou une penderie. L’insecticide professionnel, appliqué dans les fentes seulement, sert quand les larves sont dispersées.' },
  { q: 'Intervenez-vous en urgence pour des mites ?', a: 'Oui, 7 jours sur 7, soirs, week-ends et jours fériés sans majoration : réserve de restaurant, enfant qui a trouvé des larves dans ses céréales, collection de lainages menacée. Appelez le 07 68 07 72 19 ou envoyez une photo sur WhatsApp.' },
  { q: 'Que comprend la garantie d’un an ?', a: 'Si des larves neuves apparaissent dans l’année, nous revenons chercher la source et traiter de nouveau si besoin. Elle suppose des denrées en boîtes fermées et des lainages nettoyés avant d’être rangés.' },
  { q: 'Dans quelles villes traitez-vous les mites ?', a: 'À Paris et dans toute l’Île-de-France : Val-de-Marne, Hauts-de-Seine, Seine-Saint-Denis, Essonne, Yvelines, Seine-et-Marne et Val-d’Oise, depuis notre base de Saint-Maurice.' },
]

export const CHIFFRES_MITES: BlocChiffres = {
  titre: 'Mites : 9 chiffres vérifiés pour comprendre l’infestation',
  intro: 'Ils expliquent pourquoi écraser les papillons ne sert à rien, et pourquoi les deux espèces ne se traitent pas de la même façon.',
  items: [
    { valeur: '25 jours', texte: 'Durée minimale du cycle de la mite alimentaire, de l’œuf au papillon.', source: 'Université du Kentucky, ENTFACT-612', href: UKY_612.url },
    { valeur: '100 à 300', texte: 'œufs pondus par une femelle de mite alimentaire, éclos en 2 à 14 jours.', source: 'Wikipédia, Indianmeal moth', href: WIKI_EN_PLODIA.url },
    { valeur: '20 °C', texte: 'environ : température nécessaire à la sortie du papillon de cuisine, atteinte tout l’hiver dans un logement chauffé.', source: 'Wikipédia, Plodia interpunctella', href: WIKI_PLODIA.url },
    { valeur: '12 à 14 mm', texte: 'Taille de la larve de mite alimentaire en fin de croissance, quand elle grimpe aux murs.', source: 'Wikipédia, Plodia interpunctella', href: WIKI_PLODIA.url },
    { valeur: '40 à 50', texte: 'œufs pondus par une femelle de mite des vêtements, de la taille d’une tête d’épingle.', source: 'Université du Kentucky, ENTFACT-609', href: UKY_609.url },
    { valeur: '1 mois à 2 ans', texte: 'Durée du développement de la mite des vêtements, selon la chaleur et la nourriture.', source: 'Université du Kentucky, ENTFACT-609', href: UKY_609.url },
    { valeur: '7 à 10 mm', texte: 'Longueur de la mite des vêtements adulte.', source: 'Wikipédia, Tineola bisselliella', href: WIKI_TINEOLA.url },
    { valeur: '2 semaines', texte: 'Durée minimale de congélation d’un textile, entre −18 et −20 °C, contre les insectes.', source: 'English Heritage', href: EH_FROID.url },
    { valeur: '2008', texte: 'Année d’interdiction du paradichlorobenzène comme biocide dans l’Union européenne.', source: 'Wikipédia, Paradichlorobenzène', href: WIKI_PDB.url },
  ],
}

export const SOURCES_MITES: BlocSources = {
  items: [
    { org: 'Université du Kentucky, département d’entomologie', titre: 'ENTFACT-609 : Clothes Moths', href: UKY_609.url },
    { org: 'Université du Kentucky, département d’entomologie', titre: 'ENTFACT-612 : Stored Product Pests in the Pantry', href: UKY_612.url },
    { org: 'English Heritage', titre: 'Congélation contre les insectes des collections', href: EH_FROID.url },
    { org: 'English Heritage', titre: 'Prévention et lutte contre les mites des vêtements', href: EH_MITES.url },
    { org: 'EUR-Lex', titre: 'Règlement (CE) n° 852/2004 relatif à l’hygiène des denrées alimentaires', href: REG_852.url },
    { org: 'Service-public.gouv.fr', titre: 'Logement à louer décent', href: SP_DECENT.url },
    { org: 'Wikipédia', titre: 'Tineola bisselliella (mite des vêtements)', href: WIKI_TINEOLA.url },
    { org: 'Wikipédia', titre: 'Plodia interpunctella (mite alimentaire)', href: WIKI_PLODIA.url },
    { org: 'Wikipédia (en anglais)', titre: 'Indianmeal moth', href: WIKI_EN_PLODIA.url },
    { org: 'Wikipédia', titre: 'Paradichlorobenzène', href: WIKI_PDB.url },
  ],
}
