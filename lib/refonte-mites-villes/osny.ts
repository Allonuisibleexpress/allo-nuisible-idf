// Mites à Osny (25/12/2026). Angle : l’assolement. Osny a le plus vaste territoire de l’agglomération et garde de grands champs ; un cultivateur fait tourner ses parcelles et en laisse une au repos. Dans une grande maison, on fait tourner les placards : ce que l’on consomme, ce que l’on garde, ce que l’on vide, et les mites ne trouvent plus deux saisons de suite la même table.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/osny.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('95476', 'Osny')
const INSEE = { label: 'Insee, comparateur de territoires, Osny (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-95476' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un champ qui porte la même culture chaque année finit par nourrir ses propres ravageurs. Un placard aussi. À Osny, où les terres agricoles côtoient les pavillons, nous abordons les mites en cultivateurs : repérer la parcelle infestée, la vider, la traiter, la laisser au repos, puis faire tourner. La farine et la laine s’en portent mieux.',
  societe: {
    titre: 'Société de désinsectisation à Osny (95520) : une parcelle à la fois, et les mites perdent leur table',
    paras: [
      'Une grande maison ressemble à une exploitation. Il y a les parcelles que l’on travaille chaque jour, le plan de travail, la penderie de la semaine. Il y a celles que l’on visite de loin en loin, le cellier, la chambre d’amis. Et il y a la friche : le haut du placard, le coin du garage, le dessous du grand tapis. Les **mites** ne s’installent pas au hasard. La **mite alimentaire** choisit une denrée sèche oubliée, la **mite des vêtements** une laine que personne ne remue.',
      'Osny a de la place, et ses logements aussi. La commune s’étend sur **12,31 km²** pour **17 954 habitants** (Insee), **59 %** de ses logements sont des maisons et **44,1 %** des résidences principales comptent cinq pièces ou plus. Chercher un foyer sans plan dans un tel volume, c’est marcher en rond. Notre **société de désinsectisation** découpe l’espace, inspecte une zone, la ferme, puis passe à la suivante. Le traitement porte ensuite sur ce qui est atteint, pas sur toute la maison.',
      'Les techniciens, titulaires du **Certibiocide**, viennent de **Saint-Maurice**, dans le Val-de-Marne, y compris le week-end. Pour d’autres hôtes indésirables, nos pages locales vous répondent : [dératisation à Osny](/deratisation/osny) si des sacs sont éventrés ou des grains emportés, [nid de guêpes à Osny](/destruction-nid-guepes/osny) si l’activité se concentre sous une tuile en plein été.',
    ],
  },
  chiffres: [
    { valeur: '44,1 %', texte: 'des résidences principales d’Osny ont cinq pièces ou plus (Insee, 2023). À cette échelle, une recherche de mites se fait par zones.', source: INSEE },
    { valeur: '53,6 %', texte: 'des ménages occupent leur logement depuis au moins dix ans : les coins en friche ont eu le loisir de se former.', source: INSEE },
    { valeur: '4 jours', texte: 'à −18 °C pour assainir un petit sac de graines, d’après l’université du Kentucky. Un sac plus gros se trie, se jette ou se fait contrôler.', source: UKY_612 },
    { valeur: '2 à 14 jours', texte: 'entre la ponte et l’éclosion chez la mite alimentaire : une étagère remplie trop tôt peut être réensemencée avant la fin du mois.', source: WIKI_EN_PLODIA },
  ],
  quartiers: {
    titre: 'Mites à Osny : le plan des parcelles, du vieux village aux champs d’Immarmont',
    intro: 'Le sud de la commune réunit le vieux village, la gare et les quartiers bâtis avec la ville nouvelle ; le nord alterne pavillons, cultures et bois. Cinq terrains, cinq façons de chercher.',
    zones: [
      {
        nom: 'Le vieux village et ses maisons remaniées',
        texte: 'La rue principale du **vieux village** suit l’ancienne route de Paris à Rouen. Agrandies, surélevées, réunies parfois à leur voisine, les maisons y ont des pièces d’âges différents. Un placard peut se cacher sous une rampe, un réduit derrière une cheminée. Nous dessinons d’abord un plan simple avec vous, en notant ce qui sert et ce qui ne sert plus. Les cases sans usage sont les premières que nous ouvrons.',
        photo: photoVille('osny', 'grand-rue.jpg', 'Maison à façade blanche, lucarne de bois et marquise, dans le vieux village d’Osny', 'Une **maison du vieux village** : un réduit sans usage y forme une friche idéale pour les mites des vêtements.', 'P.poschadel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Osny_(95),_rue_Aristide-Briand_1.jpg'),
      },
      {
        nom: 'Le colombier, ou la question des plumes',
        texte: 'Le **colombier** du château, rond et coiffé de tuiles, logeait autrefois des pigeons. Dans une maison d’aujourd’hui, les oiseaux s’invitent sans permission, sous un débord de toit ou dans des combles mal fermés. Quand le nid est abandonné, les **plumes** et les débris nourrissent les larves de la mite des vêtements. Un trou dans un pull du deuxième étage nous fait donc lever les yeux. Nous attendons toujours le départ de la couvée avant d’agir.',
        photo: photoVille('osny', 'colombier.jpg', 'Colombier rond à toit de tuiles du château d’Osny', 'Le **colombier d’Osny** : sous un toit habité, un nid de plumes déserté peut entretenir des mites des vêtements.', 'P.poschadel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Osny_(95),_ch%C3%A2teau_de_Grouchy,_colombier.jpg'),
      },
      {
        nom: 'Le Val de Viosne et la mémoire des moulins',
        texte: 'La **Viosne** a fait tourner des moulins à blé qui travaillaient pour des villes voisines. La farine ne se fait plus ici, elle s’achète, et c’est dans la cuisine que la **mite alimentaire** la trouve. L’université du Kentucky note sa préférence pour les **moutures grossières** : semoule, farine complète, polenta. Dans les logements du Val de Viosne, nous commençons par ce rayon, avant les pâtes et les conserves, qui peuvent attendre.',
        photo: photoVille('osny', 'viosne-parc.jpg', 'La Viosne entre des rives couvertes de feuillage dans le parc municipal d’Osny', 'La **Viosne** faisait tourner des moulins : aujourd’hui, c’est la semoule du placard que visitent les mites alimentaires.', 'Jerem95520', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Viosne,_parc_de_Grouchy_%C3%A0_Osny.jpg'),
      },
      {
        nom: 'Immarmont et les pavillons du nord',
        texte: 'Le chemin d’**Immarmont** file entre deux champs. On peut se demander si les mites sortent des blés : rien ne permet de l’affirmer, et votre foyer a toutes les chances d’être sous votre toit. Avec un grand terrain viennent, en revanche, des dépendances. Si vous stockez du grain pour des poules, des graines de tournesol ou des croquettes au fond d’une remise, cette parcelle passe en tête de liste.',
        photo: photoVille('osny', 'immarmont.jpg', 'Chemin d’Immarmont entre deux champs, au nord d’Osny', 'Le **chemin d’Immarmont** : ce ne sont pas les champs qu’il faut accuser, mais le sac de graines ouvert dans la remise.', 'Jeremy Daniel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Immarmont,_chemin_d%27Immermont.jpg'),
      },
      {
        nom: 'La Ravinière et le Vauvarois, au sud',
        texte: 'Les quartiers de la **Ravinière** et du **Vauvarois** portent d’anciens noms de lieux ; leurs lotissements et résidences ont poussé avec Cergy-Pontoise. Les plans s’y répètent, les rangements aussi : placard d’entrée, cellier, penderie à portes coulissantes. Le rail du bas recueille poussière et fibres, à l’abri de l’aspirateur. Une larve s’y installe sans effort. C’est une bande de deux centimètres, et nous ne la sautons jamais.',
        photo: photoVille('osny', 'parc-municipal.jpg', 'Pelouse du parc municipal d’Osny, kiosque de bois, mare et saules', 'Le **parc municipal** : dans les quartiers du sud, le rail d’une penderie coulissante est à inspecter avec soin contre les mites.', 'Région Île-de-France', 'Licence Ouverte', 'https://commons.wikimedia.org/wiki/File:Osny_-_Parc_municipal_-_Parc_de_Grouchy.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Osny : deux ravageurs, deux cultures',
    intro: 'L’une s’attaque au grain, l’autre à la toison. Ces quatre images vous aident à dire de quel côté se trouve votre problème. Vous pouvez aussi nous demander, sans rien payer, de le dire à votre place : un envoi par WhatsApp suffit.',
    items: [
      {
        nom: 'Le ravageur du grain',
        texte: 'La **pyrale des fruits secs** a les ailes en deux parties : claires et grises au départ, **cuivrées** ensuite. Elle ne se limite pas aux fruits secs. Farine, semoule, chocolat, lait en poudre, graines pour oiseaux, croquettes, tout cela lui sert de champ. Le papillon ne broute rien ; il sème, à raison de **100 à 300 œufs**, et ses larves récoltent.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire**, reconnaissable à ses ailes partagées entre gris et cuivre.' },
      },
      {
        nom: 'Le même, après la récolte',
        texte: 'Un adulte mort dans un bac à légumes secs marque la fin d’un cycle, et peut-être le début du suivant. Étalez le contenu du bac sur une surface claire. Des grains liés entre eux, une larve **rosée**, une poudre qui s’accroche aux doigts : tout part dans un sac noué. L’aile, même terne, conserve sa ligne de partage.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** dans une réserve : le contenu du bac est à étaler et à examiner.' },
      },
      {
        nom: 'Le ravageur de la toison',
        texte: 'Un seul ton, le **doré**, et une taille de **7 à 10 mm** : la **mite des vêtements** ne ressemble à la précédente que de loin. Elle recherche l’ombre d’une manche ou d’un ourlet. Une fois adulte, elle ne mange plus. Ses larves consomment laine, soie, fourrure, plumes, feutre et cuir, avec une prédilection pour ce qui a été porté sans être lavé.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : entièrement dorée, elle disparaît dans un pli dès qu’on ouvre la penderie.' },
      },
      {
        nom: 'La parcelle broutée',
        texte: 'Sur l’étoffe, la zone attaquée ressemble à une pelouse tondue par plaques. On y relève des **conduits de soie**, des **grains** de la teinte du tissu et des trous qui longent les coutures. Vous ne voyez que des mues velues, sans aucun fil ? Le brouteur est un anthrène, un autre insecte, que nous savons traiter aussi.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage brouté par plaques** : le travail des larves se repère à la soie et aux petits grains.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi les mites s’enracinent dans une grande maison osnyssoise',
    paras: [
      'Un cultivateur change la culture d’une parcelle pour ne pas entretenir ses ravageurs. Dans une maison, on fait plutôt l’inverse : la farine a **toujours** la même étagère, les couvertures le même coffre, et l’on ajoute le neuf devant l’ancien. Le paquet du fond ne sort donc jamais. S’il est infesté, il réensemence tout ce qui vient se poser devant lui, saison après saison, sans que l’on sache d’où cela vient.',
      'L’**espace** entretient cette habitude. Quand on vit à l’étroit, on finit par vider un placard faute de place. Avec cinq pièces et un garage, rien n’y oblige. Selon l’Insee, les ménages d’Osny installés depuis dix ans ou plus disposent en moyenne de **4,8 pièces**. Une seule qui ne sert plus, et la mite des vêtements dispose d’un terrain où nul ne passe, avec des tapis et des couettes pour l’hiver.',
      'La **distance** brouille ensuite les pistes. Le papillon se voit dans le séjour, le sac se trouve dans la buanderie. Une larve de mite alimentaire quitte sa nourriture et marche jusqu’au plafond pour se transformer, ce qui la fait apparaître loin du foyer. On traite alors la mauvaise pièce, on se décourage, et l’on accuse les champs voisins, qui n’y sont pour rien.',
      'Le **climat intérieur**, enfin, supprime la morte saison. Dehors, les cultures s’arrêtent. Dedans, à vingt degrés environ, les papillons de cuisine continuent d’apparaître, et leurs larves de grandir. Un hiver de chauffage peut suffire à plusieurs générations, puisque la plus rapide ne demande que **vingt-cinq jours**. Attendre le gel n’est donc pas une stratégie.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Osny (95520) : vider, traiter, laisser reposer, remettre en culture',
    etapes: [
      { t: 'Relever le terrain', x: 'Vous nous décrivez les lieux, vous joignez des photos de l’insecte et des dégâts. L’espèce est identifiée, le prix annoncé : **dès 120 € TTC** pour une pièce, un devis gratuit quand la maison entière ou un local d’activité est en jeu ([tarifs du traitement des mites](/tarifs/mites)).' },
      { t: 'Diviser et inspecter', x: 'Le technicien partage le logement en zones : réserves alimentaires, textiles, stockage, combles. Chacune est ouverte, éclairée, puis classée saine, douteuse ou atteinte. Vous voyez le plan se remplir. Le foyer correspond à la zone où l’on trouve à la fois larves, soie et nourriture.' },
      { t: 'Assainir la parcelle', x: 'Elle est vidée, puis **aspirée** jusque dans ses rainures. La **vapeur sèche** passe sur les surfaces qui la supportent, le **froid** prend soin des étoffes délicates. Si des fentes profondes abritent encore des larves, un **insecticide ciblé** y est déposé. Il ne rencontre ni aliment, ni vêtement, ni couchage.' },
      { t: 'Observer avant de remplir', x: 'L’étagère traitée reste vide quelque temps, comme une terre au repos. Des **pièges à phéromones** signalent les mâles qui subsisteraient. Vous reprenez possession des lieux par étapes. La **garantie 1 an** prévoit un nouveau passage si besoin, et une attestation si un tiers la réclame.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Osny (95520) : cinq parcelles types à remettre en état',
    cas: [
      { t: 'La remise aux graines', x: 'Imaginons une maison d’Immarmont avec un petit poulailler. Le grain est dans un sac ouvert, la remise touche la buanderie, et des papillons arrivent jusqu’au salon. Le sac infesté sort en premier. Le traitement porte ensuite sur les joints de la remise et de la buanderie, puis nous indiquons le contenant à utiliser pour la prochaine livraison.' },
      { t: 'La penderie coulissante', x: 'Situation type dans un pavillon de la Ravinière : trois manteaux troués, rien sur les étagères. Les larves occupent le rail inférieur, dans un feutre de poussière et de fibres. Nous déposons les portes si c’est possible, aspirons, chauffons à la vapeur, puis contrôlons la moquette attenante. Les manteaux partent au nettoyage pendant ce temps.' },
      { t: 'La chambre devenue réserve', x: 'Supposons une chambre d’étudiant libérée, où l’on a posé un tapis roulé, deux couettes de plumes et une machine à coudre avec ses chutes de laine. Rien n’y bouge depuis trois ans. L’**exterminateur** traite la pièce comme une parcelle entière : sols, plinthes, literie écartée, textiles triés un par un.' },
      { t: 'Le rayon des farines spéciales', x: 'Seigle, épeautre, maïs, sarrasin : un boulanger amateur collectionne les moutures. Dans ce scénario, l’une d’elles se couvre de fils. Les sacs voisins sont examinés, les suspects éliminés, puis le meuble reçoit son traitement. Ensuite, chaque farine a son bocal daté, et une nouvelle n’entre que lorsqu’une ancienne est terminée.' },
      { t: 'La maison de famille à étages', x: 'Prenons une grande bâtisse que ses occupants n’habitent plus qu’en partie. Des trous en haut, des papillons gris en bas : les deux espèces sont là, chacune chez elle. Nous établissons un ordre de traitement par niveaux, sur devis, pour ne jamais rapporter un objet douteux dans une zone déjà assainie.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Osny : à qui appartient la parcelle, à qui revient la facture ?',
    paras: [
      'Chacun entretient son champ. Une denrée, un tapis, une garde-robe dépendent de l’**occupant**, qui prend en charge le traitement lorsque le foyer s’y trouve. À Osny, **65,7 %** des ménages sont propriétaires et **32,9 %** locataires ; la règle est commune aux uns et aux autres.',
      'Le **bailleur** répond, lui, de l’état du terrain au moment où il vous le confie. La loi du 6 juillet 1989, article 6, exclut qu’un logement soit loué avec une infestation de nuisibles ou de parasites. La fiche de service-public.fr consacrée au logement décent va dans le même sens. Si vous découvrez des larves dans un cellier que vous n’avez pas encore utilisé, dites-le par écrit, avec des clichés datés de la découverte.',
      'Entre les deux, il y a le **bien commun** : hall, cave collective, toiture d’un petit immeuble. Le syndic en organise la désinsectisation, et le bailleur peut répercuter cette dépense dans les charges. Un conflit de voisinage ou de bail se prépare mieux avec notre page [nuisibles : qui doit payer ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel est le coût d’un traitement contre les mites à Osny ?', a: 'Le tarif de départ est de **120 € TTC**, valable pour une cuisine ou une penderie. Pour une maison de cinq pièces avec dépendances, nous préparons un devis gratuit, zone par zone ([voir la page tarifs](/tarifs/mites)).' },
    { q: 'Les champs qui entourent Osny envoient-ils des mites dans les maisons ?', a: 'Rien ne permet de le dire. La mite de cuisine se développe dans des denrées **sèches et stockées**, et celle des vêtements dans des matières animales. Cherchez donc ce qui est rangé chez vous, à commencer par le cellier et la remise. C’est là que vous trouverez une cause sur laquelle agir.' },
    { q: 'J’élève quelques poules : comment stocker le grain sans attirer les mites ?', a: 'Dans un bac rigide à fermeture étanche, posé à l’écart de la cuisine. Videz-le complètement avant chaque remplissage, au lieu d’ajouter du neuf sur l’ancien. Des fils ou des grains collés au fond doivent vous alerter. Un petit lot suspect peut passer quatre jours au congélateur, à −18 °C.' },
    { q: 'Ma maison fait six pièces : devez-vous toutes les traiter ?', a: 'Non. Nous inspectons largement et nous traitons ce qui est atteint, plus ce qui le touche. Une pièce saine n’a pas besoin d’un traitement. Vous saurez, avant le début du traitement, quelles zones sont retenues et pour quelle raison.' },
    { q: 'Que veut dire laisser une étagère au repos après des mites ?', a: 'La garder vide et propre pendant quelques semaines, le temps de vérifier que rien n’en sort. Les œufs de la mite alimentaire éclosent en **2 à 14 jours**. Si vous remplissez trop vite, une larve rescapée retrouve à manger. Posez vos bocaux ailleurs en attendant.' },
    { q: 'Mon logement du Vauvarois a un cellier commun avec la buanderie : est-ce une source possible ?', a: 'Oui, dès lors que des croquettes, de l’épicerie et du linge en laine s’y côtoient. La tiédeur d’une buanderie convient aux deux espèces. Séparez les catégories, surélevez les bacs et gardez le bas des murs visible, pour repérer une trace dès qu’elle paraît.' },
    { q: 'Le colombier et les vieilles granges sont-ils des nids à mites ?', a: 'Un bâtiment ancien n’en contient pas par principe. Ce sont les **plumes**, les lainages ou le grain laissés à l’intérieur qui comptent. Si vous possédez une grange ou une dépendance, retirez les nids abandonnés et ne stockez pas de textiles sans emballage étanche.' },
    { q: 'J’habite au bord de la Viosne, dans une maison humide : les mites aiment-elles l’eau ?', a: 'Leur présence s’explique par la nourriture et le calme, pas par la rivière. L’humidité pose d’autres soucis, notamment pour ranger des textiles. Séchez parfaitement vos lainages avant de les enfermer, et surveillez ce qui repose à même le sol.' },
    { q: 'Vous déplacez-vous à Osny le dimanche ?', a: 'Oui, comme les autres jours, sans supplément. Donnez-nous une indication d’accès si votre maison se trouve sur un chemin, et précisez si un véhicule sans marquage vous convient mieux.' },
    { q: 'Comment organiser une rotation de mes provisions, concrètement ?', a: 'Divisez le rayon en trois. À gauche, ce qui est ouvert ; au milieu, ce qui vient ensuite ; à droite, rien. Quand la gauche est vide, nettoyez-la et décalez tout. Chaque emplacement est ainsi vidé à tour de rôle, et aucun paquet ne reste au fond.' },
    { q: 'Et pour les vêtements, faut-il aussi une rotation ?', a: 'Le principe est utile. Les habits portés régulièrement sont rarement attaqués, d’après l’université du Kentucky. Faites donc circuler vos lainages : ceux du fond passent devant, ceux que vous ne mettez plus partent, propres, vers une nouvelle vie. Un tiroir vidé une fois l’an est un tiroir contrôlé.' },
    { q: 'La polenta et la farine complète sont-elles plus exposées que la farine blanche ?', a: 'La mite alimentaire préfère les **moutures grossières**, selon l’université du Kentucky, sans dédaigner les autres. Placez ces produits en première ligne de vos contrôles et achetez-les en petite quantité. Une fois dans un récipient à joint, ils ne craignent plus grand-chose.' },
    { q: 'Que faire d’un sac de vingt kilos de croquettes infesté ?', a: 'Le fermer, le sortir et ne pas chercher à le trier : à ce volume, on ne peut pas tout voir. Aspirez l’endroit où il se trouvait, plinthe comprise. Contrôlez ensuite les denrées de la pièce voisine, puis envoyez-nous des photos si des papillons continuent de voler.' },
    { q: 'Peut-on congeler un manteau entier ?', a: 'Si votre appareil est assez grand et descend entre **−18 et −20 °C**, oui, dans un sac étanche et pendant deux semaines au moins. Un compartiment à glaçons ne convient pas. Pour une pièce de valeur ou trop volumineuse, demandez-nous conseil ou confiez-la à un pressing.' },
    { q: 'La vapeur remplace-t-elle le tri ?', a: 'Non, elle vient après. Traiter une étagère sur laquelle reste le paquet infesté revient à désherber autour de la racine. La vapeur sèche agit sur les surfaces et les tissus solides ; la source, elle, se retire à la main, dans un sac fermé.' },
    { q: 'Comment réagir si je trouve des larves dans le berceau ou la chambre de bébé ?', a: 'Sortez les textiles en laine ou en plume, lavez ce qui peut l’être à chaud, aspirez le sommier et le sol. N’appliquez aucun produit. Appelez-nous en précisant l’âge de l’enfant : nous travaillons d’abord avec la vapeur, le froid et l’aspiration dans une telle pièce.' },
    { q: 'Les mites résistent-elles aux vieilles méthodes comme la naphtaline ou le cèdre ?', a: 'Ces recettes ne règlent pas une infestation. Le cèdre est rarement efficace, d’après l’université du Kentucky. Le paradichlorobenzène de certaines boules anciennes n’est plus autorisé comme biocide en Europe depuis **2008**. Nous préférons retirer la nourriture et traiter les cachettes.' },
    { q: 'Comment savoir si le traitement a mis fin à l’infestation ?', a: 'Plusieurs semaines sans larve, sans soie nouvelle et avec des pièges de moins en moins remplis. Aucun de ces signes ne suffit isolément. Réunis, ils sont convaincants. Et si le doute revient dans l’année, la garantie nous fait revenir aussi.' },
    { q: 'Quelles villes voisines d’Osny traitez-vous contre les mites ?', a: '[Pontoise](/mites/pontoise) à l’est et [Cergy](/mites/cergy) au sud disposent chacune de leur page. Pour le Vexin et toute autre commune d’Île-de-France, le [service de lutte contre les mites](/services/mites) vous indique la marche à suivre.' },
    { q: 'Quelles informations préparer avant de vous téléphoner ?', a: 'Le nombre de pièces, la liste des réserves, l’endroit où vous voyez les insectes. Un croquis à main levée, photographié et envoyé par WhatsApp, nous aide vraiment dans une grande maison. Le numéro est le **07 68 07 72 19** et le devis est gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Osny', 'territoire, vieux village, quartiers, Immarmont, moulins de la Viosne, colombier'),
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
      titre: 'Se débarrasser des mites à Osny (95520) : la rotation expliquée en 7 lignes',
      points: [
        '**Diviser** la maison en zones : provisions, textiles, stockage, combles.',
        '**Commencer par la friche** : ce qui ne sert plus passe avant ce qui sert.',
        '**Retirer la source**, denrée tissée, laine rongée ou nid déserté.',
        '**Traiter la zone** : aspiration, vapeur sèche, froid, insecticide dans les fentes en dernier recours.',
        '**Laisser vide** quelques semaines, sous la surveillance de pièges.',
        '**Compter** dès 120 € TTC, devis gratuit pour une maison, garantie 1 an ([tarifs](/tarifs/mites)).',
        '**Urgence** : nous intervenons sept jours sur sept, au prix habituel.',
      ],
    },
    barometre: 'Les chiffres du logement sont ceux de l’Insee, les données sur les insectes proviennent des références réunies plus bas. À votre rythme, découvrez aussi [comment naît une infestation en cuisine](/blog/mites-alimentaires-cuisine) et [comment garder une penderie saine](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Un insecte brun qui marche dans les grains au lieu de voler ? Ce n’est sans doute pas une mite. Vérifiez avec notre [guide illustré des nuisibles](/identifier-nuisible).',
    methodes: {
      titre: 'Élimination des mites à Osny : quel outil pour quelle parcelle ?',
      intro: 'On ne laboure pas un potager avec le matériel d’une plaine. Dans une maison, l’outil se choisit d’après la surface, la matière et l’accès.',
      items: [
        { t: 'Cuisine et cellier : tri, aspirateur, vapeur', x: 'Les denrées sortent, les perçages sont aspirés un à un, les tablettes chauffées. Dans une cuisine, nous évitons autant que possible tout autre produit, et les surfaces en contact avec les aliments n’en reçoivent pas.' },
        { t: 'Chambres et dressing : tri textile et froid', x: 'Les lainages sont séparés selon leur état. Lavage à chaud, nettoyage à sec ou congélation prolongée pour ceux que l’on garde. Le meuble vide est aspiré, puis passé à la vapeur si son revêtement le permet.' },
        { t: 'Grands tapis et salons : aspiration double face', x: 'Endroit, envers, sous-tapis, bande cachée par le canapé. La **vapeur sèche** complète l’effort sur une fibre solide. Une zone usée jusqu’à la trame ne se rattrape pas, et nous vous le disons.' },
        { t: 'Parquets, plinthes, réduits : insecticide ciblé', x: 'Lorsque des larves se tiennent dans des interstices que l’on ne peut ni ouvrir ni chauffer, le technicien y dépose un produit professionnel. La pièce reste fermée le temps indiqué.' },
        { t: 'Garage, remise, combles : pièges de surveillance', x: 'Ces espaces se visitent peu. Un **piège à phéromones** y tient lieu de sentinelle après le traitement. Il ne protège pas un sac ouvert ; il vous prévient que des mâles sont présents.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Osny : six raisons de nous confier le terrain',
      items: [
        { t: 'Un plan plutôt qu’une intuition', x: 'Chaque zone est inspectée et classée. À la fin, vous savez ce qui est sain, et pas seulement ce qui ne l’est pas.' },
        { t: 'Une habitude des grands volumes', x: 'Garage, combles, dépendances : nous prévoyons le temps qu’il faut, et le devis en tient compte.' },
        { t: 'Un prix fixé avant la visite', x: 'Il débute à 120 € TTC. Le jour et l’heure n’y changent rien.' },
        { t: 'Des moyens adaptés à la famille', x: 'Jeunes enfants, animaux, personne sensible : signalez-le, et l’aspiration, la chaleur ou le froid passent au premier plan.' },
        { t: 'Une parole franche sur vos affaires', x: 'Ce tapis se sauve, ce manteau non. Nous préférons un avis net à un faux espoir.' },
        { t: 'Un traitement suivi', x: 'Pièges, conseils de rangement, garantie d’un an : le travail continue une fois la parcelle nettoyée.' },
      ],
    },
    attente: {
      titre: 'En attendant notre venue à Osny : préparer le terrain sans disperser les mites',
      faire: [
        'Dessiner le **plan des rangements**, même sommaire, et y marquer les insectes vus.',
        'Vider une **seule zone** à la fois, puis la refermer.',
        'Évacuer les denrées atteintes dans un **sac noué**, hors du garage également.',
        'Regrouper les lainages douteux dans une **même pièce**, en sacs étanches.',
        'Dégager le bas des murs du **cellier** et de la remise.',
      ],
      eviter: [
        'Ouvrir **toutes les pièces** à la fois et mélanger leur contenu.',
        'Répandre une **poudre insecticide** sur les étagères à provisions.',
        'Verser du grain neuf sur un reste de grain **déjà infesté**.',
        'Remiser au grenier un tapis que l’on **n’a pas regardé** des deux côtés.',
        'Remplir l’étagère nettoyée **le soir même**.',
      ],
      note: 'De la laine tondue, de petites peaux à poils, et aucun fil de soie ? La piste de l’anthrène est sérieuse : lisez [comment naît une infestation d’anthrènes](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'À Osny, la surface compte, mais moins que le nombre de zones réellement touchées. Une maison de six pièces avec un seul placard infesté peut relever du premier tarif. Nous estimons le traitement sur photos, avant tout engagement.',
    garantie: {
      titre: 'Un an de garantie contre les mites à Osny : quatre saisons d’observation',
      paras: [
        'Une année couvre un cycle complet de votre maison : le rangement des lainages au printemps, les fenêtres ouvertes l’été, la ressortie des manteaux, le chauffage d’hiver. Si une mite doit reparaître, il y a de fortes chances que ce soit à l’une de ces occasions.',
        'Vous nous prévenez, photo à l’appui, et nous revenons examiner la zone concernée et ses voisines. Un nouveau traitement est réalisé si besoin. Un papillon isolé dans les premières semaines ne doit pas vous alarmer, il peut provenir d’un cocon ancien.',
      ],
    },
    pros: {
      titre: 'Professionnels d’Osny : des stocks qui tournent, des mites qui s’en vont',
      intro: 'Zones commerciales de l’Oseraie et de la Croix Saint-Siméon, parc d’activité, exploitations agricoles : la rotation est déjà votre métier. Nous l’appliquons aux nuisibles ([nos services aux entreprises](/professionnels)).',
      items: [
        { t: 'Commerces alimentaires', x: 'La règle du premier entré, premier sorti protège aussi des mites, à condition que le fond du rayon soit vidé et aspiré. Le traitement se fait sur ces emplacements libérés, avant réassort.' },
        { t: 'Cuisines de restaurant et cantines', x: 'Le règlement (CE) n° 852/2004 prévoit que les denrées soient tenues à l’abri des organismes nuisibles. Contrôle de la réserve sèche, assainissement des fentes, attestation datée : votre dossier est à jour.' },
        { t: 'Vente à la ferme et transformateurs', x: 'Farines, légumes secs, graines conditionnées sur place : nous inspectons la zone de stockage et celle d’ensachage, puis nous fixons avec vous les points à surveiller.' },
        { t: 'Musées, archives et associations', x: 'Uniformes, drapeaux, costumes de laine : une collection textile se traite par le froid ou par des gestes localisés, sans pulvérisation sur les pièces et sans denrée laissée à proximité.' },
      ],
    },
    prevention: {
      titre: 'Faire tourner sa maison : cinq soles contre les mites à Osny',
      items: [
        { t: 'La sole des provisions', x: 'Trois emplacements, dont un libre et propre. Vous avancez d’un cran chaque fois que le premier se vide.' },
        { t: 'La sole des lainages', x: 'Ce qui était au fond passe devant au début de l’automne. Ce qui n’a pas été porté de l’hiver est lavé, donné ou enfermé.' },
        { t: 'La sole des animaux', x: 'Un bac fermé pour les croquettes, un autre pour les graines, vidés à fond avant d’être remplis de nouveau.' },
        { t: 'La sole des tapis', x: 'On les tourne d’un demi-tour, on aspire l’envers, on change si possible la pièce où ils se trouvent.' },
        { t: 'La jachère', x: 'Une fois par an, une étagère ou un placard reste vide un mois. Vous verrez vite s’il en sort quelque chose.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Osny (95520) : quand il faut sauver la récolte',
      paras: [
        'Farine d’un boulanger envahie, buffet de fête à préparer, chambre d’enfant où tombent des larves : ces **urgences** ne patientent pas jusqu’à la semaine suivante. Nous prenons les appels chaque jour, soirs et jours fériés compris, sans relever nos prix.',
        'Au bout du fil, au **07 68 07 72 19**, un **exterminateur de mites** vous aide à isoler la bonne zone. Une photo par WhatsApp confirme l’espèce, le prix est posé, et le traitement à Osny est programmé.',
      ],
    },
    mairieNote: 'La **mairie** d’Osny n’a pas compétence pour des mites à l’intérieur d’une maison ou d’un appartement. Propriétaire occupant, vous décidez ; locataire, vous alertez le **bailleur** ; en immeuble, le **syndic**. Le service d’hygiène peut agir si un bâtiment délaissé ou insalubre entretient des insectes aux alentours.',
  },
}

export default fiche
