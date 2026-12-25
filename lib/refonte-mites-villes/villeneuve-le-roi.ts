// Mites à Villeneuve-le-Roi (25/12/2026). Angle : l’ombre et le silence. Des insectes que l’on n’entend pas et que l’on voit trop tard ; quand et où poser la lampe, dans une ville de pavillons sous le plateau d’Orly.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/villeneuve-le-roi.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94077', 'Villeneuve-le-Roi')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Pas de grattement, pas de bourdonnement, pas une piqûre : une mite ne prévient jamais. À Villeneuve-le-Roi, ville de pavillons entre l’aéroport et la Seine, elle grandit dans le noir d’un placard, d’une malle ou d’un garage. Nous venons avec une lampe, nous trouvons l’endroit et nous le traitons.',
  societe: {
    titre: 'Société de désinsectisation à Villeneuve-le-Roi (94290) : éclairer ce que les mites cachent',
    paras: [
      'Une souris trotte, une guêpe vrombit, une punaise pique. La mite, elle, travaille sans un son. On la découvre par ses conséquences : un tricot percé, une farine qui file, un papillon posé sur le mur un soir d’hiver. À ce moment-là, les larves peuvent manger depuis des semaines. Avant tout traitement, le rôle de notre **société de désinsectisation** est d’aller regarder là où le regard ne va pas de lui-même.',
      'L’ombre n’attire pas les deux espèces de la même manière. La **mite des vêtements** fuit la lumière ; c’est sa règle de vie, et elle se tient dans les plis, sous les tapis, derrière les cintres. La **mite alimentaire** se montre davantage, le soir en cuisine, mais ses larves grandissent à l’intérieur des paquets, à l’abri du carton. Deux obscurités différentes, donc deux façons de chercher.',
      'La commune compte **21 000 habitants** sur **8,44 km²** (Insee) et se distingue de ses voisines par un fort taux de **pavillons**. Qui dit maison dit combles, cave et dépendances, trois lieux que l’on éclaire peu. Nos techniciens **Certibiocide**, basés à **Saint-Maurice**, se déplacent 7j/7. Si votre lampe révèle des bêtes rapides et plates, lisez [cafards à Villeneuve-le-Roi](/cafards/villeneuve-le-roi) ; si elle révèle des mues velues, [anthrènes à Villeneuve-le-Roi](/anthrenes/villeneuve-le-roi).',
    ],
  },
  chiffres: [
    { valeur: '102 hectares', texte: 'la surface du parc de la Faisanderie, loti dès 1898 : des rues entières de maisons, chacune avec ses recoins sombres à contrôler.', source: wiki('Villeneuve-le-Roi', 'pavillons, Haut-Pays, Faisanderie, Seine') },
    { valeur: '21 000', texte: 'habitants à Villeneuve-le-Roi, soit 2 489 par km² : dans une ville de maisons, la recherche commence chez soi, de la cave aux combles.', source: GEO },
    { valeur: '20 °C', texte: 'environ : le seuil de température à partir duquel la mite alimentaire devient papillon. Un placard chauffé l’atteint en janvier comme en juin.', source: WIKI_PLODIA },
    { valeur: '1 mois à 2 ans', texte: 'pour le cycle de la mite des vêtements : une malle fermée peut abriter des larves très longtemps sans que rien ne se voie.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Villeneuve-le-Roi : les coins sombres, du plateau à la Seine',
    intro: 'La ville descend le coteau depuis l’aéroport d’Orly jusqu’au fleuve. À chaque niveau, un type de maison, et dans chaque maison un endroit que l’on n’éclaire jamais. Suivez la lampe.',
    zones: [
      {
        nom: 'Le Haut-Pays, les murs de l’ancien village',
        texte: 'Le **Haut-Pays** garde les maisons du village agricole d’autrefois, avec caves, dépendances et murs de pierre. Quand les ouvertures y sont petites, le jour n’éclaire pas tous les recoins. Dans ce bâti, notre lampe commence par l’**armoire contre le mur**, puis le dessus de la poutre et le bas du placard. Une écharpe tombée derrière un meuble ancien, un chapeau de feutre au clou suffisent à faire vivre des larves. Le grenier vient ensuite, avec ses malles et, parfois, un nid vide sous la toiture.',
        photo: photoVille('villeneuve-le-roi', 'lavoir-haut-pays.jpg', 'Ancien lavoir à toit de tuiles et poteaux de bois à Villeneuve-le-Roi', 'Le **lavoir** du Haut-Pays : dans les vieilles maisons voisines, éclairez l’arrière des armoires avant la penderie.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lavoir_Haut_Pays_-_Villeneuve-le-Roi_(FR94)_-_2022-06-05_-_1.jpg'),
      },
      {
        nom: 'La Faisanderie et ses rues de maisons',
        texte: 'Né d’un grand lotissement de la fin du XIXe siècle, ce secteur aligne des **pavillons avec jardin**. L’endroit obscur, ici, est le **garage** ou l’abri. On peut y entrer pour prendre un outil sans regarder le sac de croquettes roulé dans l’angle ni les graines des mésanges. Quand des papillons bicolores tournent en cuisine et que les placards sont nets, c’est vers cette porte que nous nous dirigeons. Un faisceau rasant sur le haut du sac montre les fils mieux que n’importe quel plafonnier.',
        photo: photoVille('villeneuve-le-roi', 'castel-joli.jpg', 'La villa Castel Joli, en brique et pierre, à Villeneuve-le-Roi', 'La villa **Castel Joli** : dans une maison, le garage et l’abri se contrôlent à la lampe, sac par sac.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Castel_Joli_-_Villeneuve-le-Roi_(FR94)_-_2022-06-05_-_1.jpg'),
      },
      {
        nom: 'Le centre, la place Amédée-Soupault et son kiosque',
        texte: 'Autour du **kiosque Art nouveau**, des immeubles et des boutiques remplacent les jardins. Dans un appartement, la zone d’ombre se réduit à quelques fentes, mais elles comptent : charnières, trous de taquets, espace entre le meuble haut et le plafond. C’est à cet angle que la larve de mite alimentaire vient se transformer. Pour un commerce, la lampe passe sous les rayonnages et au fond de la réserve, une fois le rideau baissé, afin de ne pas gêner la clientèle.',
        photo: photoVille('villeneuve-le-roi', 'kiosque-place-amedee-soupault.jpg', 'Le kiosque Art nouveau de la place Amédée-Soupault à Villeneuve-le-Roi', 'Le **kiosque** de la place Amédée-Soupault : dans les appartements du centre, regardez au-dessus des meubles hauts.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Kiosque_Place_Am%C3%A9d%C3%A9e_Soupault_-_Villeneuve-le-Roi_(FR94)_-_2022-06-05_-_4.jpg'),
      },
      {
        nom: 'Le bas de la ville, les darses et les bords de Seine',
        texte: 'Près du fleuve, des constructions des années **2008 à 2012** côtoient des maisons plus anciennes, et les vieilles **darses** sont redevenues le domaine des oiseaux. Dans un logement récent, l’obscurité se trouve sous les meubles : dessous de lit à tiroirs, fond de dressing, bord de **tapis** coincé sous un canapé. Les larves de la mite des vêtements choisissent ce liseré que personne ne foule. Soulevez-le de quelques centimètres avec une lampe : la soie et les grains colorés ressortent dès que la lumière arrive de côté.',
        photo: photoVille('villeneuve-le-roi', 'darse.jpg', 'Une ancienne darse bordée d’arbres à Villeneuve-le-Roi', 'Une ancienne **darse** : dans les logements proches de la Seine, le bord caché des tapis se vérifie en premier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Darse_Villeneuve_-_Villeneuve-le-Roi_(FR94)_-_2022-06-04_-_1.jpg'),
      },
      {
        nom: 'Le long des voies et près de l’aéroport',
        texte: 'La ligne Paris-Bordeaux et le **RER C** traversent la ville, l’**aéroport** occupe le plateau. Dans ces rues, si vous gardez fenêtres et volets fermés à cause du bruit, une chambre peu occupée reste sombre et tiède des journées entières. Une penderie dans une telle pièce mérite un contrôle particulier, surtout si elle contient des lainages rarement portés. Ouvrir, écarter les cintres, laisser entrer le jour dérange la mite des vêtements ; cela ne remplace pas un traitement si des trous sont déjà là.',
        photo: photoVille('villeneuve-le-roi', 'pavillons-voie-ferree-vue-aerienne.jpg', 'Pavillons de Villeneuve-le-Roi vus du ciel le long des voies ferrées', 'Les **pavillons au bord des voies** : une chambre aux volets clos est un abri calme pour la mite des vêtements.', 'Poudou99', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Vue_a%C3%A9rienne_de_Villeneuve_le_Roi_02.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Identifier les mites à la lampe : quatre rencontres possibles à Villeneuve-le-Roi',
    intro: 'Allumez et observez la réaction. L’une reste sur le mur, l’autre disparaît. Ce simple test, joint à la couleur des ailes, écarte déjà bien des erreurs.',
    items: [
      {
        nom: 'Sur le mur éclairé : la mite alimentaire',
        texte: 'Elle se repose à la vue de tous, sur un carreau ou près d’un spot. Approchez : l’aile est **claire et grisée** dans sa première moitié, **cuivrée** dans la seconde. Cette **pyrale des fruits secs** a grandi dans un aliment sec, sous forme de chenille. Écraser le papillon soulage un instant. Le paquet d’où il sort, lui, continue son activité dans le noir du placard.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** posée en pleine lumière : la moitié cuivrée de l’aile la trahit.' },
      },
      {
        nom: 'Au fond du placard : le papillon mort',
        texte: 'En éclairant derrière les conserves, vous tombez sur un ou plusieurs insectes secs. Relevez leur emplacement, puis orientez le faisceau vers le haut : la larve, **blanchâtre à rosée**, longue de 12 à 14 mm à la fin, a l’habitude de monter pour tisser son **cocon** dans un angle. Entre le corps en bas et le cocon en haut, il y a l’étagère qui vous intéresse.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** au fond d’un placard : éclairez aussi l’angle du plafond, juste au-dessus.' },
      },
      {
        nom: 'Dans le pli qui bouge : la mite des vêtements',
        texte: 'Le faisceau se pose sur un manteau, une tache **dorée** glisse vers la doublure, puis plus rien. Avec ses **7 à 10 mm**, cette mite se fait oublier facilement. L’adulte ne se nourrit pas et ne pique pas. Ce sont les larves, d’un **blanc crème**, qui rongent laine, feutre, fourrure, soie, plumes et cuir, à l’abri du même pli.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : si la tache dorée s’enfuit quand vous éclairez, c’est elle.' },
      },
      {
        nom: 'Sous une lumière de côté : les dégâts',
        texte: 'De face, un lainage paraît intact. Éclairé de biais, il montre ses creux, ses poils coupés, ses **fourreaux de soie** et ses grains couleur de laine. Examinez le col, l’intérieur du revers, la ligne des coutures. Des mues velues, sans un fil de soie, racontent une autre histoire : celle de l’anthrène, qui partage le même garde-manger.',
        photo: { ...PH_DEGATS, legende: 'Des **traces de mites** sur un tissu : une lampe tenue de côté les fait ressortir.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi remarque-t-on les mites si tard dans une maison villeneuvoise ?',
    paras: [
      'D’abord parce que l’on surveille les **mauvais signes**. On attend un bruit, une odeur, une morsure. Rien de tout cela n’arrive. Le premier indice d’une mite alimentaire est un voile à la surface du riz ; celui d’une mite des vêtements, une pellicule soyeuse dans un ourlet. Il faut ouvrir et regarder pour les voir, et l’on ouvre peu ce que l’on croit propre.',
      'Ensuite parce qu’une maison a plus de recoins que d’occupants. On circule entre la cuisine, le salon et les chambres ; on peut passer devant la cave, la soupente et la **malle du palier** sans s’arrêter. L’université du Kentucky cite, parmi les départs d’infestation, l’écharpe ou le chapeau oublié, le vieux tapis en sous-sol et le nid d’oiseau abandonné. Trois objets muets, dans trois lieux sans passage.',
      'Puis parce que le **papillon distrait**. On le chasse, on l’écrase, on croit avoir agi. Or, chez la mite alimentaire, supprimer les adultes ne change rien tant que l’aliment infesté demeure. Une femelle a pu pondre entre 100 et 300 œufs avant de tourner autour de la lampe. L’énergie dépensée à courir après elle serait mieux employée à ouvrir les paquets de l’étagère du dessous.',
      'Enfin parce que l’on se croit à l’abri **hors saison**. Une cuisine chauffée ignore l’hiver : la mite alimentaire s’y reproduit en continu. Et la penderie d’une chambre tiède convient à la mite des vêtements toute l’année, même si les trous n’apparaissent qu’au retour du froid, quand on déplie les pulls. Le silence de l’été n’était pas un bon signe, seulement un silence.',
    ],
  },
  intervention: {
    titre: 'Traitement anti-mites à Villeneuve-le-Roi (94290) : quatre étapes, une lampe à la main',
    etapes: [
      { t: 'Premier éclairage : votre photo', x: 'Vous nous montrez l’insecte, la larve ou le trou, et la pièce concernée. Nous nommons l’espèce et fixons le prix : **120 € TTC au départ** pour une cuisine ou une penderie, devis gratuit pour le traitement d’une maison entière ([les prix contre les mites](/tarifs/mites)).' },
      { t: 'Tour des zones d’ombre', x: 'Dessous d’étagères, arrière de meubles, envers de tapis, soupente, garage, cave : le technicien parcourt la maison dans l’ordre où l’insecte a pu voyager. Il marque les points actifs et laisse les autres en paix.' },
      { t: 'Traitement du foyer', x: 'L’aliment ou le textile infesté est isolé. Les fentes sont **aspirées**, les surfaces qui tolèrent la chaleur reçoivent la **vapeur sèche**, les lainages fragiles sont orientés vers le **froid**. L’insecticide professionnel n’intervient que dans les fissures et derrière les plinthes, si les larves sont trop dispersées.' },
      { t: 'Veille discrète', x: 'Un piège à phéromones reste en place et capte les mâles qui circuleraient encore. Il fait le travail que vos oreilles ne peuvent pas faire : signaler. La **garantie 1 an** permet un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Villeneuve-le-Roi (94290) : cinq découvertes types',
    cas: [
      { t: 'L’armoire que l’on ne déplaçait jamais', x: 'Imaginons une chambre d’amis dans une maison du Haut-Pays. En changeant le papier peint, on tire l’armoire : une étole de laine en lambeaux, de la soie au sol. Nous isolons l’étole, aspirons la plinthe et l’arrière du meuble, puis contrôlons le contenu, cintre après cintre.' },
      { t: 'Les papillons du soir dans la cuisine', x: 'Situation type : deux ou trois mites alimentaires chaque soir, aucune le matin. Les placards ont été vidés sans résultat. La lampe désigne alors le dessus du meuble haut, où des cocons sont alignés dans l’angle, et un sachet de fruits secs glissé derrière la corniche.' },
      { t: 'Le coffre de couvertures au pied du lit', x: 'Supposons un coffre de bois rempli de lainages « pour les invités ». À l’ouverture, une odeur de renfermé et des trous en série. Le coffre est vidé dehors, les pièces récupérables partent au nettoyage ou au froid, le bois est aspiré dans ses rainures et passé à la vapeur si son état le permet.' },
      { t: 'La soupente et son ancien nid', x: 'Dans ce scénario, une chambre sous le toit perd peu à peu la bordure de son tapis. La trappe des combles révèle un nid abandonné et ses plumes. Nous le retirons, aspirons autour, traitons les fentes de la chambre et recommandons d’obturer l’accès une fois les oiseaux partis.' },
      { t: 'L’arrière-boutique d’un commerce du centre', x: 'Cas imaginé : une boulangerie voit un papillon sur la vitrine. En réserve, un sac de farine entamé s’est tissé de fils contre le mur, hors du champ des néons. Les sacs sont examinés, le lot atteint sort, les fentes sont traitées après la fermeture et des pièges surveillent la suite.' },
    ],
  },
  quiPaie: {
    titre: 'Une infestation découverte tard : qui paie le traitement des mites à Villeneuve-le-Roi ?',
    paras: [
      'Dans une ville de pavillons, le cas le plus simple est celui du propriétaire qui habite sa maison : il décide et il règle. En location, l’**occupant** paie en principe le traitement d’une infestation liée à ses provisions ou à ses textiles. La difficulté vient du retard de découverte : comment savoir si l’insecte était là avant ?',
      'Plusieurs éléments aident. Des cocons derrière un meuble de cuisine fourni avec le logement, une soie ancienne sous une moquette posée par le bailleur, des papillons dès les premiers jours : tout cela oriente vers une origine antérieure au bail. Or le propriétaire doit remettre un logement décent et exempt d’infestation (loi du 6 juillet 1989, article 6). Envoyez-lui vos constats par écrit, sans délai.',
      'Dans les résidences du centre et du bas de la ville, la cave, les gaines et les combles collectifs relèvent du **syndic**. Leur désinsectisation peut être récupérée sur les charges des locataires. Notre attestation décrit ce que nous avons observé et où, ce qui évite de discuter sur des impressions. Voir aussi [nuisibles en location : la répartition des frais](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel budget pour traiter des mites dans une maison de Villeneuve-le-Roi ?', a: 'Si une seule pièce est touchée, le prix part de **120 € TTC**, maison ou appartement. Lorsque combles, garage ou plusieurs chambres sont concernés, un devis gratuit est établi d’après vos photos. Consultez les [tarifs du traitement des mites](/tarifs/mites).' },
    { q: 'Entend-on les mites grignoter ?', a: 'N’y comptez pas. Si vous percevez un grattement la nuit dans une cloison ou un plafond, pensez plutôt à une [souris](/souris/villeneuve-le-roi). Les mites se repèrent à l’œil : soie, grains, trous, papillons.' },
    { q: 'À quel moment de la journée chercher des mites chez soi ?', a: 'Pour la mite alimentaire, le soir en cuisine, quand les lampes sont allumées. Pour la mite des vêtements, peu importe l’heure : il faut créer la surprise en écartant les cintres ou en soulevant un tapis dans une pièce sombre, lampe déjà en main.' },
    { q: 'Ma maison du Haut-Pays a une cave en pierre : puis-je y garder des tapis ?', a: 'Mieux vaut éviter la laine. L’obscurité et l’absence de passage conviennent aux larves, et l’université du Kentucky cite le vieux tapis de cave parmi les sources d’infestation. S’il n’y a pas d’autre place, nettoyez-le, emballez-le hermétiquement et déroulez-le de temps à autre.' },
    { q: 'Je nourris les oiseaux de mon jardin à la Faisanderie : est-ce la cause des papillons ?', a: 'Les graines peuvent héberger la mite alimentaire. Éclairez le haut du sac : voile, amas, chenilles claires. Si c’est le cas, il part fermé à l’extérieur. Le suivant se conserve dans un bidon étanche, loin de la cuisine.' },
    { q: 'Le bruit des avions ou des trains fait-il fuir les mites ?', a: 'Aucune de nos sources ne va dans ce sens. Ce qui dérange la mite des vêtements, c’est la lumière et le mouvement au contact des textiles : cintres écartés, tapis retourné, vêtement porté. Une penderie que l’on n’ouvre pas reste calme pour elle, avion ou non.' },
    { q: 'Nous partons plusieurs semaines : que faire avant de fermer la maison ?', a: 'Videz les denrées ouvertes ou placez-les en bocaux, sortez les graines et les croquettes entamées, rangez les lainages propres en housses closes. Au retour, faites le tour avec une lampe avant de remettre des provisions dans les placards.' },
    { q: 'Intervenez-vous dans les immeubles récents proches de la Seine ?', a: 'Oui, et le traitement est le même que dans les maisons. Le neuf ne protège pas d’un tapis ou d’un paquet déjà infesté. Nous contrôlons le dressing, les tiroirs sous le lit, le dessous du canapé et les meubles hauts de la cuisine.' },
    { q: 'Quelle lampe utiliser pour repérer les traces ?', a: 'Celle d’un téléphone convient. Tenez-la au ras de la surface plutôt que de face : la soie brille légèrement et les creux de la laine projettent une ombre. Prenez la photo dans cette position, elle sera bien plus lisible.' },
    { q: 'Laisser la lumière allumée dans la penderie éloigne-t-il les mites ?', a: 'L’adulte évitera l’endroit éclairé et se glissera dans un pli. Les larves, elles, sont déjà dans l’épaisseur du tissu. La lumière sert à les trouver, pas à les éliminer : il faut nettoyer les textiles et confier les fentes à un traitement professionnel.' },
    { q: 'J’ai vu une seule mite : dois-je m’inquiéter ?', a: 'Regardez avant de vous inquiéter. En cuisine, ouvrez les produits secs situés sous l’endroit où elle volait. En chambre, inspectez les cols et le dessous du tapis. Rien de suspect et aucun autre papillon : restez attentif. Un seul fil de soie dans un paquet : agissez.' },
    { q: 'Combien de temps des larves peuvent-elles survivre dans une malle ?', a: 'Le cycle de la mite des vêtements s’étale d’un mois à deux ans, tant qu’elle a de quoi manger. Une malle de lainages fermée depuis longtemps n’est donc pas forcément saine. Ouvrez-la dehors, au-dessus d’un drap clair, et vérifiez chaque pièce.' },
    { q: 'Comment désinfester un manteau que je ne peux pas laver ?', a: 'Le **nettoyage à sec** est la première option. L’autre est le froid : sac étanche, entre −18 et −20 °C, au moins deux semaines. Ne vaporisez pas d’insecticide sur le vêtement, l’université du Kentucky le déconseille.' },
    { q: 'Un produit sec placé au réfrigérateur est-il protégé ?', a: 'Nous ne comptons pas dessus. Pour un petit sachet de graines, la référence est le congélateur : quatre jours à −18 °C. Pour le reste, un récipient à joint et une consommation régulière sont plus sûrs.' },
    { q: 'La mite alimentaire peut-elle manger mes pulls ?', a: 'Non. Ses larves vivent de grains, de farine, de fruits secs, de chocolat ou de croquettes. Si des lainages sont troués et que des papillons volent en cuisine, vous avez peut-être deux infestations distinctes. Voyez [comment différencier les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference).' },
    { q: 'Les anciennes boules blanches trouvées dans l’armoire sont-elles autorisées ?', a: 'Si elles contiennent du paradichlorobenzène, non : cet usage biocide est interdit dans l’Union européenne depuis 2008. Laissez-les de côté et signalez-les à votre technicien. Leur odeur dans un meuble ne prouve d’ailleurs pas qu’il soit exempt de larves.' },
    { q: 'Des boutons apparaissent la nuit : les mites sont-elles responsables ?', a: 'Non, ni l’une ni l’autre ne pique. Cherchez du côté des [punaises de lit](/punaises-de-lit/villeneuve-le-roi), en éclairant les coutures du matelas. La mite des vêtements peut en revanche déclencher une allergie chez certaines personnes, à évoquer avec un médecin.' },
    { q: 'Que se passe-t-il si un papillon réapparaît après le traitement ?', a: 'Notez la date et regardez le piège. Un individu isolé peut sortir d’un cocon formé avant l’intervention. Si d’autres suivent ou si une larve est visible, prévenez-nous : la garantie d’un an prévoit une nouvelle visite si besoin.' },
    { q: 'Traitez-vous les mites à Orly, Ablon-sur-Seine et dans les autres villes voisines ?', a: 'Oui : [Orly](/mites/orly), [Ablon-sur-Seine](/mites/ablon-sur-seine), [Villeneuve-Saint-Georges](/mites/villeneuve-saint-georges), [Athis-Mons](/mites/athis-mons) et [Vigneux-sur-Seine](/mites/vigneux-sur-seine). La présentation du [service contre les mites](/services/mites) vaut pour toute l’Île-de-France.' },
    { q: 'Que dire quand j’appelle pour des mites à Villeneuve-le-Roi ?', a: 'Dites ce que vous avez vu, où, et dans quelle lumière : au plafond le soir, sous un tapis, dans une malle. Signalez cave, garage et combles. Au **07 68 07 72 19**, par téléphone ou WhatsApp, un **exterminateur** en déduit la zone à fouiller et vous donne un prix.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Villeneuve-le-Roi', 'pavillons, Haut-Pays, Faisanderie, kiosque, Seine, darses'),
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
      titre: 'Mites à Villeneuve-le-Roi (94290) : 7 repères pour y voir clair',
      points: [
        '**Aucun bruit, aucune piqûre** : seuls vos yeux peuvent donner l’alerte.',
        '**Cuisine** : ailes grises et cuivrées, larves dans les produits secs.',
        '**Penderie** : petit papillon doré, larves dans la laine, les plumes ou le cuir.',
        '**Où éclairer** : dessous de tapis, dessus de meubles, garage, malles, combles.',
        '**Tarif** : dès 120 € TTC pour une pièce, devis gratuit sinon ([prix mites](/tarifs/mites)).',
        '**Traitement** : aspiration, vapeur, froid, insecticide dans les fissures seulement.',
        '**Disponibilité** : 7j/7, **urgence** sans supplément, garantie 1 an.',
      ],
    },
    barometre: 'Températures, tailles, durées : nous n’avançons que des données publiées, dont les liens figurent en fin de page. Pour approfondir le sujet des textiles, ouvrez [mites des vêtements : les comprendre et les traiter](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Vous avez éclairé, vu quelque chose, et vous ne savez pas quoi ? La page [identifier un nuisible](/identifier-nuisible) rassemble des portraits nets des insectes de la maison.',
    methodes: {
      titre: 'Atteindre les larves dans le noir : l’élimination des mites, technique par technique',
      intro: 'Une larve cachée ne vient pas au produit : c’est au traitement d’aller à elle. Voici comment chaque technique y parvient, et jusqu’où.',
      items: [
        { t: 'La buse fine de l’aspirateur', x: 'Elle entre dans la rainure, sous la plinthe, au creux de la charnière. Cocons, soie, œufs et poussières de laine partent ensemble dans un sac que l’on ferme et que l’on évacue.' },
        { t: 'La vapeur sèche en profondeur', x: 'La chaleur gagne l’épaisseur du tapis ou la fente du bois, là où un chiffon reste en surface. Nous vérifions au préalable que la matière la tolère.' },
        { t: 'Le froid, à travers les plis', x: 'Un lainage emballé et congelé longuement refroidit jusqu’au cœur. C’est la voie des pièces que l’on n’ose ni laver ni chauffer.' },
        { t: 'L’insecticide au fond des fissures', x: 'Le technicien Certibiocide le réserve aux points inaccessibles autrement. Rien n’est déposé sur une étagère à vivres, un vêtement ou un matelas.' },
        { t: 'Le piège, sentinelle silencieuse', x: 'Il attire les mâles d’une espèce précise et en retient une partie. Il ne met pas fin à l’infestation, mais il veille quand vous ne regardez pas.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Villeneuve-le-Roi : ce qui se voit et ce qui se vérifie',
      items: [
        { t: 'Un traitement précédé d’une vraie inspection', x: 'Du sous-sol à la soupente si nécessaire. Un pavillon ne se résume pas à la pièce où l’on a vu le papillon.' },
        { t: 'Un prix clair avant de venir', x: 'Il est calculé sur vos photos. Soir, samedi ou dimanche, vous ne payez pas davantage.' },
        { t: 'Des preuves montrées', x: 'Cocon, larve, soie : le technicien vous fait voir ce qu’il a trouvé, à la lampe, avant de commencer.' },
        { t: 'Une méthode choisie, non imposée', x: 'La vapeur quand elle suffit, le froid pour la laine fine, l’insecticide en appoint. Vous savez pourquoi.' },
        { t: 'Une certification', x: 'Nos techniciens sont titulaires du **Certibiocide**, exigé pour utiliser des produits professionnels.' },
        { t: 'Une présence discrète', x: 'Véhicule sans marquage sur simple demande. Dans une rue de maisons, tout le monde voit qui se gare.' },
      ],
    },
    attente: {
      titre: 'En attendant la visite à Villeneuve-le-Roi : regarder, noter, isoler',
      faire: [
        'Passer une **lampe rasante** sous les étagères et au bord des tapis.',
        'Photographier **larves, fils et trous** sans les toucher.',
        'Mettre l’objet ou l’aliment en cause dans un **sac noué**.',
        'Laisser les **portes de penderie** ouvertes, volets relevés.',
        'Dresser la liste des lieux **jamais éclairés** : malle, soupente, abri.',
      ],
      eviter: [
        'Se contenter d’**écraser les papillons**.',
        'Diffuser un **insecticide fumigène** dans une pièce encombrée.',
        'Ranger un pull troué **avec les autres** pour s’en occuper plus tard.',
        'Traverser la maison avec un **tapis infesté** non emballé.',
        'Boucher un accès de toiture si un **nid est occupé**.',
      ],
      note: 'Votre lampe a surpris une larve couverte de poils ? Il s’agit d’un autre mangeur de laine : notre article sur [l’anthrène, son origine et son traitement](/blog/anthrenes-origine-traitement) lui est consacré.',
    },
    tarifsIntro: 'À Villeneuve-le-Roi, une maison ne coûte pas forcément plus cher à traiter qu’un appartement : le prix suit le nombre de pièces réellement touchées par les mites. Décrivez-nous les lieux et l’insecte, nous vous donnons un chiffre avant toute visite.',
    garantie: {
      titre: 'Si les mites reviennent dans l’année : la garantie à Villeneuve-le-Roi',
      paras: [
        'Après un traitement, le calme peut inquiéter autant qu’il rassure. Comment être certain que rien ne se prépare dans l’ombre ? En gardant trois repères : le piège, l’angle du plafond ou le bord du tapis, et une denrée ou un lainage témoin. Un coup de lampe régulier sur ces trois points suffit à savoir où l’on en est.',
        'Si l’un d’eux s’anime, prévenez-nous. Durant **un an**, nous reprenons la recherche et traitons à nouveau si besoin. Gardez de votre côté les bonnes barrières : bocaux fermés, textiles lavés avant stockage, malles rouvertes de temps en temps. Une mite retrouvée tôt n’a pas eu le temps de faire de dégâts sérieux.',
      ],
    },
    pros: {
      titre: 'Commerces, résidences, ateliers de Villeneuve-le-Roi : débusquer les mites avant le client',
      intro: 'Une mite qui se pose sur une vitrine ou une table dressée fait mauvaise impression, et son foyer peut se trouver en coulisse, dans la réserve. Nous l’y cherchons, sur devis, avec un compte rendu. Nos autres services : [page professionnels](/professionnels).',
      items: [
        { t: 'Boulangeries et restaurants', x: 'Sacs de farine contre un mur, épices en hauteur, graines à pain : tout est vérifié, puis les fentes sont traitées après fermeture. La maîtrise des nuisibles découle du règlement (CE) n° 852/2004.' },
        { t: 'Supermarchés et épiceries', x: 'Rayons secs, alimentation animale, réserve : contrôle des références à risque, retrait des lots atteints avec vos équipes, pièges de surveillance.' },
        { t: 'Résidences pour seniors et hébergements', x: 'Tapis, fauteuils, couvertures de laine : inspection pièce par pièce, traitement par vapeur sèche là où la matière l’accepte.' },
        { t: 'Syndics et agences', x: 'Caves, combles et logements vides : un passage entre deux occupants, avec attestation, évite que l’infestation se découvre six mois plus tard.' },
      ],
    },
    prevention: {
      titre: 'Se débarrasser des mites durablement : cinq façons de leur ôter l’obscurité',
      items: [
        { t: 'Un placard clairsemé', x: 'Moins de paquets, plus de verre : on aperçoit le fond et les intrus. Les denrées restent fermées par un vrai joint.' },
        { t: 'Des cintres espacés', x: 'L’air et la lumière circulent, les plis se défont. Écartez les vêtements chaque fois que vous changez les draps.' },
        { t: 'Une malle datée', x: 'Collez une étiquette avec le jour de la dernière ouverture. Au-delà d’une saison, on rouvre, on déplie, on referme.' },
        { t: 'Des lainages rangés propres', x: 'La transpiration guide la mite des vêtements. Lavage, nettoyage à sec, puis housse scellée : l’ordre a son importance.' },
        { t: 'Des combles visités', x: 'Une fois par an, montez avec une lampe. Un nid vide, une couverture oubliée, un vieux fauteuil se repèrent en quelques minutes.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Villeneuve-le-Roi (94290) : la nuit comme le dimanche',
      paras: [
        'Certaines découvertes ne se remettent pas au lendemain : des larves dans le repas d’un enfant, un manteau de fourrure en train d’être rongé, une réserve de commerce à rouvrir. En cas d’**urgence**, appelez sans vous demander quel jour on est. Le tarif, lui, ne regarde pas le calendrier.',
        'Au **07 68 07 72 19** ou sur WhatsApp, l’**exterminateur** vous guide d’abord à distance : où éclairer, quoi enfermer, quoi laisser en place. Puis viennent le prix et le rendez-vous à Villeneuve-le-Roi.',
      ],
    },
    mairieNote: 'La **mairie de Villeneuve-le-Roi** n’a pas à traiter les mites d’une maison ou d’un appartement : c’est l’affaire de l’occupant, du **propriétaire** ou du **syndic**. Un signalement au service d’hygiène reste possible si un bâtiment abandonné ou un logement insalubre entretient des insectes dans le voisinage.',
  },
}

export default fiche
