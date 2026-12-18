import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à L’Haÿ-les-Roses (refonte du 19/12/2026). Faits sur la ville : dossier
// maquettes/outils/derat-blocs/dossiers/l-hay-les-roses.txt et infos.py ; faits sur la souris : lib/refonte-souris-commun.ts.
const GEO = geo('94038', 'L’Haÿ-les-Roses')
const WIKI = wiki('L’Haÿ-les-Roses', 'relief, Bièvre, quartiers, logement, transports, énergie, roseraie, patrimoine')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Une moitié de ville dans la vallée de la Bièvre, l’autre sur le plateau de Longboyau ; des immeubles pour sept logements sur dix, des maisons jumelées et des maisons de maître pour le reste ; une roseraie célèbre et quarante hectares d’espaces verts : à L’Haÿ-les-Roses, la souris domestique trouve à se loger partout. Nous localisons son nid, la piégeons sur ses trajets et condamnons ses passages de 6 mm.',
  societe: {
    titre: 'Société de dératisation à L’Haÿ-les-Roses (94240) : une sous-préfecture entre vallée et plateau, des souris sur les deux niveaux',
    paras: [
      '**31 188 habitants** vivent à L’Haÿ-les-Roses, sur **3,90 km²**, ce qui donne **8 006 habitants au km²** d’après l’Insee. Sous-préfecture depuis 1972, la commune occupe l’extrémité ouest du Val-de-Marne, au contact des Hauts-de-Seine, et s’étage pour moitié dans la **vallée de la Bièvre**, pour moitié sur le **plateau de Longboyau** (Wikipédia). Son nom, adopté en 1914, rend hommage à sa **roseraie**. La souris, elle, s’intéresse surtout à ses caves, à ses gaines et à ses cuisines.',
      'Que réclame une souris domestique ? Peu de chose : une fissure de **6 mm** pour passer, une poignée de papier, de laine minérale ou de tissu effiloché pour bâtir son nid, et des aliments qui lui fournissent toute l’eau nécessaire, au point qu’elle peut ignorer les points d’eau (université de Californie). Elle vit cantonnée dans un périmètre d’à peu près **9 mètres**. D’où la méthode de notre **société de dératisation** : une souris croisée dans l’entrée a son refuge tout près, et le traitement vise d’abord ce refuge, pas la pièce où elle s’est montrée.',
      'L’équipe part de **Saint-Maurice** ; ses techniciens, tous **Certibiocide**, couvrent L’Haÿ-les-Roses chaque jour, tard le soir et le week-end compris. Si les crottes sont grosses ou qu’un trou s’ouvre au pied d’une haie, le rat est plus probable : consultez la [dératisation à L’Haÿ-les-Roses](/deratisation/l-hay-les-roses). Des piqûres en série sur les jambes renvoient aux [puces à L’Haÿ-les-Roses](/puces/l-hay-les-roses), les petits insectes plats de l’évier aux [cafards à L’Haÿ-les-Roses](/cafards/l-hay-les-roses). Quant aux logements encombrés à l’extrême, ils passent parfois par un [nettoyage Diogène à L’Haÿ-les-Roses](/nettoyage-diogene/l-hay-les-roses) avant tout piégeage.',
    ],
  },
  chiffres: [
    { valeur: '71,7 %', texte: 'des logements de L’Haÿ-les-Roses étaient des appartements en 2021 (Wikipédia). Sous-sols, gaines et colonnes montantes : dans un immeuble, chaque logement communique avec ses voisins par des chemins que la souris connaît.', source: WIKI },
    { valeur: '8 006 hab/km²', texte: 'Densité calculée par l’Insee pour la commune. Des logements serrés partagent murs et réseaux : un rongeur installé chez l’un rend vite visite à l’autre.', source: GEO },
    { valeur: '9 m', texte: 'environ : au-delà, une souris quitte rarement son nid, d’après l’université de Californie. Celle qui passe sous votre canapé loge donc dans la même pièce ou derrière la cloison.', source: UC_IPM_SOURIS },
    { valeur: '3 à 6 mm', texte: 'Longueur d’une crotte de souris, et chaque animal en dépose 50 à 75 sur vingt-quatre heures (université du Nebraska) : une poignée de nuits suffit à tapisser un fond de tiroir.', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Souris à L’Haÿ-les-Roses : de la Roseraie au moulin de la Bièvre, cinq secteurs à connaître',
    intro: 'Wikipédia recense six quartiers, du **Petit-Robinson** aux **Blondeaux**, en passant par le **Centre**, la **Vallée-aux-Renards**, **Lallier-Bicêtre** et le **Jardin Parisien**. Le dératiseur, lui, raisonne en cinq décors, chacun avec ses cachettes et ses portes d’entrée : la **Roseraie**, la **Bièvre et son moulin**, la ville administrative autour de l’**hôtel de ville**, les **quartiers d’immeubles**, enfin les **maisons et squares**.',
    zones: [
      {
        nom: 'La Roseraie du Val-de-Marne et son parc départemental',
        texte: 'Créée par un rhodologue à la fin du XIXe siècle, la **roseraie** a donné son nom à la ville en 1914 ; elle forme aujourd’hui le cœur du **parc départemental de la Roseraie**, avec sa collection de dimension internationale et son **pavillon normand** (Wikipédia). La souris peut y glaner des graines aux beaux jours, mais elle cherche ensuite des murs chauffés. Pour les maisons et immeubles qui donnent sur un grand espace vert, le traitement préventif vise les grilles, les seuils et les soupiraux.',
        photo: photoVille('l-hay-les-roses', 'roseraie-du-val-de-marne.jpg', 'Le dôme de la Roseraie du Val-de-Marne à L’Haÿ-les-Roses', 'Le **dôme de la Roseraie du Val-de-Marne** : autour des massifs, graines et paillage nourrissent la souris dehors, mais c’est un bâtiment chauffé qu’elle recherche pour son nid.', 'C. Potez-Delpuech', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Dome_roseraie.jpg'),
      },
      {
        nom: 'La Bièvre rouverte et le moulin',
        texte: 'La **Bièvre** a disparu sous terre par étapes, dès 1910 vers Cachan, puis au début des années 1950 côté Fresnes ; en 2016, un tronçon a refait surface au **parc La Fontaine**, le long de l’**avenue Flouquet** (Wikipédia). Plus loin, dans le **parc de la Bièvre**, un dallage dessine l’ancien bief qui faisait tourner le **moulin**, restauré pour les associations. Rivière et canalisations enterrées attirent surtout le rat ; la souris, capable de vivre sans boire, se fixe plutôt dans les bâtiments d’à côté. Notre premier travail consiste donc à identifier le rongeur avant tout traitement ([dératisation à L’Haÿ-les-Roses](/deratisation/l-hay-les-roses)).',
        photo: photoVille('l-hay-les-roses', 'moulin-bievre.jpg', 'Le moulin de la Bièvre à L’Haÿ-les-Roses', 'Le **moulin de la Bièvre**, aujourd’hui salle associative : dans un bâtiment ancien qui reçoit du public, une cuisine ou une réserve peut abriter une souris.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Moulin_Bi%C3%A8vre_-_L%27Ha%C3%BF-les-Roses_(FR94)_-_2022-05-29_-_1.jpg'),
      },
      {
        nom: 'Autour de l’hôtel de ville : bureaux, salles et services publics',
        texte: 'Chef-lieu d’arrondissement depuis 1972, L’Haÿ-les-Roses abrite des services administratifs, un auditorium, des salles d’activités, un cinéma d’une seule salle, **La Tournelle**, et plusieurs complexes sportifs (Wikipédia). Ces bâtiments ont en commun des faux plafonds, des gaines techniques, des offices et des locaux d’archives où personne ne passe le soir. Une souris peut y vivre plusieurs semaines sans être vue, jusqu’au câble rongé ou au carton souillé. Le traitement d’un bâtiment public se fait hors des heures d’ouverture, avec des postes verrouillés et un compte rendu remis au gestionnaire.',
        photo: photoVille('l-hay-les-roses', 'hotel-de-ville.jpg', 'L’hôtel de ville de L’Haÿ-les-Roses', 'L’**hôtel de ville** de L’Haÿ-les-Roses : dans les bâtiments administratifs, faux plafonds et locaux d’archives sont les cachettes que nous inspectons en premier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_-_L%27Ha%C3%BF-les-Roses_(FR94)_-_2022-05-20_-_1.jpg'),
      },
      {
        nom: 'Les quartiers d’immeubles : Jardin Parisien, Vallée-aux-Renards, Lallier',
        texte: 'Avec **71,7 %** d’appartements et au moins un quart de logements sociaux, conformément à la loi SRU, la ville compte en 2024 cinq secteurs classés quartiers prioritaires : **Les Sorbiers-Lallier**, **Lebon-Hochart-Mermoz** avec les Lozaits Sud, la **Vallée-aux-Renards**, et deux secteurs des **Jardins Parisiens**, dont celui du stade (Wikipédia). Dans ces ensembles, la souris passe de la cave au local à ordures, puis remonte par les gaines jusqu’aux cuisines. Le traitement d’un seul appartement ne règle pas une colonie installée au sous-sol : le sous-sol se traite à l’initiative du bailleur ou du syndic, en parallèle de notre intervention chez vous.',
        photo: photoVille('l-hay-les-roses', 'residence-du-coteau.jpg', 'Façades de brique d’une résidence d’habitat collectif à L’Haÿ-les-Roses', 'Les façades de brique de la **résidence du Coteau** : dans un immeuble collectif, la souris voyage par les caves et les gaines bien plus que par l’escalier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:R%C3%A9sidence_Coteau_-_L%27Ha%C3%BF-les-Roses_(FR94)_-_2022-05-19_-_1.jpg'),
      },
      {
        nom: 'Maisons jumelées, maisons de maître et squares',
        texte: 'Le premier village a grandi le long de la **rue des Tournelles**, doyenne des rues de la commune, que borde encore un immeuble de rapport ; du château de la Tournelle ne reste qu’un **pigeonnier** (Wikipédia). Les maisons représentent **25,6 %** des logements : jumelée ouvrière avenue du **Général-Leclerc**, maison de maître de l’**avenue Larroumès**, pavillons des quartiers résidentiels. Une maison jumelée partage un mur, parfois un comble, avec sa voisine : la souris passe de l’une à l’autre sans sortir. Les squares, eux, n’abritent pas son nid mais lui offrent un appoint de nourriture. Pour une maison, le devis du traitement suit une visite complète, sous-sol et grenier compris.',
        photo: photoVille('l-hay-les-roses', 'square-de-la-liberte.jpg', 'Un if massif, des graminées et de jeunes arbres au square de la Liberté à L’Haÿ-les-Roses', 'Le **square de la Liberté** et son if massif : un square offre à la souris des graines et des miettes, mais son nid reste dans les maisons et immeubles.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Libert%C3%A9_-_L%27Ha%C3%BF-les-Roses_(FR94)_-_2026-10-24_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'La souris à L’Haÿ-les-Roses : l’identifier, elle et trois de ses traces',
    intro: 'Nocturne pour l’essentiel, la souris a deux pics d’activité, le crépuscule et la fin de nuit, note l’université du Nebraska. À L’Haÿ-les-Roses, on la devine donc à ce qu’elle laisse derrière elle, dans un placard d’immeuble du Jardin Parisien comme dans le cellier d’une maison jumelée. Confrontez vos indices à ces quatre photos, ou envoyez-nous un cliché sur WhatsApp.',
    items: [
      {
        nom: 'La souris domestique (Mus musculus)',
        texte: 'Corps et queue réunis, **13 à 18 cm**, la queue à elle seule faisant **7,5 à 10 cm** , et un poids compris entre **11 et 30 g** (université de Californie, Wikipédia). Ajoutez un bond d’environ **25 cm** et une fente de **6 mm** lui suffisent (université du Nebraska). Si votre visiteur vous paraît trop grand, comparez avec notre fiche [rat ou souris : faire la différence](/blog/rat-ou-souris-comment-reconnaitre).',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique** : à L’Haÿ-les-Roses, elle se faufile le soir aussi bien sous un meuble d’appartement que dans le garage d’un pavillon.' },
      },
      {
        nom: 'Les crottes, le signe le plus sûr',
        texte: 'Bâtonnets sombres de **3 à 6 mm**, déposés au rythme de **50 à 75** en vingt-quatre heures d’après l’université du Nebraska, et toujours aux mêmes endroits : pied de cloison, tiroir à couverts, dessus du four. Prudence au ménage : la **leptospirose** compte la souris parmi ses réservoirs (Santé publique France), tout comme la **salmonellose** et la **chorioméningite lymphocytaire** selon l’université de Californie. La FAQ détaille le nettoyage.',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** près de pièces de monnaie : une pièce à côté des vôtres sur la photo, et nous confirmons l’espèce sans nous déplacer.' },
      },
      {
        nom: 'Le placard entamé et le nid voisin',
        texte: 'Sachet de pâtes percé d’un petit trou rond, céréales éparpillées, éclats de carton, **odeur musquée** qui persiste : la souris se ravitaille. Son nid, boule de fibres arrachées au papier, à l’isolant ou à un vêtement, se cache tout près : derrière un tiroir, dans un coffrage, au fond d’un carton de cave ([crottes de rat ou de souris](/blog/crottes-de-rat-ou-de-souris-reconnaitre)).',
        photo: { ...PH_PLACARD, legende: 'Un **placard souillé de crottes**, le long du mur : dans une cuisine de L’Haÿ-les-Roses, c’est la première zone que nous éclairons, avant le dessous du réfrigérateur.' },
      },
      {
        nom: 'Les fentes qu’elle emprunte',
        texte: 'Six millimètres font une entrée : interstice le long d’une conduite, fourreau de câble, bas de porte de cave, grille de ventilation basse, lézarde dans une maçonnerie ancienne. L’université du Nebraska conseille de les condamner avec du **mortier**, un **grillage à maille de 6 mm**, du **cuivre en treillis** ou de l’**inox en fibre** ([comment entrent les souris](/blog/souris-par-ou-entrent-elles)).',
        photo: { ...PH_FENTE, legende: 'Une **souris dans une fente** entre mur et pierre : sur une maison ancienne de L’Haÿ-les-Roses, chaque joint creusé du soubassement mérite un contrôle.' },
      },
    ],
  },
  local: {
    titre: 'L’Haÿ-les-Roses côté souris : coteau, transports, logements vacants et chaleur souterraine',
    paras: [
      'Entre le fond de vallée et le plateau, la ville monte et descend. Quand une maison s’adosse à une pente, elle a parfois un sous-sol semi-enterré ou un garage en contrebas. L’hiver y est froid, dans un climat que Météo-France qualifie d’océanique altéré, et la longévité d’une souris passe de moins d’une année en plein air à deux ou trois années sous un toit (Wikipédia) : ces volumes enterrés, tièdes et peu visités, lui conviennent. Le traitement d’une maison sur la pente commence donc par le niveau le plus bas.',
      'La commune est desservie par la ligne **14** du métro, à la station **L’Haÿ-les-Roses**, par la ligne **T7** du tramway à **Domaine Chérioux**, à 50 mètres de la limite communale, et par huit lignes de bus, auxquelles s’ajoute un bus de nuit en limite de ville (Wikipédia). À l’ouest passe l’ancienne nationale 20, devenue **D920** ; à l’est, l’**A6**, par ses deux branches. Ces flux nourrissent commerces, restauration rapide et poubelles de rue. Un commerçant y gagne à sortir ses déchets chaque soir.',
      'Les chiffres du logement complètent le portrait : **91,7 %** de résidences principales, **6,9 %** de logements vacants, **25,6 %** de maisons en 2021 (Wikipédia). Un appartement vide, que personne n’ouvre pendant des mois, fait un abri rêvé : la souris s’y installe, puis visite les logements contigus par les gaines. Si les traces reviennent malgré un traitement, demandez au gestionnaire de vérifier les logements inoccupés de votre cage d’escalier.',
      'Sous la ville circule aussi de la chaleur : depuis 1985, un réseau puise l’eau chaude du Dogger, un aquifère profond, pour trois communes, L’Haÿ-les-Roses, Villejuif et Chevilly-Larue ; Wikipédia le présente comme le plus vaste réseau de chaleur géothermique d’Europe en 2015. Des bâtiments chauffés tout l’hiver offrent à la souris une tiédeur constante dans les locaux techniques et les sous-sols, d’où l’intérêt d’en contrôler les accès.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à L’Haÿ-les-Roses (94240) : quatre étapes, du message au rebouchage',
    etapes: [
      { t: 'Le premier contact', x: 'Photographiez une crotte à côté d’une pièce, un paquet grignoté ou la souris, puis envoyez le tout par WhatsApp, ou appelez le **07 68 07 72 19**. Le rongeur confirmé, vous recevez le prix du traitement, **dès 120 € TTC** en appartement ; maison, local commercial, bâtiment public ou parties communes : devis gratuit ([grille tarifaire](/tarifs/deratisation)).' },
      { t: 'La recherche du nid', x: 'Sur place, le technicien suit les crottes jusqu’au refuge : socles et dessous des meubles de cuisine, coffrages, plinthes, placard de chaudière, faux plafond, puis cave ou garage. Il consigne chaque ouverture de 6 mm ou plus, colonne d’immeuble comme soupirail de maison.' },
      { t: 'Le dispositif de capture', x: 'Des pièges mécaniques ou connectés, toujours par deux, jamais séparés de plus de **3 mètres** (université de Californie), de la glu en plaques le long des plinthes, et des **postes d’appâtage** sous clé dont le biocide professionnel met plusieurs jours à agir. Pour un foyer avec animaux ou un jardin potager, le [piège multicapture Ekomille](/services/deratisation-ecologique) travaille sans raticide.' },
      { t: 'La fermeture des accès', x: 'Après les captures, chaque passage est condamné au mortier, au cuivre, à l’inox ou au grillage fin. Une visite de contrôle s’assure que les traces ont disparu ; un second passage est organisé si besoin. Vous repartez avec une attestation (bailleur, syndic, contrôle sanitaire) et un traitement garanti **un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à L’Haÿ-les-Roses (94240) : cinq situations courantes dans la ville',
    cas: [
      { t: 'La cuisine d’un appartement au Jardin Parisien', x: 'Crottes dans le tiroir à couverts, grattements derrière le coffrage de l’évier : la souris arrive du sous-sol par la colonne d’eau. Nous traitons le logement, calfeutrons les traversées de canalisations et vous aidons à alerter le bailleur pour que caves et local à ordures soient traités.' },
      { t: 'La maison jumelée', x: 'Une souris chez vous, des bruits chez le voisin : le mur mitoyen, le comble commun ou le vide sous plancher font le lien. Nous traitons votre maison, repérons les passages communs et conseillons une intervention coordonnée avec la maison accolée.' },
      { t: 'La maison sur la pente, avec sous-sol', x: 'Souris au garage semi-enterré, puis dans la cuisine à l’étage : elle est entrée par une grille de ventilation ou sous la porte du garage. Pièges au sous-sol et en cuisine, grilles doublées d’un treillis de 6 mm, seuil ajusté.' },
      { t: 'Le commerce de bouche près du métro', x: 'Toute entreprise alimentaire doit, d’après le règlement (CE) 852/2004, disposer de procédures contre les nuisibles. Boulangerie, épicerie ou restaurant : postes numérotés, relevés consignés dans un registre, attestation remise, et visites calées avant l’ouverture.' },
      { t: 'Le bâtiment public ou l’association', x: 'Câbles grignotés dans un faux plafond, crottes dans une réserve de salle : un câble dénudé par des dents peut mettre le feu, prévient l’université de Californie. Nous intervenons quand le bâtiment est fermé, piégeons au-dessus des dalles et dans les réserves, puis refermons goulottes et passages de gaines.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à L’Haÿ-les-Roses : bailleur, syndic, propriétaire, qui doit payer ?',
    paras: [
      'Locataire, vous avez la loi pour vous : le 6 juillet 1989, le législateur a imposé au bailleur (article 6) de louer un bien sans infestation d’espèces nuisibles ni de parasites, et service-public.fr fait de l’absence d’animaux nuisibles une condition de la décence. Souris présentes dès l’emménagement : courrier au propriétaire, photos datées, demande d’intervention professionnelle.',
      'Ici, avec sept logements sur dix en appartement, le dossier passe en général par un gestionnaire. Caves, gaines, parkings, local à ordures : tout cela appartient aux parties communes, dont la dératisation se décide chez le syndic ou le bailleur ; la facture rejoint ensuite les charges que le bailleur peut récupérer (service-public.fr). Signalez par écrit dès les premières traces.',
      'Dans une maison individuelle, la décision appartient au propriétaire. Un commerçant ou le responsable d’un lieu recevant du public doit, lui, pouvoir justifier ses mesures. Notre attestation précise les pièces traitées, les accès fermés et les dates de passage. Pour aller plus loin : [qui paie en cas de nuisibles, en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel prix pour se débarrasser des souris dans un appartement à L’Haÿ-les-Roses ?', a: 'Un appartement se traite **dès 120 € TTC**. Pour une maison à sous-sol, une boutique, une salle associative ou des parties communes, nous chiffrons gratuitement, sur photo ou sur place, et le prix est connu d’avance ([nos tarifs](/tarifs/deratisation)).' },
    { q: 'Intervenez-vous en urgence le soir ou le dimanche à L’Haÿ-les-Roses ?', a: 'Oui : nous travaillons tous les jours, y compris en soirée et le week-end. Nourrisson à la maison, contrôle d’hygiène imminent dans un commerce, câble rongé près du compteur : expliquez la situation au téléphone ou sur WhatsApp, nous revenons vers vous avec un horaire et un tarif.' },
    { q: 'J’habite un immeuble de la Vallée-aux-Renards : d’où viennent mes souris ?', a: 'Rarement de votre seul appartement : en habitat collectif, elles vivent dans les caves et le local à ordures, puis montent par les gaines. Adressez un courrier au bailleur ou au syndic, avec des photos, et demandez un traitement des parties communes en même temps que celui de votre logement.' },
    { q: 'Ma maison jumelée a une souris, et mon voisin aussi : faut-il traiter les deux ?', a: 'C’est préférable : deux maisons accolées partagent un mur, parfois un comble ou un vide sous plancher, et la souris circule de l’une à l’autre. Traiter une seule maison laisse un refuge intact juste derrière la cloison. Nous pouvons intervenir chez les deux voisins le même jour.' },
    { q: 'Je vis près de la Bièvre, côté avenue Flouquet : la rivière attire-t-elle les souris ?', a: 'Pas directement : la souris domestique peut se passer de boire (université de Californie). Elle recherche un bâtiment tiède, garni de provisions et de recoins. Le long de l’eau et dans les canalisations, c’est le rat qu’on rencontre, traité sur la page [dératisation à L’Haÿ-les-Roses](/deratisation/l-hay-les-roses).' },
    { q: 'Mon pavillon donne sur le parc de la Roseraie : comment éviter que les souris entrent ?', a: 'En surveillant le bas de la maison : grilles d’aération, soupiraux, seuil du garage, passages de tuyaux, tout ce qui dépasse 6 mm. Gardez graines, terreau et croquettes dans des bacs fermés, le composteur loin des murs, et ne laissez pas de gamelle dehors la nuit.' },
    { q: 'J’ai une maison sur le coteau avec un sous-sol : par où les souris passent-elles ?', a: 'Par le niveau le plus bas : grille de ventilation du sous-sol, porte de garage mal ajustée, fourreau qui traverse le mur enterré, fissure de soubassement. Nous inspectons d’abord ce niveau, puis la cuisine et les combles, et refermons au mortier ou au treillis métallique.' },
    { q: 'Une maison de maître ancienne, avec cave, est-elle plus difficile à traiter ?', a: 'Elle demande plus de temps : caves profondes, conduits anciens, joints de pierre usés. Une visite complète précède la pose du dispositif, et le prix se fixe sur devis à son issue.' },
    { q: 'Les souris peuvent-elles venir d’un logement vide dans mon immeuble ?', a: 'Oui. Wikipédia chiffre à **6,9 %** la part de logements vacants en 2021. Un appartement inoccupé laisse la souris en paix ; elle en sort par les gaines pour visiter les voisins. Prévenez le gestionnaire : votre traitement tiendra mieux si le logement vide est inspecté lui aussi.' },
    { q: 'Je tiens une boulangerie près de la station de la ligne 14 : quelles obligations ?', a: 'Vendre du pain, c’est relever du règlement (CE) 852/2004, qui impose un dispositif organisé contre les nuisibles. Concrètement : des postes numérotés, un cahier de relevés tenu à chaque visite, une attestation pour l’inspecteur, et nos passages avant l’ouverture.' },
    { q: 'Notre association occupe une salle municipale : pouvez-vous intervenir sans gêner les activités ?', a: 'Oui, en dehors des horaires d’occupation. Le technicien inspecte la cuisine, les réserves, le faux plafond et les locaux techniques, pose les pièges et les postes verrouillés hors de portée du public, et remet un compte rendu au gestionnaire du bâtiment.' },
    { q: 'Puis-je relâcher une souris capturée vivante dans un square de la ville ?', a: 'Mieux vaut éviter : une souris lâchée à 800 mètres ou moins revient sans peine, selon l’université de Californie, et à 8 006 habitants au km², les logements entourent chaque square. Ne libérez rien tant que les accès de votre logement ne sont pas fermés.' },
    { q: 'Comment nettoyer un tiroir plein de crottes de souris ?', a: 'Videz-le, aérez la pièce une demi-heure, mettez des gants, pulvérisez un mélange d’eau de Javel et d’eau, une dose pour neuf et laissez poser cinq minutes. Essuyez au papier, jetez-le dans un sac fermé, puis lavez le tiroir. Ce sont les consignes du CDC américain ; ni aspirateur ni balai ([la leptospirose en Île-de-France](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Grattements nocturnes dans la cloison de la chambre : que faire ?', a: 'Noter l’heure : la souris est surtout active la nuit et à l’aube, avec jusqu’à quarante sorties par jour (université du Nebraska). Son nid peut se loger dans l’isolant du doublage ; elle en sort par une plinthe décollée ou un passage de tuyau. Nous piégeons à ces sorties ([souris dans les murs et cloisons](/blog/souris-dans-les-murs-cloisons)).' },
    { q: 'Les ultrasons ou la paille de fer suffisent-ils ?', a: 'Non. Pour l’université de Californie, l’intérêt des ultrasons reste très limité ([notre analyse des ultrasons](/blog/ultrasons-anti-rongeurs-efficaces)) ; quant à la paille de fer, la rouille la ronge. Un résultat durable passe par le nid trouvé, le piégeage et des accès bouchés avec un matériau qui tient : cuivre, inox, mortier.' },
    { q: 'Au bout de combien de nuits peut-on se débarrasser des souris ?', a: 'Cela dépend de la population et des entrées. Les premières captures surviennent rapidement ; les appâts, eux, mettent quelques jours à agir (université de Californie). Au contrôle, nous vérifions qu’aucune trace neuve n’est apparue ; un second passage a lieu si besoin, et les accès bouchés ferment la porte aux suivantes.' },
    { q: 'Le dispositif convient-il avec un chat, un chien ou des enfants ?', a: 'Oui, nous l’adaptons à chaque foyer. Les appâts restent dans des postes verrouillés placés hors d’atteinte, les plaques engluées ne vont que dans des recoins inaccessibles. Si vous refusez tout raticide, le [piège multicapture Ekomille](/services/deratisation-ecologique) et les pièges mécaniques prennent le relais.' },
    { q: 'Une souris peut-elle abîmer l’installation électrique ?', a: 'Oui, car selon l’université de Californie, des fils dénudés par ses dents peuvent déclencher un incendie. Au fil de la visite, nous vous signalons chaque câble entamé que nous voyons, au sous-sol, sous les toits ou dans un faux plafond, et vous conseillons de les faire contrôler par un électricien.' },
    { q: 'Travaillez-vous aussi dans les communes autour de L’Haÿ-les-Roses ?', a: 'Oui. La Bièvre arrive de [Fresnes](/souris/fresnes) et repart vers [Cachan](/souris/cachan), deux communes où nous intervenons aussi, et Antony borde la ville à l’ouest, côté Hauts-de-Seine. Nous couvrons l’ensemble du [Val-de-Marne](/souris/val-de-marne).' },
    { q: 'Que couvre votre garantie et comment obtenir un devis ?', a: 'Douze mois de garantie sur les lieux traités : une souris réapparaît, nous revenons chercher l’accès et reprendre le traitement. Devis sans frais par téléphone au **07 68 07 72 19** ou sur photo WhatsApp ; un véhicule banalisé préserve votre discrétion.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI,
    UC_IPM_SOURIS,
    NEBRASKA_G1105,
    CDC_NETTOYAGE,
    SPF_LEPTO,
    WIKI_HOUSE_MOUSE,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Souris à L’Haÿ-les-Roses (94240) : sept points pour agir vite',
      points: [
        '**Dès 120 € TTC** pour un appartement ; maison, commerce, bâtiment public ou parties communes sur devis gratuit ([nos tarifs](/tarifs/deratisation)).',
        '**Une fente de 6 mm** laisse entrer une souris : nous fermons chaque accès après les captures.',
        '**Le nid est voisin** : rarement à plus de 9 mètres de l’endroit où vous voyez l’animal.',
        '**En immeuble**, le sous-sol et le local à ordures sont l’affaire du gestionnaire.',
        '**En maison jumelée**, un traitement coordonné avec le voisin évite les allers-retours.',
        '**Pièges, glu, postes verrouillés**, ou piège multicapture sans raticide.',
        '**Disponibles 7j/7**, techniciens Certibiocide, traitement garanti 1 an.',
      ],
    },
    barometre: 'Chaque donnée chiffrée de cette page (taille, portées, crottes, territoire) s’appuie sur une source publique : université de Californie, université du Nebraska, Santé publique France, Insee, Wikipédia. Le détail de nos méthodes : [notre service souris](/services/souris).',
    interventionNote: 'Une capture réelle, racontée du premier constat au dernier contrôle : [notre intervention parisienne à la plaque engluée](/blog/souris-plaque-engluee-paris-11). Pour surveiller un recoin après notre passage : [où poser un piège à souris](/blog/ou-poser-piege-a-souris).',
    methodes: {
      titre: 'Pièges, glu, postes ou multicapture : nos solutions contre les souris à L’Haÿ-les-Roses',
      intro: 'Une cave d’immeuble, une maison jumelée et une salle municipale réclament chacune un dispositif propre. Ce sont nos cinq outils d’élimination des souris.',
      items: [
        { t: 'Les pièges mécaniques et connectés', x: 'Posés par paires le long des trajets, 3 mètres au plus entre deux paires. Les modèles connectés signalent une capture à distance, pratique dans une cave ou un local fermé.' },
        { t: 'Les plaques engluées', x: 'Collées au sol contre la paroi qu’elle longe, contrôlées à chaque visite et réservées aux endroits inaccessibles aux enfants et aux animaux.' },
        { t: 'Les postes d’appâtage verrouillés', x: 'Boîtiers fermés à clé, contenant un biocide réservé aux professionnels et installés par un technicien **Certibiocide** ; il faut quelques jours à l’appât pour agir, ce qui convient aux sous-sols et aux parkings.' },
        { t: 'Le piège multicapture sans raticide', x: 'Sans aucun produit, le [piège Ekomille](/services/deratisation-ecologique) convient aux crèches, aux jardins partagés et aux maisons avec chat ou chien.' },
        { t: 'La fermeture des accès', x: 'La clé d’un résultat durable : grillage de 6 mm, fibre d’inox, treillis de cuivre ou mortier (université du Nebraska).' },
      ],
    },
    pourquoi: {
      titre: 'Souris à L’Haÿ-les-Roses : six raisons de faire confiance à notre société de dératisation',
      items: [
        { t: 'Le prix avant le déplacement', x: 'Communiqué avant de venir : dès 120 € TTC en appartement ; maisons, commerces et copropriétés chiffrés gratuitement.' },
        { t: 'Un dératiseur méthodique', x: 'Le traitement part du diagnostic : nid, trajets, nourriture et accès.' },
        { t: 'Des techniciens certifiés', x: 'Certibiocide, la certification exigée pour utiliser les biocides professionnels.' },
        { t: 'Des accès refermés', x: 'Chaque ouverture repérée est condamnée après les captures, faute de quoi de nouvelles souris s’installeraient.' },
        { t: 'Une attestation complète', x: 'Pour le bailleur, le syndic ou un contrôle sanitaire, avec les accès trouvés et les pièces traitées.' },
        { t: 'Une équipe proche', x: 'Basée à Saint-Maurice, joignable 7j/7, en urgence comme sur rendez-vous, avec un véhicule banalisé sur demande.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à L’Haÿ-les-Roses : les bons gestes, les erreurs à éviter',
      faire: [
        'Mettre à l’abri pâtes, riz et croquettes : **bocal en verre, boîte en fer**.',
        'Sortir la **poubelle** tous les soirs, couvercle fermé.',
        'Photographier une **crotte** avec une pièce de monnaie à côté.',
        'Noter **où et quand** la souris se montre ou se fait entendre.',
        'Dégager le dessous de l’évier, le placard technique et l’accès à la **cave** ou au sous-sol.',
      ],
      eviter: [
        'Balayer ou aspirer les crottes **à sec**.',
        'Colmater **avant** notre passage : les trous ouverts nous guident.',
        'Disperser des **granulés du commerce** dans les placards.',
        'Laisser la **gamelle** des animaux pleine pour la nuit.',
        'Compter sur un appareil à **ultrasons**.',
      ],
      note: 'Vous louez un gîte ou une chambre d’hôtes ? Lisez [la glu dans un logement de location](/blog/souris-piege-glu-gite-location).',
    },
    tarifsIntro: 'À L’Haÿ-les-Roses, le prix dépend du lieu (appartement, maison jumelée ou avec sous-sol, commerce, bâtiment public, parties communes), du nombre de pièces visitées et des accès à condamner. Comptez dès 120 € TTC pour un appartement ; le reste se chiffre gratuitement.',
    garantie: {
      titre: 'Souris revenue à L’Haÿ-les-Roses ? Ce que prévoit la garantie',
      paras: [
        'Si une souris reparaît, c’est qu’une issue a échappé au colmatage : orifice caché par un meuble encastré, gaine partagée, maison accolée non traitée, logement vide de la cage d’escalier.',
        'Douze mois durant, nous repassons, trouvons l’issue et reprenons le traitement des lieux prévus au devis. Quand l’origine est chez un voisin ou dans les parties communes, notre rapport vous sert de preuve.',
      ],
    },
    pros: {
      titre: 'Commerces, services publics et bailleurs de L’Haÿ-les-Roses : un suivi contre les souris',
      intro: 'Pour un professionnel ou un gestionnaire, une souris signifie marchandises jetées, câbles abîmés, parfois une inspection défavorable. Le suivi s’adapte à chaque lieu.',
      items: [
        { t: 'Commerces de bouche', x: 'Postes numérotés, registre, attestation et passages hors des heures d’ouverture, pour répondre au règlement 852/2004.' },
        { t: 'Bâtiments publics et associatifs', x: 'Faux plafonds, réserves, cuisines et locaux techniques traités quand le bâtiment est fermé.' },
        { t: 'Bailleurs et syndics', x: 'Caves, locaux à ordures et parkings traités ensemble, avec un compte rendu par cage d’escalier.' },
        { t: 'Écoles et crèches', x: 'Visites en l’absence des enfants, appâts sous clé ou piégeage sans raticide.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder votre logement de L’Haÿ-les-Roses sans souris',
      items: [
        { t: 'Les accès', x: 'Vérifiez de temps en temps grilles, seuils et passages de tuyaux, et fermez toute ouverture de 6 mm ou plus.' },
        { t: 'Les provisions', x: 'Boîtes hermétiques, gamelles rangées le soir, pas de sac de graines ouvert au garage.' },
        { t: 'Les déchets', x: 'Sacs fermés et local à ordures propre ; signalez au gestionnaire un conteneur abîmé.' },
        { t: 'Le sous-sol et la cave', x: 'Moins de cartons et de textiles au sol, des étagères et des bacs fermés.' },
        { t: 'La veille', x: 'Un piège laissé derrière le réfrigérateur ou au sous-sol signale tout de suite un retour.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à L’Haÿ-les-Roses (94240) : un exterminateur disponible 7j/7',
      paras: [
        'Un enfant qui voit une souris filer sous son lit, un restaurant qui découvre des crottes la veille d’une inspection, un tableau électrique aux câbles grignotés : pour ces **urgences**, nous bousculons le planning, soirs et week-ends compris.',
        'Joignez-nous au **07 68 07 72 19** ou par photo WhatsApp : vous obtenez rapidement un tarif et un rendez-vous. Le technicien quitte Saint-Maurice avec de quoi piéger, appâter sous clé et colmater ; l’élimination démarre dès son premier passage.',
      ],
    },
    mairieNote: 'À L’Haÿ-les-Roses, le premier interlocuteur pour des souris d’immeuble reste le bailleur ou le syndic. Lorsqu’un terrain délaissé ou un logement voisin insalubre nourrit le problème sans que personne n’agisse, la mairie peut être alertée pour un motif d’hygiène publique.',
  },
}
export default fiche
