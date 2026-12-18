import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'

// Bonneuil-sur-Marne (94380) : faits tirés de infos_caf.py (geo.api.gouv.fr, photos) et de l’article Wikipédia sur le
// port repris dans maquettes/outils/derat-blocs/dossiers/bonneuil-sur-marne.txt. Rédigé le 18/12/2026.
const GEO = geo('94011', 'Bonneuil-sur-Marne')
const WIKI_PORT = wiki('Port de Bonneuil-sur-Marne', 'deuxième plateforme multimodale d’Île-de-France, histoire, conteneurs, accès routier')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Tours de la cité Fabien, immeubles de la cité jaune, entrepôts et darses du port, maisons de moellons autour de l’église Saint-Martin et du Rancy : à Bonneuil-sur-Marne, chaque cafard a son quartier. Nous reconnaissons l’espèce, remontons jusqu’au nid, puis traitons au plus juste.',
  societe: {
    titre: 'Société de désinsectisation à Bonneuil-sur-Marne (94380) : la ville du port face aux blattes',
    paras: [
      'Bonneuil-sur-Marne réunit **18 270 habitants** sur **5,49 km²** (Insee), environ **3 300 habitants au km²**. Ce chiffre modeste cache une ville à deux visages : d’un côté des cités d’habitat collectif, comme la cité Fabien et ses tours ou la cité jaune ; de l’autre, une vaste zone portuaire qui occupe le bord de la Marne. Ajoutez un centre ancien aux maisons de pierre et quelques rues pavillonnaires, et vous obtenez trois terrains très différents pour les blattes.',
      'Le **port de Bonneuil**, d’après Wikipédia, est la **deuxième plateforme multimodale d’Île-de-France**, sur la partie sud de la boucle de la Marne. Conteneurs, palettes, marchandises en transit : pour une blatte germanique, un entrepôt chauffé avec un local de pause et une kitchenette est un refuge, et un carton qui part vers un commerce ou un logement, un moyen de transport. Pour une **société de désinsectisation**, cela veut dire travailler autant avec des responsables de site qu’avec des locataires.',
      'Nous partons de **Saint-Maurice**, juste de l’autre côté de la boucle de la Marne, tous les jours de la semaine, avec le même tarif le soir et le week-end. Dans la commune, nous luttons aussi contre d’autres nuisibles : [dératisation à Bonneuil-sur-Marne](/deratisation/bonneuil-sur-marne), [punaises de lit à Bonneuil-sur-Marne](/punaises-de-lit/bonneuil-sur-marne), [souris à Bonneuil-sur-Marne](/souris/bonneuil-sur-marne) et [acariens à Bonneuil-sur-Marne](/acariens/bonneuil-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '2e', texte: 'plateforme multimodale d’Île-de-France : le port de Bonneuil, d’après Wikipédia. Là où transitent palettes et cartons, la blatte germanique peut voyager d’un bâtiment à un autre sans qu’on la voie.', source: WIKI_PORT },
    { valeur: '18 270', texte: 'habitants sur 5,49 km² (Insee), soit environ 3 300 au km². Une petite commune par la population, où cités d’immeubles, maisons anciennes et zone portuaire se côtoient sur un territoire restreint.', source: GEO },
    { valeur: '~ 6 mm', texte: 'c’est la longueur de l’oothèque d’une blatte germanique, qui renferme une trentaine d’œufs (18 à 50). La femelle la garde sur elle presque jusqu’à l’éclosion, à l’abri des produits.', source: WIKI_GERMANIQUE },
    { valeur: '7 jours', texte: 'au minimum avant de constater une baisse nette des blattes avec un gel appât, selon l’université de Californie : la patience fait partie du traitement.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'Cafards à Bonneuil-sur-Marne : nos points de contrôle, des cités au port',
    intro: 'Les tours de la **cité Fabien**, les immeubles de la **cité jaune**, les **darses** et entrepôts du port, le domaine du **Rancy** et les **maisons de moellons** du centre ancien : en quelques centaines de mètres, Bonneuil change complètement de bâti. Voici où nous cherchons les blattes dans chaque secteur.',
    zones: [
      {
        nom: 'La cité Fabien et ses tours',
        texte: 'Dans une tour, une dizaine de cuisines ou plus s’alignent à la verticale autour d’une même descente d’eaux usées. La blatte germanique profite de ce couloir tiède pour passer d’un appartement à l’autre. Un locataire qui traite seul obtient souvent un répit de quelques semaines, puis les insectes reviennent du dessus ou du dessous. Nous traitons le logement, bouchons les passages sous l’évier et rédigeons un constat destiné au **bailleur**.',
        photo: photoVille('bonneuil-sur-marne', 'cite-fabien-rue-jacques-brel.jpg', 'Les tours de la cité Fabien vues depuis la rue Jacques-Brel à Bonneuil-sur-Marne', 'Les tours de la **cité Fabien**, vues de la rue Jacques-Brel : en hauteur, les blattes circulent le long des descentes d’eaux usées.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Jacques_Brel_-_Bonneuil-sur-Marne_(FR94)_-_2022-04-15_-_1.jpg'),
      },
      {
        nom: 'La cité jaune, rue Maçonnes',
        texte: 'Dans cette cité comme dans tout ensemble d’habitat collectif, les **caves**, les **locaux à poubelles** et les gaines sont communs à de nombreux logements. Quand le local à ordures est mal entretenu ou que les sacs y sont déposés ouverts, une colonie peut s’y développer et coloniser les appartements du rez-de-chaussée, puis des étages. La solution passe par un traitement coordonné des parties communes et des logements atteints.',
        photo: photoVille('bonneuil-sur-marne', 'cite-jaune-rue-maconnes.jpg', 'Rue Maçonnes, cité jaune, à Bonneuil-sur-Marne', 'La **rue Maçonnes**, dans la cité jaune : caves et locaux à ordures se traitent en même temps que les logements touchés.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Ma%C3%A7onnes_-_Bonneuil-sur-Marne_(FR94)_-_2022-04-15_-_1.jpg'),
      },
      {
        nom: 'Le port, ses darses et ses entrepôts',
        texte: 'Le long de la Marne, le port aligne darses, quais, voies ferrées et entrepôts, avec un **terminal à conteneurs** en service depuis 1978 d’après Wikipédia. La blatte germanique ne vit pas sur les quais, mais dans les bâtiments chauffés : vestiaires, salles de pause, cuisines du personnel, zones de conditionnement. Pour une entreprise, nous posons un plan de surveillance, intervenons hors activité et remettons une **attestation** à chaque passage.',
        photo: photoVille('bonneuil-sur-marne', 'darse-nord.jpg', 'La darse nord du port de Bonneuil-sur-Marne', 'La **darse nord** du port : les blattes s’installent moins sur les quais que dans les locaux chauffés du personnel.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Darse_Nord_Port_Bonneuil_-_Bonneuil-sur-Marne_(FR94)_-_2022-04-15_-_1.jpg'),
      },
      {
        nom: 'Le Rancy : château, parc et ferme',
        texte: 'Le **château du Rancy**, son parc et la **ferme du Rancy** aux bâtiments de pierre forment un ensemble ancien au milieu de la ville. Les constructions de cette époque ont des sous-sols frais, des maçonneries épaisses et des réseaux d’évacuation ajoutés au fil du temps. C’est le genre de lieu où l’on rencontre la **blatte orientale**, grande et sombre, plutôt que la germanique des cuisines modernes.',
        photo: photoVille('bonneuil-sur-marne', 'chateau-rancy.jpg', 'Le château du Rancy et son allée à Bonneuil-sur-Marne', 'Le **château du Rancy** et son allée : dans le bâti ancien, les sous-sols frais attirent la blatte orientale.', 'Racinaire', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_du_Rancy_et_son_all%C3%A9e_%C3%A0_Bonneuil-sur-Marne.JPG'),
      },
      {
        nom: 'Les maisons de moellons du centre ancien',
        texte: 'Autour de l’**église Saint-Martin** et de la mairie, plusieurs rues conservent des maisons en **moellons apparents** à encadrements de brique, comme rue de l’Espérance, ou des maisons à pignons comme rue Anatole-France. Leurs caves et buanderies, parfois en contrebas, reçoivent les évacuations des pièces d’eau. Une bonde qui sèche, un tuyau qui traverse un mur sans être scellé : la blatte orientale n’en demande pas plus pour entrer.',
        photo: photoVille('bonneuil-sur-marne', 'maison-rue-esperance.jpg', 'Maison en moellons apparents avec encadrements de briques et marquise, rue de l’Espérance à Bonneuil-sur-Marne', 'Une maison de la **rue de l’Espérance** : en cave, une bonde à sec suffit à laisser entrer le gros cafard noir.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_6_Rue_Esp%C3%A9rance_-_Bonneuil-sur-Marne_(FR94)_-_2022-05-01_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Cafards à Bonneuil-sur-Marne : identifier l’espèce en 4 photos',
    intro: 'Dans un appartement de la cité Fabien, on trouve presque toujours la petite blatte claire des cuisines ; dans la cave d’une maison de moellons, plutôt le gros cafard noir. Les deux ne se combattent pas de la même manière. Confrontez votre insecte à ces photos, ou faites-nous suivre votre cliché.',
    items: [
      {
        nom: 'La blatte germanique des cuisines',
        texte: 'Petite (**13 à 16 mm**), brun clair tirant sur le blond, elle porte **deux lignes noires** longitudinales sur le pronotum, la plaque qui couvre l’avant du corps. Elle vit exclusivement à l’intérieur, près des sources de chaleur et d’eau : moteur du frigo, dessous de l’évier, lave-linge. C’est elle que nous traitons dans les cités et les locaux du port, principalement au **gel appât**.',
        photo: { ...PH_GERMANIQUE, legende: '**Blatte germanique** adulte : blond-brun, deux lignes noires sur l’avant du corps.' },
      },
      {
        nom: 'La blatte orientale des caves',
        texte: 'Mesurant **18 à 29 mm**, d’un brun profond presque noir et d’un aspect luisant, elle avance lentement et ne vole pas. Elle fréquente les **caves**, les **égouts** et les canalisations. À Bonneuil, on la rencontre surtout dans le bâti ancien du centre et autour du Rancy, où elle remonte par les évacuations.',
        photo: { ...PH_ORIENTALE, legende: 'Groupe de **blattes orientales** : adultes noirs et luisants, jeunes plus rougeâtres.' },
      },
      {
        nom: 'La capsule d’œufs',
        texte: 'Appelée **oothèque**, elle ressemble à un petit étui brun. Chez la germanique : **environ 6 mm**, une **trentaine d’œufs**, une incubation d’**une trentaine de jours**, et une femelle qui la conserve accrochée presque jusqu’au bout. Chez l’orientale : **12 à 18 œufs**, une capsule abandonnée près de la nourriture. Comment les repérer : [œufs de cafards et oothèques](/blog/oeufs-de-cafards-ootheques-reconnaitre).',
        photo: { ...PH_OOTHEQUE, legende: 'Une **femelle de blatte germanique** portant son oothèque, l’étui qui protège ses œufs.' },
      },
      {
        nom: 'Les bébés cafards',
        texte: 'À l’éclosion, la jeune blatte mesure **à peu près 3 mm**, est **foncée** et **n’a pas d’ailes**. On la confond volontiers avec une fourmi ou une punaise de lit. Des jeunes de différentes tailles au même endroit indiquent une colonie qui se renouvelle : il faut intervenir avant la génération suivante ([bébé cafard : comment le reconnaître](/blog/bebe-cafard-reconnaitre)).',
        photo: { ...PH_JEUNES, legende: '**Jeunes blattes germaniques** : foncées, sans ailes, longues de quelques millimètres.' },
      },
    ],
  },
  local: {
    titre: 'Bonneuil-sur-Marne en pratique : port, poids lourds, Marne et Morbras',
    paras: [
      'Le port est né de la Première Guerre mondiale : d’après Wikipédia, il voyait déjà transiter en 1918 du matériel militaire et du charbon, puis l’activité économique s’est développée dès les années 1920. À partir de 1967, le trafic fluvial représente plus de la moitié de l’activité, et un terminal à conteneurs ouvre en 1978. Pour la lutte contre les blattes, retenez ceci : un site où entrent et sortent chaque jour des marchandises doit contrôler ses **arrivages**, car c’est par là que les insectes s’introduisent dans les réserves.',
      'Les poids lourds sont nombreux. Wikipédia rappelle que l’accès au port depuis l’A86 est difficile et qu’une liaison de **2 km** entre la RN406 et le port est prévue d’ici 2027. Pour les entreprises de logistique et les commerces qu’elles livrent, une palette infestée peut contaminer une réserve entière. Nous conseillons de ne pas stocker les cartons de livraison au contact des denrées et de les évacuer vite.',
      'La ville est au bord de la **Marne**, dont un bras, le **bras du Chapitre**, coule à Bonneuil, et l’on y trouve aussi le **Morbras**, petite rivière longée par un chemin. L’eau en plein air n’est pas un problème de cafards : la blatte germanique ne vit pas dehors, et l’orientale préfère les réseaux enterrés. Ce sont les **égouts** et les **caves** humides qui comptent. Dans les rez-de-chaussée et les sous-sols, maintenir les siphons en eau reste le geste de base.',
      'Côté transports, la gare **Sucy - Bonneuil** du RER A dessert la commune, d’après l’article Wikipédia de Limeil-Brévannes qui la mentionne. Les blattes ne s’accrochent pas aux voyageurs comme peuvent le faire les punaises de lit, mais elles suivent les meubles, les appareils d’occasion et les sacs de courses posés dans un local infesté. Avant d’installer un frigo récupéré, inspectez la grille arrière et le compresseur avec une lampe ([cafards en appartement : causes et solutions](/blog/cafards-appartement-causes-solutions)).',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Bonneuil-sur-Marne (94380) : déroulé de l’intervention',
    etapes: [
      { t: 'Le chiffrage sur photo', x: 'Adressez-nous l’image d’un insecte, de crottes ou d’une capsule d’œufs. Nous en déduisons l’espèce et l’étendue probable, puis fixons le prix par écrit : **dès 120 € TTC** pour un T1 ou un T2, sur devis gratuit pour une maison, un local ou un entrepôt ([nos tarifs](/tarifs/cafards)).' },
      { t: 'La traque', x: 'Lampe frontale et miroir télescopique : le technicien inspecte l’arrière des appareils, le caisson de l’évier, les gonds des placards, les coffrages et les plinthes. En maison ancienne, il descend à la cave ; en entreprise, il passe en revue vestiaires, salle de pause et réserves.' },
      { t: 'Le traitement', x: 'Le **gel appât** est posé en micro-gouttes sur les passages. Face à une colonie nombreuse, un technicien **Certibiocide** traite en plus les interstices et les gaines par **pulvérisation ciblée**, toujours à distance des zones de préparation. Les angles encrassés et les joints passent enfin à la **vapeur sèche**, sans produit.' },
      { t: 'Le contrôle et l’attestation', x: 'Une partie des œufs éclot après le premier passage : la visite de contrôle prévue au devis sert à finir le travail. Les pièces traitées bénéficient d’une **garantie d’un an**, et vous recevez une attestation à faire valoir auprès de votre propriétaire, de la copropriété ou d’un inspecteur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Bonneuil-sur-Marne (94380) : situations rencontrées',
    cas: [
      { t: 'Un appartement de la cité Fabien envahi malgré les sprays', x: 'Chaque nuit, des petites blattes claires autour de l’évier et dans le four. Les sprays les ont simplement repoussées dans la gaine. Nous plaçons le gel là où elles vivent, rebouchons les passages de tuyaux et remettons un écrit pour que le bailleur traite les logements voisins.' },
      { t: 'Le local à poubelles d’un immeuble de la cité jaune', x: 'Des cafards dans le local, puis chez les habitants du rez-de-chaussée. Le traitement des parties communes revient au **gestionnaire** ; de notre côté, nous traitons les logements touchés en même temps, pour éviter que les blattes ne se replient de l’un vers l’autre.' },
      { t: 'La salle de pause d’une entreprise du port', x: 'Micro-ondes, cafetière, réfrigérateur partagé : un coin repas mal nettoyé suffit à nourrir une colonie dans un bâtiment logistique. Traitement hors activité, gel dans les appareils et les meubles, contrôle des cartons entrants, registre pour vos audits.' },
      { t: 'La cave d’une maison de moellons', x: 'De gros cafards noirs au sous-sol, près de la chaudière ou de la bonde : la **blatte orientale**. Nous traitons la cave et les pièces d’eau, remettons en eau les siphons et repérons les tuyaux mal scellés à travers les murs ([cafard noir à la maison](/blog/cafard-noir-maison)).' },
      { t: 'Le restaurant ou le snack', x: 'Moteurs des vitrines réfrigérées, dessous de friteuse, plonge : la cuisine professionnelle est un milieu idéal pour la blatte germanique. Le règlement européen sur l’hygiène alimentaire exige une lutte organisée : plan, passages réguliers, attestation ([plan de lutte en restaurant](/blog/restaurant-plan-lutte-nuisibles)).' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Bonneuil-sur-Marne : qui doit payer le traitement ?',
    paras: [
      'La règle de base figure dans la loi du 6 juillet 1989 (**article 6**) : le bailleur doit fournir un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Si vous trouvez des cafards juste après avoir emménagé dans un appartement des cités ou du centre, c’est au propriétaire d’agir. Signalez-le par lettre ou courriel, photos datées à l’appui.',
      'Dans les cités de Bonneuil, la question des **parties communes** se pose vite : caves, locaux à ordures, gaines, colonnes. Leur désinsectisation incombe au **bailleur** ou au **syndic**, et son coût fait partie des **charges récupérables** sur les locataires selon service-public.fr. Un cafard isolé dans votre seule cuisine, apparu en cours de bail, reste en revanche généralement à votre charge.',
      'Pour une entreprise du port ou un commerce, c’est l’**exploitant** qui organise et finance la lutte contre les nuisibles, conformément au règlement (CE) n° 852/2004 lorsqu’il manipule des denrées. Pour une maison individuelle, c’est le propriétaire. Dans tous les cas, notre attestation détaille ce qui a été traité et peut servir de justificatif.',
    ],
  },
  faq: [
    { q: 'À combien revient l’élimination des cafards à Bonneuil-sur-Marne ?', a: 'Pour un T1 ou un T2, le tarif part de **120 € TTC**. Maison avec cave, grand appartement, entrepôt ou restaurant : le chiffrage est gratuit et vous est transmis avant le moindre déplacement ([grille de prix](/tarifs/cafards)).' },
    { q: 'J’habite une tour de la cité Fabien : pourquoi le problème revient-il après chaque traitement ?', a: 'Parce que les cuisines empilées partagent les mêmes descentes d’eaux usées : si un logement voisin reste infesté, les blattes repassent par les coffrages. Il faut traiter votre appartement, colmater les passages de tuyaux et obtenir du bailleur un traitement des logements de la même colonne.' },
    { q: 'Le local à poubelles de mon immeuble de la cité jaune grouille de cafards : qui contacter ?', a: 'Écrivez au **gestionnaire** de la résidence, photos jointes. Le local à ordures fait partie des communs : sa désinsectisation est à la charge du bailleur ou du syndic, puis répercutée dans les charges. De votre côté, ne descendez que des sacs noués.' },
    { q: 'Intervenez-vous dans les entreprises et entrepôts du port de Bonneuil ?', a: 'Oui. Nous intervenons hors activité, dans les vestiaires, salles de pause, cuisines du personnel et zones de stockage, avec un plan de surveillance, un registre des passages et une attestation pour vos audits.' },
    { q: 'Les marchandises du port peuvent-elles apporter des cafards dans les commerces ?', a: 'La blatte germanique voyage très bien dans les cartons et sous les palettes. Un commerce qui reçoit des livraisons doit contrôler ses arrivages, déballer rapidement et ne pas conserver les cartons au contact des denrées. Ce contrôle à la réception est le premier geste de prévention.' },
    { q: 'La Marne ou le Morbras attirent-ils les cafards ?', a: 'Non, pas directement. La blatte germanique ne vit qu’en intérieur chauffé, et l’orientale préfère les égouts et les caves aux berges. Ce qui compte, ce sont les réseaux enterrés et l’humidité des sous-sols : siphons secs et tuyaux mal scellés sont les vraies portes d’entrée.' },
    { q: 'J’ai une maison de moellons près de l’église Saint-Martin : par où entrent les blattes ?', a: 'Surtout par la cave : une bonde de sol qui s’assèche, une évacuation ancienne, un tuyau qui traverse un mur sans joint. C’est la voie de la blatte orientale. Versez de l’eau dans les siphons peu utilisés et faites reboucher les traversées ([cafards et canalisations](/blog/cafards-salle-de-bain-canalisations)).' },
    { q: 'Les bâtiments anciens du Rancy sont-ils plus exposés ?', a: 'Les constructions anciennes, avec leurs sous-sols frais et leurs réseaux ajoutés au fil du temps, conviennent mieux à la blatte orientale qu’à la germanique. Cela ne veut pas dire qu’elles sont infestées, mais qu’il faut surveiller caves et évacuations.' },
    { q: 'Pouvez-vous venir en urgence à Bonneuil-sur-Marne un soir ou un week-end ?', a: 'Oui, du lundi au dimanche, tard le soir compris, au prix normal. Une **urgence** (restaurant avant un contrôle, logement avec un nourrisson, blattes en plein jour) est placée en tête de planning ; la boucle de la Marne est vite traversée.' },
    { q: 'Comment distinguer les deux cafards que l’on trouve à Bonneuil ?', a: 'La **germanique** mesure 13 à 16 mm, elle est blond-brun avec deux lignes noires derrière la tête et vit en cuisine. L’**orientale** mesure 18 à 29 mm, elle est presque noire, brillante et vit dans les caves. Le traitement n’est pas le même ([petit cafard marron clair](/blog/petit-cafard-marron-clair)).' },
    { q: 'Doit-on libérer l’appartement le temps du traitement ?', a: 'Le gel se pose pendant que vous êtes là. La pulvérisation, en revanche, suppose un logement vide pendant quelques heures, puis fenêtres grandes ouvertes au retour ; on n’y déroge pas quand vivent sur place un nourrisson, une femme enceinte, un oiseau ou un chat. Le technicien fixe la durée selon la spécialité employée.' },
    { q: 'Quand les cafards disparaissent-ils après le traitement ?', a: 'Comptez une bonne semaine avant que les apparitions ne chutent franchement, d’après les observations de l’université de Californie sur les gels. Les blattes encore visibles au début sont justement celles qui viennent manger l’appât. Le bilan se fait au bout d’une vingtaine de jours.' },
    { q: 'Puis-je utiliser un fumigène en attendant votre passage ?', a: 'Non, c’est contre-productif. Le nuage chasse les insectes derrière les cloisons et vers les logements contigus, puis laisse un dépôt qui détourne les blattes de l’appât. Un fumigène déjà lancé ? Signalez-le au technicien, qui adaptera la pose ([fumigène anti-cafard : notre avis](/blog/fumigene-anti-cafard)).' },
    { q: 'Les cafards sont-ils un danger pour mes enfants ?', a: 'Ils font l’aller-retour entre la poubelle et le placard à goûter, contaminant au passage ce qu’ils touchent. Les fragments de mues et les déjections, réduits en poussière, renferment des **allergènes** qui peuvent déclencher ou aggraver de l’asthme chez un enfant.' },
    { q: 'Proposez-vous une méthode sans produit chimique ?', a: 'Oui, la **vapeur sèche**. Projetée à très haute température, elle tue au contact l’insecte comme sa capsule d’œufs, dans les angles de placard, les joints de carrelage, sous les plaques. Sa limite : elle n’atteint pas ce qui est enfermé dans une gaine, d’où l’appoint d’un gel dans ce cas.' },
    { q: 'Que faire avant l’arrivée du technicien ?', a: 'Le technicien doit pouvoir atteindre l’évier, le frigo et la gazinière par l’arrière : dégagez ces zones et vidangez le placard sous l’évier. Rangez la nourriture dans des boîtes à couvercle. Aspirateur bienvenu, mais pas de lavage des plinthes ni de produit acheté en magasin juste avant.' },
    { q: 'Combien de temps dure la garantie ?', a: 'Douze mois à compter du traitement, pour les pièces que nous avons traitées. Une rechute dans cette période ? Nous repassons pour en trouver la cause et retraiter, sous réserve que nos consignes aient été respectées et que l’alerte soit donnée sans tarder.' },
    { q: 'Les astuces maison suffisent-elles contre les cafards ?', a: 'Bicarbonate, acide borique ou vinaigre ne détruisent pas les œufs protégés par l’oothèque et n’atteignent pas les nids dans les gaines. Ils peuvent aider à surveiller, pas à éliminer une colonie ([remèdes maison : ce qui marche ou pas](/blog/cafards-remedes-maison-acide-borique-bicarbonate)).' },
    { q: 'Intervenez-vous autour de Bonneuil-sur-Marne ?', a: 'Oui, dans les communes limitrophes : [Créteil](/cafards/creteil), [Saint-Maur-des-Fossés](/cafards/saint-maur-des-fosses), [Sucy-en-Brie](/cafards/sucy-en-brie) et [Limeil-Brévannes](/cafards/limeil-brevannes), ainsi que dans tout le [Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Comment recevoir un devis pour des cafards à Bonneuil-sur-Marne ?', a: 'Par téléphone au **07 68 07 72 19**, ou par WhatsApp au même numéro avec une image. Dites-nous si c’est une tour, une maison ou un local du port, et où les blattes se montrent : vous recevez un chiffrage écrit, sans frais.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_PORT,
    wiki('Limeil-Brévannes', 'transports : gare de Sucy - Bonneuil du RER A'),
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    RUTGERS_1322,
    KENTUCKY_614,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Traitement des cafards à Bonneuil-sur-Marne (94380) : 7 repères',
      points: [
        '**Coût** : dès 120 € TTC pour un T1 ou un T2, devis gratuit pour une maison, un local ou un entrepôt ([tarifs](/tarifs/cafards)).',
        '**Cités et port** : blatte germanique dans les cuisines des tours et les locaux du personnel ; blatte orientale dans les caves du centre ancien.',
        '**Immeubles collectifs** : un logement traité seul peut être réinfesté par la colonne, il faut associer le bailleur.',
        '**Gel appât** en premier, **pulvérisation ciblée** si besoin, **vapeur sèche** sans produit.',
        '**Garantie d’un an**, attestation pour le bailleur, le syndic, un audit ou un contrôle d’hygiène.',
        '**Entreprises** : plan de surveillance, registre et passages hors activité.',
        '**Disponibles 7j/7**, soirs et week-ends au même tarif, depuis Saint-Maurice.',
      ],
    },
    barometre: 'Taille des espèces, ponte, délai d’action du gel : chaque donnée est tirée d’une université ou d’un texte réglementaire. Le détail se trouve sur notre page [blattes et cafards en Île-de-France](/services/cafards-blattes) et dans le [cycle de vie du cafard](/blog/cycle-de-vie-cafard).',
    interventionNote: 'Vous n’êtes pas certain qu’il s’agit d’un cafard ? Comparez avec les [insectes qui leur ressemblent](/blog/insectes-qui-ressemblent-aux-cafards), puis envoyez-nous une photo.',
    methodes: {
      titre: 'Gel, pulvérisation ou vapeur : le bon traitement des cafards à Bonneuil-sur-Marne',
      intro: 'Une cuisine de la cité Fabien, la cave d’une maison de moellons et la salle de pause d’un entrepôt du port demandent des réponses différentes. Le technicien vous explique son choix avant d’agir.',
      items: [
        { t: 'Gel appât', x: 'Des micro-dépôts sur les trajets des blattes, qui le rapportent au nid où il atteint le reste de la colonie. Les chercheurs de l’université de Californie obtiennent avec les appâts de meilleurs résultats qu’avec les pulvérisations. Pourquoi les gels du commerce échouent souvent : [notre explication](/blog/gel-anti-cafard-ne-marche-pas).' },
        { t: 'Pulvérisation ciblée', x: 'Pour les infestations installées et les caves : un insecticide professionnel à action prolongée, réservé aux titulaires du **Certibiocide**, déposé au fond des fissures et derrière les plinthes, avant que le gel ne prenne la suite.' },
        { t: 'Vapeur sèche', x: 'Très chaude et peu humide, elle détruit les insectes et leurs oothèques au contact, sans produit : utile près des aliments et dans les cuisines professionnelles.' },
        { t: 'Colmatage', x: 'Passages de tuyaux, coffrages, traversées de murs dans les maisons anciennes : nous signalons chaque ouverture, car un traitement sans colmatage laisse la porte ouverte.' },
        { t: 'Ce qu’il ne faut pas faire', x: 'Utiliser bombes et fumigènes du commerce : ils dispersent la colonie, gênent le gel et étendent souvent l’infestation aux logements voisins.' },
      ],
    },
    pourquoi: {
      titre: 'Bonneuil-sur-Marne : ce que notre société de désinsectisation vous apporte',
      items: [
        { t: 'Prix connu à l’avance', x: 'Le chiffre annoncé au téléphone est celui de la facture : 120 € TTC minimum pour un T1 ou un T2, devis gratuit au-delà.' },
        { t: 'Espèce identifiée', x: 'Germanique dans les cuisines, orientale dans les caves : nous traitons la bonne zone avec la bonne méthode.' },
        { t: 'Recherche du nid', x: 'Lampe et miroir dans les moteurs, les coffrages et les gaines : nous allons là où se cache la colonie.' },
        { t: 'Techniciens certifiés', x: 'Tous détiennent le **Certibiocide** ; les produits, homologués, sont disposés là où ni un enfant ni un animal ne peut les atteindre.' },
        { t: 'Documents fournis', x: 'Attestation, et pour les entreprises plan de surveillance et registre, utiles lors d’un audit ou d’un contrôle.' },
        { t: 'Base toute proche', x: 'Saint-Maurice est à quelques kilomètres : nous revenons facilement pour le contrôle prévu au devis.' },
      ],
    },
    attente: {
      titre: 'En attendant notre venue à Bonneuil-sur-Marne : à faire et à éviter',
      faire: [
        'Mettre sous couvercle **le paquet de pâtes, la farine, le sucre, les croquettes**.',
        'Finir **la vaisselle** avant le coucher, évier essuyé.',
        'Déposer les **sacs poubelle fermés** au local, jamais en vrac.',
        'Évacuer les **cartons** de livraison et de déménagement.',
        'Photographier **un spécimen**, même mort, pour le diagnostic.',
      ],
      eviter: [
        'Les **bombes** et **fumigènes**, qui dispersent la colonie.',
        'Passer la serpillière détrempée sur les **plinthes** la veille.',
        'Emporter un **grille-pain ou un micro-ondes** suspect dans une autre pièce.',
        'Laisser **les croquettes du chat** à disposition toute la nuit.',
        'Penser que **l’hiver** fera le travail : le logement est chauffé, et sous 15 °C seulement les jeunes ne deviennent plus adultes (université Rutgers).',
      ],
      note: 'Des cafards dans la salle de bains ? Lisez [cafards dans la salle de bain et les canalisations](/blog/cafards-salle-de-bain-canalisations).',
    },
    tarifsIntro: 'À Bonneuil-sur-Marne, le prix varie avec la taille du logement, l’insecte en cause, les pièces à couvrir et, côté professionnels, la configuration des locaux. Il est fixé avant notre venue.',
    garantie: {
      titre: 'Les cafards reviennent à Bonneuil-sur-Marne ? Notre garantie d’un an',
      paras: [
        'Une réinfestation a une cause qu’il faut trouver. Dans les cités, c’est souvent un **logement voisin** ou un **local à ordures** resté infesté ; en maison, une bonde sèche ou un tuyau mal scellé ; en entreprise, une **livraison** contaminée. Viennent ensuite les oothèques écloses après le passage ou un produit du commerce pulvérisé sur le gel.',
        'Pendant les **douze mois** suivants, un appel nous fait revenir dans les pièces couvertes. Et si la source se trouve dans une colonne ou chez le voisin, nos observations écrites donnent du poids à votre demande d’intervention collective auprès du **bailleur** ou du **syndic**.',
      ],
    },
    pros: {
      titre: 'Entreprises du port, commerces et bailleurs de Bonneuil-sur-Marne : un suivi contre les cafards',
      intro: 'Quiconque manipule des denrées doit, selon le droit européen de l’hygiène alimentaire, organiser la maîtrise des nuisibles. Ailleurs, un suivi évite qu’un foyer dans une salle de pause ne gagne tout un bâtiment.',
      items: [
        { t: 'Logistique et entrepôts', x: 'Salles de pause, vestiaires, zones de conditionnement : plan de surveillance, contrôle des arrivages, registre et attestation.' },
        { t: 'Restaurants et snacks', x: 'Plonge, fourneaux, vitrines réfrigérées : passages hors service, plan de lutte et documents pour les contrôles.' },
        { t: 'Commerces de bouche', x: 'Épiceries, boulangeries : gel dans les zones chaudes, inspection des réserves, fréquence adaptée à l’activité.' },
        { t: 'Gestionnaires des cités', x: 'Opérations organisées immeuble par immeuble, en incluant sous-sols et locaux à déchets, avec une fiche remise pour chaque logement visité.' },
      ],
    },
    prevention: {
      titre: 'Après notre passage : empêcher les cafards de revenir à Bonneuil-sur-Marne',
      items: [
        { t: 'Les passages de tuyaux', x: 'Rebouchez au mastic les trous autour des canalisations sous l’évier et derrière les appareils : c’est la route des blattes de la colonne.' },
        { t: 'Les siphons', x: 'En maison ou en rez-de-chaussée, faites couler l’eau dans les évacuations peu utilisées pour bloquer la blatte orientale.' },
        { t: 'Les déchets', x: 'Sacs fermés, poubelle sortie chaque soir, local à ordures propre : une colonie se nourrit d’abord de nos restes.' },
        { t: 'Les livraisons', x: 'Déballez vite, inspectez les cartons, ne les gardez pas près des aliments : c’est vrai pour un commerce comme pour un logement.' },
        { t: 'La surveillance', x: 'Gardez en place une ou deux plaques gluantes dans les coins sombres de la cuisine : elles trahissent une reprise dès la première blatte.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Bonneuil-sur-Marne (94380) : un exterminateur rapidement sur place',
      paras: [
        'Un snack qui attend l’inspection demain, un entrepôt à quelques jours d’un audit client, une famille avec un nouveau-né qui voit des blattes courir à midi : ce sont des **urgences**, et elles doublent la file d’attente, même un dimanche.',
        'Une image sur WhatsApp ou un appel au **07 68 07 72 19**, et nous vous rappelons avec un montant et une heure. Notre **exterminateur de cafards** n’a que la boucle de la Marne à traverser depuis Saint-Maurice : tout son équipement est dans le véhicule, et le traitement commence sur place.',
      ],
    },
    mairieNote: 'À Bonneuil-sur-Marne, quand les blattes occupent caves, colonnes ou local à ordures, le premier interlocuteur est le gestionnaire de l’immeuble, prévenu par lettre ou courriel. S’il reste sans réaction et que les conditions d’hygiène se dégradent, les services municipaux, responsables de la salubrité locale, peuvent être alertés.',
  },
}

export default fiche
