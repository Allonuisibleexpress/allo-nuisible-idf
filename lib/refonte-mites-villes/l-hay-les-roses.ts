// Mites à L’Haÿ-les-Roses (25/12/2026). Angle : ce qui décore (bouquets secs, tapis, coussins, tentures, chapeaux), dans la ville de la roseraie.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/l-hay-les-roses.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('94038', 'L’Haÿ-les-Roses')
const WIKI_VILLE = wiki('L’Haÿ-les-Roses', 'roseraie, quartiers, Bièvre, logement en 2021, géothermie, transports')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Un bouquet de fleurs séchées sur le buffet, un tapis de laine au salon, un chapeau de feutre accroché au mur : ce qui embellit un intérieur peut aussi nourrir des mites. À L’Haÿ-les-Roses, nous regardons vos objets décoratifs avec le même soin que vos placards, puis nous traitons là où vivent les larves.',
  societe: {
    titre: 'Mites à L’Haÿ-les-Roses (94240) : la société de désinsectisation qui inspecte aussi le décor',
    paras: [
      'On ouvre le placard à farine, on vide la penderie, et l’on passe dix fois devant la vraie source sans la voir, parce qu’elle est jolie. L’université du Kentucky range pourtant les **fleurs séchées** et les **compositions d’épis** parmi les refuges de la mite alimentaire. De son côté, la mite des vêtements mange la laine, la soie, le feutre, les plumes, le cuir et la fourrure, c’est-à-dire la matière de bien des tapis, coussins et tentures.',
      'Le sujet va bien à une commune qui a ajouté « les Roses » à son nom en **1914**, en l’honneur de sa roseraie. Que l’on soit rassuré : la liste des aliments à mites parle de végétaux **secs**, pas de massifs en fleurs. L’Haÿ-les-Roses compte **31 188 habitants** sur **3,90 km²** (Insee), avec 71,7 % d’appartements et 25,6 % de maisons en 2021 : le décor se trouve tantôt sur une étagère de cuisine, tantôt au mur d’un escalier de pavillon.',
      'Notre **société de désinsectisation** est installée à **Saint-Maurice**, dans le même département, et ses techniciens **Certibiocide** se déplacent tous les jours de la semaine. Ils distinguent aussi la mite de l’anthrène, dont la larve velue abîme les mêmes lainages sans laisser de soie : voyez notre page [anthrènes à L’Haÿ-les-Roses](/anthrenes/l-hay-les-roses) si vous trouvez de petites mues poilues au pied d’un rideau.',
    ],
  },
  chiffres: [
    { valeur: '31 188', texte: 'habitants à L’Haÿ-les-Roses, soit 8 006 par km² : des intérieurs très différents, du pavillon du centre à la grande résidence.', source: GEO },
    { valeur: '71,7 %', texte: 'des logements de la commune étaient des appartements en 2021 : cuisine, salon et chambre y sont à quelques pas les uns des autres.', source: WIKI_VILLE },
    { valeur: '1,3 cm', texte: 'environ : la longueur maximale de la larve de la mite des vêtements, blanc crème, facile à confondre avec un bout de fil.', source: UKY_609 },
    { valeur: '4 jours', texte: 'au congélateur à −18 °C : la durée indiquée pour assainir un petit sac de graines ou de denrées sèches.', source: UKY_612 },
  ],
  quartiers: {
    titre: 'Bouquets, tapis, coussins : ce que nous regardons dans chaque quartier de L’Haÿ-les-Roses',
    intro: 'Centre, Jardin Parisien, Lallier-Bicêtre, Blondeaux, Petit Robinson, Vallée-aux-Renards : la ville a **six quartiers**, à cheval sur le plateau de Longboyau et la vallée de la Bièvre. Voici cinq secteurs, et pour chacun un type d’objet que l’on oublie d’inspecter.',
    zones: [
      {
        nom: 'La roseraie et son parc : le bouquet que l’on fait sécher',
        texte: 'Le **parc de la Roseraie** entoure la collection de roses créée par Jules Gravereaux à la fin du XIXe siècle. Si vous aimez conserver des fleurs, retenez la règle : un bouquet sec gardé des années est un aliment possible pour la **mite alimentaire**, au même titre qu’un paquet de semoule. Nous inspectons les couronnes, les compositions sous cloche et les épis glissés dans un vase, surtout quand la cuisine a déjà été vidée et que des papillons volent encore.',
        photo: photoVille('l-hay-les-roses', 'roseraie-du-val-de-marne.jpg', 'Dôme treillagé couvert de rosiers à la Roseraie du Val-de-Marne', 'Le **dôme de la Roseraie** : sur pied, les roses ne regardent pas les mites. Séchées et oubliées sur un meuble, les fleurs figurent parmi leurs refuges.', 'C. Potez-Delpuech', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Dome_roseraie.jpg'),
      },
      {
        nom: 'Le Centre et l’église Saint-Léonard : tapis d’escalier et vieux fauteuils',
        texte: 'Le village s’est développé à partir de la **rue des Tournelles**, la plus ancienne de la commune, et l’on trouve dans le secteur des maisons jumelées et des maisons de maître. Dans une maison à étage, un chemin d’escalier en laine cache des bords et un envers que personne ne regarde ; c’est là que les larves de la **mite des vêtements** se tiennent. Nous soulevons le tapis marche après marche, puis nous sondons les coutures des fauteuils garnis de plumes ou de laine.',
        photo: photoVille('l-hay-les-roses', 'maison-avenue-general-leclerc.jpg', 'Maison jumelée à toit de tuiles et cheminées de brique, avenue du Général-Leclerc', 'Une **maison jumelée** de l’avenue du Général-Leclerc : derrière ce type de façade, le tapis d’escalier est le premier textile à retourner.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_2_Avenue_G%C3%A9n%C3%A9ral_Leclerc_-_L%27Ha%C3%BF-les-Roses_(FR94)_-_2026-10-24_-_1.jpg'),
      },
      {
        nom: 'Les résidences et le Jardin Parisien : l’étagère ouverte de la cuisine',
        texte: 'Dans un appartement, la décoration et les provisions partagent parfois la même planche : bocaux de pâtes colorées, tresse d’épis, sachets d’épices rapportés d’un voyage. L’effet est réussi, mais une jarre à couvercle de liège mal ajusté n’arrête rien. La ville est reliée depuis 1985, avec Chevilly-Larue et Villejuif, à un grand **réseau de chaleur géothermique** : dans un logement bien chauffé, le papillon de la mite alimentaire, qui demande environ 20 °C, peut sortir en plein hiver.',
        photo: photoVille('l-hay-les-roses', 'residence-du-coteau.jpg', 'Façades de brique et fenêtres alignées de la résidence du Coteau', 'La **résidence du Coteau** : en appartement, une étagère décorative chargée de denrées se contrôle comme un placard.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:R%C3%A9sidence_Coteau_-_L%27Ha%C3%BF-les-Roses_(FR94)_-_2022-05-19_-_1.jpg'),
      },
      {
        nom: 'La vallée de la Bièvre : pavillons, cabanons et mangeoires',
        texte: 'La rivière, longtemps recouverte, coule de nouveau à l’air libre le long de l’**avenue Flouquet** depuis 2016. Côté jardins, deux objets d’ornement méritent un coup d’œil : la mangeoire, à cause du sac de **graines pour oiseaux** qui va avec, et le nichoir ancien, car un nid abandonné garni de plumes peut faire vivre des larves de mites des vêtements. Dites-nous où vous rangez les graines : la réponse évite parfois de vider toute la cuisine.',
        photo: photoVille('l-hay-les-roses', 'bievre-avenue-flouquet.jpg', 'La Bièvre entre deux talus herbeux, avec passerelle et rambarde, avenue Flouquet', 'La **Bièvre avenue Flouquet** : dans les jardins du vallon, graines de mangeoire et vieux nids intéressent chacun une espèce de mite.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:L%27Ha%C3%BF-les-Roses_Bi%C3%A8vre_av._Flouquet.jpg'),
      },
      {
        nom: 'Lallier et la ligne 14 : le premier appartement que l’on aménage',
        texte: 'Autour de la station **L’Haÿ-les-Roses** de la ligne 14, un logement neuf ou repris se meuble de pièces chinées : kilim, pouf de laine, coussin de plumes, manteau vintage suspendu en guise de déco. Un textile d’occasion peut arriver avec ses œufs. Avant de l’installer, un lavage à chaud, un nettoyage à sec ou un séjour au congélateur en sac étanche s’impose. S’il est trop grand pour cela, montrez-le-nous en photo avant de le dérouler.',
        photo: photoVille('l-hay-les-roses', 'metro-ligne-14.jpg', 'Entrée vitrée de la station L’Haÿ-les-Roses de la ligne 14', 'La **station de la ligne 14** : quand on s’installe avec un kilim ou un pouf d’occasion, on vérifie la laine avant de poser les meubles.', 'Matgrt', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Entr%C3%A9e_L%27Ha%C3%BF-les-Roses_(ligne_14).jpg'),
      },
    ],
  },
  especes: {
    titre: 'Fleurs séchées ou tapis de laine : à chaque décor sa mite, en quatre images',
    intro: 'Deux papillons, deux goûts. Le premier s’intéresse à ce qui vient du champ, le second à ce qui vient de l’animal. Comparez avec ce que vous avez sous les yeux ; en cas d’hésitation, envoyez votre photo par WhatsApp.',
    items: [
      {
        nom: 'La mite des graines, des farines et des bouquets',
        texte: 'La **pyrale des fruits secs** porte des ailes à deux tons : gris clair près du corps, cuivre vers l’extrémité. Posée sur un mur blanc, elle ressemble à une écharde bicolore. Elle pond **100 à 300 œufs** dans une denrée sèche, et ses larves font le reste : fruits secs, noix, céréales, thé, cacao, mais aussi épis et fleurs d’ornement.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** et ses deux teintes : si elle tourne près d’un bouquet sec, examinez-le avant le placard.' },
      },
      {
        nom: 'Un papillon mort dans la corbeille à fruits secs',
        texte: 'Trouver un adulte sans vie dans une coupe décorative donne une bonne indication : il est né tout près. Remuez les noix, cherchez un voile de **soie** et une petite chenille **blanc sale ou rosée**, longue de 12 à 14 mm. Une coupe garnie une fois pour toutes, jamais renouvelée, est un foyer classique que l’on ne soupçonne pas, justement parce qu’on la voit tous les jours.',
        photo: { ...PH_PLODIA, legende: '**Plodia interpunctella** vue de près, morte : la base claire des ailes reste reconnaissable.' },
      },
      {
        nom: 'La mite des tapis, des coussins et des lainages',
        texte: 'Dorée, sans dessin, longue de **7 à 10 mm**, elle s’échappe vers l’ombre dès qu’on déplace un cadre ou un coussin. Le papillon ne se nourrit pas. Ses larves, elles, mangent la laine, la plume et le feutre pendant une durée qui varie d’**un mois à deux ans** selon les conditions. Un objet décoratif que l’on ne bouge jamais leur laisse tout ce temps.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un éclat doré qui file sous un tapis plutôt que vers la lampe.' },
      },
      {
        nom: 'Ce qu’il reste d’une étoffe attaquée',
        texte: 'Fibres rasées par plaques, trous sans forme, grains minuscules de la **couleur du tissu** : ces grains sont des crottes de larves. Des **fourreaux ou des plaques de soie** accompagnent le dégât. Sur une tenture ou un tapis mural, l’envers peut être plus abîmé que l’endroit. Décrochez avant de conclure que tout va bien.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage rongé** : les petits grains sombres sont des crottes, pas de la poussière.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi un bel intérieur de L’Haÿ-les-Roses peut garder des mites pendant des mois',
    paras: [
      'Parce qu’un objet décoratif **ne bouge pas**. Un pull que l’on porte régulièrement est rarement atteint : le mouvement et le lavage dérangent les larves. Un coussin de laine posé là pour la couleur, une tapisserie, un chapeau accroché dans l’entrée n’ont ni l’un ni l’autre. Même logique en cuisine, où un paquet de riz se vide en quelques semaines tandis qu’une guirlande de maïs sec reste au mur d’une année sur l’autre.',
      'Parce qu’on ne le classe pas dans la bonne case. Interrogé sur ses provisions, on ne pense pas forcément à citer le **centre de table**. Interrogé sur ses lainages, on peut oublier le **pouf** ou le feutre collé sous les pieds d’une lampe. Notre questionnaire de départ contient donc une phrase simple : « Qu’avez-vous chez vous qui soit en laine, en plume, en cuir, en épis ou en fleurs, sans être rangé ? »',
      'Parce que les deux infestations peuvent se croiser. Un même salon ouvert sur la cuisine peut réunir une coupe de fruits secs et un tapis berbère : deux papillons différents, deux foyers, et l’impression d’un seul problème. L’un tourne autour de la lampe, l’autre fuit la lumière. Tant que l’on n’a pas nommé les deux, on en soigne un et l’on croit que le **traitement** a échoué.',
      'Parce qu’on hésite à toucher à ce qui a une histoire. Le bouquet de mariée, la descente de lit d’une grand-mère, l’oiseau naturalisé d’un oncle : jeter fait mal, alors on repousse. Bonne nouvelle, bien des objets se sauvent quand le traitement commence tôt. C’est aussi pour cela qu’une photo envoyée au premier doute vaut mieux qu’un grand ménage décidé six mois plus tard.',
    ],
  },
  intervention: {
    titre: 'Notre traitement des mites à L’Haÿ-les-Roses (94240), du salon à la cuisine',
    etapes: [
      { t: 'Vos photos, et une vue large de la pièce', x: 'L’insecte ou le dégât en gros plan, puis la pièce entière : c’est la seconde image qui montre le bouquet sur le buffet ou la peau de mouton sur le fauteuil. Nous vous répondons avec un nom d’espèce et un prix, à partir de **120 € TTC pour une pièce**, sur devis au-delà ([grille des tarifs mites](/tarifs/mites)).' },
      { t: 'Le tour des objets exposés', x: 'Sur place, le technicien commence par ce qui se voit : tapis, coussins, tentures, compositions sèches, étagères ouvertes. Il passe ensuite à ce qui se cache, paquets, penderie, plinthes, angle du plafond. Chaque objet reçoit un verdict : sain, à soigner, à écarter.' },
      { t: 'Le soin, matière par matière', x: 'Aspiration des bords, des plis et des fentes ; **vapeur sèche** sur les tapis et sièges qui la supportent ; mise au **froid** des petites pièces délicates en sac étanche ; **insecticide ciblé** dans les interstices, le long des plinthes et derrière les meubles. Le produit ne va ni sur l’étoffe, ni sur la literie, ni près d’un aliment.' },
      { t: 'La remise en place, puis le contrôle', x: 'On ne réinstalle que ce qui est propre. Un piège à phéromones, qui n’attire que les mâles, sert ensuite de témoin du traitement. Vous gardez une attestation si votre bailleur ou votre syndic en veut une, et une **garantie d’un an** avec un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à L’Haÿ-les-Roses (94240) : cinq décors pris en exemple',
    cas: [
      { t: 'La couronne d’épis au-dessus de la porte', x: 'Imaginons une cuisine impeccable, toute en bocaux, où des papillons apparaissent malgré tout. Au-dessus du passage, une couronne de blé et de fleurs sèches. Nous la glissons dans un sac fermé, nous examinons le mur et le plafond autour pour trouver les cocons, puis nous traitons les fentes. Les bocaux, eux, restent où ils sont.' },
      { t: 'Le tapis de laine sous une table basse', x: 'Situation type : le centre est intact, le bord glissé sous le meuble est rasé. Les larves préfèrent les zones que l’on ne foule pas. Aspiration recto verso, vapeur sèche si la fibre l’accepte, traitement des plinthes proches. Si la trame est trop atteinte, le technicien vous le dit avant de commencer, pas après.' },
      { t: 'La tenture rapportée de voyage', x: 'Soie et laine, pendue contre un mur froid : l’endroit paraît parfait, l’envers est couvert de petits fourreaux. Une pièce fragile ne se pulvérise pas. Elle passe au froid pendant au moins deux semaines, et c’est le mur, la tringle et la plinthe qui reçoivent notre traitement.' },
      { t: 'La vitrine d’un fleuriste ou d’une décoratrice', x: 'Prenons une boutique qui vend des fleurs séchées ou des coussins de laine. Une composition infestée peut en contaminer d’autres. Nous isolons les lots douteux avec le commerçant, traitons étagères et arrière-boutique en dehors de l’ouverture, et posons des pièges de surveillance. Devis selon la surface.' },
      { t: 'Le chapeau de feutre et les gants de cuir', x: 'Accrochés dans l’entrée pour leur allure, jamais portés. L’université du Kentucky cite précisément l’**écharpe ou le chapeau oublié** parmi les points de départ d’une infestation. Dans ce cas type, nous contrôlons le vestiaire, puis les manteaux voisins, avant que la penderie de la chambre soit touchée à son tour.' },
    ],
  },
  quiPaie: {
    titre: 'Locataire ou propriétaire à L’Haÿ-les-Roses : à qui revient la facture des mites ?',
    paras: [
      'Posez-vous la question de l’objet. Si les larves vivent dans **vos** affaires, un tapis, une réserve de noix, un bouquet, la dépense vous revient en principe : c’est votre mobilier, pas le bâtiment, qui les héberge. Cela vaut dans un pavillon comme dans une résidence.',
      'Si en revanche les cocons étaient déjà dans la cuisine équipée ou la moquette le jour de l’entrée, le bail change la donne. L’article 6 de la **loi du 6 juillet 1989** demande au propriétaire un logement exempt d’espèces nuisibles et parasites, et service-public.fr compte l’absence d’animaux nuisibles parmi les critères du logement décent. Prenez des photos datées et écrivez-lui avant de meubler.',
      'Reste l’immeuble. Un local vélo où dort une vieille moquette de laine, une gaine où un nid abandonné s’est accumulé : cela relève du **bailleur ou du syndic**, et la désinsectisation des parties communes figure dans les charges récupérables. Notre attestation indique l’espèce et les lieux traités. Pour les cas litigieux, lisez [qui paie contre les nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Mes roses séchées peuvent-elles vraiment abriter des mites ?', a: 'Oui, les fleurs séchées sont citées par l’université du Kentucky parmi les supports de la mite alimentaire. Cherchez de la soie entre les pétales, de petites chenilles et des papillons à proximité. Un bouquet atteint part dans un sac noué, et le traitement porte sur la pièce ; un bouquet sain se garde mieux sous une cloche bien fermée.' },
    { q: 'Vivre près de la roseraie augmente-t-il le risque d’avoir des mites ?', a: 'Rien ne permet de l’affirmer. Les denrées et matières citées par les sources sont sèches ou d’origine animale : farine, graines, épis, laine, plumes. Un rosier vivant n’en fait pas partie. Le point de départ d’une infestation se trouve en général à l’intérieur de la maison.' },
    { q: 'Quel est le prix d’un traitement contre les mites à L’Haÿ-les-Roses ?', a: 'Pour une pièce, salon, cuisine ou penderie, il débute à **120 € TTC**. Un pavillon entier, plusieurs tapis ou une boutique donnent lieu à un devis gratuit, établi sur photos ou par téléphone ([détail des prix](/tarifs/mites)).' },
    { q: 'Comment inspecter un grand tapis de laine sans le sortir ?', a: 'Repliez un bord après l’autre et regardez l’envers à la lampe, surtout sous le canapé et contre le mur. Fils de soie, grains de la couleur de la laine, zones lisses : trois signes suffisent pour nous envoyer une photo. Passez l’aspirateur lentement sur les deux faces en attendant.' },
    { q: 'J’ai chiné un coussin de plumes pour mon appartement du Jardin Parisien : que faire avant de l’utiliser ?', a: 'Gardez-le en sac étanche tant que vous ne l’avez pas traité. Selon l’étiquette : lavage à chaud, sèche-linge, nettoyage à sec, ou congélation d’au moins deux semaines entre −18 et −20 °C. Un coussin dont la couture est déjà ouverte et garnie de soie ne mérite pas ces efforts.' },
    { q: 'Les coques, graines et pâtes colorées d’un vase décoratif attirent-elles les mites ?', a: 'Elles peuvent les nourrir : noix, légumineuses et pâtes figurent parmi les denrées de la pyrale. Un vase ouvert équivaut à un paquet ouvert. Choisissez un contenant à fermeture étanche, ou passez les petites quantités quatre jours au congélateur à −18 °C avant de composer votre décor.' },
    { q: 'Ma maison du Centre a des rideaux de laine : sont-ils menacés ?', a: 'Les plis hauts, l’ourlet et la partie cachée par un meuble sont les zones à surveiller. Un rideau tiré matin et soir est dérangé en permanence ; un rideau décoratif immobile, non. Faites-le nettoyer à sec s’il porte des traces, et montrez-nous la plinthe située dessous.' },
    { q: 'Le chauffage de ma résidence favorise-t-il les mites en hiver ?', a: 'La chaleur les aide, d’où qu’elle vienne. La mite alimentaire peut se reproduire en toute saison dès que la pièce atteint environ 20 °C, et les larves de la mite des vêtements se portent au mieux vers 28 °C. Un tapis posé près d’un radiateur mérite donc un contrôle régulier, et un traitement dès les premières larves.' },
    { q: 'Peut-on sauver un tapis déjà rongé ?', a: 'Si la trame tient, oui : le traitement arrête les larves, et un professionnel du tissage peut ensuite réparer le velours. Nous ne réparons pas, mais nous vous disons si la pièce vaut la dépense. Ce qui ne sert à rien, c’est de restaurer un tapis avant d’avoir éliminé le foyer.' },
    { q: 'Un papillon doré sort de derrière un tableau : est-ce grave ?', a: 'C’est un signal, pas une catastrophe. La mite des vêtements cherche l’ombre et le calme, un cadre lui offre les deux. Regardez ce qui l’entoure : tenture, fauteuil, tapis, manteau. L’adulte ne mange pas ; ce sont ses larves qu’il faut localiser, dans une matière animale toute proche.' },
    { q: 'Quelle différence avec les petites bêtes qui trouent mes livres ou mes draps ?', a: 'Les larves de mites des vêtements s’attaquent à la laine, à la soie, à la fourrure, aux plumes, au feutre et au cuir. Un drap de coton ou un livre abîmé oriente vers une autre cause. Notre page [identifier un nuisible](/identifier-nuisible) permet de comparer les suspects en photos.' },
    { q: 'Les larves de mites alimentaires vont-elles aussi dans les tapis ?', a: 'Non, elles se nourrissent de denrées végétales, pas de laine. Mais une larve qui a fini de grandir quitte son aliment et marche jusqu’à un angle pour y tisser son cocon : on peut donc la croiser loin du paquet. L’article sur [les différences entre les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) vous aidera.' },
    { q: 'Puis-je vaporiser moi-même un insecticide sur le canapé ?', a: 'Nous vous le déconseillons. Un textile de contact ne se pulvérise pas, et le jet n’atteint ni les coutures ni l’envers où se tiennent les larves. En attendant un traitement adapté, aspirez, isolez les coussins en sac fermé et laissez le technicien choisir entre vapeur sèche, froid et traitement des fentes voisines.' },
    { q: 'Les mites transmettent-elles une maladie ?', a: 'Aucune des deux espèces n’est connue pour cela, et elles ne piquent pas. Des réactions allergiques sont possibles avec la mite des vêtements. Si vous éternuez surtout au lit, une autre piste existe : les [acariens à L’Haÿ-les-Roses](/acariens/l-hay-les-roses). Pour un symptôme, voyez un médecin.' },
    { q: 'Que valent les blocs de cèdre et les sachets parfumés dans une penderie décorée ?', a: 'Ils sentent bon, c’est à peu près tout ce qu’on peut leur demander : le cèdre est rarement efficace d’après l’université du Kentucky. Si vous héritez d’anciennes boules à base de paradichlorobenzène, sachez que cette substance est interdite comme biocide dans l’Union européenne depuis 2008.' },
    { q: 'Combien de temps faut-il pour ne plus voir de papillons ?', a: 'Des adultes peuvent encore naître de cocons déjà formés après notre venue. Le cycle de la mite alimentaire dure de 30 à 300 jours, typiquement 50 ; celui de la mite des vêtements est encore plus variable. Fiez-vous à la tendance : moins de captures, aucune larve neuve.' },
    { q: 'Faut-il renoncer aux fleurs séchées et aux tapis après une infestation ?', a: 'Pas du tout. Il faut seulement les traiter comme des choses vivantes : on les regarde de près, on les nettoie, on les remplace. Un tapis retourné et aspiré à chaque saison, un bouquet renouvelé, et la maison garde son caractère sans nourrir personne.' },
    { q: 'Mes enfants jouent sur le tapis traité : quelles précautions ?', a: 'Le tapis lui-même reçoit une aspiration et de la vapeur sèche, pas de pulvérisation. Quand un insecticide est utilisé dans les fentes voisines, le technicien vous indique le délai avant de réoccuper la pièce. Signalez-lui aussi la présence d’un chat, d’un chien ou d’un aquarium.' },
    { q: 'Traitez-vous aussi les mites autour de L’Haÿ-les-Roses ?', a: 'Oui, dans toutes les communes limitrophes : [Villejuif](/mites/villejuif), [Cachan](/mites/cachan), [Bourg-la-Reine](/mites/bourg-la-reine), [Antony](/mites/antony), [Fresnes](/mites/fresnes) et [Chevilly-Larue](/mites/chevilly-larue). La méthode complète est décrite sur la page [traitement des mites](/services/mites).' },
    { q: 'Comment joindre un exterminateur de mites depuis L’Haÿ-les-Roses ?', a: 'Par téléphone au **07 68 07 72 19** ou par WhatsApp, avec deux ou trois photos : l’insecte, l’objet suspect, la pièce. Nous intervenons 7j/7, y compris le soir et le week-end sans majoration, et le devis est gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VILLE,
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
      titre: 'Se débarrasser des mites à L’Haÿ-les-Roses (94240) sans sacrifier son intérieur',
      points: [
        '**Le décor compte** : bouquets secs, épis, tapis, coussins et tentures peuvent être le foyer.',
        '**Du champ ou de l’animal** : la matière attaquée désigne l’espèce.',
        '**À partir de 120 € TTC** pour une pièce, devis gratuit pour le reste ([tarifs](/tarifs/mites)).',
        '**Rien sur les étoffes** : le produit reste dans les fentes, les tissus passent à la vapeur ou au froid.',
        '**Sauver d’abord** : on ne jette que ce qui est perdu.',
        '**Garantie 1 an**, attestation remise sur demande.',
        '**Urgence** prise en charge tous les jours, soir et week-end au même prix.',
      ],
    },
    barometre: 'Tailles, durées, températures et refuges cités sur cette page viennent d’universités, d’organismes publics ou de Wikipédia, avec le lien en bas. Deux lectures pour continuer : [d’où sortent les mites de cuisine](/blog/mites-alimentaires-cuisine) et [les mites des vêtements, de l’origine à la prévention](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Une larve poilue plutôt que lisse ? Ce n’est pas une mite. Notre dossier sur [l’anthrène, son origine et son traitement](/blog/anthrenes-origine-traitement) explique pourquoi les deux insectes se retrouvent sur les mêmes tapis.',
    methodes: {
      titre: 'Laine, plume, bois, fleurs : la bonne méthode d’élimination pour chaque matière',
      intro: 'Un intérieur décoré mélange des supports que l’on ne traite pas de la même manière. Nous disposons de toutes les techniques et nous choisissons par matière, devant vous.',
      items: [
        { t: 'Sur le tapis et le canapé : la vapeur sèche', x: 'La chaleur traverse la fibre et atteint œufs et larves, sans résidu. Nous faisons un essai discret sur un coin, car certaines teintures et certaines colles ne l’aiment pas. Le dessous est traité autant que le dessus.' },
        { t: 'Sur la soie, la plume, le feutre : le froid', x: 'La pièce est emballée hermétiquement, puis maintenue entre −18 et −20 °C pendant deux semaines au minimum. C’est long, mais ni la couleur ni la forme n’en souffrent comme elles souffriraient d’un lavage.' },
        { t: 'Sur le meuble et la plinthe : l’aspiration fine', x: 'Trous de fixation, dos de bibliothèque, joints d’étagère : un embout étroit retire cocons et débris. C’est un travail patient, sans lequel les autres étapes perdent leur intérêt.' },
        { t: 'Dans la fente : l’insecticide professionnel', x: 'Quand les larves se sont dispersées, une application précise par un technicien Certibiocide complète l’ensemble. Elle vise le bâti, jamais l’objet décoratif, et se décide au cas par cas.' },
        { t: 'Au mur : le piège à phéromones, pour vérifier', x: 'Discret, il capture des mâles et renseigne sur ce qui vole encore. Posé seul, il laisse les femelles pondre tranquillement ; posé après un traitement, il devient un bon instrument de mesure.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons d’appeler notre société de désinsectisation à L’Haÿ-les-Roses',
      items: [
        { t: 'Un œil sur tout ce qui est exposé', x: 'Nous n’arrêtons pas la visite à la porte du placard : le salon, l’entrée et l’escalier sont inspectés.' },
        { t: 'Le respect des pièces auxquelles vous tenez', x: 'Rien n’est jeté sans votre accord, et nous disons franchement ce qui peut être sauvé.' },
        { t: 'Un montant annoncé sur photos', x: 'Vous connaissez le prix avant notre déplacement ; le soir et le week-end ne le changent pas.' },
        { t: 'Des techniciens Certibiocide', x: 'Ils savent quand un produit est utile et, tout aussi bien, quand il ne l’est pas.' },
        { t: 'Une arrivée discrète', x: 'Sur demande, le véhicule est banalisé : vos voisins n’ont pas à savoir ce qui vivait dans le tapis.' },
        { t: 'Un an de garantie', x: 'Si des larves réapparaissent, nous reprenons la recherche et le traitement si besoin.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à L’Haÿ-les-Roses : manipuler les objets suspects sans rien disperser',
      faire: [
        'Prendre en photo l’objet **à sa place**, avant de le déplacer.',
        'Glisser bouquets et couronnes douteux dans un **sac bien noué**.',
        'Retourner un coin de **chaque tapis** et noter ce que vous voyez.',
        'Mettre coussins et plaids suspects en **sac fermé**, un par sac.',
        'Dresser la liste des objets en **laine, plume, cuir ou feutre** de la maison.',
      ],
      eviter: [
        'Déplacer le tapis infesté dans **une autre chambre**.',
        'Parfumer la pièce pour faire fuir les **papillons**.',
        'Offrir ou revendre un textile **avant de l’avoir fait contrôler**.',
        'Pulvériser une **étoffe ancienne** avec un aérosol du commerce.',
        'Remettre des denrées dans une **coupe décorative** non nettoyée.',
      ],
      note: 'Si vous trouvez aussi des insectes plats qui se sauvent sur le carrelage la nuit, prévenez-nous : ce second problème relève plutôt des [cafards à L’Haÿ-les-Roses](/cafards/l-hay-les-roses).',
    },
    tarifsIntro: 'À L’Haÿ-les-Roses, ce qui fait varier le devis, c’est le nombre de pièces et de textiles à reprendre un par un. Un bouquet infesté dans une cuisine et trois tapis dans une maison à étage ne demandent pas le même traitement.',
    garantie: {
      titre: 'Un an de garantie pour votre logement de L’Haÿ-les-Roses, tapis et coussins compris',
      paras: [
        'La garantie porte sur l’infestation traitée. Pendant **douze mois**, si vous trouvez de nouvelles larves, des fourreaux de soie frais ou des captures qui augmentent, vous nous écrivez avec une photo et nous revenons si besoin. Un papillon isolé dans les premiers temps ne veut pas dire que l’opération est à refaire.',
        'En échange, nous vous demandons deux choses : tenir les denrées en contenants fermés, y compris celles qui décorent, et faire contrôler tout textile de laine ou de plume **avant** de l’introduire. Un nouveau tapis arrivé infesté ouvrirait une nouvelle histoire, sans rapport avec la première.',
      ],
    },
    pros: {
      titre: 'Fleuristes, hôtels, restaurants de L’Haÿ-les-Roses : quand le décor accueille du public',
      intro: 'Dans un lieu ouvert à la clientèle, un papillon qui se pose sur une table se remarque. Nous préparons le passage avec vous, en dehors de vos horaires, et nous laissons une trace écrite.',
      items: [
        { t: 'Fleuristes et boutiques de décoration', x: 'Fleurs stabilisées, épis, vannerie garnie de laine : tri des lots, traitement des rayonnages, surveillance par pièges.' },
        { t: 'Restaurants et salons de thé', x: 'Bocaux d’apparat, sacs de farine, vrac de thé : la réserve et la salle sont vues ensemble. Le règlement (CE) n° 852/2004 impose de maîtriser les nuisibles là où l’on manipule des denrées.' },
        { t: 'Hôtels et chambres meublées', x: 'Descentes de lit, plaids, têtes de lit garnies : inspection chambre par chambre, vapeur sèche sur les supports adaptés.' },
        { t: 'Associations et salles de spectacle', x: 'Costumes, rideaux de scène, accessoires en feutre ou en plumes : un vestiaire peu ouvert mérite un contrôle. Autres métiers : voir [nos services aux professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Garder un intérieur chaleureux et sans mites à L’Haÿ-les-Roses : cinq réflexes',
      items: [
        { t: 'Donner une durée de vie aux bouquets', x: 'Notez la date sous le vase. Une composition sèche se renouvelle ; elle ne se transmet pas de génération en génération.' },
        { t: 'Faire tourner les tapis', x: 'Changer le sens deux fois par an expose les bords cachés et permet d’aspirer l’envers.' },
        { t: 'Remplir les bocaux d’étagère avec parcimonie', x: 'De petites quantités, un vrai joint, un lavage entre deux remplissages : le décor reste, l’élevage non.' },
        { t: 'Contrôler les trouvailles', x: 'Brocante, héritage, don : tout ce qui contient de la laine passe par le nettoyage ou le congélateur avant d’entrer au salon.' },
        { t: 'Retirer les vieux nids', x: 'Un nid vide sous un auvent ou dans un nichoir garde des plumes. Une fois les oiseaux partis pour de bon, on l’enlève.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à L’Haÿ-les-Roses (94240) : un numéro, tous les jours',
      paras: [
        'Une robe de cérémonie à sortir dans quelques jours, un tapis de valeur qui perd ses fibres, une salle de restaurant où volent des papillons : dites-nous que c’est une **urgence** et pourquoi. Nous vous expliquons d’abord comment isoler la pièce atteinte, pour que le dégât s’arrête là.',
        'Au **07 68 07 72 19** ou sur WhatsApp, un **exterminateur de mites** regarde vos images, chiffre l’intervention et vous propose un rendez-vous à L’Haÿ-les-Roses, week-end compris, sans supplément.',
      ],
    },
    mairieNote: 'La **mairie** de L’Haÿ-les-Roses n’intervient pas dans un salon ou une penderie. Tournez-vous vers votre **propriétaire** si le logement était infesté à l’entrée, vers le **syndic** ou le bailleur pour une cave ou une gaine commune. La commune reste l’interlocuteur d’un logement réellement insalubre.',
  },
}

export default fiche
