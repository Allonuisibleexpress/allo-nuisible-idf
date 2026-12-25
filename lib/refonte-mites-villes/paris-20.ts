// Mites à Paris 20e (25/12/2026). Angle : les mites qui reviennent (pourquoi un premier tri échoue), et la mémoire du feutre, du cuir et de la fourrure.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/paris-20.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('75120', 'Paris 20e Arrondissement')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Vous avez jeté la farine, lavé les étagères, acheté des pièges, et les mites sont revenues. À Paris 20e, nous reprenons l’affaire là où elle a échoué : le cocon oublié dans un angle, le tapis que personne n’a retourné, le paquet passé entre les mailles du tri. Puis nous traitons ce foyer-là.',
  societe: {
    titre: 'Paris 20e (75020) : une société de désinsectisation pour les mites qui reviennent',
    paras: [
      'Une infestation de mites qui recommence n’est pas de la malchance. C’est un **foyer manqué**. Le premier ménage a supprimé ce qui se voyait, et ce qui ne se voyait pas a continué : une chrysalide derrière une charnière, une larve dans l’envers d’un tapis. De Belleville à Charonne, notre travail consiste à reprendre le raisonnement depuis le début, sans refaire inutilement ce que vous avez déjà bien fait.',
      'L’erreur de départ tient parfois au nom. On soigne la penderie alors que le papillon vient de la cuisine, ou l’inverse. La **mite alimentaire** se nourrit de denrées sèches, la **mite des vêtements** de laine, de soie, de plumes, de fourrure, de feutre et de cuir. Et quand les trous viennent d’un petit coléoptère, la réponse se trouve sur notre page [anthrènes à Paris 20e](/anthrenes/paris-20).',
      'Notre **société de désinsectisation** est installée à **Saint-Maurice**, à l’est de Paris. Les techniciens, titulaires du **Certibiocide**, se déplacent tous les jours, soirées, week-ends et jours fériés au tarif habituel. Au premier échange, racontez-nous vos essais précédents : ils nous font gagner une étape.',
    ],
  },
  chiffres: [
    { valeur: '30 à 300 jours', texte: 'pour le cycle d’une mite alimentaire : de quoi croire l’affaire réglée, puis revoir un papillon des mois plus tard.', source: WIKI_EN_PLODIA },
    { valeur: '1,3 cm', texte: 'environ, la longueur maximale d’une larve de mite des vêtements, blanc crème et cachée sous sa soie.', source: UKY_609 },
    { valeur: '185 140', texte: 'habitants dans le 20e, près de 31 000 au km², entre immeubles anciens, grandes résidences et maisons de village.', source: GEO },
    { valeur: '2008', texte: 'l’année depuis laquelle le paradichlorobenzène des vieilles boules antimites est interdit comme biocide dans l’Union européenne.', source: WIKI_PDB },
  ],
  quartiers: {
    titre: 'Belleville, Ménilmontant, Charonne : où se cache le foyer de mites que l’on a manqué ?',
    intro: 'Le premier tri s’arrête en général à la pièce où l’on a vu l’insecte. Voici, secteur par secteur, l’endroit que nous ajoutons à la liste.',
    zones: [
      {
        nom: 'Rue de Belleville : le dernier sachet du placard',
        texte: 'Restaurants, épiceries et marchés se suivent sur les pentes de la **rue de Belleville**. On y trouve de quoi garnir une cuisine de graines, de farines et d’épices en une matinée. Lors d’un tri, les gros paquets partent, les petits restent : un cumin de deux ans, un fond de sésame, une tisane. Nous ouvrons aussi ceux-là, un par un, devant vous.',
        photo: photoVille('paris-20', 'rue-de-belleville.jpg', 'La rue de Belleville, ses commerces et ses immeubles', 'La **rue de Belleville** et ses commerces : après un tri, un petit sachet d’épices oublié peut suffire à faire revenir les mites.', 'Aleksandr Zykov', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Rue_de_Belleville_June_2010.jpg'),
      },
      {
        nom: 'Ménilmontant et les Cascades : le plancher et la plinthe',
        texte: 'Dans les hauteurs de **Ménilmontant**, la **rue des Cascades** et ses voisines gardent des façades anciennes et des murs couverts de lierre. À l’intérieur d’un vieil immeuble, un plancher disjoint retient des fibres de laine que l’aspirateur survole. Quand une penderie a été nettoyée sans résultat, le traitement descend d’un niveau, au ras du sol.',
        photo: photoVille('paris-20', 'rue-des-cascades.jpg', 'La rue des Cascades à Paris 20e, entre un vieux mur de moellons couvert de lierre et des façades fleuries', 'La **rue des Cascades** : dans un logement ancien, les joints du plancher peuvent abriter des larves de mites des vêtements.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Cascades_-_Paris_XX_(FR75)_-_2024-03-10_-_1.jpg'),
      },
      {
        nom: 'La Campagne à Paris : la maison entière, pas une pièce',
        texte: 'Avec ses **maisons de ville** à un étage et leurs jardinets, la **Campagne à Paris** ressemble à un village. Une maison multiplie les cachettes : entrée, escalier, combles, buanderie, abri. Le foyer qui relance une cuisine peut se trouver dans un seau de graines au jardin, celui qui relance une chambre dans un carton du dernier niveau.',
        photo: photoVille('paris-20', 'campagne-a-paris.jpg', 'Les maisons de ville à un étage, leurs grilles et leurs jardinets dans une rue de la Campagne à Paris', 'La **Campagne à Paris** : dans une maison, on inspecte des combles à l’abri de jardin avant de conclure.', 'GFreihalter', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Paris_20e_La_Campagne_%C3%A0_Paris_289.jpg'),
      },
      {
        nom: 'Charonne et l’ancien village : la malle de famille',
        texte: 'Autour de **Saint-Germain-de-Charonne**, l’ancien village conserve des maisons basses, des jardins et des escaliers. Si vous y gardez des affaires de famille, un chapeau de feutre, un col de fourrure, une paire de gants en cuir, regardez-les avant toute autre chose. Ce sont des matières complètes pour une larve, et l’on ose rarement les déballer pendant un ménage.',
        photo: photoVille('paris-20', 'saint-germain-de-charonne.jpg', 'L’église Saint-Germain-de-Charonne et son escalier', 'L’église **Saint-Germain-de-Charonne** : dans une maison ancienne, chapeaux de feutre et cols de fourrure se contrôlent en premier.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Eglise_Saint-Germain_de_Charonne,_Paris_12_March_2016.jpg'),
      },
      {
        nom: 'De Saint-Fargeau au réservoir de Charonne : le voisin ou la gaine',
        texte: 'À **Saint-Fargeau** comme autour du **réservoir de Charonne**, on trouve des résidences et des immeubles plus récents. Si votre cuisine a été vidée, lavée et mise en bocaux, et que des papillons entrent toujours, la reprise vient peut-être d’ailleurs. Un piège de contrôle placé près de la porte, un autre près de la fenêtre, et l’on sait dans quelle direction regarder.',
        photo: photoVille('paris-20', 'reservoir-charonne.jpg', 'La pelouse qui couvre le réservoir de Charonne, une tour et des immeubles blancs à Paris', 'Le **réservoir de Charonne** entouré d’immeubles : en résidence, une reprise de mites peut venir d’un autre logement.', 'Ralf.treinen', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Paris_reservoir_de_charonne1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Paris 20e : avez-vous combattu le bon insecte ?',
    intro: 'Avant de recommencer, comparez. Un traitement qui échoue deux fois vise peut-être la mauvaise espèce. Ces quatre portraits servent à repartir du bon pied.',
    items: [
      {
        nom: 'Vous l’avez vue en cuisine : la mite alimentaire',
        texte: 'Regardez l’aile fermée. Si le haut est **clair** et le bas **bronze**, c’est la pyrale des fruits secs. Sa présence répétée au même endroit indique un cocon voisin, plus qu’un paquet nouveau. L’œuf éclôt en deux semaines au plus, mais la suite dépend de la chaleur : d’où ces retours espacés, qui déroutent.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** revient au même endroit ? Un cocon caché à proximité en est la première explication.' },
      },
      {
        nom: 'Vous l’avez trouvée morte : bon signe ou non ?',
        texte: 'Un adulte mort après un ménage rassure, à tort. Il a pu **pondre avant**. Notez l’étagère et la date, puis cherchez du neuf : toile fraîche, grains collés, larve **claire ou rosée**. Sans aucun de ces signes pendant plusieurs semaines, l’affaire s’éteint. Avec un seul d’entre eux, elle continue.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** ne prouve pas la fin de l’infestation : cherchez une toile fraîche autour.' },
      },
      {
        nom: 'Vous l’avez à peine aperçue : la mite des vêtements',
        texte: 'Une étincelle **jaune paille** au fond du placard, puis plus rien. Tineola craint le jour et ne mange pas à l’âge adulte. Son absence n’est donc pas une preuve : les larves, elles, peuvent rester des mois sous un revers. Le piège posé dans la cuisine ne vous apprendra rien sur elle.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** se laisse rarement voir : l’absence de papillon ne garantit pas une penderie saine.' },
      },
      {
        nom: 'Vous n’avez que le trou : lisez ses bords',
        texte: 'Bord irrégulier, fibre rasée, **soie** et petits grains : une larve de mite est passée. Mues brunes et velues : une larve d’anthrène. Trou net sans aucun débris : un accroc. Comparez aussi avec vos photos d’avant le ménage, si vous en avez. Un trou ancien ne prouve pas un échec, un trou nouveau si.',
        photo: { ...PH_DEGATS, legende: 'Un **tissu de laine percé** : les grains sombres et les fibres rongées désignent une larve de mite.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi les mites reviennent : quatre explications pour un logement du 20e',
    paras: [
      '**On a jeté l’aliment et gardé le cocon.** C’est la première cause que nous vérifions en cuisine. La larve rassasiée quitte la farine et part se transformer en hauteur, dans une rainure ou à la rencontre du mur et du plafond. Le placard est vide, propre, et un papillon peut encore en sortir des semaines plus tard. Il ne vient pas forcément d’un nouveau paquet : il pouvait déjà être là, à l’abri de l’éponge.',
      '**On a traité une pièce et oublié l’objet.** Pour la laine, l’erreur est de se fier à la penderie. Le foyer peut être un tapis, un fauteuil, un chapeau. Le 20e a d’ailleurs une histoire avec ces matières : on y travaillait autrefois le cuir de la chaussure à Belleville, le poil de lapin et la chapellerie à Charonne. Un vieux feutre ou une peau gardés en souvenir de cette époque méritent un examen soigneux.',
      '**On a compté sur un accessoire.** Une plaque collante capture des mâles, une boule parfumée rassure, un aérosol tue ce qui vole. Aucun n’atteint l’œuf dans la semoule ni la larve sous sa soie. Pire, l’odeur ou le piège bien rempli donnent l’impression d’agir. Pendant ce temps, l’insecte poursuit son cycle, et l’on perd les semaines où il aurait été simple à arrêter.',
      '**On a agi seul, dans un immeuble.** Près de 31 000 habitants se partagent chaque kilomètre carré du 20e. Une cuisine parfaitement assainie peut recevoir la visite d’un papillon venu d’à côté. Ce n’est pas l’hypothèse à retenir d’emblée, mais elle devient crédible quand toutes les autres ont été écartées. Notre compte rendu précise alors ce qui a été vérifié, et ce qui ne dépend plus de vous.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Paris 20e (75020) : reprendre le dossier en quatre temps',
    etapes: [
      { t: 'Relire ce qui a été tenté', x: 'Ce que vous avez jeté, lavé, posé, et à quelle date. Une photo de l’insecte et du lieu complète le tableau. Sur cette base, nous annonçons un prix : **120 € TTC au départ pour une pièce**, devis gratuit pour une maison, plusieurs pièces ou un commerce ([barème mites](/tarifs/mites)).' },
      { t: 'Chercher l’angle mort', x: 'Nous inspectons d’abord les endroits que vous n’avez pas touchés : dos des meubles, perçages, plafonnier, dessous de tapis, objets de famille, abri. La lampe rasante fait ressortir les fils de soie. Quand le foyer apparaît, le reste de l’histoire s’explique.' },
      { t: 'Traiter une bonne fois ce foyer', x: '**Aspiration** patiente, **vapeur sèche** sur les supports qui la tolèrent, **froid** pour les feutres, les fourrures et les lainages fins. Un **insecticide** professionnel n’intervient qu’en complément, dans une fente ou derrière une plinthe, sans jamais toucher un aliment, un vêtement ou un matelas.' },
      { t: 'Prouver que c’est terminé', x: 'Des **pièges à phéromones** relevés à date fixe, des photos de référence, une attestation : vous disposez d’éléments, pas d’une impression. La **garantie 1 an** couvre une éventuelle reprise dans les pièces traitées, avec un passage supplémentaire si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Paris 20e (75020) : cinq reprises types, cinq causes',
    cas: [
      { t: 'La reprise après un grand tri de cuisine', x: 'Situation type : placards vidés, étagères vinaigrées, bocaux neufs, et un papillon un mois plus tard. Le coupable est à chercher dans le bâti du meuble, là où l’éponge ne va pas. Nous déposons les tablettes, aspirons les perçages et traitons les fentes, sans vous faire racheter toute votre épicerie.' },
      { t: 'La reprise après un pressing coûteux', x: 'Imaginons dix pièces nettoyées à sec, remises dans une armoire qui n’a pas été traitée. Les larves restées sous le tapis de la chambre retrouvent leur table servie. L’ordre correct est inverse : d’abord la pièce, puis les vêtements, qui ne reviennent qu’une fois l’armoire assainie.' },
      { t: 'La reprise après un déménagement', x: 'Le logement change, les cartons suivent. Dans ce scénario, l’infestation est arrivée avec un paquet de riz ou une couverture emballés à la hâte. Nous partirions du plan de rangement : quels cartons ouverts, lesquels encore fermés, et où. Ceux qui restent clos sont examinés avant d’être vidés.' },
      { t: 'La reprise après une pose de pièges', x: 'La plaque est couverte de papillons, donc elle « fonctionne ». Pourtant, il en arrive toujours. Dans un tel cas, nous cherchons les femelles et leurs pontes, que la phéromone n’attire pas, à partir du point où les captures sont les plus fortes. Le piège devient une boussole.' },
      { t: 'La reprise dans une petite salle de restaurant', x: 'Cas imaginé : la réserve est propre, mais des épis et des fleurs séchées décorent la salle. Des larves y vivraient sans être dérangées. Il suffirait d’y penser pour les retirer, traiter les moulures et consigner l’opération dans le dossier d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Deuxième infestation de mites dans le 20e : qui règle, l’occupant ou le propriétaire ?',
    paras: [
      'Une reprise ne change pas la règle de base. Si la source se trouve dans **vos denrées ou vos textiles**, le traitement vous revient, que l’on en soit au premier ou au troisième épisode.',
      'Elle peut en revanche révéler une cause **extérieure à votre usage**. Une infestation antérieure au bail, dans une cuisine fournie avec le logement, renvoie à l’article 6 de la loi du 6 juillet 1989 : le bailleur doit un logement exempt d’espèces nuisibles et de parasites. Conservez vos échanges, vos photos et les dates de chaque retour, car leur succession est éclairante.',
      'Quand la reprise vient des **parties communes** ou d’un autre lot, c’est au syndic d’agir, et la désinsectisation des communs compte parmi les charges récupérables sur les locataires. Le compte rendu que nous remettons distingue ce qui est établi de ce qui est probable. Notre dossier [location, copropriété et nuisibles](/blog/nuisibles-location-copropriete-qui-paie) vous aide à formuler la demande.',
    ],
  },
  faq: [
    { q: 'Pourquoi mes mites reviennent-elles alors que j’ai tout jeté ?', a: 'Parce que les cocons ne sont pas dans la nourriture. Ils se fixent dans une rainure, derrière une charnière ou au plafond. Vider le placard supprime les larves en train de manger, pas celles qui se transforment. Il faut aspirer et traiter le meuble.' },
    { q: 'Au bout de combien de temps peut-on dire que les mites ont disparu ?', a: 'Pour la mite alimentaire, comptez au moins un cycle complet sans capture ni larve, soit une cinquantaine de jours en moyenne. Pour la mite des vêtements, dont le cycle peut durer deux ans, gardez une surveillance sur l’année.' },
    { q: 'Combien coûte un traitement anti-mites dans le 20e après une reprise ?', a: 'Le même prix que pour un premier passage : **120 € TTC pour une pièce** au départ, devis gratuit pour davantage ([tarif détaillé](/tarifs/mites)). Si c’est nous qui avons traité, la garantie d’un an s’applique.' },
    { q: 'J’habite une maison de la Campagne à Paris : par où commencez-vous ?', a: 'Par vos deux ou trois dernières trouvailles, puis par les extrêmes : le dernier niveau et l’abri de jardin. Ce sont les lieux que l’on visite le moins. Les pièces à vivre viennent ensuite, dans l’ordre que les indices nous dictent.' },
    { q: 'J’achète des épices et des graines rue de Belleville : lesquelles surveiller ?', a: 'Toutes celles que vous utilisez peu. Épices, thés, légumineuses et graines peuvent accueillir la mite alimentaire. Un petit bocal par produit, et un tri annuel de ce que vous n’avez pas ouvert depuis l’année passée.' },
    { q: 'J’ai gardé un vieux chapeau de feutre d’un parent chapelier : risque-t-il d’être mangé ?', a: 'Oui, le feutre de poil ou de laine nourrit la larve de la mite des vêtements. Examinez l’intérieur de la calotte et le ruban. En cas d’attaque, un séjour au froid en sac étanche traite la pièce sans la déformer par un lavage.' },
    { q: 'Mon appartement donne sur la Petite Ceinture : les mites viennent-elles des talus ?', a: 'La végétation n’est pas leur garde-manger. La mite alimentaire vit de denrées sèches, celle des vêtements de fibres animales. Seul un ancien nid d’oiseau proche d’une ouverture pourrait jouer un rôle. Cherchez d’abord à l’intérieur.' },
    { q: 'Le local de mon association à Ménilmontant stocke des denrées : que prévoir ?', a: 'Des caisses fermées, une rotation claire et un contrôle à chaque arrivage. Nous pouvons inspecter le stock, traiter les fentes et installer des témoins, sur devis. Le règlement européen sur l’hygiène des denrées peut aussi vous concerner ([professionnels et collectivités](/professionnels)).' },
    { q: 'Vaut-il mieux tout congeler plutôt que tout jeter ?', a: 'Pour un petit sachet sain ou douteux, oui : **quatre jours à −18 °C** suffisent selon l’université du Kentucky. Pour un paquet où grouillent des larves, non. Il est souillé de soie et de crottes, et sa place est dans un sac fermé.' },
    { q: 'Le vinaigre sur les étagères élimine-t-il les mites ?', a: 'Il nettoie, il n’élimine pas. Un cocon collé dans un perçage ne s’en trouve pas atteint. Nettoyer reste utile pour retirer les miettes, mais l’aspiration fine et le traitement des fentes font la différence.' },
    { q: 'Pourquoi mon piège attrape-t-il des mites sans que leur nombre baisse ?', a: 'Il attire les **mâles** d’une espèce, et ceux qui lui échappent peuvent encore féconder des femelles. Les captures renseignent sur l’activité et le lieu. Pour faire baisser la population, on détruit l’aliment ou le textile qui nourrit les larves.' },
    { q: 'Faut-il traiter l’armoire ou les vêtements en premier ?', a: 'Les deux, dans le bon ordre. Vêtements isolés en sacs, armoire et sol traités, puis retour des textiles lavés, passés au froid ou nettoyés à sec. Remettre du linge propre dans un meuble infesté annule vos efforts.' },
    { q: 'Les larves de mites peuvent-elles rester vivantes sans nourriture ?', a: 'Une larve mûre n’en a plus besoin : elle tisse et se transforme. C’est ce qui explique les vols dans une cuisine vide. Une larve plus jeune, privée de tout, cherchera un autre aliment, d’où l’importance de fermer toutes les denrées.' },
    { q: 'Peut-on être allergique aux mites des vêtements ?', a: 'Des réactions allergiques sont décrites, liées à l’insecte et à ses débris. Aucune mite ne pique, et aucune maladie transmise n’est connue. Si vous toussez ou si votre peau réagit, consultez un médecin ; de notre côté, nous supprimons la source.' },
    { q: 'Que valent les boules à mites trouvées dans une vieille armoire ?', a: 'Si elles contiennent du paradichlorobenzène, elles sont interdites comme biocide dans l’Union européenne depuis 2008. Ne les réemployez pas, et n’en respirez pas l’odeur dans une chambre. Elles n’ont de toute façon jamais remplacé un traitement.' },
    { q: 'Quels aliments faut-il garder hors de portée des mites alimentaires ?', a: 'Tout ce qui est sec : farine, semoule, riz, pâtes, noix, chocolat, lait en poudre, légumineuses, thé, café, épices, croquettes. Verre ou boîte à joint, y compris pour ce qui est encore dans son emballage d’origine.' },
    { q: 'Mes voisins doivent-ils faire traiter leur logement en même temps ?', a: 'Seulement si des indices le justifient chez eux. Commencez par en parler et par comparer vos photos. Une visite commune est utile quand deux cuisines montrent des larves ; elle ne l’est pas si un seul foyer explique tout.' },
    { q: 'Mites, cafards ou punaises : je ne sais plus ce que je vois, que faire ?', a: 'Envoyez l’image telle quelle, même floue. Ce qui vole le soir est peut-être une mite, ce qui détale est peut-être un [cafard](/cafards/paris-20), ce qui pique la nuit une [punaise de lit](/punaises-de-lit/paris-20). L’identification est gratuite et vous épargne un traitement mal ciblé.' },
    { q: 'Votre équipe se déplace-t-elle dans les communes qui touchent le 20e ?', a: 'Oui : [Montreuil](/mites/montreuil), [Bagnolet](/mites/bagnolet), [Les Lilas](/mites/les-lilas) et [Saint-Mandé](/mites/saint-mande). Les arrondissements voisins aussi : [Paris 11e](/mites/paris-11), [Paris 12e](/mites/paris-12) et [Paris 19e](/mites/paris-19). La liste complète est sur la page [désinsectisation des mites](/services/mites).' },
    { q: 'Que vous dire au téléphone pour une seconde infestation ?', a: 'L’espèce si vous la connaissez, la date du premier épisode, ce que vous avez déjà fait et la pièce où cela recommence. Appelez le **07 68 07 72 19** ou écrivez sur WhatsApp : le devis du traitement est gratuit et sans engagement.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('20e arrondissement de Paris', 'quartiers, histoire du cuir et de la chapellerie, Petite Ceinture, communes limitrophes'),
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
      titre: 'Se débarrasser des mites pour de bon à Paris 20e (75020) : 7 vérités utiles',
      points: [
        '**Une mite qui revient** signale un foyer manqué, pas un logement mal tenu.',
        '**Le cocon n’est pas dans le paquet** : il est dans le meuble ou au plafond.',
        '**Le tapis et le chapeau** comptent autant que la penderie.',
        '**Un piège informe**, il ne guérit pas.',
        '**L’ordre gagnant** : isoler, traiter la pièce, puis y remettre des affaires saines.',
        '**Le prix** : dès 120 € TTC, connu avant notre venue ([page tarifs](/tarifs/mites)).',
        '**En cas d’urgence**, nous répondons 7j/7, et la garantie court sur un an.',
      ],
    },
    barometre: 'Quand un délai ou une taille figure sur cette page, sa source est indiquée en bas. Pour savoir laquelle des deux espèces vous poursuit, commencez par [les différences entre mite alimentaire et mite des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    interventionNote: 'Deux essais, deux échecs ? Vérifiez l’identité de l’insecte avec l’outil [identifier un nuisible](/identifier-nuisible) avant d’en tenter un troisième.',
    methodes: {
      titre: 'Élimination des mites : ce que chaque traitement fait, et ce qu’il ne fera jamais',
      intro: 'Une méthode déçoit lorsqu’on lui demande l’impossible. Nous préférons vous dire d’avance où s’arrête chacune d’elles.',
      items: [
        { t: 'L’aspiration : retire, mais ne suffit pas seule', x: 'Elle enlève cocons, larves et miettes sur tout ce que la buse atteint. Elle ne traverse pas une plinthe. C’est la première action, celle qui rend toutes les autres plus efficaces.' },
        { t: 'La vapeur sèche : tue au contact, sans rémanence', x: 'Œufs et larves ne résistent pas à la chaleur du jet. Juste à côté, elle n’a aucun effet. Elle exige donc un passage méthodique, bande après bande, sur l’étagère comme sur le tapis.' },
        { t: 'Le froid : respecte la matière, demande du temps', x: 'Idéal pour la fourrure, le feutre et la laine fine. Il ne donne rien en une nuit : les textiles restent au moins deux semaines entre −18 et −20 °C, dans un emballage étanche.' },
        { t: 'L’insecticide : atteint les fentes, pas les paquets', x: 'Employé par un titulaire du Certibiocide, il traite des vides que rien d’autre n’atteint. Il ne remplace pas la destruction d’un aliment infesté et ne se pose ni sur une denrée ni sur un textile.' },
        { t: 'Le piège à phéromones : renseigne, ne règle rien', x: 'Il dit où et combien. C’est précieux après un traitement, trompeur avant. Nous le posons comme un compteur, avec un relevé noté à chaque date.' },
      ],
    },
    pourquoi: {
      titre: 'Vos mites sont revenues dans le 20e ? Ce que nous apportons de plus',
      items: [
        { t: 'Une seconde lecture', x: 'Un regard neuf voit ce que l’habitude a rendu invisible : une corbeille, un cadre, un rideau.' },
        { t: 'Aucun reproche', x: 'L’insecte entre dans un paquet fermé ou un manteau prêté. Votre ménage n’est pas en cause, et le traitement n’est pas un jugement.' },
        { t: 'Un diagnostic écrit', x: 'Foyer trouvé, zones saines, points à surveiller : le document vous suit si vous changez d’interlocuteur.' },
        { t: 'Un devis net', x: 'Le prix du traitement est fixé avant le départ de la voiture, banalisée si vous le demandez.' },
        { t: 'Des plages larges', x: 'Tôt, tard, le dimanche, un jour férié : aucune majoration ne s’ajoute.' },
        { t: 'Une garantie sur douze mois', x: 'Notre intérêt rejoint le vôtre : trouver le bon foyer dès cette visite.' },
      ],
    },
    attente: {
      titre: 'Mites de retour à Paris 20e : comment nous aider avant la visite',
      faire: [
        'Retrouver les **dates** du premier épisode et de la reprise.',
        'Laisser le **piège existant** en place, avec ses captures.',
        'Repérer l’**heure et la pièce** où les papillons se montrent.',
        'Mettre sous **sac fermé** ce qui est clairement atteint, sans l’emporter loin.',
        'Sortir la liste des **objets de famille** en laine, feutre, plume ou cuir.',
      ],
      eviter: [
        'Relancer un **grand ménage** la veille : il efface les traces.',
        'Superposer un second **produit** au premier dans le même placard.',
        'Racheter toutes vos **provisions** avant l’assainissement du meuble.',
        'Remettre des vêtements propres dans une **armoire douteuse**.',
        'Jeter un **vieux tapis** sur le trottoir sans l’avoir emballé.',
      ],
      note: 'Et si, depuis le début, ce n’était pas une mite ? Une larve velue qui ne file pas de soie oriente vers [l’anthrène, ses origines et son traitement](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Payer deux fois pour le même insecte est décourageant. C’est pourquoi le devis pour Paris 20e indique les pièces concernées, les supports à traiter et ce que nous attendons de vous, avant que vous ne donniez votre accord.',
    garantie: {
      titre: 'Paris 20e : une garantie d’un an qui prend la récidive au sérieux',
      paras: [
        'Comment distinguer un retardataire d’une reprise ? Le premier est seul, sort d’un cocon ancien et ne laisse rien derrière lui. La seconde s’accompagne de larves, de toiles nouvelles ou de captures en hausse d’un relevé à l’autre. C’est la seconde qui déclenche la garantie.',
        'Dans ce cas, nous revenons sur les pièces traitées, **pendant un an et si besoin**, avec le compte rendu initial en main. Nous vérifions ce qui a changé : un achat, un objet arrivé, un placard laissé ouvert. Votre part tient en deux habitudes, des denrées sous couvercle et des lainages rangés propres. La nôtre est de ne pas refermer le dossier trop tôt.',
      ],
    },
    pros: {
      titre: 'Artisans, restaurants, associations du 20e : en finir avec des mites récurrentes',
      intro: 'Le 20e garde un tissu d’artisans et de petites entreprises. Pour un professionnel, une reprise coûte un stock, une commande ou une note d’hygiène ; nous établissons un plan sur devis.',
      items: [
        { t: 'Chocolatiers, boulangers, traiteurs', x: 'Fruits secs, cacao, farine : trois aliments de choix pour la pyrale. Inspection des réserves, traitement hors production, relevés de pièges joints à votre dossier.' },
        { t: 'Artisans du cuir, du feutre et du textile', x: 'Peaux, coupons, échantillons : on vérifie d’abord les chutes conservées, moins surveillées que la matière en cours. Le local est traité, les pièces vont au froid.' },
        { t: 'Associations et vestiaires solidaires', x: 'Un don de manteaux peut introduire l’insecte. Une zone de tri séparée et un contrôle à l’arrivée protègent le reste du stock.' },
        { t: 'Restaurants et cafés de Belleville', x: 'Réserve, faux plafond, décor végétal séché : la recherche couvre aussi la salle. Compte rendu remis pour tout contrôle d’hygiène.' },
      ],
    },
    prevention: {
      titre: 'Éviter une troisième vague de mites dans le 20e : cinq habitudes durables',
      items: [
        { t: 'Un tri à date fixe', x: 'Une fois par an, chaque placard est vidé, y compris le petit panier d’épices. Ce qui n’a pas servi s’en va.' },
        { t: 'Un journal des captures', x: 'Date et nombre inscrits sur la plaque : une hausse se repère en une minute, avant la première larve.' },
        { t: 'Des souvenirs protégés', x: 'Chapeau, fourrure, gants : propres, en housse étanche, et rouverts de temps à autre pour contrôle.' },
        { t: 'Une quarantaine pour les nouveaux venus', x: 'Un textile d’occasion ou un paquet en vrac attend dans un sac ou un bocal fermé avant de rejoindre le reste.' },
        { t: 'Des plinthes dégagées', x: 'Un meuble écarté de quelques centimètres se nettoie derrière. Là où l’aspirateur passe, la larve ne s’installe pas.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Paris 20e (75020) : stopper la reprise avant qu’elle ne s’étende',
      paras: [
        'Une reprise n’est pas toujours une **urgence**. Elle le devient quand des larves circulent dans plusieurs pièces, quand un commerce doit ouvrir, quand un objet auquel vous tenez est attaqué. Dans ces situations, ne multipliez pas les essais : isolez, photographiez, appelez.',
        'Le **07 68 07 72 19** reste ouvert chaque jour, week-end et jours fériés compris, sans supplément. L’**exterminateur** qui vous répond écoute l’historique, propose un traitement anti-mites chiffré et convient avec vous d’une date.',
      ],
    },
    mairieNote: 'La **mairie du 20e**, comme celle des autres arrondissements, n’envoie pas d’équipe pour des mites dans un domicile. Rapprochez-vous de votre **propriétaire** ou du **syndic** si la reprise vient d’ailleurs que de chez vous. Un bâtiment manifestement insalubre se signale en revanche à la Ville.',
  },
}

export default fiche
