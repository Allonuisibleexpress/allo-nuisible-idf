// Dératisation à La Queue-en-Brie (17/12/2026) : page écrite à la main pour la ville.
// Faits : Insee (geo.api.gouv.fr et dossier complet, recensement 2023), Wikipédia (commune et forêt de Notre-Dame),
// règlement sanitaire départemental du Val-de-Marne. Photos Wikimedia Commons neuves, vérifiées une à une.
import type { VilleDeratisation } from '@/lib/villes-deratisation'
import type { RefonteDerat, Source } from '@/lib/refonte-deratisation'

const W = 'https://commons.wikimedia.org/wiki/File:'
const RSD_94: Source = { label: 'Ville de Fresnes, arrêté n° 2026-213 sur la lutte contre les rongeurs, visant l’article 119 du règlement sanitaire départemental du Val-de-Marne (arrêté préfectoral n° 85-115 du 26 février 1985)', url: 'https://www.fresnes94.fr/app/uploads/1/2026/07/2026-213-arrete-portant-obligation-de-lutte-contre-proliferation-rongeurs-fresnes.pdf' }
const LQB_INSEE: Source = { label: 'Découpage administratif (Insee), geo.api.gouv.fr : commune 94060, La Queue-en-Brie', url: 'https://geo.api.gouv.fr/communes?code=94060&fields=nom,code,codesPostaux,population,surface' }
const LQB_LOGEMENT: Source = { label: 'Insee, dossier complet de la commune de La Queue-en-Brie (94060) : logements, recensement 2023 (types de logements, période d’achèvement, statut d’occupation)', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94060' }
const LQB_WIKI: Source = { label: 'Wikipédia, La Queue-en-Brie (Morbras, forêt de Notre-Dame, quartiers, zones d’activités, patrimoine)', url: 'https://fr.wikipedia.org/wiki/La_Queue-en-Brie' }
const FORET_ND: Source = { label: 'Wikipédia, Forêt de Notre-Dame (2 200 hectares, dont 390 sur La Queue-en-Brie, forêt domaniale, chênes et bouleaux)', url: 'https://fr.wikipedia.org/wiki/For%C3%AAt_de_Notre-Dame' }

export const base: VilleDeratisation = {
  slug: 'la-queue-en-brie',
  nom: 'La Queue-en-Brie',
  a: 'à La Queue-en-Brie',
  code: '94',
  departement: 'Val-de-Marne',
  zoneHref: '/zones/val-de-marne/la-queue-en-brie',
  title: 'Dératisation à La Queue-en-Brie (94), intervention 7j/7',
  description: 'Dératisation à La Queue-en-Brie (94510) : rats et souris, intervention 7j/7, dès 120 € TTC, postes verrouillés ou piège Ekomille sans raticide, devis gratuit.',
  contexte: [
    'La Queue-en-Brie est la commune la plus à l’est du Val-de-Marne. Le Morbras la traverse, et la forêt de Notre-Dame en occupe une grande partie au sud : entre ruisseau, bois et terres cultivées, les rongeurs s’abritent tout près des habitations.',
    'Le bâti réunit 65 % de maisons et un tiers d’appartements (Insee, 2023) : vides sanitaires et garages d’un côté, caves et locaux à poubelles de l’autre. Le traitement change avec le type de logement, et le rebouchage des accès reste la clé.',
  ],
  lieux: ['Berges du Morbras et caves du vieux-village', 'Garages et vides sanitaires des pavillons', 'Caves et locaux à poubelles des résidences', 'Jardins en lisière de la forêt de Notre-Dame'],
  proches: ['Le Plessis-Trévise', 'Chennevières-sur-Marne', 'Pontault-Combault', 'Sucy-en-Brie', 'Santeny'],
  guides: ['souris-par-ou-entrent-elles', 'rat-mode-de-vie', 'restaurant-plan-lutte-nuisibles'],
  faq: [
    { q: 'Rongeurs en lisière de la forêt de Notre-Dame à La Queue-en-Brie : comment protéger la maison ?', a: 'Fermez les passages avant l’hiver : grille sur le vide sanitaire, joint au bas de la porte de garage, laine métallique autour des tuyaux. Rangez le bois de chauffage loin des murs et les graines dans des bacs fermés. Si des crottes apparaissent, envoyez-nous une photo pour identifier le rongeur.' },
    { q: 'Rats dans la cave d’une résidence à La Queue-en-Brie : qui doit agir ?', a: 'Le syndic en copropriété, le bailleur en logement social : caves, parkings et locaux à poubelles sont des parties communes. Prévenez-les par écrit, photos à l’appui. Le traitement doit couvrir tout le sous-sol, sinon les rats passent simplement d’une cave à l’autre.' },
  ],
}

export const refonte: RefonteDerat = {
  maj: '2026-12-17',
  accroche: 'Dératisation à La Queue-en-Brie : entre le Morbras, qui traverse la ville, et la forêt de Notre-Dame, qui en occupe une grande partie au sud, les rongeurs ne manquent ni d’eau ni d’abris. Nous trouvons leur passage, nous traitons, puis nous refermons les accès.',
  societe: {
    titre: 'Société de dératisation à La Queue-en-Brie (94510) : un ruisseau, une forêt et deux visages de ville',
    paras: [
      'Choisir une société de dératisation à La Queue-en-Brie, c’est d’abord connaître le terrain. La commune compte **12 241 habitants** sur **9,39 km²** ; c’est la plus à l’est du Val-de-Marne, à 18 km à vol d’oiseau du centre de Paris. Un seul cours d’eau la traverse, le **Morbras**, ruisseau de **17,3 km** qui rejoint la Marne. Elle englobe une grande partie de la **forêt de Notre-Dame**, et l’ancienne **RN 4**, devenue RD 4, reste son axe historique au sud.',
      'Le bâti a deux visages. En 2023, l’Insee comptait **4 631 logements** : **65 %** de **maisons** et **33,6 %** d’**appartements** ; **23,8 %** des résidences principales étaient louées en **HLM**, et **54,6 %** avaient été achevées entre **1971 et 1990**. Pour un dératiseur, cela veut dire des **vides sanitaires**, des **garages** et des **jardins** dans les quartiers de pavillons, mais aussi les **parties communes** des résidences, comme celle des **Marnières**, installée sur l’ancien lieu-dit depuis les années 1960.',
      'L’activité compte aussi : zone industrielle de la **Croix Saint-Nicolas**, zone d’activités de la **RN 4**, zone du **Chemin de la Montagne**, centres commerciaux de **Pince-Vent** et du **Morbras**. Pour une urgence, chez un particulier comme dans un commerce, nous intervenons **7j/7** depuis notre base de **Saint-Maurice (94)**, en général le jour même, sans majoration le soir, le week-end ni les jours fériés. Le [prix d’une dératisation](/tarifs/deratisation) démarre à **120 € TTC** pour un appartement. Même méthode chez nos voisins : [dératisation au Plessis-Trévise](/deratisation/le-plessis-trevise), [dératisation à Chennevières-sur-Marne](/deratisation/chennevieres-sur-marne) et [dératisation à Pontault-Combault](/deratisation/pontault-combault).',
      'Nos autres pages pour la ville : [souris à La Queue-en-Brie](/souris/la-queue-en-brie), [cafards à La Queue-en-Brie](/cafards/la-queue-en-brie), [punaises de lit à La Queue-en-Brie](/punaises-de-lit/la-queue-en-brie), [fourmis à La Queue-en-Brie](/fourmis/la-queue-en-brie), [puces à La Queue-en-Brie](/puces/la-queue-en-brie), [nid de frelons à La Queue-en-Brie](/destruction-nid-frelon/la-queue-en-brie), [nid de guêpes à La Queue-en-Brie](/destruction-nid-guepes/la-queue-en-brie), [chenilles processionnaires à La Queue-en-Brie](/chenilles-processionnaires/la-queue-en-brie), [acariens à La Queue-en-Brie](/acariens/la-queue-en-brie) et [anthrènes à La Queue-en-Brie](/anthrenes/la-queue-en-brie).',
    ],
  },
  chiffres: [
    { valeur: '12 241', texte: 'habitants (population légale Insee) sur 9,39 km², code postal 94510.', source: LQB_INSEE },
    { valeur: '65 %', texte: 'des 4 631 logements sont des maisons, et 33,6 % des appartements (recensement 2023).', source: LQB_LOGEMENT },
    { valeur: '390 ha', texte: 'de la forêt de Notre-Dame, massif domanial de 2 200 hectares, se trouvent sur la commune.', source: FORET_ND },
    { valeur: '17,3 km', texte: 'de long pour le Morbras, seul cours d’eau de la commune, affluent de la Marne.', source: LQB_WIKI },
  ],
  quartiers: {
    titre: 'Où se cachent les rats et les souris à La Queue-en-Brie : la ville secteur par secteur',
    intro: 'La ville s’est construite en absorbant peu à peu les écarts voisins du **vieux-village** : la **Pierre Lais**, les **Marnières**, le **centre-ville** (depuis le transfert de la mairie en 1975), les **Bordes**, le **bois des Friches**, les **Ormoies**, le **Val Fleuri**, les **Violettes** et le **Chemin Vert**. Voici, secteur par secteur, ce que le dératiseur y surveille.',
    zones: [
      {
        nom: 'Le Morbras et le vieux-village',
        texte: 'Le **Morbras** traverse le **vieux-village**, centre historique au sud de la commune, ainsi que le quartier boisé du **bois des Friches** ; les **Violettes**, bâties en 2001, jouxtent sa vallée. Au vieux-village, le « lavoir d’été » a été construit sur le ruisseau, quelques mètres en aval d’un ancien abreuvoir. Le **surmulot** nage, suit les berges et emprunte les voûtes qui font passer le ruisseau sous les rues, comme rue Jean-Jaurès. Les maisons riveraines surveillent leurs **soupiraux**, leurs **regards** et le pied des murs. Un rat qui remonte par les toilettes reste rare, mais possible près des réseaux ([rat dans les toilettes](/blog/rat-dans-les-toilettes)).',
        photo: { src: '/villes/la-queue-en-brie/derat-pont-morbras-jean-jaures.jpg', alt: 'Voûte de pierre du Morbras sous la rue Jean-Jaurès à La Queue-en-Brie', legende: 'La voûte qui fait passer le Morbras sous la rue Jean-Jaurès : pour le surmulot, ce type de passage couvert relie les berges aux réseaux et aux jardins sans jamais l’exposer.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Pont_Morbras_Rue_Jean_Jaur%C3%A8s_Queue_Brie_2.jpg' },
      },
      {
        nom: 'La forêt de Notre-Dame et le chemin de Saint-Nicolas',
        texte: 'Au sud, la **forêt domaniale de Notre-Dame** couvre **390 hectares** de la commune. Sous les chênes et les bouleaux, une vingtaine de **mares** y abritent batraciens et reptiles. À l’automne, **souris** et **mulots** quittent ces sous-bois pour les maisons de lisière : garages, abris de jardin, tas de bois, vides sanitaires. Le traitement commence par la fermeture des entrées ; nous proposons le piège Ekomille, sans raticide, quand un chien ou des enfants jouent au jardin.',
        photo: { src: '/villes/la-queue-en-brie/derat-chemin-saint-nicolas.jpg', alt: 'Chemin de Saint-Nicolas dans la forêt de Notre-Dame à La Queue-en-Brie', legende: 'Le chemin de Saint-Nicolas, en forêt de Notre-Dame : sous-bois et lisières herbeuses abritent les petits rongeurs, qui se rapprochent des maisons quand le froid arrive.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Chemin_Saint_Nicolas_-_La_Queue-en-Brie_(FR94)_-_2022-05-02_-_1.jpg' },
      },
      {
        nom: 'La Pierre Lais et sa fontaine de 1873',
        texte: 'Ancien lieu-dit, la **Pierre Lais** garde une **fontaine** de forme hémisphérique, construite en 1873 et alimentée par une source profonde. Elle se déverse dans le bassin d’un ancien lavoir, le « lavoir d’hiver », à 300 mètres du Morbras. Un point d’eau, des abords enherbés, des jardins : les rongeurs y trouvent à boire et à se cacher. Dans les maisons voisines, nous regardons d’abord les **caves**, les **dépendances** et les passages de canalisations.',
        photo: { src: '/villes/la-queue-en-brie/derat-fontaine-pierre-lais.jpg', alt: 'Fontaine hémisphérique de la Pierre Lais, datée de 1873, à La Queue-en-Brie', legende: 'La fontaine de la Pierre Lais, datée de 1873 et alimentée par une source profonde : autour des points d’eau et de leurs abords enherbés, les rongeurs trouvent à boire et à s’abriter.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Fontaine_Pierre_Lais_-_La_Queue-en-Brie_(FR94)_-_2022-05-01_-_1.jpg' },
      },
      {
        nom: 'L’Hermitage et les Marmousets, les domaines anciens',
        texte: 'Le **domaine de l’Hermitage** a été transformé peu à peu en ferme : de son château du XVIIe siècle ne reste qu’un pavillon d’angle sur le Morbras, et une glacière avait été aménagée dans les caves d’une partie aujourd’hui démolie. Le **domaine des Marmousets** garde son château, une glacière du XVIIIe siècle et un centre départemental de modélisme de 12 hectares. Granges, caves, glacières et vieux murs : nous inspectons chaque dépendance avant de traiter, puis nous rebouchons à la **laine métallique**.',
        photo: { src: '/villes/la-queue-en-brie/derat-portail-hermitage.jpg', alt: 'Portail ancien et bâtiments couverts de lierre au domaine de l’Hermitage à La Queue-en-Brie', legende: 'L’entrée du domaine de l’Hermitage, ancien château devenu ferme : lierre, murs anciens et dépendances offrent aux rats et aux souris des cachettes qu’il faut inspecter une à une.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Domaine_Hermitage_-_La_Queue-en-Brie_(FR94)_-_2022-05-01_-_2.jpg' },
      },
      {
        nom: 'Des Marnières au Chemin Vert, les quartiers résidentiels',
        texte: 'Les **Marnières** et leur résidence des années 1960, le **Val Fleuri**, entre les Marnières et le bois Lacroix, les trois quartiers des **Ormoies**, les **Bordes**, bâties sur d’anciennes terres agricoles, et le **Chemin Vert**, au nord-est, entouré par le bois Lacroix et le Champ-Garni : chaque quartier a ses points faibles. Dans les résidences, ce sont les **caves**, les **locaux à poubelles** et les gaines ; dans les pavillons, les **vides sanitaires**, les **garages** et les **composteurs**. Voir [rats dans la cave d’un immeuble](/blog/rats-cave-immeuble) et [rat dans le vide sanitaire](/blog/rat-vide-sanitaire).',
        photo: { src: '/villes/la-queue-en-brie/derat-rue-des-palombes.jpg', alt: 'Rue des Palombes, pavillons au bord d’un champ cultivé à La Queue-en-Brie', legende: 'Rue des Palombes : un champ cultivé longe les pavillons. À la lisière des cultures, souris et mulots passent du sillon au garage dès les premiers froids.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Rue_Palombes_-_La_Queue-en-Brie_(FR94)_-_2022-05-01_-_1.jpg' },
      },
    ],
  },
  intervention: {
    titre: 'Intervention contre les rats à La Queue-en-Brie (94510) : le traitement, étape par étape',
    etapes: [
      { t: 'Une photo, un prix annoncé', x: 'Crottes, terrier, emballage percé : une photo suffit en général pour distinguer le rat de la souris. Vous connaissez le prix avant notre venue : dès 120 € TTC pour un appartement, sur devis gratuit pour une maison, une copropriété ou un commerce.' },
      { t: 'Le diagnostic selon le logement', x: 'Pavillon : jardin, abri, garage, vide sanitaire et combles. Résidence : caves, local à poubelles, parkings et gaines. Maison du vieux-village ou des bords du Morbras : soupiraux, regards et caves. Dans tous les cas, nous cherchons les entrées.' },
      { t: 'Un dispositif sûr', x: 'Postes d’appâtage verrouillés et fermés à clé, pièges mécaniques ou connectés, ou piège multicapture Ekomille : c’est notre [dératisation écologique](/services/deratisation-ecologique), sans biocide ni raticide, que nous privilégions quand des enfants ou des animaux partagent les lieux.' },
      { t: 'Rebouchage et suivi jusqu’au bout', x: 'Laine métallique, grilles sur les soupiraux et les aérations, puis visites de contrôle jusqu’à l’arrêt des consommations. Attestation d’intervention, garantie 1 an, et véhicule discret sur simple demande.' },
    ],
  },
  dératiseur: {
    titre: 'Dératiseur à La Queue-en-Brie (94510) : les cas typiques de la commune',
    cas: [
      { t: 'Un rat dans la cave ou au local à poubelles d’une résidence', x: 'Avec un tiers d’appartements et 23,8 % de résidences principales en HLM, la commune a ses parties communes à surveiller. Prévenez par écrit le syndic ou le bailleur : le traitement doit couvrir tout le sous-sol. Voir [rats au local poubelles](/blog/rats-local-poubelles).' },
      { t: 'Des souris dans une maison de lisière', x: 'Près de la forêt de Notre-Dame ou des champs, elles arrivent avec le froid. Nous trouvons l’entrée, posons des pièges et rebouchons : voir [souris à La Queue-en-Brie](/souris/la-queue-en-brie) et [par où entrent les souris](/blog/souris-par-ou-entrent-elles).' },
      { t: 'Des terriers au jardin près du Morbras', x: 'Trous nets au pied d’un mur ou sous une dalle, coulées dans l’herbe : le surmulot creuse près de l’eau. Nous traitons le terrier, protégeons le composteur et fermons les accès de la maison. Voir [le mode de vie du rat](/blog/rat-mode-de-vie).' },
      { t: 'Un rongeur dans un local de zone d’activités', x: 'Croix Saint-Nicolas, RN 4, Chemin de la Montagne : entrepôts, ateliers et réserves demandent des postes numérotés, un plan de localisation, un registre des passages et une attestation. Passages hors des heures d’ouverture et contrat de suivi possibles ([services aux professionnels](/professionnels)).' },
      { t: 'Des rongeurs dans une dépendance ancienne', x: 'Vieux-village, Hermitage, Marmousets : granges, caves et vieux murs abritent souris et rats. Nous inspectons chaque bâtiment, traitons, puis rebouchons à la laine métallique. Voir [rat dans les murs ou les cloisons](/blog/rat-dans-les-murs-cloisons).' },
    ],
  },
  mairie: {
    titre: 'Entreprise de dératisation, propriétaire, syndic : qui fait quoi à La Queue-en-Brie',
    paras: [
      'Dans le Val-de-Marne, l’**article 119** du **règlement sanitaire départemental** (arrêté préfectoral du 26 février 1985) impose aux **propriétaires**, **syndics**, **bailleurs** et **occupants** de lutter contre l’installation des rongeurs. À La Queue-en-Brie, **66,4 %** des résidences principales sont occupées par leur propriétaire (Insee, 2023) : pour une maison, c’est donc lui qui fait appel à une entreprise de dératisation.',
      'En copropriété, caves, parkings et locaux à poubelles relèvent du **syndic** ; dans un logement social, du **bailleur**. Locataire, signalez les rats **par écrit**, avec photos et dates : la loi du 6 juillet 1989 (article 6) oblige le bailleur à louer un logement exempt de nuisibles. Un commerce ou un entrepôt se traite à la charge de son **exploitant**.',
      'Pour des rats sur la **voie publique**, dans la rue ou dans un espace communal, alertez la **mairie de La Queue-en-Brie**. Face à la forêt de Notre-Dame, forêt domaniale, la protection se joue sur la maison elle-même : grilles, bas de porte, passages de tuyaux rebouchés.',
      'Nous intervenons aussi tout autour : [dératisation à Noiseau](/deratisation/noiseau), [dératisation à Ormesson-sur-Marne](/deratisation/ormesson-sur-marne), [dératisation à Sucy-en-Brie](/deratisation/sucy-en-brie), [dératisation à Santeny](/deratisation/santeny), [dératisation au Plessis-Trévise](/deratisation/le-plessis-trevise) et [dératisation à Pontault-Combault](/deratisation/pontault-combault).',
    ],
  },
  faq: [
    { q: 'Qui appeler pour des rats à La Queue-en-Brie ?', a: 'Un dératiseur, ou exterminateur, certifié Certibiocide, qui vous annonce son prix avant de venir. Basés à Saint-Maurice (94), nous intervenons à La Queue-en-Brie 7j/7, en général le jour même, chez les particuliers comme dans les commerces et les copropriétés. Une photo des traces suffit pour commencer ([notre service de dératisation](/services/deratisation)).' },
    { q: 'Combien coûte une dératisation à La Queue-en-Brie ?', a: '[À partir de 120 € TTC](/tarifs/deratisation) pour un appartement, rats ou souris. Pour une maison, soit 65 % des logements de la commune, une copropriété ou un local professionnel, le prix est fixé sur devis gratuit, avant l’intervention, d’après vos photos et la surface à traiter. Garantie 1 an.' },
    { q: 'Rats près du Morbras à La Queue-en-Brie : que faire ?', a: 'Faites inspecter la maison sans attendre : le surmulot nage, longe les berges et entre par un soupirail, un regard ou un passage de canalisation. Nous traitons les terriers, posons des grilles sur les aérations et rebouchons les accès. Des rats sur la voie publique se signalent aussi à la mairie.' },
    { q: 'Souris dans la maison à La Queue-en-Brie en automne : pourquoi ?', a: 'La forêt de Notre-Dame couvre 390 hectares de la commune, et certaines rues longent encore des champs, comme la rue des Palombes. Quand le froid arrive, souris et mulots cherchent la chaleur des garages et des sous-sols. Nous bouchons leurs entrées et posons des pièges ([souris à La Queue-en-Brie](/souris/la-queue-en-brie)).' },
    { q: 'La mairie de La Queue-en-Brie s’occupe-t-elle des rats ?', a: 'Pour la voie publique, c’est elle qu’il faut prévenir : rue, square, espace municipal. Dans un logement, un jardin ou une résidence, la lutte revient au propriétaire, au syndic ou au bailleur, selon l’article 119 du [règlement sanitaire départemental](/blog/deratisation-obligatoire-reglement-sanitaire) du Val-de-Marne.' },
    { q: 'Rat dans un commerce à La Queue-en-Brie : comment se passe l’intervention ?', a: 'Hors des heures d’ouverture, avec des postes numérotés, un plan de localisation, un registre des passages et une attestation pour vos contrôles d’hygiène. Au centre commercial du Morbras, à Pince-Vent ou en zone d’activités, un contrat de suivi peut être mis en place ([services aux professionnels](/professionnels)).' },
  ],
  sources: [LQB_INSEE, LQB_LOGEMENT, LQB_WIKI, FORET_ND, RSD_94],
}
