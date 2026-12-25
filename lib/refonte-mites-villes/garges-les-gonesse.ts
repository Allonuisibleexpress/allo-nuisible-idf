// Mites à Garges-lès-Gonesse (25/12/2026). Angle : l’hôtel à insectes. La ville installe des hôtels à insectes dans ses massifs fleuris ; un logement peut en devenir un sans le vouloir (gîte, couvert, tranquillité, long séjour). On ferme l’établissement, service par service.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/garges-les-gonesse.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('95268', 'Garges-lès-Gonesse')
const INSEE = { label: 'Insee, comparateur de territoires, Garges-lès-Gonesse (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-95268' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Dans les massifs fleuris de Garges-lès-Gonesse, de petits hôtels en bois accueillent les insectes. C’est leur place. Votre cuisine et votre penderie, elles, n’ont pas à offrir le gîte et le couvert à des mites. Nous cherchons la chambre qu’elles occupent, nous fermons le restaurant, et nous traitons pour que l’établissement ne rouvre pas.',
  societe: {
    titre: 'Mites à Garges-lès-Gonesse (95140) : la société de désinsectisation qui ferme l’hôtel',
    paras: [
      'Un insecte reste là où il est bien reçu. La **mite alimentaire** demande une denrée sèche, une vingtaine de degrés et un coin de plafond où tisser son cocon. La **mite des vêtements** veut de la laine ou des plumes, de l’ombre et surtout qu’on ne la dérange pas. Un logement ordinaire peut réunir ces conditions sans que personne l’ait décidé. Notre **société de désinsectisation** prend donc le problème par le confort : que leur offrez-vous, et comment cesser le service ?',
      'À Garges, **41 791 habitants** vivent sur **5,46 km²** (Insee), entre les immeubles de la **Dame Blanche** et de la **Muette**, les lotissements nés avant 1914 et les rues du **Vieux-Pays**. Les adresses changent, les prestations se ressemblent : un sac de farine ouvert vaut un buffet à volonté, un tapis sous un lit vaut une suite au calme. Repérer ces avantages un par un est le plus sûr moyen de se débarrasser des mites.',
      'Titulaires du **Certibiocide**, nos techniciens arrivent de **Saint-Maurice** par l’A86 et l’A1, du lundi au dimanche, sans supplément le soir. D’autres pensionnaires indésirables sont traités sur leurs propres pages : la [dératisation à Garges-lès-Gonesse](/deratisation/garges-les-gonesse) et les [punaises de lit à Garges-lès-Gonesse](/punaises-de-lit/garges-les-gonesse).',
    ],
  },
  chiffres: [
    { valeur: '55,4 %', texte: 'des ménages gargeois occupaient le même logement depuis dix ans ou plus en 2023 : assez pour qu’un coin tranquille le devienne vraiment.', source: INSEE },
    { valeur: '41 791', texte: 'habitants à Garges-lès-Gonesse sur 5,46 km², soit 7 649 par km² : les cuisines sont proches, et les mites alimentaires volent.', source: GEO },
    { valeur: '−18 °C', texte: 'pendant quatre jours : le séjour au congélateur qui met fin aux larves d’un petit sac de graines ou de farine.', source: UKY_612 },
    { valeur: '12 à 14 mm', texte: 'la taille d’une larve de mite alimentaire quand elle quitte la table pour chercher une chambre au plafond.', source: WIKI_PLODIA },
  ],
  quartiers: {
    titre: 'Mites à Garges-lès-Gonesse : cinq quartiers, cinq façons d’être logées',
    intro: 'L’accueil varie avec le bâti. Un appartement chauffé séduit la mite des denrées, une maison à grenier convient à celle de la laine, et certaines adresses proposent les deux. Voici ce que nous vérifions en premier selon l’endroit.',
    zones: [
      {
        nom: 'La Dame Blanche et la Muette, le chauffage compris',
        texte: 'La **Dame Blanche** a été bâtie de **1958 à 1978**, avec **7 732 logements** ; la **Muette** a suivi de 1970 à 1973. Dans un appartement chauffé, le papillon de la **mite alimentaire** peut sortir en plein hiver, car il lui suffit d’environ 20 °C. L’inspection commence au placard le plus proche du four, puis suit l’angle du plafond. Des cocons groupés d’un côté invitent à ouvrir d’abord les denrées rangées juste en dessous. Nous regardons ensuite la porte palière et les gaines, puisque deux cuisines voisines peuvent s’échanger des papillons sans le savoir.',
        photo: photoVille('garges-les-gonesse', 'massif-ville-fleurie.jpg', 'Massif de sauges et de géraniums avec trois hôtels à insectes en bois sur une pelouse, immeuble au fond, à Garges-lès-Gonesse', 'Des **hôtels à insectes** dans un massif de Garges : dehors, ils sont utiles ; dans un placard chauffé, les mites n’ont rien à faire.', 'Legargeois83', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:ImageGarges_ville_fleurie.png'),
      },
      {
        nom: 'Le Vieux-Pays, chambres d’époque',
        texte: 'Le noyau ancien a perdu la moitié de ses vieilles maisons, selon Wikipédia, mais il garde des façades blanches **mitoyennes**, des toits de tuiles, des cheminées. Dans une maison de ce genre, la **mite des vêtements** peut choisir entre une cave, un parquet et un comble. Les plumes d’un nid vide sous les tuiles valent pour elle un lit garni. Nous faisons donc le tour complet avant de traiter, même si vous ne voyez de trous que dans une seule armoire.',
        photo: photoVille('garges-les-gonesse', 'rue-marcel-bourgogne.jpg', 'Rue du Vieux-Pays à Garges-lès-Gonesse, maisons blanches mitoyennes, toits de tuiles orangées et arbre taillé en boule', 'Une rue du **Vieux-Pays** : sous un toit de tuiles, un nid abandonné offre aux mites des plumes et de la tranquillité.', 'Legargeois83', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Image_Garges_vieux_pays.png'),
      },
      {
        nom: 'Carnot, la maison et ses annexes',
        texte: 'Pavillons jumelés, tuiles mécaniques, soubassements de moellons : le quartier **Carnot** est un lotissement ancien, où la maison se prolonge par un garage ou un abri. Ces annexes sont l’équivalent d’une chambre d’hôtes. Un sac de **croquettes**, un reste de graines pour oiseaux, et la mite alimentaire dispose d’un logement séparé, d’où elle peut rejoindre la cuisine. Un seul bac bien fermé suffit à supprimer la réservation.',
        photo: photoVille('garges-les-gonesse', 'quartier-carnot.jpg', 'Pavillons jumelés à toits de tuiles rouges et soubassements de moellons, haies taillées et clôtures blanches, quartier Carnot à Garges-lès-Gonesse', 'Le **quartier Carnot** : au garage, les croquettes et les graines pour oiseaux se gardent dans un bac fermé.', 'Legargeois83', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Image_Garges_quartier_Carnot.png'),
      },
      {
        nom: 'La Croix-Buard et la Lutèce, un siècle de séjours',
        texte: 'Ces lotissements ont été tracés entre **1910 et 1913**. Plusieurs générations ont pu s’y succéder, et avec elles des buffets, des malles, des tapis, des manteaux. Une étoffe de laine que l’on conserve **par attachement** n’est ni portée ni lavée : c’est la chambre idéale. Nous proposons de réunir ces pièces sur une table, de les examiner une à une, et de choisir pour chacune entre nettoyage, vapeur et froid.',
        photo: photoVille('garges-les-gonesse', 'rue-de-la-croix-buard.jpg', 'Pavillon de brique rouge à décor clair et petit auvent, maison crème et grille jaune, rue de la Croix-Buard à Garges-lès-Gonesse', 'La **rue de la Croix-Buard** : malles et tapis gardés longtemps méritent un examen, pièce après pièce.', 'Legargeois83', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:ImageGarges_la_Croix_Buard.png'),
      },
      {
        nom: 'Le centre et les abords du parc du Fort, demi-pension',
        texte: 'Commerces au rez-de-chaussée, logements au-dessus, promenade à deux pas : ici, la table et la chambre peuvent être à **deux adresses différentes**. Une réserve de boutique infestée envoie des papillons dans la cour, une cuisine les reçoit. À l’inverse, un habitant peut accuser le magasin alors que le foyer est dans ses propres pâtes. Nous préférons voir les deux côtés avant de donner un avis, et nous adaptons l’horaire au commerce. Le gérant et l’habitant y gagnent : chacun sait ce qui vient de chez lui.',
        photo: photoVille('garges-les-gonesse', 'parc-fort.jpg', 'Pelouses et grands arbres du parc de loisirs du Fort à Garges-lès-Gonesse', 'Le **parc du Fort** : dans les immeubles à commerces voisins, la réserve et la cuisine se contrôlent ensemble.', 'Legargeois83', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Image_Parc_de_loisirs_du_Fort_%C3%A0_Garges-l%C3%A8s-Gonesse.png'),
      },
    ],
  },
  especes: {
    titre: 'Quel client avez-vous reçu ? Les mites de Garges-lès-Gonesse en quatre photos',
    intro: 'Avant de fermer un hôtel, on consulte le registre. Le vôtre se lit sur une aile, une larve ou un col de manteau. Comparez, puis envoyez-nous l’image si vous hésitez.',
    items: [
      {
        nom: 'La cliente du restaurant',
        texte: 'Elle se tient près des vivres. Son aile est coupée en deux : une base **gris clair**, une extrémité **cuivrée**. Adulte, elle ne touche pas au buffet, elle y réserve pour sa descendance : de **100 à 300 œufs**, éclos en **2 à 14 jours**. On l’appelle mite alimentaire, ou pyrale des fruits secs.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire**, habituée des placards : une aile claire qui finit en cuivre.' },
      },
      {
        nom: 'Celle qui n’a pas rendu la clé',
        texte: 'Sèche, au fond d’une boîte ou sur un luminaire, elle garde ses deux teintes. Sa présence signale que d’autres ont pu loger ici. Vérifiez l’étage supérieur : après son repas, la larve **blanc sale à rosée** délaisse la nourriture et monte dormir dans un cocon, entre mur et plafond.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** sur une étagère : on cherche alors les cocons au-dessus d’elle.' },
      },
      {
        nom: 'La pensionnaire du vestiaire',
        texte: 'Discrète, entièrement dorée, longue de **7 à 10 mm**, elle fuit la lumière et ne mange pas. Ses larves, elles, prennent pension complète : laine, soie, fourrure, plumes, feutre, cuir. Chaque femelle leur laisse la chambre, avec **40 à 50 œufs** posés à même la fibre.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements**, minuscule et dorée, qui ne sort guère de l’ombre du vestiaire.' },
      },
      {
        nom: 'L’état des lieux de sortie',
        texte: 'Un tissu rasé par plaques, des trous sans contour, des **fourreaux de soie** et des grains assortis à la couleur du vêtement : la note est salée. Regardez d’abord les cols, les revers, les coutures. Une chambre sans soie, mais semée de petites peaux velues, a plutôt été louée à un anthrène.',
        photo: { ...PH_DEGATS, legende: 'De la **laine abîmée par des larves de mites**, avec les petites crottes qui les trahissent.' },
      },
    ],
  },
  local: {
    titre: 'Gîte, couvert, tranquillité : ce qui retient les mites dans un logement gargeois',
    paras: [
      '**Le couvert.** La carte est longue pour la mite alimentaire : farine, semoule, riz, pâtes, noix, légumineuses, chocolat, thé, épices, lait en poudre, croquettes. L’université du Kentucky relève son faible pour les farines grossières. En 2023, **70 %** des ménages de Garges étaient des familles (Insee), et une famille qui cuisine a des réserves. Aucun mal à cela. Ce qui compte, c’est le couvercle : un sac pincé est une table dressée, un bocal à joint est une salle fermée.',
      '**Le gîte.** Une fois rassasiée, la larve ne reste pas à table. Elle cherche une rainure, un trou de fixation, un angle. C’est ce qui trompe : on vide le placard, on le lave, et les papillons sortent encore des **chambres du haut**. Dans une penderie, le gîte se confond avec le couvert, puisque la larve vit dans l’étoffe qu’elle mange, parfois enfermée dans un tube de soie.',
      '**La tranquillité.** Elle fait toute la différence pour les lainages. Un vêtement porté régulièrement est rarement atteint. Une écharpe tombée derrière un meuble, un chapeau de feutre dans sa boîte, un vieux tapis à la cave le sont davantage. Le bruit de l’aspirateur, la lumière, un cintre que l’on déplace : tout cela dérange, et c’est exactement l’effet recherché. Dans un logement où la place manque, le dessous du lit et le haut de l’armoire servent de réserve ; ce sont aussi les deux endroits que l’on visite le moins. Nous vous demanderons de les dégager avant notre arrivée.',
      '**La durée du séjour.** La mite des vêtements peut prendre d’**un mois à deux ans** pour se développer ; la mite alimentaire, parfois **25 jours** seulement. L’une s’installe à l’année, l’autre enchaîne les réservations. Dans les deux cas, attendre ne libère pas la chambre, et une accalmie de quelques semaines peut simplement correspondre au temps passé dans les cocons. Plus les papillons sont visibles, plus l’infestation est ancienne, et plus il est temps de demander un traitement.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Garges-lès-Gonesse (95140) : la fermeture en quatre services',
    etapes: [
      { t: 'La réception', x: 'Vous nous écrivez sur WhatsApp avec une photo, ou vous appelez. Nous identifions l’insecte et nous donnons le prix du traitement : **dès 120 € TTC** pour une cuisine ou une penderie, sur devis pour un appartement entier ou un commerce ([prix des traitements contre les mites](/tarifs/mites)).' },
      { t: 'La visite des chambres', x: 'Placards, étagères, plafonds, dessous de tapis, doublures, garage ou cave s’il y en a. Le technicien note les endroits occupés, ceux qui l’ont été et ceux qui pourraient l’être. Le traitement portera sur les premiers, les conseils sur les autres.' },
      { t: 'La fermeture du restaurant', x: 'Les denrées touchées quittent la cuisine en sac noué. **Aspiration** des fentes et des cocons, puis **vapeur sèche** sur les surfaces qui la supportent. Un **insecticide** réservé aux professionnels peut être posé dans les interstices, loin de la nourriture, des habits et du lit.' },
      { t: 'Le veilleur de nuit', x: 'Des **pièges à phéromones** restent en place pour signaler un éventuel retour. Ils surveillent, ils n’éliminent pas. Vous gardez une attestation, une liste de gestes simples et une **garantie d’un an**, avec un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Garges-lès-Gonesse (95140) : cinq séjours types',
    cas: [
      { t: 'La pension complète d’un placard de la Dame Blanche', x: 'Situation type : farine, semoule et pois chiches dans des sacs ouverts, des papillons chaque soir. Tout est posé sur la table et trié. Le meuble vide est aspiré, trou après trou, puis traité, et les produits sains reviennent dans des bocaux.' },
      { t: 'La suite sous le lit', x: 'Imaginons un tapis de laine dont un tiers passe sous un lit bas. La partie visible est intacte, l’autre rasée. On relèverait le lit, on aspirerait les deux faces et le sol, puis la vapeur sèche suivrait si la teinture la supporte.' },
      { t: 'La chambre d’hôtes du garage', x: 'Dans ce cas type d’un pavillon, la cuisine a été traitée par l’occupant sans résultat. Un sac de croquettes entamé, au garage, héberge les larves. Le bac est vidé, lavé, remplacé par un contenant étanche ; les deux lieux sont traités ensemble.' },
      { t: 'La malle de tissus de fête', x: 'Des étoles de soie et de laine que l’on sort pour les mariages, et des trous au dernier dépliage. Les pièces seraient isolées puis placées au froid en sacs étanches. La malle, elle, serait aspirée jusque sous son papier de fond.' },
      { t: 'Le bout de rayon d’une épicerie', x: 'Un paquet de semoule tissé de fils, un rayon de cinquante références. Avec le gérant, nous partirions du lot suspect, ouvririons ses voisins et traiterions les supports une fois la boutique fermée. Les pièges resteraient en surveillance.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Garges-lès-Gonesse : à qui présenter la note ?',
    paras: [
      'Dans l’usage, celui qui a **ouvert l’hôtel** règle l’addition. Des provisions mal fermées, un tapis récupéré, des lainages rangés sans lavage : le traitement est alors à la charge de l’occupant, locataire ou propriétaire.',
      'Cette règle a une limite : vous n’avez pas à payer pour les **clients du précédent locataire**. À Garges, **66,1 %** des ménages étaient locataires en 2023 (Insee). La loi du 6 juillet 1989 (article 6) demande au bailleur un logement exempt d’espèces nuisibles et de parasites. Le jour de l’entrée, ouvrez les placards, photographiez les cocons ou les insectes morts, et faites-les noter.',
      'Reste le cas du bâtiment lui-même : local commun, gaine, comble où un nid s’est vidé. Le **bailleur social** ou le **syndic** prend la main, et la désinsectisation des parties communes peut figurer dans les charges récupérables. Pour y voir clair : [location, copropriété et nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel budget pour un traitement contre les mites à Garges-lès-Gonesse ?', a: 'Une pièce se traite à partir de **120 € TTC**. Au-delà, nous établissons un devis gratuit qui tient compte des pièces, des textiles et des annexes ([tarifs](/tarifs/mites)).' },
    { q: 'Les hôtels à insectes de la ville peuvent-ils attirer des mites chez moi ?', a: 'Rien ne permet de l’affirmer. Ces abris de bois sont pensés pour des insectes du jardin. Les mites de la maison cherchent des denrées sèches ou de la laine : c’est à l’intérieur qu’il faut regarder.' },
    { q: 'J’habite la Dame Blanche et je nettoie sans arrêt : pourquoi ai-je des mites ?', a: 'Parce que la propreté n’y change pas grand-chose. Il suffit d’un paquet contaminé avant l’achat ou d’un papillon venu d’un autre logement. Les larves se logent dans des fentes que l’éponge n’atteint pas. C’est là que l’aspiration, puis le traitement, font la différence.' },
    { q: 'Le bailleur de la Muette doit-il traiter mon appartement contre les mites ?', a: 'S’il s’agit de vos provisions ou de vos vêtements, non en principe. Si l’infestation existait à votre arrivée ou touche plusieurs logements, signalez-la par écrit. Une attestation précise alors l’espèce et les pièces concernées.' },
    { q: 'Mon pavillon de Carnot a un garage plein de réserves : que contrôler ?', a: 'Les croquettes, les graines pour oiseaux, les paquets d’avance et les décorations en épis. Regardez le fond des sacs, puis les murs au-dessus. S’il y a des fils de soie, faites traiter le garage en même temps que la cuisine.' },
    { q: 'Des oiseaux nichent sous mon toit au Vieux-Pays : dois-je retirer le nid ?', a: 'Pas tant qu’il est habité. Une fois les oiseaux partis pour de bon, l’enlever supprime une réserve de plumes dont se nourrissent les larves de la mite des vêtements. L’emplacement s’aspire ensuite avec soin.' },
    { q: 'Traitez-vous les commerces alimentaires du centre de Garges ?', a: 'Oui, avant l’ouverture ou après la fermeture. Nous inspectons la réserve, isolons les lots douteux avec vous et traitons les supports. Une attestation est remise, à joindre à votre dossier d’hygiène.' },
    { q: 'Mes tissus de cérémonie sont rangés dans une malle : comment les protéger ?', a: 'Ils doivent y entrer propres et secs, dans une housse étanche. Ouvrez la malle une ou deux fois par an, à la lumière. En cas de trou, isolez la pièce et demandez-nous conseil avant tout lavage risqué.' },
    { q: 'Comment distinguer les deux mites sans loupe ?', a: 'Par la couleur et par la pièce. Deux tons dans la cuisine : mite alimentaire. Doré uni près des lainages : mite des vêtements. Les autres critères sont réunis dans [notre comparatif](/blog/mites-alimentaires-ou-mites-des-vetements-difference).' },
    { q: 'Les larves au plafond viennent-elles de l’étage supérieur ?', a: 'Pas nécessairement. Celles de la mite alimentaire montent d’elles-mêmes quand elles ont fini de se nourrir. Cherchez dans les denrées situées en dessous avant de sonner chez le voisin.' },
    { q: 'Que se passe-t-il si un enfant mange un biscuit infesté ?', a: 'La mite alimentaire n’est pas connue pour transmettre de maladie. Jetez le paquet et surveillez comme vous le feriez pour tout aliment abîmé. Un médecin ou un pharmacien répondra à vos questions en cas de symptôme.' },
    { q: 'Est-ce une mite qui me pique dans mon lit ?', a: 'Non, aucune des deux ne pique. La mite des vêtements peut toutefois gêner une personne allergique. Pour des boutons au réveil, il faut chercher un autre insecte.' },
    { q: 'Puis-je garder le riz qui était à côté du paquet infesté ?', a: 'S’il était dans une boîte bien fermée, oui. S’il était en sachet souple, versez-le sur un plateau et cherchez des fils. Au moindre doute, jetez-le : un paquet de riz coûte moins cher qu’un second traitement.' },
    { q: 'Le froid du congélateur convient-il à un manteau de laine ?', a: 'Oui, si l’on respecte la durée : **deux semaines ou davantage**, entre −18 et −20 °C, manteau sec et sac étanche. C’est l’ordre de grandeur donné par English Heritage. Quelques jours ne valent que pour un petit sac de graines.' },
    { q: 'Une bombe insecticide peut-elle suffire dans une penderie ?', a: 'Non. Elle n’atteint pas l’intérieur des doublures ni le dessous du tapis, et l’université du Kentucky déconseille d’en pulvériser sur les vêtements ou la literie. Le linge se lave ou se met au froid, le meuble se traite dans ses fentes.' },
    { q: 'Les anciennes boules antimites sont-elles encore autorisées ?', a: 'Celles au paradichlorobenzène ne le sont plus comme biocide dans l’Union européenne depuis 2008. Quant au bois de cèdre, il est rarement efficace selon l’université du Kentucky. Ni l’un ni l’autre ne remplace un traitement.' },
    { q: 'Combien de papillons faut-il voir avant de vous appeler ?', a: 'Il n’y a pas de minimum. Deux au même endroit, ou une seule larve, justifient un message. Plus le nombre augmente, plus l’occupation est ancienne.' },
    { q: 'Faut-il quitter l’appartement pendant l’intervention ?', a: 'Pour l’aspiration et la vapeur sèche, non. Si un insecticide est appliqué, la pièce reste fermée le temps indiqué par le technicien. Il vous donne cette consigne avant de commencer, enfants et animaux compris.' },
    { q: 'Quelles communes proches de Garges-lès-Gonesse desservez-vous ?', a: 'Les trois voisines qui ont leur page sont [Sarcelles](/mites/sarcelles), [Stains](/mites/stains) et [Dugny](/mites/dugny). Pour les autres, partez de notre [page service sur les mites](/services/mites).' },
    { q: 'Comment prendre rendez-vous avec un exterminateur à Garges ?', a: 'Appelez le **07 68 07 72 19** ou envoyez une photo sur WhatsApp, avec votre quartier et la pièce touchée. Le devis est gratuit et le créneau peut tomber un soir ou un dimanche. Précisez aussi si un garage, une cave ou un grenier fait partie du logement, cela nous évite d’oublier une annexe.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Garges-lès-Gonesse', 'Dame Blanche, Muette, Vieux-Pays, lotissements'),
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
      titre: 'Se débarrasser des mites à Garges-lès-Gonesse (95140) : fermer l’hôtel en 7 points',
      points: [
        '**Le restaurant** : farines, riz, fruits secs et croquettes passent en contenants étanches.',
        '**Les chambres hautes** : cocons à chercher dans les angles et les trous d’étagère.',
        '**Le vestiaire** : la laine rangée doit être propre, sèche et sous housse.',
        '**Les annexes** : garage, cave et grenier comptent dans la visite.',
        '**Le traitement** : aspiration, vapeur sèche, froid, insecticide dans les fentes si nécessaire.',
        '**La note** : dès 120 € TTC pour une pièce ([tarifs](/tarifs/mites)), garantie 1 an.',
        '**La sonnette de nuit** : pour une urgence, appel possible 7j/7 au même prix.',
      ],
    },
    barometre: 'Taille des larves, nombre d’œufs, températures : nous n’avançons aucun chiffre sans indiquer sa provenance en fin de page. Pour prolonger la visite, voici [le garde-manger](/blog/mites-alimentaires-cuisine) et [le vestiaire](/blog/mites-vetements-origine-traitement-prevention), un article pour chaque mite.',
    interventionNote: 'Le client n’est peut-être pas une mite. Charançon, anthrène ou autre, notre [guide d’identification](/identifier-nuisible) montre à quoi ils ressemblent.',
    methodes: {
      titre: 'Quel traitement anti-mites à Garges-lès-Gonesse ? Cinq façons de donner congé',
      intro: 'On ne met pas à la porte un cocon de plafond comme une larve de tapis. Voici ce que nous utilisons, et la raison de chaque choix.',
      items: [
        { t: 'Couper les vivres', x: 'Le tri des denrées passe avant tout. Un aliment infesté ne se nettoie pas, il part ; les autres sont inspectés puis mis sous couvercle.' },
        { t: 'Vider les chambres', x: 'L’aspirateur retire larves, œufs et cocons des perforations, des rails de tiroir et des plinthes. C’est un travail de patience, au petit embout.' },
        { t: 'Monter la température', x: 'La vapeur sèche traite sans produit les étagères, les fauteuils et les tapis qui la tolèrent. Sur un textile ancien, nous vérifions d’abord la matière et la teinture avec vous.' },
        { t: 'Ou la faire descendre', x: 'Pour la soie, la fourrure et les tricots fins, le froid prolongé remplace la chaleur. Les pièces y vont en sacs fermés, par petits groupes.' },
        { t: 'Condamner les accès', x: 'Quand l’infestation déborde, un insecticide professionnel est placé dans les fissures par un technicien certifié. Jamais dans l’assiette, jamais dans l’armoire à linge.' },
      ],
    },
    pourquoi: {
      titre: 'Choisir notre société de désinsectisation à Garges-lès-Gonesse : six engagements',
      items: [
        { t: 'Regarder avant de traiter', x: 'La visite dit où elles mangent et où elles dorment. Ce sont deux endroits différents.' },
        { t: 'Annoncer le prix', x: 'À partir de 120 € TTC, connu dès la réponse à votre photo.' },
        { t: 'Ne pas jouer sur l’heure', x: 'Soirée, samedi, dimanche ou jour férié, aucune majoration ne s’ajoute.' },
        { t: 'Épargner ce qui peut l’être', x: 'Nous distinguons ce qui se sauve de ce qui se jette, et nous vous laissons décider pour les objets de famille.' },
        { t: 'Venir sans se faire remarquer', x: 'Un véhicule banalisé peut être demandé lors de la prise de rendez-vous.' },
        { t: 'Répondre après', x: 'La garantie dure un an, et l’attestation est à votre disposition pour le bailleur ou un contrôle d’hygiène.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Garges : rendre l’hôtel moins confortable',
      faire: [
        'Sortir du logement le **paquet infesté**, dans un sac noué.',
        'Passer les denrées saines en **boîtes à joint**.',
        'Mettre le lainage troué dans un **sac à part**.',
        'Dégager le **pied des meubles** à inspecter.',
        'Garder une **photo** des larves, des cocons ou des trous.',
      ],
      eviter: [
        'Vider toute l’armoire **sur le lit** et mélanger le linge.',
        'Poser une **bombe insecticide** près de la nourriture.',
        'Laisser les croquettes dans leur **sac ouvert**.',
        'Rouler un tapis atteint pour le **stocker à la cave**.',
        'Boucher un trou d’étagère **sans l’avoir aspiré**.',
      ],
      note: 'La pensionnaire a des poils et ne laisse pas de soie ? Il s’agit peut-être d’une larve d’[anthrène](/blog/anthrenes-origine-traitement), que l’on déloge autrement.',
    },
    tarifsIntro: 'À Garges-lès-Gonesse, un traitement contre les mites se calcule sur le nombre de lieux occupés : une cuisine seule, une cuisine et son garage, une penderie et un tapis. Vous recevez le prix avant de fixer la date.',
    garantie: {
      titre: 'Un retour après la fermeture ? La garantie d’un an à Garges-lès-Gonesse',
      paras: [
        'Il arrive qu’un cocon oublié laisse sortir un papillon après le traitement. S’il ne trouve plus de denrée ouverte, il n’a nulle part où installer sa descendance dans le placard. Laissez le piège faire son compte.',
        'En revanche, une larve fraîche ou un trou neuf veut dire qu’une chambre est restée ouverte. Prévenez-nous : durant **douze mois**, nous reprenons la visite et le traitement si besoin, là où les nouveaux signes apparaissent.',
      ],
    },
    pros: {
      titre: 'Professionnels de Garges-lès-Gonesse : quand la réserve sert de chambre aux mites',
      intro: 'Un stock immobile, une pièce chauffée, peu de passage : une arrière-boutique peut réunir tout ce que les mites demandent. Nous visitons en dehors de vos heures d’ouverture.',
      items: [
        { t: 'Restaurants et traiteurs', x: 'Sacs de farine, épices, riz et fruits secs contrôlés, rayonnages aspirés et traités. La maîtrise des nuisibles est prévue par le règlement européen (CE) n° 852/2004.' },
        { t: 'Épiceries', x: 'On commence par la référence la plus lente à se vendre, celle qui séjourne le plus longtemps sur l’étagère, puis on élargit.' },
        { t: 'Écoles et cantines', x: 'La commune compte **41 établissements scolaires** d’après Wikipédia. Réserves de goûter, coins lecture à tapis de laine : tout se visite en l’absence des enfants.' },
        { t: 'Bailleurs et gardiens', x: 'Un logement repris entre deux locataires est le bon moment pour vérifier les étagères vides ([nos interventions pour les professionnels](/professionnels)).' },
      ],
    },
    prevention: {
      titre: 'Élimination terminée : cinq règles de la maison à Garges-lès-Gonesse',
      items: [
        { t: 'Pas de table ouverte', x: 'Un aliment sec va en bocal dès son ouverture, croquettes et graines comprises.' },
        { t: 'Pas de chambre oubliée', x: 'Chaque placard a droit à son inspection, y compris celui d’en haut que l’on atteint avec un tabouret.' },
        { t: 'Pas de linge sale en pension', x: 'Un lainage porté se lave avant l’été, même s’il paraît propre : la transpiration suffit à attirer.' },
        { t: 'Pas de tapis immobile', x: 'On le soulève, on le tourne, on aspire l’envers. Ce dérangement régulier compte plus que la force de l’aspirateur.' },
        { t: 'Pas d’objet sans contrôle', x: 'Un coussin, un manteau ou un tapis donné se nettoie avant de rejoindre les vôtres.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Garges-lès-Gonesse (95140) : la réception reste ouverte',
      paras: [
        'Un repas de fête à préparer et des larves dans la semoule, une épicerie dont le rayon se met à voler, un costume de mariage troué : dites-nous que c’est une **urgence**. Nous répondons 7 jours sur 7, sans surcoût.',
        'Le numéro est le **07 68 07 72 19**, WhatsApp fonctionne aussi. Un **exterminateur de mites** vous guide pour les premières précautions, confirme le prix du traitement et organise le trajet depuis Saint-Maurice.',
      ],
    },
    mairieNote: 'La **mairie** s’occupe des massifs et des espaces publics, pas des mites d’un appartement. À Garges, parlez-en à votre **bailleur** si vous êtes locataire, au **syndic** pour une partie commune. Un logement insalubre peut, lui, être signalé au service communal d’hygiène.',
  },
}

export default fiche
