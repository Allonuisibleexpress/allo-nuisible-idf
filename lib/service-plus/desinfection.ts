// Désinfection : questions de FAQ ajoutées, chiffres clés et sources de la page service (refonte du 18/12/2026).
// 8 questions dans lib/faq-services.ts (pas de questions de saison pour cette famille) + 12 ici = 20.
// Chaque chiffre a été lu sur la source citée (WebFetch, 18/12/2026).
import type { BlocChiffres, BlocSources } from '@/components/ChiffresSources'
import type { SectionGuide } from '@/components/MethodesService'

const SPF_LEPTO_2024 = 'https://www.santepubliquefrance.fr/leptospirose/bulletin-national/leptospirose-en-france-en-2024-donnees-de-la-declaration-obligatoire'
const SPF_LEPTO_MALADIE = 'https://www.santepubliquefrance.fr/leptospirose/la-maladie'
const SPF_HANTA_DONNEES = 'https://www.santepubliquefrance.fr/hantavirus/donnees'
const SPF_HANTA_MALADIE = 'https://www.santepubliquefrance.fr/hantavirus/la-maladie'
const CDC_RONGEURS = 'https://www.cdc.gov/healthy-pets/rodent-control/clean-up.html'
const INRS_FAQ = 'https://www.inrs.fr/actualites/faq-nettoyage-entreprise'
const INRS_JAVEL = 'https://www.inrs.fr/publications/bdd/fichetox/fiche.html?refINRS=FICHETOX_157'
const CERTIBIOCIDE = 'https://certibiocide.din.developpement-durable.gouv.fr/assets/images/notice_explicative_certibiocide_fevrier_2024.pdf'
const SP_DECENT = 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2042'
const SANTE_MOISISSURES = 'https://sante.fr/humidite-et-moisissures'
const ARS_MOISISSURES = 'https://www.auvergne-rhone-alpes.ars.sante.fr/moisissures-dans-le-logement-comment-agir'
const SANTE_PRODUITS = 'https://sante.fr/comment-proteger-son-enfant-des-produits-chimiques-la-maison'
const REGLEMENT_BIOCIDES = 'https://eur-lex.europa.eu/eli/reg/2012/528/oj/fra'

export const FAQ_PLUS_DESINFECTION: { q: string; a: string }[] = [
  {
    q: 'Faut-il nettoyer avant de désinfecter ?',
    a: 'Oui, toujours : un désinfectant agit mal sur une surface sale. L’INRS distingue les deux gestes. Le nettoyage, par essuyage avec un produit tensioactif, retire graisses et poussières ; la désinfection, quand elle est nécessaire, se fait en complément du nettoyage, avec un produit contenant une substance biocide. Notre technicien retire donc d’abord les déjections et les souillures, nettoie les surfaces, puis applique le désinfectant en respectant son temps de contact. C’est cet ordre qui rend le traitement efficace. Sur une cuisine grasse ou une cave poussiéreuse, sauter le nettoyage revient à gaspiller du produit sans résultat fiable.',
  },
  {
    q: 'Comment désinfecter après des crottes de rat ?',
    a: 'Il faut humidifier les crottes avec un désinfectant avant de les ramasser, jamais les balayer à sec. Le CDC américain conseille d’aérer la pièce 30 minutes avant d’y travailler, de porter des gants, d’imbiber l’urine et les crottes d’eau de Javel diluée (1 volume pour 9 volumes d’eau) ou d’un désinfectant, de laisser agir 5 minutes ou selon l’étiquette, puis de ramasser à l’essuie-tout et de jeter en sac fermé. Pour une cave ou un logement très souillé, notre société de désinfection intervient en tenue de protection, après la dératisation.',
  },
  {
    q: 'Peut-on attraper la leptospirose avec de l’urine de rat ?',
    a: 'Oui, l’urine de rongeur peut transmettre la leptospirose, surtout par contact d’une plaie ou d’une muqueuse avec une eau ou un sol souillés. Santé publique France a recensé 441 cas en France hexagonale et Corse en 2024, soit 0,67 cas pour 100 000 habitants, et indique une incubation de 4 à 19 jours. Les formes vont d’un syndrome grippal à une atteinte grave du foie et des reins ; en cas de fièvre après un contact avec des déjections, consultez un médecin en signalant ce contact. Après des rats dans une cave ou un logement, la désinfection des zones souillées réduit ce risque pour les occupants.',
  },
  {
    q: 'L’hantavirus peut-il se transmettre par les crottes de souris ?',
    a: 'Oui, les hantavirus se transmettent surtout en respirant des poussières contaminées par les excréments de rongeurs infectés. Santé publique France a compté 75 cas en France hexagonale en 2024, pour une moyenne de 108 cas par an entre 2012 et 2023, et précise qu’il n’existe ni vaccin ni traitement spécifique. Elle recommande, avant de nettoyer un local longtemps fermé, d’aérer, de porter un masque et des gants, et d’asperger d’eau ou de désinfectant. C’est exactement le protocole de notre technicien, qui travaille en plus avec un masque à cartouches et place les déchets souillés en sacs fermés.',
  },
  {
    q: 'Peut-on mélanger eau de Javel et vinaigre ou détartrant ?',
    a: 'Non, jamais : ce mélange dégage un gaz toxique. La fiche toxicologique n° 157 de l’INRS sur les eaux de Javel porte la mention EUH031, au contact d’un acide, dégage un gaz toxique. Le site public sante.fr précise que ces mélanges créent des gaz très toxiques pour les voies respiratoires et les yeux. L’ARS Auvergne-Rhône-Alpes rappelle que la Javel se dilue dans l’eau froide et ne se mélange à rien d’autre que de l’eau. En cas d’inhalation, sortez à l’air libre et appelez un centre antipoison.',
  },
  {
    q: 'Faut-il désinfecter après un dégât des eaux avec moisissures ?',
    a: 'Pas toujours : un bon nettoyage suffit souvent, mais un professionnel est conseillé si la surface est grande ou si l’eau était usée. L’ARS Auvergne-Rhône-Alpes indique que la désinfection est rarement nécessaire et qu’il faut faire appel à un professionnel si les moisissures viennent d’eaux usées ou si la surface contaminée est trop importante. Le site sante.fr cite irritation des yeux, du nez et de la gorge, toux et respiration sifflante, surtout chez les enfants et les personnes asthmatiques. Il faut aussi régler la fuite ou la ventilation, sinon les taches reviennent en quelques semaines sur les mêmes murs.',
  },
  {
    q: 'La nébulisation désinfecte-t-elle l’air ?',
    a: 'Non, la nébulisation désinfecte les surfaces, pas l’air. L’INRS l’écrit clairement : la désinfection des surfaces par voie aérienne n’est pas un procédé de désinfection de l’air. Elle se fait hors présence humaine, après rangement et nettoyage de la pièce, et le couple appareil plus produit doit avoir passé les essais d’une norme dédiée (NF T72-281 ou NF EN 17272). Chez nous, elle complète la désinfection de contact dans les pièces pleines de recoins ; elle ne la remplace jamais. Personne ne doit rester dans la pièce pendant la diffusion, ni y revenir avant la ventilation.',
  },
  {
    q: 'Quels produits sont utilisés pour une désinfection professionnelle ?',
    a: 'Des désinfectants biocides, choisis selon la surface et le micro-organisme visé. Le règlement européen sur les biocides les classe en types de produits : TP2 pour les désinfectants non destinés à l’application sur l’homme ou l’animal, TP4 pour les surfaces en contact avec les aliments. Depuis le 1er janvier 2024, le ministère chargé de l’environnement décline le Certibiocide en trois certificats, dont un pour les désinfectants (TP2, TP3, TP4). Nos techniciens sont titulaires du Certibiocide et appliquent chaque produit selon son étiquette.',
  },
  {
    q: 'Comment se passe la désinfection d’un logement après un décès ?',
    a: 'Elle suit un protocole renforcé : retrait des éléments souillés, nettoyage, désinfection de contact puis, si besoin, voie aérienne et traitement des odeurs. Le technicien intervient en combinaison, gants et masque à cartouches, et les déchets partent en sacs fermés. Nous travaillons discrètement, avec un véhicule banalisé sur demande, et la famille, le notaire ou le bailleur reçoit une attestation d’intervention. Le devis est gratuit et fixé après une visite, car l’état des lieux compte plus que la surface. C’est une intervention que nous traitons en urgence.',
  },
  {
    q: 'Le propriétaire doit-il payer la désinfection du logement ?',
    a: 'Oui si la contamination vient de nuisibles présents à l’entrée dans les lieux ou d’un défaut du bâtiment. Selon service-public.gouv.fr, un logement décent n’est pas infesté par des animaux nuisibles, comme les rats, ni par des parasites, comme les punaises de lit ou les cafards (loi du 6 juillet 1989, article 6). Si la contamination vient de l’usage du logement, la charge revient en principe au locataire. Prévenez le bailleur par écrit, avec photos, et gardez notre attestation. En copropriété, les caves et locaux poubelles relèvent du syndic.',
  },
  {
    q: 'Comment désinfecter un restaurant ou une crèche ?',
    a: 'Avec des produits adaptés à chaque surface, hors des heures d’ouverture, et en respectant les temps de contact et de rinçage. Sur les plans de travail et ustensiles, on utilise un désinfectant prévu pour le contact alimentaire (type de produits TP4 du règlement européen sur les biocides) et on rince si l’étiquette l’exige. Après des rongeurs ou des cafards, la désinfection suit l’élimination des nuisibles par l’exterminateur. Nous remettons une attestation pour votre registre, utile lors d’un contrôle sanitaire. Le personnel peut reprendre le travail à l’horaire indiqué par le technicien, après ventilation.',
  },
  {
    q: 'Combien de temps dure une désinfection de logement ?',
    a: 'En général une seule visite, dont la durée dépend de la surface, de l’état des lieux et de la technique choisie ; le technicien l’annonce au devis. Il faut y ajouter le temps de contact du produit et, après une nébulisation, le temps de fermeture puis de ventilation de la pièce. Pour un local longtemps fermé avec des déjections de rongeurs, le CDC recommande en plus 30 minutes d’aération avant de commencer. Le technicien vous donne l’horaire précis de retour dans chaque pièce, avec une attention particulière pour les enfants et les animaux.',
  },
]

export const CHIFFRES_DESINFECTION: BlocChiffres = {
  titre: 'Désinfection : 8 chiffres clés vérifiés',
  intro: 'Maladies transmises par les rongeurs, bons gestes de nettoyage, règles sur les produits : chaque chiffre renvoie à sa source officielle.',
  items: [
    { valeur: '441', texte: 'cas de leptospirose signalés en France hexagonale et Corse en 2024, soit 0,67 cas pour 100 000 habitants.', source: 'Santé publique France', href: SPF_LEPTO_2024 },
    { valeur: '4 à 19 jours', texte: 'd’incubation pour la leptospirose, maladie transmise notamment par l’urine des rongeurs.', source: 'Santé publique France', href: SPF_LEPTO_MALADIE },
    { valeur: '74 %', texte: 'des 886 cas de leptospirose signalés en France en 2024 (hexagone et outre-mer) ont été hospitalisés ; 13 personnes sont décédées.', source: 'Santé publique France', href: SPF_LEPTO_2024 },
    { valeur: '75', texte: 'cas d’infection à hantavirus en France hexagonale en 2024, contre une moyenne de 108 cas par an sur 2012-2023.', source: 'Santé publique France', href: SPF_HANTA_DONNEES },
    { valeur: '30 min', texte: 'd’aération recommandées avant de nettoyer un local souillé par des rongeurs, sans balayer ni aspirer les déjections.', source: 'CDC (États-Unis)', href: CDC_RONGEURS },
    { valeur: '5 min', texte: 'de trempage des déjections dans une solution de Javel (1 volume pour 9 d’eau) ou selon l’étiquette du désinfectant, avant ramassage.', source: 'CDC (États-Unis)', href: CDC_RONGEURS },
    { valeur: 'EUH031', texte: 'mention de danger de l’eau de Javel : au contact d’un acide, elle dégage un gaz toxique. Ne jamais la mélanger.', source: 'INRS, fiche toxicologique n° 157', href: INRS_JAVEL },
    { valeur: '3', texte: 'Certibiocide distincts depuis le 1er janvier 2024, dont un dédié aux désinfectants (types de produits TP2, TP3, TP4).', source: 'Ministère chargé de l’environnement', href: CERTIBIOCIDE },
  ],
}

export const SOURCES_DESINFECTION: BlocSources = {
  items: [
    { org: 'Santé publique France', titre: 'Leptospirose en France en 2024, données de la déclaration obligatoire', href: SPF_LEPTO_2024 },
    { org: 'Santé publique France', titre: 'Leptospirose : la maladie', href: SPF_LEPTO_MALADIE },
    { org: 'Santé publique France', titre: 'Hantavirus : données de surveillance', href: SPF_HANTA_DONNEES },
    { org: 'Santé publique France', titre: 'Hantavirus : la maladie et sa prévention', href: SPF_HANTA_MALADIE },
    { org: 'Centers for Disease Control and Prevention (CDC)', titre: 'Cleaning up after rodents (nettoyer après des rongeurs)', href: CDC_RONGEURS },
    { org: 'INRS', titre: 'FAQ nettoyage et désinfection en entreprise', href: INRS_FAQ },
    { org: 'INRS', titre: 'Fiche toxicologique n° 157 : eaux et extraits de Javel, hypochlorite de sodium', href: INRS_JAVEL },
    { org: 'Ministère chargé de l’environnement', titre: 'Notice explicative du Certibiocide', href: CERTIBIOCIDE, date: 'février 2024' },
    { org: 'Union européenne', titre: 'Règlement (UE) n° 528/2012 sur les produits biocides (types de produits, article 72)', href: REGLEMENT_BIOCIDES },
    { org: 'service-public.gouv.fr', titre: 'Logement à louer décent', href: SP_DECENT },
    { org: 'sante.fr', titre: 'Humidité et moisissures', href: SANTE_MOISISSURES },
    { org: 'ARS Auvergne-Rhône-Alpes', titre: 'Moisissures dans le logement : comment agir ?', href: ARS_MOISISSURES },
    { org: 'sante.fr', titre: 'Comment protéger son enfant des produits chimiques à la maison ?', href: SANTE_PRODUITS },
  ],
}

// Sections de guide ajoutées au GUIDE_DESINFECTION existant (demande du 18/12 : page à 5 500 mots minimum).
export const GUIDE_PLUS_DESINFECTION: SectionGuide[] = [
  {
    titre: 'Le jour de la désinfection : ce qui se passe, heure par heure',
    texte: [
      'Beaucoup de clients nous appellent en **urgence**, inquiets de ne pas savoir à quoi s’attendre. Voici le déroulé type d’une intervention de notre **société de désinfection** dans un logement, du coup de fil jusqu’au retour dans les pièces. Les durées varient selon la surface et l’état des lieux : le technicien vous les annonce au devis.',
      'La veille ou le matin même, vous recevez **les consignes de préparation** : aliments rangés dans des placards fermés ou au réfrigérateur, vaisselle propre rangée, linge sale lavé ou mis en sac, papiers importants et objets de valeur mis de côté. Si un animal vit sur place, prévoyez où il passera la journée.',
    ],
    liste: [
      '**Arrivée et état des lieux** : le technicien refait le tour des pièces avec vous, confirme les zones à traiter et note ce qui doit être jeté plutôt que désinfecté.',
      '**Protection** : combinaison, gants, masque à cartouches ; les zones à ne pas traiter (matériel électronique, aquarium) sont protégées ou sorties.',
      '**Retrait des souillures** : déjections humidifiées puis ramassées, déchets en sacs fermés, jamais de balai à sec.',
      '**Nettoyage puis désinfection de contact**, pièce par pièce, du plus propre vers le plus sale, en laissant agir le produit pendant le temps indiqué sur l’étiquette.',
      '**Nébulisation si nécessaire**, pièce fermée et vide d’occupants, puis ventilation complète.',
      '**Fin d’intervention** : horaire de retour pièce par pièce, consignes d’aération et **attestation d’intervention** remise.',
    ],
  },
  {
    titre: 'Désinfecter un logement avant une relocation ou une vente',
    texte: [
      'Entre deux locataires, un logement peut garder les traces d’un occupant précédent : cuisine grasse, salle de bains entartrée, déjections de souris derrière l’électroménager, odeurs de tabac ou d’animaux. Pour un propriétaire, c’est aussi une question d’obligation : service-public.gouv.fr rappelle qu’un logement loué doit être **décent**, donc non infesté par des animaux nuisibles ni par des parasites.',
      'Notre technicien commence par vérifier qu’il ne reste **aucun nuisible actif** : traces fraîches de rongeurs, cafards dans les meubles de cuisine, signes de punaises de lit dans la chambre. Si c’est le cas, l’élimination passe d’abord par un vrai traitement, et la désinfection vient ensuite. Le logement est ensuite nettoyé et désinfecté sur les surfaces qui comptent (cuisine, sanitaires, sols, poignées, placards), puis aéré.',
      'L’**attestation d’intervention** remise au propriétaire ou à l’agence se glisse dans le dossier de location : en cas de litige à l’entrée dans les lieux, elle montre la date et la nature du traitement réalisé.',
    ],
  },
  {
    titre: 'Cave, local poubelles, vide-ordures : désinfecter les parties communes',
    texte: [
      'Les caves et les locaux poubelles sont les endroits où les rats et les cafards trouvent le plus facilement **nourriture et abri**. Après une dératisation des parties communes, ces lieux restent couverts d’urine séchée, de déjections et de jus de poubelles : sans désinfection, l’odeur persiste et attire de nouveaux nuisibles. Notre article sur les [rats dans le local poubelles](/blog/rats-local-poubelles) détaille les bons réflexes.',
      'Le protocole est adapté à ces lieux : retrait des déchets abandonnés, ramassage humide des déjections, lavage des sols et des bacs, désinfection de contact des murs à hauteur des bacs et des recoins, puis aération. Le **syndic** reçoit une attestation qu’il peut présenter au conseil syndical. Pour éviter le retour, nous conseillons de boucher les passages, de fermer les bacs et de nettoyer le local régulièrement : l’exterminateur règle les rats, mais c’est l’entretien du local qui les tient éloignés.',
    ],
  },
  {
    titre: 'Restaurant, boulangerie, commerce alimentaire : la désinfection après nuisibles',
    texte: [
      'Dans un commerce de bouche, la présence de rongeurs ou de cafards est une **urgence** : elle menace la sécurité des aliments et la réputation de l’établissement. L’exploitant est responsable de l’hygiène de ses locaux. Notre technicien intervient **hors des heures d’ouverture**, après le traitement des nuisibles, pour que l’équipe retrouve une cuisine propre à la reprise.',
      'Les surfaces en contact avec les aliments (plans de travail, trancheuses, étagères de chambre froide, bacs) sont traitées avec un désinfectant prévu pour cet usage, le **type de produits TP4** du règlement européen sur les biocides, en respectant le temps de contact puis le **rinçage** quand l’étiquette l’exige. Les sols, siphons, dessous de meubles et zones de stockage reçoivent un traitement de contact. Le gérant reçoit une attestation à joindre à son plan de maîtrise sanitaire. Voir aussi notre page dédiée aux [professionnels](/professionnels).',
    ],
  },
  {
    titre: 'Désinfecter soi-même ou faire appel à un professionnel ?',
    texte: [
      'Une petite surface salie par quelques crottes de souris, une tache de moisissure sur un joint de douche : vous pouvez souvent agir vous-même, à condition de suivre les bons gestes. Le CDC conseille d’aérer, de porter des gants, d’imbiber les déjections de solution désinfectante avant de les ramasser ; sante.fr recommande gants, lunettes et masque pour nettoyer des moisissures, et de le faire hors de la présence des personnes vulnérables. Et surtout, on ne mélange jamais l’eau de Javel avec un autre produit.',
      'Un professionnel devient utile quand la surface est **étendue** (cave entière, logement complet), quand la contamination est **lourde** (décès, logement très encombré, eaux usées), quand des **personnes fragiles** vivent sur place, ou quand il vous faut une **attestation** pour un bailleur, un syndic ou un registre d’hygiène. Dans ces cas, le bon équipement de protection, le bon produit et le respect du protocole font toute la différence.',
    ],
    encadre: {
      titre: 'Devis gratuit, réponse rapide',
      texte: 'Désinfection d’un studio **dès 150 € TTC**, logements plus grands et locaux professionnels **sur devis**. Intervention 7j/7, souvent le jour même, depuis notre base de Saint-Maurice (94).',
    },
  },
]
