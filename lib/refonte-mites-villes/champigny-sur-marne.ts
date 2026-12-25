// Mites à Champigny-sur-Marne (25/12/2026). Angle : les fausses pistes et les idées reçues qui font durer une infestation.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/champigny-sur-marne.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94017', 'Champigny-sur-Marne')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: '« C’est l’humidité de la Marne », « c’est le voisin du dessus », « c’est parce que c’est sale » : à Champigny-sur-Marne, les mites ont toujours une bonne excuse. En général, ce n’est pas la bonne. Nous vérifions, nous trouvons ce qu’elles mangent vraiment, et nous traitons à cet endroit.',
  societe: {
    titre: 'Se débarrasser des mites à Champigny-sur-Marne (94500), sans se tromper de coupable',
    paras: [
      'Première erreur, la plus répandue : parler de « la » mite. Il y en a deux dans nos maisons. L’**alimentaire** se nourrit de vos réserves sèches, du riz complet au chocolat pâtissier. Celle des **vêtements** se nourrit de fibres animales, du cachemire à la plume d’oreiller. Un papillon dans la chambre peut très bien venir de la cuisine, et l’inverse se voit aussi. Le nom de l’insecte passe donc avant le choix du traitement.',
      'Deuxième erreur, croire que la ville est uniforme. Champigny réunit **78 072 habitants** sur **11,30 km²**, avec **67,8 % d’appartements** et **30,9 % de maisons** (Wikipédia). Au pied d’une tour du Bois-l’Abbé, on enquête à l’horizontale, de porte en porte. Dans un pavillon de Coeuilly, on enquête à la verticale, de la cave au faîtage. Une **société de désinsectisation** qui applique partout la même recette passe à côté d’un logement sur deux.',
      'La troisième consiste à attendre. Nous venons de **Saint-Maurice**, un peu plus bas sur la Marne, sept jours sur sept, avec des techniciens **Certibiocide**. Une photo permet déjà d’écarter les sosies : l’anthrène, qui a sa page [anthrènes à Champigny-sur-Marne](/anthrenes/champigny-sur-marne), et les petits rongeurs, dont les trous dans un sac de riz se reconnaissent sur la page [souris à Champigny-sur-Marne](/souris/champigny-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '78 072', texte: 'Campinois sur 11,30 km², soit 6 907 par km² : des tours, des rues de brique et des jardins, donc des foyers de mites très différents.', source: GEO },
    { valeur: '30,9 %', texte: 'des logements campinois sont des maisons individuelles, avec leurs greniers, garages et abris à passer en revue.', source: wiki('Champigny-sur-Marne', 'habitat et logement, 2018') },
    { valeur: '4 jours', texte: 'à −18 °C pour assainir un petit sac de graines, et non une heure comme on le lit parfois.', source: UKY_612 },
    { valeur: '0 repas', texte: 'pris par la mite des vêtements adulte : elle ne mange pas, et l’écraser n’épargne donc aucun pull.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'Cinq quartiers de Champigny, cinq fausses pistes sur les mites',
    intro: 'La commune est organisée en **huit conseils de quartier**. Dans cinq d’entre eux, voici l’explication que l’on entend, puis celle que nous allons vérifier.',
    zones: [
      {
        nom: '« C’est la rivière » : Polangis, le Tremblay, le Plant',
        texte: 'La Marne n’a jamais donné de mites à personne. En revanche, ses berges ont des oiseaux, et les maisons qui la bordent ont des toits. Un **nid abandonné** garde des plumes, et ces plumes nourrissent les larves de la mite des vêtements. Ajoutez la mangeoire du jardin et son sac de **graines**, et vous avez deux causes possibles, l’une au-dessus de la chambre, l’autre à côté de la cuisine. L’eau n’y est pour rien.',
        photo: photoVille('champigny-sur-marne', 'chemin-de-halage.jpg', 'Des oies sur l’herbe du chemin de halage, au bord de la Marne', 'Le **chemin de halage** : près de la Marne, un nid vide sous le toit ou un sac de graines explique mieux les mites que l’humidité.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Oies_Noires_Chemin_Contre_Halage_-_Champigny-sur-Marne_(FR94)_-_2021-05-05_-_2.jpg'),
      },
      {
        nom: '« C’est l’étage du dessus » : le Bois-l’Abbé et les Mordacs',
        texte: 'Autour de la **tour Rodin**, construite en 1968, accuser l’étage est un réflexe. Il arrive que ce soit vrai, puisqu’une mite alimentaire vole et suit les gaines. Mais dans un appartement, le premier suspect reste un paquet : couscous acheté en grand format, lait en poudre, noix d’un colis de famille. Nous contrôlons d’abord chez vous, puis, si tout est sain, nous aidons à alerter le bailleur.',
        photo: photoVille('champigny-sur-marne', 'tour-rodin-bois-l-abbe.jpg', 'La tour Rodin au milieu des immeubles du Bois-l’Abbé', 'La **tour Rodin**, au Bois-l’Abbé : avant de soupçonner l’étage, on ouvre ses propres paquets.', 'Siciliathisma', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Tour_Rodin.png'),
      },
      {
        nom: '« C’est l’armoire » : Coeuilly et le Village Parisien',
        texte: 'Dans ces rues pavillonnaires, on vide l’armoire, on la frotte, on la remplit, et les trous reviennent. L’armoire est la table, pas la cuisine. Les larves viennent du **grenier**, d’un coffre à couvertures, du dessous d’un tapis d’escalier. Une maison sur plusieurs niveaux se contrôle de haut en bas, en une seule fois, sinon les insectes gardent toujours un étage d’avance.',
        photo: photoVille('champigny-sur-marne', 'rue-des-pavillons-fleuris.jpg', 'Des pavillons alignés dans la rue des Pavillons-Fleuris', 'Une **rue de pavillons** à Champigny : dans une maison à étages, le foyer des mites n’est pas forcément dans l’armoire trouée.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Pavillons_Fleuris_-_Champigny-sur-Marne_(FR94)_-_2021-05-05_-_1.jpg'),
      },
      {
        nom: '« C’est un manque d’hygiène » : le centre et les Coteaux',
        texte: 'Près de l’église **Saint-Saturnin** et de la place du Marché, on cuisine, on achète, on stocke. La mite n’exige aucune saleté : un paquet de farine neuf, bien rangé dans une cuisine briquée, lui convient à merveille. Elle peut y être entrée avant l’achat. Cette idée reçue fait du tort, car par gêne on se tait, et l’on perd des semaines. Nos véhicules peuvent être banalisés si vous le souhaitez.',
        photo: photoVille('champigny-sur-marne', 'eglise-saint-saturnin.jpg', 'L’église Saint-Saturnin dans le vieux Champigny', 'Autour de **Saint-Saturnin**, une cuisine impeccable peut avoir des mites : elles arrivent avec un paquet, pas avec la poussière.', 'Gabriel y Galan', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Champigny-sur-Marne_(94)_%C3%89glise_Saint-Saturnin.jpg'),
      },
      {
        nom: '« C’est fini, je n’en vois plus » : le Plateau',
        texte: 'Une trêve n’est pas une fin. Entre deux générations, les mites sont à l’état d’œuf, de larve ou de cocon, et rien ne vole. Dans les maisons voisines du **parc du Plateau**, où l’on garde du grain pour les poules et des tapis au garage, le silence peut durer des semaines. Nous nous fions à un piège témoin et à l’absence de larves, pas à une soirée calme.',
        photo: photoVille('champigny-sur-marne', 'parc-du-plateau.jpg', 'Allées bordées d’arbres au parc départemental du Plateau', 'Le **parc du Plateau** : quelques soirées sans papillon ne prouvent pas que les mites sont parties.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Plateau_-_Champigny-sur-Marne_(FR94)_-_2021-05-07_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites ou sosies ? Le contrôle d’identité, version Champigny',
    intro: 'Un moucheron, un petit papillon de nuit entré par la fenêtre, un coléoptère : tout ce qui volette n’est pas une mite. Quatre portraits pour vérifier avant de vider les placards.',
    items: [
      {
        nom: 'Vraie mite alimentaire',
        texte: 'Le signe qui ne trompe pas : une aile **en deux couleurs**, claire d’abord, **brun cuivré** ensuite. Un papillon gris uniforme n’est pas une pyrale des fruits secs. Autre vérification, le lieu : elle traîne près des provisions ou au plafond de la cuisine. La femelle place **de 100 à 300 œufs** sur les aliments, et les chenilles s’y mettent à table dès l’éclosion.',
        photo: { ...PH_PYRALE, legende: 'La **vraie mite alimentaire** : sans ces deux couleurs sur l’aile, cherchez un autre insecte.' },
      },
      {
        nom: 'Vieille mite, faux espoir',
        texte: 'On la trouve sèche sur une étagère et l’on se dit que c’est réglé. Pas si vite : un papillon meurt après avoir pondu, c’est dans l’ordre des choses. Regardez les paquets alentour. Des **fils**, des grains en grappe, une chenille **blanchâtre ou rosée** de plus d’un centimètre, et le foyer est bien vivant malgré le cadavre.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** ne clôt pas l’affaire : elle a pu pondre avant.' },
      },
      {
        nom: 'Vraie mite des vêtements',
        texte: 'Elle mesure **moins d’un centimètre**, brille d’un jaune pâle, et refuse la lumière. Un papillon qui tourne autour du lustre du salon n’est donc presque jamais elle. Vous la verrez plutôt marcher en vitesse sur un manteau que l’on décroche. Ses petits mangent la laine, la soie, la plume, le feutre et le cuir, jamais le coton pur.',
        photo: { ...PH_TINEOLA, legende: 'La **vraie mite des vêtements** : dorée, minuscule, et introuvable sous une lampe.' },
      },
      {
        nom: 'Vrai trou de mite',
        texte: 'Un accroc est net, un trou de mite est mordu, avec des abords amincis. Près de lui, des **fourreaux soyeux** et des grains colorés comme le fil. Les larves aiment les plis, le dessous du col et les coutures. Si le trou se trouve sur un jean ou un tee-shirt, innocentez la mite. S’il y a des peaux velues, accusez l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Un **vrai dégât de mites** : la laine est amincie autour du trou et parsemée de petites crottes.' },
      },
    ],
  },
  local: {
    titre: 'Quatre idées reçues qui entretiennent les mites dans les maisons campinoises',
    paras: [
      '**« Il suffit de tuer les papillons. »** L’idée est séduisante, et fausse. L’université du Kentucky est formelle : tant que l’aliment atteint reste dans la maison, l’infestation continue. Un papillon écrasé, c’est un adulte de moins et des centaines d’œufs de reste. À Champigny comme ailleurs, la tapette rassure, elle ne résout rien. La recherche du sac, du tapis ou du nid, elle, change la donne.',
      '**« Je range tout au froid, au garage. »** Un garage de pavillon n’est pas un congélateur. Pour un textile, il faut tenir au moins **deux semaines entre −18 et −20 °C**, ce qu’aucun hiver local n’offre. Vos plaids et vos sacs de croquettes y gagnent surtout de l’oubli. Le jour où la porte de communication reste ouverte, la maison hérite de ce qui a grandi derrière.',
      '**« Les mites partent quand on aère. »** Aérer est une bonne habitude, mais une larve ne s’envole pas. Celle de la cuisine s’enferme dans son **cocon**, à l’angle du plafond. Celle de la penderie s’abrite dans un tube de soie. Ni l’une ni l’autre ne sent le courant d’air. Courants d’air et traitement sont deux choses distinctes : une fenêtre ouverte peut même faire entrer un papillon du voisinage, surtout en ville dense.',
      '**« Une maison de famille a toujours eu des mites. »** Ce n’est pas une fatalité, c’est un foyer ancien que personne n’a cherché. Dans un pavillon transmis d’une génération à l’autre, il se cache dans un feutre de chapeau, un tapis cloué, un matelas de laine au grenier. L’inventaire prend du temps, une fois. Ensuite, un entretien simple et un traitement bien mené suffisent à casser la tradition.',
    ],
  },
  intervention: {
    titre: 'Notre traitement contre les mites à Champigny-sur-Marne (94500) : vérifier, puis agir',
    etapes: [
      { t: 'Vérifier l’insecte', x: 'Votre photo est examinée par un technicien. Si ce n’est pas une mite, nous vous le disons et l’échange s’arrête là. Si c’en est une, vous recevez un prix : **120 € TTC au départ** pour une pièce, un devis gratuit dans les autres cas ([consulter les tarifs](/tarifs/mites)).' },
      { t: 'Vérifier les pistes, l’une après l’autre', x: 'Sur place, nous reprenons vos hypothèses et nous les testons : placard, étage, grenier, garage. Une piste écartée l’est avec une raison. Celle qui reste est ouverte, éclairée, fouillée jusqu’au paquet ou au tissu atteint.' },
      { t: 'Traiter ce qui a été prouvé', x: 'Nous retirons le foyer, puis nous assainissons : **aspiration** poussée, **vapeur sèche** sur bois et tapis, **froid** pour la soie ou la fourrure. Un **insecticide professionnel** s’ajoute dans les interstices si les larves s’y sont dispersées. Vos repas et votre garde-robe restent hors de portée du produit.' },
      { t: 'Vérifier le résultat', x: 'Des **pièges à phéromones** disent si des mâles circulent toujours. Vous nous envoyez une photo des plaques, nous l’interprétons avec vous. La garantie dure **un an**, et un passage supplémentaire a lieu si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Champigny-sur-Marne (94500) : cinq erreurs types, corrigées',
    cas: [
      { t: 'On a traité la cuisine, le foyer était au garage', x: 'Situation type d’un pavillon : trois grands ménages, toujours des papillons. Le sac de graines des mésanges n’avait pas été soupçonné. Il est évacué, le garage aspiré et traité dans ses fentes, la cuisine remise en service.' },
      { t: 'On a jeté le tapis, les trous ont continué', x: 'Le tapis était sain, le coupable était une étole roulée derrière un tiroir. Imaginons la chambre concernée : nous inspectons chaque lainage, nous isolons les pièces rongées et nous traitons l’armoire vide. Un avis avant la benne aurait sauvé le tapis, et le traitement aurait commencé plus tôt.' },
      { t: 'On a accusé le voisin, c’était le colis', x: 'Des fruits secs envoyés par la famille, rangés tout en haut. Dans un appartement, ce détail change la suite : pas besoin d’une campagne sur l’étage, un traitement de la cuisine suffit, avec une visite de contrôle des pièges.' },
      { t: 'On a cru à des mites, c’étaient des anthrènes', x: 'Trous dans une couverture, aucune soie, des peaux poilues sous le lit. Le traitement s’oriente autrement, vers les poussières de poils et les plinthes. Une photo de près aurait donné la réponse le premier soir.' },
      { t: 'On a attendu l’inspection du restaurant', x: 'Des chenilles repérées en salle de stockage, puis oubliées dans l’urgence du service. Nous isolons les lots, nous traitons à la fermeture, nous documentons. Le mieux reste d’appeler dès la première, quand un seul sac est en cause.' },
    ],
  },
  quiPaie: {
    titre: 'Qui paie contre les mites à Champigny ? Démêler le vrai du faux',
    paras: [
      '**« Le propriétaire paie toujours. »** Faux. Si l’infestation vient des provisions ou des vêtements de l’occupant, c’est à lui de la traiter. Champigny compte **44,9 % d’habitants propriétaires** (Wikipédia, 2018), pour qui la question ne se pose même pas : ils commandent et règlent l’intervention.',
      '**« Le locataire ne peut rien exiger. »** Faux aussi. Un logement livré avec ses mites contrevient à l’article 6 de la loi du 6 juillet 1989, qui impose l’absence d’espèces nuisibles et de parasites, et aux critères de décence décrits par service-public.fr. Encore faut-il le montrer : photos dès l’entrée, lettre au bailleur, constat d’un professionnel.',
      '**« La copropriété n’est jamais concernée. »** Encore faux. Combles communs, local à ordures, couloir de caves : si le foyer y est, le syndic doit agir, et la désinsectisation de ces lieux entre dans les charges récupérables. Nous précisons l’emplacement exact du foyer dans notre attestation. Pour approfondir : [location, copropriété et nuisibles, qui paie ?](/blog/nuisibles-location-copropriete-qui-paie)',
    ],
  },
  faq: [
    { q: 'Vivre au bord de la Marne augmente-t-il le risque d’avoir des mites ?', a: 'Pas à cause de l’eau. Ce qui compte, ce sont les réserves alimentaires et les fibres animales. Une maison de Polangis avec jardin a simplement plus de cachettes : combles visités par les oiseaux, abri, garage, graines pour la mangeoire.' },
    { q: 'J’ai vu un papillon près d’une lampe : est-ce une mite des vêtements ?', a: 'Sans doute pas, car elle évite la lumière. S’il a des ailes grises et cuivrées, pensez à la mite alimentaire. Sinon, il peut s’agir d’un papillon de nuit ordinaire venu du jardin. Une photo tranche la question, et vous évite un traitement inutile.' },
    { q: 'Quel budget prévoir contre les mites à Champigny-sur-Marne ?', a: 'Comptez **120 € TTC pour une pièce**, premier niveau de prix. Une maison à étages, un ensemble de pièces ou un commerce donnent lieu à un devis gratuit après photos. Les explications complètes sont sur la page [tarifs mites](/tarifs/mites).' },
    { q: 'Avoir des mites veut-il dire que ma maison est sale ?', a: 'Non. Un paquet déjà infesté au moment de l’achat suffit, et un pull porté une fois avant d’être rangé aussi. Le ménage aide à repérer le foyer plus tôt, il ne protège pas à lui seul. Il n’y a aucune raison d’en avoir honte.' },
    { q: 'Au Bois-l’Abbé, dois-je prévenir le bailleur pour une seule cuisine touchée ?', a: 'Commencez par vérifier vos provisions. Si le foyer est chez vous, le traitement est à votre charge et reste limité. Si tout est sain et que les papillons continuent, écrivez au bailleur en précisant l’étage et les dates d’observation.' },
    { q: 'Mes poules et mes pigeons peuvent-ils être à l’origine des mites ?', a: 'Pas les animaux eux-mêmes, mais ce qui les entoure : le grain attire la mite alimentaire, et les plumes accumulées peuvent nourrir celle des vêtements. Tenez la réserve dans un bidon fermé, et retirez les plumes et les vieux nids lors du nettoyage.' },
    { q: 'Faut-il traiter toute la maison quand un seul pull est troué ?', a: 'Non, mais il faut l’inspecter. Nous contrôlons les autres lainages, les tapis et le grenier, puis nous traitons les zones où des larves ou des traces sont confirmées. Traiter sans preuve coûte cher et rassure à tort.' },
    { q: 'Je n’ai plus vu de mites depuis deux semaines : suis-je tranquille ?', a: 'Pas encore. Un cycle de mite alimentaire dure en moyenne plus longtemps que cela, et celui de la mite des vêtements bien davantage. Gardez le piège en place, regardez les angles du plafond et rouvrez les paquets les plus vieux.' },
    { q: 'Les mites traversent-elles les emballages en plastique ?', a: 'Un sachet fin, entrouvert ou mal soudé ne les arrête pas. Un bocal vissé ou une boîte épaisse à joint, si. Pour les vêtements, la même règle s’applique : une housse qui bâille au niveau du cintre n’est pas une protection.' },
    { q: 'Est-il vrai que le cèdre et la lavande font fuir les mites ?', a: 'L’odeur est agréable, le résultat décevant. Selon l’université du Kentucky, les meubles en cèdre ont rarement l’effet promis. Aucun parfum ne retire une larve d’une couture. Si des trous apparaissent, il faut une recherche et un traitement.' },
    { q: 'Les boules blanches de nos grands-parents sont-elles encore autorisées ?', a: 'Celles qui contiennent du paradichlorobenzène ne le sont plus en tant que biocide dans l’Union européenne, et cela depuis 2008. Dans une maison de famille, il en reste parfois au fond d’une malle : ne les remettez pas parmi les vêtements.' },
    { q: 'Peut-on sauver un aliment infesté en le tamisant ?', a: 'Nous le déconseillons. Le tamis retient les chenilles et les fils, pas les déjections ni tous les œufs. Un aliment atteint se jette, dans un sac fermé, hors du logement. Les produits voisins sont ouverts et examinés un par un.' },
    { q: 'Les mites sont-elles responsables de boutons sur la peau ?', a: 'Non, elles ne piquent pas. Une allergie à la mite des vêtements est possible chez certaines personnes, sans piqûre. Pour des boutons au réveil, la piste à vérifier est celle des [punaises de lit à Champigny](/punaises-de-lit/champigny-sur-marne).' },
    { q: 'Une chenille au plafond veut-elle dire que le foyer est au plafond ?', a: 'Non, il est ailleurs. Elle a fini de manger et cherche un coin élevé pour son cocon. La nourriture se trouve dans un placard, sur le réfrigérateur ou dans la gamelle du chien. Retirer la chenille ne dispense pas de fouiller en bas.' },
    { q: 'Comment préparer un pavillon de Coeuilly avant l’inspection ?', a: 'Rendez accessibles le grenier, la cave et le garage, sans rien déplacer d’autre. Rassemblez les clés des cabanons. Mettez les animaux dans une pièce à part. Le reste, nous le faisons avec vous, étage par étage.' },
    { q: 'Le pressing élimine-t-il vraiment les larves ?', a: 'Oui, le nettoyage à sec fait partie des méthodes reconnues, avec le lavage à chaud et le sèche-linge quand l’étiquette le permet. Mais un manteau propre remis dans une armoire infestée sera attaqué de nouveau. Il faut traiter le meuble en même temps.' },
    { q: 'Que risque un commerce de la place du Marché qui laisse des mites s’installer ?', a: 'Des pertes de marchandises, et une remarque lors d’un contrôle, puisque le règlement (CE) n° 852/2004 exige la maîtrise des nuisibles. Nous intervenons en dehors de l’ouverture et remettons un document daté. Voir la page [professionnels](/professionnels).' },
    { q: 'L’insecticide est-il dangereux pour mes enfants et mon chien ?', a: 'Aucun biocide n’est anodin, c’est pourquoi il est réservé aux fentes, appliqué par un technicien certifié, avec un délai de retour à respecter. Dans bien des logements, le tri, la vapeur et l’aspiration permettent de s’en passer. Signalez-nous les enfants et les animaux dès l’appel.' },
    { q: 'Intervenez-vous des deux côtés de la Marne ?', a: 'Oui. Nous traitons les mites à [Joinville-le-Pont](/mites/joinville-le-pont), [Saint-Maur-des-Fossés](/mites/saint-maur-des-fosses), [Nogent-sur-Marne](/mites/nogent-sur-marne), [Le Perreux-sur-Marne](/mites/le-perreux-sur-marne), [Bry-sur-Marne](/mites/bry-sur-marne), [Villiers-sur-Marne](/mites/villiers-sur-marne) et [Chennevières-sur-Marne](/mites/chennevieres-sur-marne), et partout où mène notre [service mites](/services/mites).' },
    { q: 'Et si je me suis trompé et que ce ne sont pas des mites ?', a: 'Vous n’aurez rien perdu : l’identification par photo est offerte. Écrivez-nous sur WhatsApp ou au **07 68 07 72 19**, avec si possible un cliché de l’insecte de dessus et un autre du dégât. Nous vous orientons vers le bon traitement.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Champigny-sur-Marne', 'quartiers, habitat, tour Rodin, Marne'),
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
      titre: 'Mites à Champigny-sur-Marne (94500) : 7 vérités à garder en tête',
      points: [
        '**Vrai** : il existe deux mites domestiques, et elles ne mangent pas la même chose.',
        '**Vrai** : une cuisine parfaitement tenue peut être infestée par un simple paquet.',
        '**Vrai** : le trou est l’œuvre de la larve, jamais du papillon.',
        '**Vrai** : une pièce se traite dès 120 € TTC, et le devis est gratuit ([tarifs mites](/tarifs/mites)).',
        '**Vrai** : on peut agir par aspiration, vapeur et froid, l’insecticide n’étant pas systématique.',
        '**Vrai** : le produit ne touche ni l’assiette, ni la laine, ni les draps.',
        '**Vrai** : nous venons en **urgence** le dimanche au tarif du mardi, garantie d’un an à l’appui.',
      ],
    },
    barometre: 'Pour démêler le vrai du faux, il faut des sources : elles figurent toutes au bas de cette page. Si votre souci concerne la garde-robe, poursuivez avec [mites des vêtements : d’où elles viennent, comment les traiter](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Charançon, moucheron, papillon de nuit ou mite ? L’erreur est facile. Notre galerie [identifier un nuisible](/identifier-nuisible) vous évite d’acheter ou de jeter pour rien.',
    methodes: {
      titre: 'Ce que chaque méthode sait faire contre les mites, et ce qu’elle ne sait pas faire',
      intro: 'Aucune technique n’est magique. Voici leurs qualités et leurs limites, telles que nous les expliquons avant tout traitement chez un Campinois.',
      items: [
        { t: 'Aspirer', x: 'Sait retirer cocons, larves et débris des recoins. Ne sait pas atteindre ce qui se trouve dans un paquet fermé ou derrière un meuble fixé. D’où le démontage de quelques étagères.' },
        { t: 'Chauffer à la vapeur sèche', x: 'Sait tuer au contact, sans produit, sur du bois, du carrelage ou un tapis solide. Ne sait pas protéger pour la suite : une source oubliée réinfeste le meuble.' },
        { t: 'Refroidir', x: 'Sait traiter la fourrure, la soie et la laine fine sans les abîmer. Ne sait pas aller vite : c’est une affaire de semaines, à température stable et sous sac étanche.' },
        { t: 'Appliquer un insecticide', x: 'Sait atteindre des larves dispersées dans les plinthes et les fissures. Ne sait pas remplacer le tri, et n’a rien à faire sur un oreiller, un manteau ou un plan de travail.' },
        { t: 'Piéger', x: 'Sait révéler la présence de mâles et mesurer le recul de l’infestation. Ne sait pas l’arrêter, car les femelles pondent sans se soucier de la colle.' },
      ],
    },
    pourquoi: {
      titre: 'Choisir sa société de désinsectisation à Champigny : six points à vérifier, chez nous aussi',
      items: [
        { t: 'Le certificat', x: 'Le Certibiocide est exigé pour manier les insecticides professionnels. Nos techniciens l’ont, demandez à le voir.' },
        { t: 'Le prix écrit', x: 'Méfiez-vous d’un montant qui gonfle sur le palier. Le nôtre est communiqué avant la visite.' },
        { t: 'La recherche', x: 'Un professionnel qui pulvérise sans chercher ne traite pas des mites. Nous ouvrons, nous soulevons, nous montons.' },
        { t: 'La palette d’outils', x: 'Vapeur, froid, aspiration, produit ciblé : le choix se discute avec vous, selon les lieux et les occupants.' },
        { t: 'La disponibilité', x: 'Sept jours sur sept, tôt ou tard, sans majoration, depuis la commune de Saint-Maurice.' },
        { t: 'L’engagement après la visite', x: 'Une garantie d’un an et une attestation remise à qui en a besoin, bailleur, syndic ou inspecteur.' },
      ],
    },
    attente: {
      titre: 'Mites à Champigny : les bons réflexes et les faux amis en attendant le technicien',
      faire: [
        'Prendre une photo **de dessus**, ailes visibles.',
        'Examiner ce que l’on ne soupçonne **jamais** : thé, cacao, nourriture animale.',
        'Regrouper les textiles troués dans **un seul sac** étanche.',
        'Demander aux **autres occupants** ce qu’ils ont remarqué, et où.',
        'Dégager l’accès au **grenier** et à la cave.',
      ],
      eviter: [
        'Jeter un **tapis** sur un simple soupçon.',
        'Empiler les **remèdes parfumés** dans la penderie.',
        'Vaporiser un insecticide **au hasard** dans la maison.',
        'Accuser l’**étage** sans avoir ouvert ses propres sachets.',
        'Conclure que c’est terminé après **trois soirs** sans papillon.',
      ],
      note: 'Trous dans la laine et poils sur le sol ? Avant d’accuser la mite, lisez [l’origine et le traitement des anthrènes](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Entre une cuisine de deux-pièces aux Mordacs et une maison entière à Coeuilly, l’écart de travail est grand, celui du prix aussi. Notre tarif d’entrée couvre une pièce. Pour le reste, vos photos nous permettent de chiffrer juste, sans visite payante.',
    garantie: {
      titre: 'Mites revenues ou mites restantes ? La garantie d’un an à Champigny-sur-Marne',
      paras: [
        'La confusion est courante. Des mites **restantes** sont les dernières à sortir de leur cocon : elles sont rares, de moins en moins vues, et l’on ne trouve aucune larve. Des mites **revenues** ont un nouveau foyer, ou un ancien que personne n’avait vu.',
        'Dans le doute, montrez-nous la plaque du piège et l’endroit de l’observation. S’il s’agit d’un retour, la garantie d’un an s’applique : inspection reprise à zéro et passage complémentaire si besoin. Nous vous demandons seulement d’avoir suivi les consignes de stockage remises le jour du traitement.',
      ],
    },
    pros: {
      titre: 'Entreprises de Champigny : quatre certitudes à revoir sur les mites',
      intro: 'Du centre-ville à la zone industrielle du Plateau, les professionnels ont eux aussi leurs idées reçues. En voici quatre, avec notre réponse.',
      items: [
        { t: '« Nos stocks tournent, nous ne risquons rien »', x: 'Il suffit d’un carton resté au fond. Dans une épicerie ou un restaurant, nous contrôlons ce qui ne tourne pas, puis nous posons des témoins, comme le veut l’esprit du règlement (CE) n° 852/2004.' },
        { t: '« Une salle d’activités n’a pas de mites »', x: 'Tapis de laine, costumes, biscuits et graines de bricolage : les deux espèces peuvent y trouver leur compte. Nous intervenons quand la salle est vide, en privilégiant la vapeur et l’aspiration.' },
        { t: '« Un hôtel change ses draps, donc tout va bien »', x: 'Les draps ne sont pas en cause, les couvertures de laine et les moquettes, si. Une chambre peut être inspectée entre deux clients.' },
        { t: '« Notre entrepôt est trop froid »', x: 'Frais ne veut pas dire glacial. Textiles, feutres et denrées sèches se surveillent en toute saison, avec un devis adapté aux surfaces.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement des mites : cinq réflexes qui marchent dans un logement campinois',
      items: [
        { t: 'Enfermer plutôt que parfumer', x: 'Un bocal à joint et une housse étanche valent mieux que tous les sachets odorants.' },
        { t: 'Ouvrir les colis de nourriture', x: 'Fruits secs, épices et légumes secs offerts ou expédiés se contrôlent à l’arrivée, avant de rejoindre l’étagère.' },
        { t: 'Aspirer là où l’on ne marche pas', x: 'Dessous de lit, revers des tapis, fond de penderie. Le milieu de la pièce est le lieu où il se passe le moins de choses.' },
        { t: 'Faire le tour des combles', x: 'Un nid déserté et une malle de laine sont les deux trouvailles les plus utiles à faire sous un toit.' },
        { t: 'Laver ce qui a été porté', x: 'Même une heure, même sans tache. Les traces de sueur invitent les larves, l’eau chaude ou le pressing les décommandent.' },
      ],
    },
    urgence: {
      titre: 'Une vraie urgence mites à Champigny-sur-Marne (94500) ? Nous sommes joignables 7j/7',
      paras: [
        'Des chenilles dans le lait en poudre d’un bébé, une collection de tapis en danger, une cuisine professionnelle à rouvrir demain : ce sont de vraies urgences. Un papillon isolé dans le couloir peut attendre l’avis d’un technicien, mais pas la saison prochaine.',
        'Le **07 68 07 72 19** répond aussi le week-end, et WhatsApp reçoit vos images. Votre **exterminateur** démêle l’essentiel du secondaire, chiffre le **traitement** et prend date avec vous.',
      ],
    },
    mairieNote: 'Appeler la **mairie de Champigny-sur-Marne** pour des mites dans son placard est une autre fausse piste : elle n’intervient pas chez les particuliers. Tournez-vous vers votre **propriétaire** ou votre **syndic**, et réservez le service d’hygiène aux logements dont l’état général pose problème.',
  },
}

export default fiche
