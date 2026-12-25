// Mites à Valenton (25/12/2026). Angle : comprendre son devis. Ce qui compose le prix d’un traitement, ce qui l’alourdit, ce que l’on peut faire soi-même pour le tenir, quartier par quartier.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/valenton.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94074', 'Valenton')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Que paie-t-on, au juste, quand on fait traiter des mites ? Une recherche, un geste technique, un suivi. À Valenton, nous ouvrons le devis ligne par ligne : ce qui est compris dès 120 €, ce qui demande un chiffrage à part, et ce que vous pouvez faire vous-même pour ne pas payer plus que nécessaire.',
  societe: {
    titre: 'Société de désinsectisation à Valenton (94460) : un devis anti-mites que l’on comprend',
    paras: [
      'Un prix sans explication inquiète, et c’est normal. Le nôtre repose sur trois éléments : l’**espèce**, le **nombre de pièces** et le **temps de recherche**. Une mite alimentaire cantonnée à un placard se traite plus vite qu’une mite des vêtements dispersée entre la penderie, deux tapis et une cave. Notre **société de désinsectisation** vous expose ce raisonnement avant de venir, à partir de quelques photos.',
      'La première ligne est donc une identification. La **mite alimentaire** se développe dans les aliments secs : farine, noix, croquettes, chocolat. La **mite des vêtements** pond sur des matières animales : laine, soie, fourrure, plumes. Se tromper d’insecte, c’est payer le traitement d’une pièce où il n’y a rien à traiter. Cette vérification sur photo ne vous coûte rien.',
      'Valenton compte **14 406 habitants** pour **5,31 km²** (Insee), avec des résidences sociales, un coteau de pavillons et des immeubles neufs au Val Pompadour. Nos techniciens **Certibiocide** viennent de **Saint-Maurice** tous les jours de la semaine. Si l’insecte se révèle être un cafard ou un anthrène, le devis change de nature : voyez [cafards à Valenton](/cafards/valenton) ou [anthrènes à Valenton](/anthrenes/valenton).',
    ],
  },
  chiffres: [
    { valeur: '14 406', texte: 'habitants à Valenton, soit 2 711 par km² : du logement social à la maison de coteau, un même insecte ne demande pas le même devis.', source: GEO },
    { valeur: '8 quartiers', texte: 'du Fonx au Val Pompadour, avec des habitats très différents, et donc des recherches plus ou moins longues.', source: wiki('Valenton', 'quartiers, parc de la Plage bleue, transports') },
    { valeur: '100 à 300 œufs', texte: 'par femelle de mite alimentaire : attendre un mois de plus, c’est risquer une pièce supplémentaire sur la facture.', source: WIKI_EN_PLODIA },
    { valeur: '1,3 cm', texte: 'la taille maximale, environ, d’une larve de mite des vêtements : elle se loge dans une couture ou une fente, d’où le temps passé à chercher.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Prix d’un traitement des mites à Valenton : ce qui change d’un quartier à l’autre',
    intro: 'Le tarif ne dépend pas de l’adresse. Il dépend du **logement**, et les logements valentonnais sont variés : voici ce que nous regardons dans chacun pour établir un chiffrage juste.',
    zones: [
      {
        nom: 'La Lutèce, en bordure de la Plage bleue',
        texte: 'Ce quartier de logements sociaux borde le **parc de la Plage bleue**. Dans un appartement où une seule cuisine est touchée, nous restons sur le premier tarif, celui d’**une pièce**. Ce qui fait bouger la ligne, c’est la réserve secondaire : un sac de riz dans la chambre, des provisions sur la loggia, une cave encombrée. Mentionnez-la dès le premier message. Une cachette annoncée se chiffre ; une cachette découverte sur place oblige à revoir le plan ensemble.',
        photo: photoVille('valenton', 'parc-de-la-plage-bleue.jpg', 'Le plan d’eau et les pelouses du parc de la Plage bleue à Valenton', 'Le **parc de la Plage bleue** : dans les appartements voisins, une cuisine seule relève du tarif d’une pièce.', 'Rémih', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_d%C3%A9partemental_de_la_Plage-Bleue_08.jpg'),
      },
      {
        nom: 'Le Val Pompadour et ses constructions récentes',
        texte: 'Au nord, le **Val Pompadour** grandit : immeubles neufs, et la station du téléphérique **Câble 1** dans la commune. Un logement récent présente en principe des murs plus réguliers et des placards simples, ce qui raccourcit la recherche. L’inconnue est ailleurs, dans les **cartons du déménagement** : un tapis, une farine entamée, un fauteuil peuvent amener l’insecte avec eux. Si vous nous dites depuis quand vous habitez là et ce qui a voyagé, le devis gagne en précision.',
        photo: photoVille('valenton', 'vue-aerienne-val-pompadour.jpg', 'Vue aérienne du nord de Valenton et du quartier du Val Pompadour', 'Le **Val Pompadour** vu du ciel : dans un logement neuf, les mites arrivent avec les affaires que l’on déballe.', 'Suaudeau', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Vue-aerienne-de-Valenton-nord.jpg'),
      },
      {
        nom: 'Le Centre-ville, le Fonx et le château',
        texte: 'Le **marché principal**, des commerces, des immeubles, des maisons plus anciennes : le centre et le **Fonx** mélangent les cas. Pour un logement, le bâti ancien ajoute du temps, car un parquet ou un placard mural offre plus de fentes à aspirer qu’un caisson moderne. Pour un commerce alimentaire, le devis distingue la **boutique**, la **réserve** et les **lots à trier**. Vous savez ainsi ce que chaque partie représente, et ce que votre équipe peut préparer avant nous.',
        photo: photoVille('valenton', 'chateau-de-valenton.jpg', 'Le château de Valenton', 'Le **château de Valenton** : dans les maisons anciennes du centre, le nombre de fentes joue sur la durée du passage.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Valenton_15.jpg'),
      },
      {
        nom: 'Le Coteau, les Tourelles et les Polognes',
        texte: 'Sur le plateau et ses pentes, le **Coteau** et les **Tourelles** sont pavillonnaires, les **Polognes** ont des logements sociaux. Une maison ne signifie pas un gros devis : si le foyer tient dans la penderie, on traite la penderie. Le chiffrage monte quand il faut inspecter **combles, garage et abri**, parce qu’un nid d’oiseau vide ou un sac de graines y entretient l’infestation. Une photo de chaque annexe permet d’écarter tout de suite celles qui sont saines.',
        photo: photoVille('valenton', 'allee-tourelles.jpg', 'Haies et maisons de l’allée des Tourelles à Valenton', 'L’**allée des Tourelles** : photographier garage et combles évite de chiffrer des pièces saines.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:All%C3%A9e_Tourelles_-_Valenton_(FR94)_-_2022-05-12_-_1.jpg'),
      },
      {
        nom: 'Le Champ-Saint-Julien, le triage et les zones d’activités',
        texte: 'La commune dénombre **onze zones d’activités** (Wikipédia), dont le **Champ-Saint-Julien** et ses restaurants, sans oublier le triage ferroviaire. Un local professionnel se chiffre toujours **sur devis** : la surface compte moins que la quantité de denrées ou de textiles à contrôler et que l’heure à laquelle le lieu se libère. Nous indiquons ce qui relève du traitement, ce qui relève du suivi par pièges, et le document que vous recevrez à la fin.',
        photo: photoVille('valenton', 'friches-gare-de-triage.jpg', 'Voies du triage ferroviaire de Valenton derrière un talus de friches', 'Le **triage de Valenton** : pour un site d’activité, la quantité de marchandises à contrôler guide le devis.', 'Rémih', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_de_triage_de_Valenton_@_Parc_d%C3%A9partemental_de_la_Plage-Bleue_01.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Avant de chiffrer : laquelle des mites occupe votre logement valentonnais ?',
    intro: 'L’espèce est la première ligne du devis. Quatre images, et pour chacune la conséquence pratique : quelle pièce, quel travail, quelle durée de surveillance.',
    items: [
      {
        nom: 'Ailes bicolores : une cuisine à traiter',
        texte: 'Un petit papillon aux ailes **gris pâle près de la tête**, puis **cuivrées** : c’est la mite alimentaire, ou **pyrale des fruits secs**. Conséquence : le travail se concentre sur les produits secs et leurs abords. Tout ce qui se mange en grains, en poudre ou en morceaux doit être ouvert. Comptez aussi le plafond, puisque la larve y grimpe avant de se transformer.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : sa présence oriente le devis vers la cuisine et les réserves sèches.' },
      },
      {
        nom: 'Un cadavre bicolore : un foyer ancien ?',
        texte: 'Trouver l’insecte mort n’annule pas la visite. Cela invite à regarder combien il y en a : l’université du Kentucky rappelle qu’un grand nombre d’insectes traduit une infestation **ancienne**. Conséquence : la recherche s’étend aux paquets que l’on n’ouvre plus et aux décorations sèches. Une larve **rosée ou blanchâtre** encore en mouvement montre que l’élevage tourne toujours.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : comptez les spécimens, leur nombre aide à évaluer l’ampleur.' },
      },
      {
        nom: 'Robe dorée : une penderie à inspecter',
        texte: 'Tout en **or pâle**, un centimètre au plus, rapide à disparaître dans les plis : voici la mite des vêtements. Conséquence : la recherche suit les textiles, pièce après pièce, et le cycle de l’insecte, d’un mois à deux ans, justifie un suivi plus long. L’adulte que vous voyez ne mange pas. Ce sont ses larves, nées d’une ponte de 40 à 50 œufs, qui abîment la laine.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : le devis porte alors sur la penderie, les tapis et les meubles garnis.' },
      },
      {
        nom: 'Laine rongée : des textiles à trier',
        texte: 'Un tissu dégarni, des **grains** de sa propre couleur, de la **soie** en tube ou en plaque : l’auteur est une larve de mite. Conséquence : avant le traitement de la pièce, chaque lainage reçoit un avis, à laver, à nettoyer à sec, à mettre au froid ou à jeter. Si vous relevez des mues poilues et aucune soie, prévenez-nous, car l’anthrène ne figure pas sur le même devis.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage abîmé** : trié avant notre venue, il fait gagner du temps sur place.' },
      },
    ],
  },
  local: {
    titre: 'Ce qui fait grimper la note : cinq situations évitables à Valenton',
    paras: [
      '**Attendre.** Une mite alimentaire bien nourrie peut boucler son cycle en **25 jours**. Entre le premier papillon et le troisième mois, un placard infesté peut en contaminer un second, puis la réserve. À l’inverse, un appel précoce laisse une chance de rester sur le tarif d’une pièce. Le devis étant gratuit, vérifier tôt ne vous engage à rien.',
      '**Déplacer le problème.** Un paquet infesté transporté de la cuisine à la cave, un tapis atteint roulé dans la chambre d’amis : l’infestation change d’adresse et la recherche double. Dans un logement où l’on manque de place, la tentation existe. Le sac fermé, gardé au même endroit ou sorti du logement, coûte moins cher qu’un nouveau foyer.',
      '**Traiter le mauvais étage.** Dans une résidence, les papillons peuvent venir d’une autre cuisine. Payer un second passage chez soi alors que la source est chez le voisin n’a aucun intérêt. Un piège à phéromones posé quelques semaines et une conversation sur le palier renseignent avant toute dépense supplémentaire. Si plusieurs logements sont en cause, le gardien ou le bailleur doit le savoir.',
      '**Accumuler les demi-solutions.** Bombes, sachets, plaques, boules : mis bout à bout, ces achats finissent par peser, sans atteindre la larve cachée dans le paquet ou la couture. Un placard en cèdre, lui-même, est rarement efficace selon l’université du Kentucky. **Oublier une annexe**, enfin, annule le reste : si vous avez un garage ou un abri, regardez-y les croquettes, les graines et les vieux lainages avant de nous écrire.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Valenton (94460) : chaque ligne du devis expliquée',
    etapes: [
      { t: 'Ligne 1 : l’identification, offerte', x: 'Vous envoyez une photo de l’insecte, d’une larve ou d’un trou. Nous répondons par un nom et une estimation. Une pièce, cuisine ou penderie, est traitée **dès 120 € TTC**. Le reste se chiffre gratuitement ([tous les repères de prix](/tarifs/mites)).' },
      { t: 'Ligne 2 : la recherche', x: 'C’est la part la moins visible, et la plus utile. Paquets, dessus et dessous d’étagères, trous de fixation, angles du plafond ; ou bien coutures, tapis, fauteuils, housses. Le technicien vous montre ce qu’il trouve avant de poursuivre.' },
      { t: 'Ligne 3 : le traitement', x: 'Il associe les techniques nécessaires et laisse les autres de côté : **aspiration** des cocons, **vapeur sèche** sur les surfaces robustes, **froid** pour les lainages délicats, **insecticide professionnel** dans les fentes si l’étendue le demande. Vos aliments, vos habits et votre literie n’en reçoivent pas.' },
      { t: 'Ligne 4 : le suivi', x: 'Pièges de contrôle, consignes de rangement, attestation sur demande et **garantie 1 an**. Si l’infestation repart durant cette période, nous revenons si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Valenton (94460) : cinq devis types, cinq logiques',
    cas: [
      { t: 'Le devis court : un caisson de cuisine', x: 'Exemple type : des fils dans une semoule, deux ou trois papillons, rien ailleurs. Une pièce, une recherche rapide, une aspiration et de la vapeur sur les étagères. Nous sommes dans le cadre du premier tarif, et les bocaux font le reste.' },
      { t: 'Le devis à tiroirs : la penderie et ses satellites', x: 'Imaginons des trous dans trois manteaux et un tapis dégarni au salon. Il faut compter la penderie, la pièce du tapis et le tri des textiles. Le chiffrage sépare ces postes. Vous pouvez assurer vous-même les lavages et nous confier les murs, les sols et les tapis.' },
      { t: 'Le devis partagé : deux cuisines voisines', x: 'Supposons deux appartements de la Lutèce touchés par la même espèce. Chaque occupant garde son devis, mais les visites sont rapprochées et les résultats comparés. Si l’origine se trouve dans un local commun, l’attestation permet de saisir le bailleur.' },
      { t: 'Le devis avec annexes : un pavillon des Tourelles', x: 'Situation type : papillons en cuisine, placards sains. Les photos du garage montrent un sac de graines tissé de fils. L’intervention se déplace vers cette annexe, et la cuisine ne demande qu’un contrôle du plafond. Le montant baisse parce que l’information est arrivée tôt.' },
      { t: 'Le devis professionnel : une réserve de restaurant', x: 'Dans ce cas imaginé au Champ-Saint-Julien, des larves apparaissent dans un sac d’épices. Le devis prévoit l’examen des sacs voisins, le traitement des fentes après le service, des pièges de suivi et un compte rendu. Les produits infestés sont retirés par l’équipe.' },
    ],
  },
  quiPaie: {
    titre: 'À quel nom établir le devis ? Occupant, bailleur ou syndic à Valenton',
    paras: [
      'La réponse suit l’origine des insectes. Vous avez rapporté un paquet contaminé, ou un manteau est resté sans nettoyage : le devis est **à votre nom**, que vous soyez locataire à la Lutèce ou propriétaire au Coteau. C’est la situation la plus simple, et le traitement d’une seule pièce la règle dans bien des cas.',
      'Vous emménagez et les cocons étaient déjà sous les étagères : le devis peut être adressé **au propriétaire**. La loi du 6 juillet 1989, à son article 6, lui demande de louer un logement décent, exempt d’infestation d’espèces nuisibles et parasites. Prévenez-le par écrit, photos jointes, et attendez son accord avant de commander à ses frais.',
      'Les insectes viennent d’un local partagé ou de combles communs : le devis va au **syndic** ou au bailleur social. La désinsectisation des parties communes entre dans les charges récupérables. Nous pouvons établir deux chiffrages distincts quand une partie du travail est privée et l’autre collective. Plus de cas dans [qui règle les nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Que comprend le tarif de 120 € pour des mites à Valenton ?', a: 'C’est le prix de départ, TTC, pour **une pièce** : recherche du foyer, traitement adapté, conseils et garantie d’un an. Plusieurs pièces, une maison entière ou un local professionnel donnent lieu à un devis gratuit. La page [tarifs mites](/tarifs/mites) détaille les critères.' },
    { q: 'Le devis peut-il être fait sans visite ?', a: 'Pour une cuisine ou une penderie, oui, dans bien des cas, si les photos sont nettes et la description complète. Pour une réserve commerciale ou un pavillon avec dépendances, une visite peut s’avérer utile. Dans les deux cas vous connaissez le prix avant le début du traitement.' },
    { q: 'Paie-t-on plus cher un dimanche ou un soir à Valenton ?', a: 'Non. Nos soirées, week-ends et jours fériés sont au tarif habituel. Choisissez donc l’horaire qui vous convient, et non celui qui serait censé coûter moins cher.' },
    { q: 'Je suis locataire à la Lutèce ou aux Polognes : puis-je faire payer le bailleur ?', a: 'Seulement si les mites étaient présentes avant vous ou viennent d’une partie commune. Rassemblez des photos datées et écrivez-lui avant de commander. Pour une infestation née de vos provisions ou de vos vêtements, le traitement est à votre charge.' },
    { q: 'Je viens d’emménager au Val Pompadour : comment des mites peuvent-elles être dans du neuf ?', a: 'Elles voyagent avec les affaires. Paquet entamé, tapis, fauteuil, carton de lainages : vérifiez ce qui a suivi le déménagement avant de soupçonner l’immeuble. Une arrivée depuis un logement voisin reste possible pour la mite alimentaire.' },
    { q: 'Mon pavillon des Tourelles a un nid sous le toit : faut-il l’ajouter au devis ?', a: 'Signalez-le. S’il est abandonné, ses plumes peuvent nourrir des larves de mite des vêtements et son retrait a du sens. S’il est occupé, on attend. Une photo de la lucarne et des combles permet de trancher sans vous déplacer.' },
    { q: 'J’achète au marché de Valenton en vrac : dois-je me méfier ?', a: 'Pas davantage que pour un produit emballé, qui peut lui aussi être contaminé avant l’achat. Regardez, versez dans un bocal qui ferme, notez la date. L’important est que chaque aliment ait son propre récipient : un problème y reste enfermé.' },
    { q: 'Mon restaurant du Champ-Saint-Julien peut-il être traité après le service ?', a: 'Oui. Le devis fixe l’heure et ce que votre équipe doit avoir rangé. Les surfaces au contact des denrées ne reçoivent pas de produit, et un délai de remise en service est indiqué lorsqu’un insecticide a été placé dans les fissures.' },
    { q: 'Comment réduire le temps d’intervention, donc le devis ?', a: 'Dégagez les plinthes, regroupez les denrées ouvertes, sortez les lainages par famille, photographiez les annexes. N’essuyez pas les traces. Ce que vous préparez nous permet de passer directement à la recherche fine.' },
    { q: 'Que valent les solutions vendues en magasin contre les mites ?', a: 'Elles touchent les adultes ou parfument l’air. L’université du Kentucky le dit clairement : tuer les papillons ne règle rien tant que l’aliment infesté reste en place. Le tri et le rangement, gratuits, sont plus utiles, avant un traitement professionnel du foyer.' },
    { q: 'Des larves dans un seul paquet : ai-je besoin d’un professionnel ?', a: 'Commencez par jeter le paquet fermé, ouvrir les autres, aspirer les fentes et surveiller. Si de nouvelles larves ou des papillons apparaissent, c’est qu’un foyer vous a échappé. Une photo nous permettra de vous dire si une visite se justifie.' },
    { q: 'La garantie d’un an a-t-elle un coût supplémentaire ?', a: 'Non, elle fait partie de la prestation. Elle prévoit un nouveau passage si besoin lorsque l’infestation reprend. En contrepartie, les denrées restent en récipients fermés et les lainages sont nettoyés avant d’être rangés.' },
    { q: 'Pourquoi le traitement d’une penderie demande-t-il un suivi plus long ?', a: 'La mite des vêtements vit à un autre rythme : son développement prend d’un mois à deux ans selon la chaleur et la nourriture. Des larves lentes peuvent se faire oublier. Nous vous demandons donc de contrôler les coutures plusieurs fois après notre passage.' },
    { q: 'Faut-il compter le remplacement des vêtements troués ?', a: 'Pas forcément. Un trou isolé se reprise, et une pièce saine par ailleurs se conserve après lavage à chaud, nettoyage à sec ou froid prolongé. Le technicien vous signale les textiles trop atteints. Le choix final vous appartient.' },
    { q: 'Le congélateur de la maison peut-il éviter un traitement ?', a: 'Il sauve un objet, pas une pièce. Un lainage en sac étanche doit y rester au moins **deux semaines, entre −18 et −20 °C**. Pendant ce temps, les larves restées dans les plinthes ou le tapis continuent. Les deux actions se complètent.' },
    { q: 'Que faire des anciennes boules trouvées dans une armoire ?', a: 'Ne les remettez pas en service. Le paradichlorobenzène, présent dans d’anciennes boules antimites, est interdit comme biocide dans l’Union européenne depuis 2008. Laissez-les de côté et montrez-les au technicien.' },
    { q: 'Les mites peuvent-elles rendre malade ?', a: 'Aucune maladie transmise n’est connue pour ces deux insectes, et ils ne piquent pas. Des allergies sont possibles avec la mite des vêtements. Si vous avez été piqué, orientez-vous vers les [puces](/puces/valenton) ou les [punaises de lit](/punaises-de-lit/valenton).' },
    { q: 'Mites alimentaires et mites des vêtements : le prix est-il le même ?', a: 'Le point de départ est identique pour une pièce. L’écart vient ensuite de l’étendue : les textiles se répartissent dans plusieurs pièces, les denrées dans une cuisine et parfois un garage. Pour reconnaître la vôtre, lisez [les différences entre les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference).' },
    { q: 'Le devis est-il gratuit aussi dans les villes proches de Valenton ?', a: 'Oui, où que vous soyez en Île-de-France, et le prix vous est donné avant notre venue. Nous intervenons à [Villeneuve-Saint-Georges](/mites/villeneuve-saint-georges), [Limeil-Brévannes](/mites/limeil-brevannes), [Créteil](/mites/creteil) et [Choisy-le-Roi](/mites/choisy-le-roi), puis dans le reste de la région. Voir [notre service mites](/services/mites).' },
    { q: 'Comment demander un devis aujourd’hui ?', a: 'Appelez le **07 68 07 72 19** ou écrivez sur WhatsApp : une photo, la pièce, le quartier, les annexes. Un **exterminateur** vous répond avec l’espèce et le prix. Vous acceptez, vous refusez ou vous y réfléchissez : le devis reste gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Valenton', 'quartiers, parc de la Plage bleue, transports, zones d’activités'),
    UKY_609,
    UKY_612,
    WIKI_TINEOLA,
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    EH_FROID,
    WIKI_PDB,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Mites à Valenton (94460) : le devis résumé en 7 lignes',
      points: [
        '**Départ** : 120 € TTC pour une cuisine ou une penderie.',
        '**Au-delà** : devis gratuit selon les pièces, les annexes et les textiles ([repères de prix](/tarifs/mites)).',
        '**Inclus dans la démarche** : identification, recherche du foyer, traitement, conseils.',
        '**Techniques** : aspiration, vapeur sèche, froid, insecticide limité aux fentes, pièges.',
        '**Jamais traités** : la nourriture, les vêtements, la literie.',
        '**Majoration** : aucune, même le soir, le dimanche ou en **urgence**.',
        '**Couverture** : garantie 1 an, attestation pour le bailleur ou le syndic.',
      ],
    },
    barometre: 'Les seuls prix de cette page sont les nôtres ; les données sur les insectes viennent de sources publiques, citées plus bas. Pour savoir ce que vous pouvez trier vous-même, lisez [les mites de la cuisine, de l’origine au traitement](/blog/mites-alimentaires-cuisine).',
    interventionNote: 'Un devis juste suppose un insecte bien nommé. En cas d’hésitation, notre page [identifier un nuisible](/identifier-nuisible) vous permet de comparer avant d’envoyer votre photo.',
    methodes: {
      titre: 'Quelle élimination des mites pour quel budget ? Les techniques passées en revue',
      intro: 'Le bon choix n’est ni le plus cher ni le plus spectaculaire. C’est celui qui convient au support et à l’étendue, et qui évite de recommencer.',
      items: [
        { t: 'Tri et aspiration : la base commune', x: 'Ils figurent dans chaque traitement. Retirer l’aliment ou le textile en cause, puis les cocons et les fils, supprime la plus grosse part du foyer sans aucun produit.' },
        { t: 'Vapeur sèche : utile sur les surfaces solides', x: 'Étagères, plinthes, tapis épais : la chaleur traite vite et ne laisse rien derrière elle. Sur un support fragile, nous y renonçons.' },
        { t: 'Froid : économique pour les petites pièces', x: 'Si votre congélateur atteint −18 °C, vous pouvez y placer vous-même les lainages emballés, au moins deux semaines. Nous vous disons lesquels en valent la peine.' },
        { t: 'Insecticide : quand l’étendue le justifie', x: 'Larves dans plusieurs fentes, plinthes longues, meubles impossibles à démonter : le technicien Certibiocide applique un produit professionnel à ces endroits précis.' },
        { t: 'Pièges : un petit poste, une grande information', x: 'Ils n’éliminent pas l’infestation, puisqu’ils ne prennent que des mâles. Ils disent en revanche si une dépense supplémentaire est nécessaire ou non.' },
      ],
    },
    pourquoi: {
      titre: 'Comparer les sociétés de désinsectisation à Valenton : six points à vérifier, et nos réponses',
      items: [
        { t: 'Le prix est-il connu avant ?', x: 'Chez nous, oui : il vous est communiqué avant le rendez-vous, sur la base de vos images et de vos explications.' },
        { t: 'Le technicien est-il certifié ?', x: 'Nos intervenants détiennent le **Certibiocide**, exigé pour l’usage professionnel des insecticides.' },
        { t: 'Le foyer est-il recherché ?', x: 'Toujours. Une pulvérisation générale sans inspection ne fait pas partie de nos pratiques.' },
        { t: 'Plusieurs méthodes sont-elles proposées ?', x: 'Chaleur, froid, aspiration, insecticide ciblé : nous motivons le choix et acceptons d’en discuter.' },
        { t: 'Reste-t-il une trace écrite ?', x: 'Oui : une attestation qui précise l’espèce et les pièces, utile face à un bailleur, un syndic ou un inspecteur.' },
        { t: 'Et la discrétion ?', x: 'Un véhicule banalisé est possible si vous le demandez. Rien, sur la carrosserie, n’indiquera alors la raison de notre venue.' },
      ],
    },
    attente: {
      titre: 'Préparer la visite à Valenton : les gestes qui font gagner du temps',
      faire: [
        'Lister les **pièces** où vous avez vu un papillon, une larve ou un trou.',
        'Rassembler les **produits secs ouverts** en un seul endroit.',
        'Enfermer dans un **sac** ce qui est visiblement atteint.',
        'Prendre une photo des **annexes** : cave, garage, abri, combles.',
        'Libérer l’accès aux **plinthes** et au dessous des meubles.',
      ],
      eviter: [
        'Multiplier les **achats de produits** avant de savoir quel insecte vous avez.',
        'Faire disparaître les **traces** à l’éponge.',
        'Déménager un **textile infesté** vers une pièce saine.',
        'Arroser les placards d’un **insecticide ménager**.',
        'Signer un devis qui ne nomme **ni l’espèce ni les pièces**.',
      ],
      note: 'Vos lainages sont troués par de petites larves velues ? Le devis concernera un autre insecte : voir [l’anthrène, d’où il vient et comment le traiter](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Voici nos repères de prix pour un traitement contre les mites à Valenton. Le premier vaut pour une pièce ; les autres situations sont chiffrées gratuitement, après examen de vos photos et de la liste des annexes.',
    garantie: {
      titre: 'Traitement garanti un an à Valenton : ce que cela couvre, ce que cela suppose',
      paras: [
        'Si les mites reprennent après notre passage, la garantie joue. Vous nous écrivez, nous examinons les photos et le piège, puis nous revenons si besoin pour chercher le foyer restant. Un papillon solitaire peu après la visite n’entre pas dans ce cas : il achève un cocon ancien, et la situation s’observe avant de s’alarmer.',
        'Elle suppose un minimum de coopération : récipients fermés pour les denrées, nettoyage des lainages avant stockage, sacs douteux évacués. Ces consignes vous sont expliquées avant notre départ. Notez la date du passage : elle ouvre l’**année de garantie**.',
      ],
    },
    pros: {
      titre: 'Devis professionnels contre les mites à Valenton : commerces, dépôts, résidences',
      intro: 'Transport, commerce, construction, services : le tissu local est varié, nos chiffrages aussi. Chaque proposition précise le périmètre, l’horaire et le document remis. Voir également [nos interventions pour les professionnels](/professionnels).',
      items: [
        { t: 'Restaurants et moyennes surfaces', x: 'Réserve sèche, rayon vrac, arrière-boutique : l’hygiène des denrées, encadrée par le règlement (CE) n° 852/2004, demande de tenir les nuisibles à l’écart. Traitement hors ouverture.' },
        { t: 'Dépôts et plateformes', x: 'Denrées ou textiles sur palettes : contrôle par lot, isolement des unités suspectes, pièges de suivi répartis sur le site.' },
        { t: 'Résidences pour seniors et établissements', x: 'Cuisines d’étage, tapis, fauteuils garnis : nous découpons l’intervention pour ne pas déplacer tout le monde à la fois.' },
        { t: 'Bailleurs et syndics', x: 'Devis séparé pour les parties communes et pour les logements, attestation par intervention, passage possible entre deux locations.' },
      ],
    },
    prevention: {
      titre: 'Ne pas payer deux fois : se débarrasser des mites et les tenir éloignées',
      items: [
        { t: 'Investir dans des récipients', x: 'Quelques bocaux à joint protègent toute une étagère. C’est la dépense la plus rentable après le traitement.' },
        { t: 'Acheter à la mesure du placard', x: 'Une réserve qui déborde finit dans la chambre ou à la cave, hors de vue. Moins de stock, moins de recherche.' },
        { t: 'Entretenir plutôt que remplacer', x: 'Un manteau nettoyé avant l’été et rangé en housse close ressort intact. Un manteau rangé taché de sueur attire les larves.' },
        { t: 'Aspirer là où personne ne marche', x: 'Bord du tapis, dessous du lit, arrière du buffet : ces quelques mètres carrés comptent plus que le centre de la pièce.' },
        { t: 'Vérifier les objets d’occasion', x: 'Un fauteuil bon marché rempli de larves coûte cher. Regardez les coutures et le dessous avant de le faire entrer.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Valenton (94460) : même exigence, même tarif',
      paras: [
        'Une cuisine professionnelle avant un service, un déménagement prévu demain avec des lainages infestés, des larves dans les céréales des enfants : l’**urgence** se comprend. Elle ne donne lieu chez nous à aucun supplément, quel que soit le jour ou l’heure de l’appel.',
        'Composez le **07 68 07 72 19** et dites ce qui presse. L’**exterminateur de mites** vous indique ce qu’il faut isoler, vous annonce le prix, puis organise le passage à Valenton. WhatsApp fonctionne aussi, photo comprise.',
      ],
    },
    mairieNote: 'La **mairie de Valenton** ne finance ni n’organise le traitement des mites dans un logement privé. Tournez-vous vers le **propriétaire**, le bailleur social ou le **syndic** selon l’origine de l’infestation. Un signalement au service d’hygiène se justifie pour un local laissé à l’abandon ou un habitat insalubre.',
  },
}

export default fiche
