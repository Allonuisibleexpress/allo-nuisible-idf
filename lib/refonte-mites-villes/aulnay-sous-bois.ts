// Mites à Aulnay-sous-Bois (25/12/2026). Angle : jusqu’où aller soi-même. Les gestes à la portée de chacun, le seuil où il faut appeler, du pavillon de Nonneville à la Rose-des-Vents.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/aulnay-sous-bois.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('93005', 'Aulnay-sous-Bois')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Ouvrir ses paquets, laver ses pulls, aspirer sous un tapis : vous savez faire. Déloger des larves d’une rainure ou comprendre pourquoi elles reviennent, c’est autre chose. À Aulnay-sous-Bois, nous vous disons honnêtement où s’arrête votre part contre les mites et à partir de quand un traitement devient nécessaire.',
  societe: {
    titre: 'Mites à Aulnay-sous-Bois (93600) : ce que vous pouvez faire, ce que nous faisons',
    paras: [
      'Une poignée de farine à jeter n’appelle pas forcément un professionnel. Six chenilles au plafond, si. Entre les deux, on hésite, on attend, et la cuisine se remplit. Cette page sert à **placer le curseur**. Elle vaut pour la **mite alimentaire**, qui vit de vos denrées sèches, et pour la **mite des vêtements**, qui vit de laine, de soie, de plumes ou de cuir. Les gestes ne sont pas les mêmes, le seuil d’alerte non plus.',
      'Aulnay-sous-Bois s’étend sur **16,15 km²** et compte **87 599 habitants** (Insee). D’après Wikipédia, les zones pavillonnaires occupent **44 %** du territoire, et **40,2 %** des logements étaient des maisons en 2020. Avec un garage, un grenier et un abri à passer en revue, le tri d’un dimanche ne couvre pas tout. En appartement, à la Rose-des-Vents ou au Gros-Saule, la surface est moindre, mais le voisinage compte.',
      'Notre **société de désinsectisation** se déplace depuis Saint-Maurice, tous les jours de la semaine, avec des techniciens **Certibiocide**. Vous pouvez aussi nous écrire sans intention de réserver : une photo, une question, et nous vous disons si l’affaire est à votre portée. Pour les insectes rampants du jardin, voyez plutôt [les fourmis à Aulnay-sous-Bois](/fourmis/aulnay-sous-bois).',
    ],
  },
  chiffres: [
    { valeur: '87 599', texte: 'habitants à Aulnay-sous-Bois sur 16,15 km² : une ville étendue, où l’on passe de la tour au pavillon en quelques arrêts de bus.', source: GEO },
    { valeur: '40,2 %', texte: 'de maisons parmi les logements aulnaysiens en 2020 : plus de pièces annexes, donc plus d’endroits à contrôler soi-même.', source: { label: 'Wikipédia, Aulnay-sous-Bois (habitat et logement)', url: 'https://fr.wikipedia.org/wiki/Aulnay-sous-Bois' } },
    { valeur: '50 jours', texte: 'environ pour un cycle ordinaire de mite alimentaire : si vos efforts n’ont rien donné au bout de ce délai, le foyer est ailleurs.', source: WIKI_EN_PLODIA },
    { valeur: '7 à 10 mm', texte: 'pour une mite des vêtements adulte. Elle est petite, elle se cache : ne pas la voir ne prouve pas son absence.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'Maison ou appartement à Aulnay-sous-Bois : votre part du travail selon le quartier',
    intro: 'Grands ensembles au nord, bourg ancien au centre, pavillons au sud de la voie ferrée : le bâti décide du nombre de recoins, et donc du moment où l’on a besoin d’aide. Nous avons classé cinq secteurs du plus accessible au plus exigeant.',
    zones: [
      {
        nom: 'La Rose-des-Vents et le parc Robert-Ballanger',
        texte: 'Édifiée à partir de **1969**, la **Rose-des-Vents** est d’abord une affaire d’appartements. Votre part, avant tout traitement : vider les placards de cuisine, transvaser, passer l’aspirateur dans les trous de tablettes. En une soirée, c’est faisable. Notre part commence si les papillons reparaissent **malgré des denrées bien closes** : il faut alors regarder le plafond, la gaine et le palier, avec le bailleur si plusieurs étages sont touchés.',
        photo: photoVille('aulnay-sous-bois', 'parc-ballanger-2.jpg', 'Les pelouses vallonnées et le plan d’eau du parc Robert-Ballanger, des tours à l’horizon', 'Le **parc Robert-Ballanger** et les tours du nord : en appartement, un tri complet des placards est le premier pas contre les mites.', 'Hervé Suaudeau', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Aulnay-sous-Bois,_Parc_Robert_Ballanger.jpg'),
      },
      {
        nom: 'Le Vieux Pays et l’église Saint-Sulpice',
        texte: 'Le premier village d’Aulnay, autour de son **église** et de sa ferme. Murs épais, dépendances, meubles que l’on ne déplace plus : le contrôle est possible, mais il demande du temps. Regardez vous-même **les tapis et le bas des armoires**. Laissez-nous les planchers et les boiseries, où les larves de la mite des vêtements s’enfoncent hors de portée d’un aspirateur domestique.',
        photo: photoVille('aulnay-sous-bois', 'saint-sulpice-2.jpg', 'L’église Saint-Sulpice d’Aulnay-sous-Bois, ses murs anciens et son petit clocher derrière les arbres', 'L’**église Saint-Sulpice**, au Vieux Pays : dans une maison ancienne, les boiseries réclament plus qu’un aspirateur domestique.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_St_Sulpice_-_Aulnay_Bois_-_2020-08-22_-_1.jpg'),
      },
      {
        nom: 'Centre-Gare et Chanteloup',
        texte: 'Depuis l’ouverture de la **gare en 1875**, les quartiers du sud se sont couverts de maisons. Entre RER, T4 et pavillons, on y trouve des logements de toutes tailles. Le point délicat n’est pas la cuisine, que l’on trie bien, mais **la réserve secondaire** : cellier, buanderie, étagère du sous-sol. Faites-en la liste par écrit. Si elle dépasse cinq endroits, un œil extérieur fait gagner du temps.',
        photo: photoVille('aulnay-sous-bois', 'gare.jpg', 'Le bâtiment de la gare d’Aulnay-sous-Bois', 'La **gare d’Aulnay** : dans les maisons du sud, cellier et buanderie s’ajoutent à la cuisine quand on cherche des mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Aulnay_Bois_-_Aulnay-sous-Bois_(FR93)_-_2022-08-20_-_1.jpg'),
      },
      {
        nom: 'Nonneville et le canal de l’Ourcq',
        texte: 'Des avenues de pavillons, des jardins, et le **canal** au sud-est, vers Livry-Gargan. Un jardin attire les oiseaux ; un nid abandonné sous le toit peut nourrir des larves de mites des vêtements, un sac de graines celles de la mite alimentaire. Le sac, vous pouvez vous en charger. **La toiture, non** : ne prenez pas d’échelle pour quelques plumes, signalez-nous plutôt l’endroit.',
        photo: photoVille('aulnay-sous-bois', 'canal-ourcq-berges.jpg', 'Le canal de l’Ourcq à Aulnay-sous-Bois entre deux talus, des pavillons sur la rive droite', 'Le **canal de l’Ourcq** et ses pavillons : nid vide et graines pour oiseaux sont deux points de départ classiques des mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Canal_Ourcq_Aulnay_Bois_3.jpg'),
      },
      {
        nom: 'Le Sausset et les zones d’activité du nord',
        texte: 'Les zones industrielles couvrent **30 %** de la commune, selon Wikipédia, à proximité du **parc du Sausset**. Dans un entrepôt, une cuisine collective ou une plateforme de stockage, le tri maison atteint vite sa limite : volumes, hauteur, traçabilité. L’équipe isole le lot suspect ; le reste, inspection, traitement du bâtiment et surveillance, demande une **intervention organisée**, sur devis.',
        photo: photoVille('aulnay-sous-bois', 'sausset-panorama.jpg', 'Panorama du parc du Sausset, son grand lac, ses prairies et des tours au loin', 'Le **parc du Sausset**, au nord de la ville : dans les locaux d’activité, un lot infesté se traite avec un professionnel.', 'Hervé Suaudeau : User:Suaudeau', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Aulnay-sous-Bois,_parc_du_Sausset.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître soi-même la mite que l’on a à Aulnay-sous-Bois, en quatre photos',
    intro: 'Voici la première chose que vous pouvez faire sans nous. Prenez votre temps, une lampe, et comparez. En cas d’hésitation, WhatsApp est là : nous confirmons ou nous corrigeons, sans facturer l’avis.',
    items: [
      {
        nom: 'Facile : le papillon de cuisine',
        texte: 'Il se pose à la vue de tous, sur un mur ou une hotte. Deux couleurs, une coupure nette : **gris clair en haut de l’aile, cuivre en bas**. Voilà la mite alimentaire. Ce que l’image ne dit pas, c’est le nombre d’œufs déjà pondus, entre **100 et 300** par femelle. Un seul individu justifie donc une vérification complète, pas une panique.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** se reconnaît à l’œil nu : deux teintes sur l’aile, séparées par une ligne franche.' },
      },
      {
        nom: 'Facile aussi : l’insecte mort',
        texte: 'Ailes ternies, il tombe quand on soulève une boîte. Regardez ce qui l’entoure. Des **voiles de soie**, une farine agglomérée, des grains collés : le paquet est à jeter. Rien de tout cela ? Élargissez la recherche d’une étagère. La larve, pâle et légèrement rosée, mesure jusqu’à **14 mm** : une bonne lumière suffit à la voir.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : soulevez les boîtes voisines et cherchez les voiles de soie.' },
      },
      {
        nom: 'Moins facile : le papillon de penderie',
        texte: 'Il est doré, uni, et il ne tient pas en place dès que l’on allume. Vous ne verrez parfois qu’un éclat filant sous un ourlet. Fiez-vous au lieu et à la réaction : **un petit papillon qui fuit la lampe** dans une chambre est très probablement une mite des vêtements. Il ne se nourrit plus ; ses larves, elles, sont à l’œuvre quelque part.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : si l’insecte fuit votre lampe au lieu de la rejoindre, pensez à elle.' },
      },
      {
        nom: 'Difficile : lire un trou',
        texte: 'Un accroc, une usure et une morsure de larve se ressemblent. Cherchez les indices joints : **soie en tube ou en plaque**, granules de la teinte du lainage, attaque au col ou dans une couture. Peaux velues sans soie ? C’est l’**anthrène**. Si vous n’arrivez pas à conclure, ne lavez rien et envoyez l’image : le lavage efface la signature.',
        photo: { ...PH_DEGATS, legende: 'Des **dégâts de larves dans la laine** : l’image avant lavage nous permet de distinguer mite, anthrène et simple usure.' },
      },
    ],
  },
  local: {
    titre: 'Se débarrasser des mites seul : jusqu’où cela marche, et pourquoi cela échoue',
    paras: [
      'Cela marche quand **trois conditions** sont réunies : la source est trouvée, elle tient dans un paquet ou un vêtement, et l’on s’en aperçoit tôt. Un sachet de noix infesté, découvert dès les premiers papillons, sorti du logement, une étagère aspirée, des bocaux pour la suite : l’histoire peut s’arrêter là. Surveillez ensuite la cuisine pendant deux mois, durée qui couvre un cycle ordinaire de l’insecte.',
      'Cela échoue quand on traite **ce que l’on voit**. Le papillon attire le regard, on l’écrase, on se croit débarrassé. Or l’université du Kentucky rappelle que tuer les adultes ne règle rien. Les larves nourries ont déjà quitté le paquet ; elles tissent leur cocon en haut du mur et en sortiront ailées. À chaque sortie, on recommence, avec un peu moins de courage.',
      'Cela échoue aussi quand la maison est grande. Aulnay-sous-Bois a gardé de vastes secteurs de **pavillons**, et un pavillon a des coins sans propriétaire désigné : la malle du grenier, le sac de graines de l’abri, le tapis roulé contre la chaudière. La personne qui a tout trié dans la cuisine peut ignorer jusqu’à leur existence. Un technicien, lui, demande systématiquement à les voir.',
      'Il existe enfin un mauvais réflexe, coûteux : **monter en puissance**. Un aérosol, puis deux, puis un produit vidé sur les étagères et dans l’armoire. Le résultat est une nourriture à jeter et des larves toujours là, au fond de leur fente. Si le tri et l’aspiration n’ont pas suffi, l’étape suivante n’est pas un produit plus fort. C’est une recherche mieux menée.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Aulnay-sous-Bois : nous reprenons là où vous vous êtes arrêté',
    etapes: [
      { t: 'Le point sur ce que vous avez déjà fait', x: 'Paquets jetés, lainages lavés, produit pulvérisé : dites tout, sans craindre un reproche. Joignez vos photos. Nous annonçons alors l’espèce, l’étendue probable et un prix, **dès 120 € TTC pour une pièce** et sur devis pour une maison ([tarifs des mites](/tarifs/mites)).' },
      { t: 'La recherche des endroits oubliés', x: 'Le technicien ne recommence pas votre tri, il le complète. Dessus de meubles, plinthes, plafonds, cellier, garage, grenier, envers des tapis. Dans un pavillon, la visite part de la pièce touchée et s’éloigne par cercles, jusqu’à trouver **de quoi les larves se nourrissent**.' },
      { t: 'Le geste technique', x: 'Aspiration avec un matériel qui atteint le fond des fentes. **Vapeur sèche** sur les supports qui la tolèrent. **Froid** pour la laine fine et la fourrure. Enfin, si la dispersion l’impose, un **insecticide** déposé dans les interstices par un professionnel certifié. Rien n’est appliqué sur une denrée, un habit ou un matelas.' },
      { t: 'Le relais', x: 'Nous vous rendons la main avec des consignes adaptées à votre logement et des **pièges à phéromones** pour suivre l’évolution. La garantie dure **un an**. Si les captures reprennent, vous n’avez pas à recommencer seul : un passage supplémentaire est prévu si besoin.' },
    ],
  },
  cas: {
    titre: 'Seul ou avec un exterminateur ? Cinq cas types de mites à Aulnay-sous-Bois',
    cas: [
      { t: 'Un seul paquet, un seul papillon', x: 'À votre portée. Le sachet de semoule bouge, le reste du placard est net. On le sort dans un sac noué, on aspire la tablette et ses trous, on transvase les voisins. Notre rôle peut se limiter à une identification gratuite par photo. Reprenez contact si un autre papillon paraît dans les semaines suivantes.' },
      { t: 'Une écharpe trouée dans un tiroir', x: 'À votre portée, si le tiroir est seul en cause. Lavage ou nettoyage à sec des lainages, aspiration du meuble, rangement en sac fermé. Vérifiez tout de même la penderie voisine : des trous dans une deuxième pièce de laine changeraient le diagnostic.' },
      { t: 'Des chenilles au plafond, plusieurs jours de suite', x: 'Il est temps d’appeler. Dans ce cas type, des larves ont fini de se nourrir et cherchent où se transformer : le foyer est mûr. Nous localisons l’aliment, traitons la jonction du plafond et les fentes des meubles, puis nous installons un suivi.' },
      { t: 'Un tapis rongé et une chambre de passage', x: 'Il est temps d’appeler, surtout si la pièce sert peu. Imaginons une chambre d’amis en pavillon : tapis de laine, couverture pliée, volet fermé. Les larves peuvent y vivre longtemps sans témoin. Le traitement porte sur le tapis, les plinthes, le sol sous le lit et le placard mural.' },
      { t: 'La réserve d’une cuisine collective', x: 'Un professionnel s’impose. Denrées en sacs, personnel qui tourne, contrôle possible à tout moment : le règlement (CE) n° 852/2004 attend une maîtrise réelle des nuisibles. Les lots sont écartés, le local vidé par zones, le traitement consigné, et la surveillance se poursuit entre les livraisons.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Aulnay-sous-Bois : quand le traitement est-il à votre charge ?',
    paras: [
      'Dans une **maison dont vous êtes propriétaire**, la question ne se pose pas longtemps. Votre marge de manœuvre est dans la quantité de travail que vous prenez sur vous : un tri bien préparé, des lainages déjà emballés, et l’intervention va droit au but.',
      'En **location**, l’usage veut que l’occupant règle le traitement d’une infestation née de ses courses ou de sa garde-robe. Le bailleur répond en revanche de l’état du logement à la remise des clés : la loi de 1989, dans son article 6, exclut la location d’un bien infesté, et l’absence d’animaux nuisibles fait partie des critères du logement décent. Un cocon photographié le premier jour pèse plus qu’un long courrier.',
      'Dans les **résidences du nord** comme dans une petite copropriété du centre, les locaux communs relèvent du gestionnaire. Prévenez-le si la cage d’escalier ou un local à vélos voit passer des papillons. Les frais de désinsectisation des parties communes sont récupérables sur les locataires. Un point complet : [qui règle la note en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Puis-je me débarrasser des mites sans professionnel ?', a: 'Oui, si vous avez trouvé la source, qu’elle se limite à un paquet ou à un vêtement, et que rien ne réapparaît pendant les deux mois suivants. Dès que des larves se montrent dans une deuxième pièce ou au plafond, le foyer dépasse ce qu’un tri peut régler.' },
    { q: 'À partir de quand faut-il appeler pour des mites à Aulnay-sous-Bois ?', a: 'Trois signaux : des papillons malgré des denrées closes, des chenilles qui montent aux murs, des trous dans plusieurs lainages. Un seul suffit pour nous envoyer une photo. L’avis ne coûte rien, et il peut très bien être « attendez encore ».' },
    { q: 'Combien coûte votre passage à Aulnay-sous-Bois ?', a: 'Pour une cuisine ou une penderie, le prix commence à **120 € TTC**. Un pavillon entier, avec garage et grenier, se chiffre sur devis gratuit. Les éléments qui font varier la somme sont détaillés dans [nos tarifs contre les mites](/tarifs/mites).' },
    { q: 'Mon pavillon de Nonneville a une cave, un garage et un abri : par quoi commencer ?', a: 'Par ce qui se mange. Croquettes, graines, fruits secs, puis les lainages stockés. Ouvrez, regardez, notez. Terminez par les endroits où vous n’êtes pas allé depuis un an : ce sont eux qui réservent les surprises.' },
    { q: 'À la Rose-des-Vents, mes voisins ont aussi des papillons : qui doit agir ?', a: 'Chacun trie sa cuisine, et quelqu’un prévient le bailleur par écrit. Si trois ou quatre logements sont touchés, un contrôle groupé trouve plus vite l’appartement d’origine. Nous pouvons échanger directement avec le gestionnaire.' },
    { q: 'La vieille maison du Vieux Pays que j’ai achetée sent le renfermé : faut-il craindre les mites ?', a: 'L’odeur ne dit rien. Les indices valables sont la soie, les trous, les petites larves claires. Contrôlez les tapis laissés en place, les armoires murales et les combles. Si tout est net, un bon nettoyage avant d’apporter vos lainages suffira.' },
    { q: 'Je travaille dans un entrepôt du nord de la ville : puis-je rapporter des mites chez moi ?', a: 'Un paquet contaminé ou un carton de denrées peut en transporter, d’où qu’il vienne. Un trajet en vêtements de travail n’est pas la voie la plus logique. Si vous rapportez des produits secs, contrôlez-les avant de les ranger.' },
    { q: 'Pouvez-vous intervenir près de la gare d’Aulnay après le travail ?', a: 'Oui, en soirée aussi bien que le samedi ou le dimanche, sans majoration. Prévoyez que la pièce soit dégagée : denrées sur la table, bas de l’armoire libre. Le technicien peut ainsi commencer par l’inspection.' },
    { q: 'Comment bien vider un placard infesté ?', a: 'Une étagère après l’autre, avec un sac ouvert à côté de vous. Examinez chaque paquet à la lumière, coins et plis compris. Jetez ce qui contient de la soie, fermez le sac, sortez-le. Aspirez ensuite les trous et les angles avant de passer l’éponge, et non l’inverse.' },
    { q: 'Puis-je garder un paquet de riz resté près d’un paquet infesté ?', a: 'S’il était clos et que rien ne bouge à l’intérieur, oui, dans un bocal à part, que vous surveillerez. Un paquet entamé et mal replié ne mérite pas ce crédit. En cas de doute, le jeter coûte moins cher qu’un nouveau départ d’infestation.' },
    { q: 'Quelles réserves sont régulièrement oubliées pendant le tri ?', a: 'Celles qui ne ressemblent pas à de la nourriture : bouquet d’épis, fleurs séchées, décoration en graines. Et celles qui sont ailleurs : gamelle, seau de l’abri, sachet de thé au bureau. L’article [mites alimentaires en cuisine](/blog/mites-alimentaires-cuisine) en donne une liste utile.' },
    { q: 'Laver à quelle température pour tuer les larves dans un pull ?', a: 'L’étiquette commande. Lavage à chaud, sèche-linge ou nettoyage à sec sont efficaces quand la matière les supporte. Pour un lainage fragile, le congélateur prend le relais : deux semaines au minimum, entre −18 et −20 °C, dans un sac sans air ni fuite.' },
    { q: 'Mon aspirateur suffit-il pour un tapis ?', a: 'Pour l’entretien et pour un début d’attaque, oui : l’endroit, l’envers, et surtout les bords. Si vous voyez encore des larves une semaine plus tard, elles sont installées dans la trame ou sous la plinthe. Un traitement par vapeur ou par le froid devient alors préférable.' },
    { q: 'Les remèdes du commerce peuvent-ils éviter une intervention ?', a: 'Ne comptez pas dessus. Un piège à phéromones n’attrape que des mâles, le cèdre a rarement d’effet, et le paradichlorobenzène des boules d’autrefois est interdit comme biocide dans l’Union européenne depuis 2008. Le tri, le lavage et les bocaux sont bien plus utiles.' },
    { q: 'Que risque-t-on à attendre ?', a: 'De donner du temps à l’insecte. À bonne température, une génération de mites alimentaires peut se boucler en **25 jours** ; à l’opposé, la mite des vêtements peut mettre deux ans et ronger en silence. Dans les deux cas, le foyer sera plus grand quand vous vous déciderez.' },
    { q: 'Ces insectes piquent-ils ou salissent-ils la nourriture ?', a: 'Ils ne piquent pas. En revanche, les larves laissent soie, mues et déjections dans les aliments, qui sont alors à jeter. Aucune maladie n’est connue pour être transmise. La mite des vêtements est associée à des réactions allergiques : un médecin saura vous répondre.' },
    { q: 'Votre produit est-il dangereux pour mon chien ?', a: 'Dites-nous qu’un animal vit là, et nous adaptons le traitement. L’aspiration, la vapeur et le froid passent en priorité. Un insecticide éventuel va au fond des fentes, l’animal restant hors de la pièce pendant le délai indiqué. Pensez à sortir gamelles et panier.' },
    { q: 'Mite ou anthrène : cela change-t-il quelque chose pour moi ?', a: 'Oui, dans la recherche. La mite laisse de la soie et se tient dans l’ombre des lainages ; la larve velue de l’anthrène abandonne des mues. Le lavage des textiles vaut pour les deux. Comparez aussi les deux mites entre elles avec [notre guide des différences](/blog/mites-alimentaires-ou-mites-des-vetements-difference).' },
    { q: 'Traitez-vous les mites dans les villes qui touchent Aulnay-sous-Bois ?', a: 'Oui, à [Sevran](/mites/sevran), [Villepinte](/mites/villepinte), [Livry-Gargan](/mites/livry-gargan), [Les Pavillons-sous-Bois](/mites/les-pavillons-sous-bois), [Bondy](/mites/bondy), [Le Blanc-Mesnil](/mites/le-blanc-mesnil) et [Gonesse](/mites/gonesse). Le déroulé complet figure sur [la page du service mites](/services/mites).' },
    { q: 'Que vous dire au téléphone pour gagner du temps ?', a: 'Maison ou appartement, pièce touchée, première apparition, gestes déjà faits. Avec cela et une photo, nous donnons un prix au **07 68 07 72 19**. Si vous pouvez encore vous en sortir sans nous, nous vous le dirons aussi.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Aulnay-sous-Bois', 'quartiers, zones pavillonnaires, parcs, habitat, transports'),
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
      titre: 'Mites à Aulnay-sous-Bois (93600) : à faire seul ou à confier, en 7 lignes',
      points: [
        '**À faire seul** : identifier, ouvrir les paquets, laver les lainages, aspirer.',
        '**À confier** : fentes, planchers, plafonds, toitures, foyers introuvables.',
        '**Le signal** : des larves dans deux pièces, ou des papillons malgré les bocaux.',
        '**À ne jamais faire** : vaporiser un insecticide sur des aliments ou des vêtements.',
        '**Prix** : dès 120 € TTC pour une pièce, devis gratuit pour une maison ([tarifs](/tarifs/mites)).',
        '**Suivi** : pièges de contrôle, garantie 1 an, attestation si vous en avez l’usage.',
        '**Urgence** : une réponse tous les jours, sans majoration le soir ni le dimanche.',
      ],
    },
    barometre: 'Cycle, ponte, taille, congélation : ces repères proviennent d’universités, d’organismes de conservation et d’encyclopédies en ligne, cités au bas de la page. Pour la partie penderie, poursuivez avec [mites des vêtements : les comprendre et les traiter](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Avant de décider si un traitement s’impose, mettez un nom sur l’insecte : [identifier un nuisible en photos](/identifier-nuisible) vous guide pas à pas.',
    methodes: {
      titre: 'Ce que nos méthodes apportent de plus que le tri maison contre les mites',
      intro: 'Le tri reste le socle, et c’est vous qui connaissez vos placards. Chacune des techniques ci-dessous répond à une limite précise de ce premier travail.',
      items: [
        { t: 'Quand l’aspirateur du foyer ne descend pas assez', x: 'Nos embouts vont au fond d’une rainure, sous une plinthe, dans une charnière. On retire ainsi cocons et larves que la brosse contournait.' },
        { t: 'Quand le chiffon humide ne suffit plus', x: 'La **vapeur sèche** apporte une chaleur vive dans la trame d’un tapis ou l’angle d’un caisson, sans produit. Elle se choisit selon la matière, jamais à l’aveugle.' },
        { t: 'Quand la machine à laver abîmerait la pièce', x: 'Le **froid** traite un cachemire, une étole de soie ou un col de fourrure. Il faut un emballage étanche, de la place et deux semaines devant soi.' },
        { t: 'Quand les larves sont partout dans les fentes', x: 'Un **insecticide professionnel**, dosé et localisé, atteint ce qui est hors de portée. Il se manipule avec un certificat, pas au-dessus d’un paquet de pâtes.' },
        { t: 'Quand vous voulez une preuve', x: 'Les **pièges à phéromones** transforment une impression en comptage. Ils accompagnent l’élimination, ils ne la réalisent pas.' },
      ],
    },
    pourquoi: {
      titre: 'Appeler une société de désinsectisation : six bonnes raisons, et une mauvaise',
      items: [
        { t: 'Vous avez déjà essayé', x: 'Deux tris soigneux sans résultat : ce n’est pas un manque de soin, c’est une source que vous ne pouvez pas voir.' },
        { t: 'La maison est grande', x: 'Une inspection méthodique avant traitement, du sous-sol au grenier, remplace plusieurs dimanches de recherches.' },
        { t: 'Un textile a de la valeur', x: 'Un tapis ancien ou un manteau de famille mérite un avis avant une température de lavage.' },
        { t: 'Vous louez ou vous vendez', x: 'L’attestation dit ce qui a été traité, et où. Elle parle à votre place.' },
        { t: 'Vous manquez de temps', x: 'Le soir ou le week-end nous conviennent, au même prix, dès 120 € TTC pour une pièce.' },
        { t: 'Vous recevez du public', x: 'Une réserve, une boutique, un restaurant ont besoin d’un suivi que l’on peut montrer. La mauvaise raison ? Avoir honte : les mites n’ont rien à voir avec la tenue d’une maison.' },
      ],
    },
    attente: {
      titre: 'Vous avez décidé d’appeler : comment préparer notre venue à Aulnay-sous-Bois',
      faire: [
        'Écrire la **liste des réserves**, de la cuisine au cabanon.',
        'Prendre une **photo par indice**, avec un objet pour l’échelle.',
        'Sortir du logement les denrées **visiblement infestées**, en sac noué.',
        'Libérer le **bas des murs** dans la chambre, avant le traitement.',
        'Nous dire quel **produit** a déjà été utilisé, et à quel endroit.',
      ],
      eviter: [
        'Monter **sur le toit** ou retirer un nid encore occupé.',
        'Cumuler les **aérosols** en espérant finir le travail.',
        'Laver le lainage troué **avant de l’avoir photographié**.',
        'Installer les provisions rescapées **dans la chambre**.',
        'Remettre au lendemain le contrôle du **sac de croquettes**.',
      ],
      note: 'Des larves poilues, pas un fil de soie, et des trous quand même ? Vous avez affaire à un autre insecte, décrit dans [notre article sur l’anthrène](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'À Aulnay-sous-Bois, un studio près de la gare et un pavillon avec dépendances ne demandent pas le même temps. Nous fixons le prix d’après le nombre de pièces réellement touchées, et le travail déjà accompli par vos soins nous aide à le préciser.',
    garantie: {
      titre: 'Après le traitement : rien ne vous oblige à recommencer seul',
      paras: [
        'Les premières semaines, comptez plutôt que de vous inquiéter. Un papillon qui sort d’un ancien cocon est une fin d’histoire ; plusieurs captures en hausse, ou une larve au milieu d’une denrée récente, en sont un nouveau chapitre. La différence se lit sur une photo.',
        'Dans ce second cas, la garantie d’un an joue : le technicien revient, cherche ce qui a échappé au premier contrôle et retraite si besoin. Conservez vos bons réflexes, bocaux, lavage, housses closes. C’est votre part du travail, et la meilleure des préventions.',
      ],
    },
    pros: {
      titre: 'Entreprises d’Aulnay-sous-Bois : les limites du nettoyage interne contre les mites',
      intro: 'Votre équipe nettoie déjà, et c’est précieux. Mais elle n’a ni le temps de démonter un rayonnage ni le certificat pour traiter. Voyez aussi notre page [professionnels](/professionnels).',
      items: [
        { t: 'Entrepôts et stockage', x: 'L’équipe met le lot en quarantaine ; nous inspectons palettes, rayonnages et angles hauts, puis nous traitons le bâtiment hors présence de denrées.' },
        { t: 'Restaurants, cuisines collectives', x: 'L’équipe surveille les dates ; nous contrôlons les réserves, les fentes et les dessous de meubles, avec un écrit pour votre plan d’hygiène.' },
        { t: 'Commerces de textile', x: 'L’équipe isole les pièces de laine douteuses ; nous passons dans la réserve et les cabines, une fois le rideau baissé.' },
        { t: 'Établissements d’accueil et hôtels', x: 'L’équipe de ménage signale les traces ; nous vérifions moquettes, couvertures et fauteuils, et nous organisons la surveillance.' },
      ],
    },
    prevention: {
      titre: 'Cinq gestes que personne ne fera mieux que vous contre les mites',
      items: [
        { t: 'Regarder avant de ranger', x: 'Dix secondes par paquet au retour des courses, dans la lumière de la fenêtre, puis direction le bocal.' },
        { t: 'Acheter à la mesure du placard', x: 'Une réserve qui tourne n’a pas le temps d’être colonisée. Un sac entamé pour un an, si.' },
        { t: 'Donner une seconde vie aux lainages', x: 'Ce que vous ne portez plus se lave et se transmet. Dans un tiroir oublié, il ne ferait que nourrir des larves.' },
        { t: 'Bouger un meuble de temps en temps', x: 'Le tapis sous la commode, l’espace derrière le lit : une visite par saison dérange les locataires indésirables.' },
        { t: 'Tenir la liste des annexes', x: 'Garage, abri, cellier : un papier sur la porte rappelle ce qu’ils contiennent, et depuis quand.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Aulnay-sous-Bois : quand il ne faut plus essayer seul',
      paras: [
        'Un nourrisson dont les céréales sont infestées, une réserve de restaurant, un lot de vêtements à livrer : dans ces situations, l’**urgence** prime sur l’expérience. Appelez le **07 68 07 72 19**. Nous répondons chaque jour, et le dimanche n’est pas facturé plus cher.',
        'Un **exterminateur** vous donne d’abord les deux ou trois gestes utiles en attendant, puis il chiffre le traitement et vous propose une date. Vous gardez la décision jusqu’au bout.',
      ],
    },
    mairieNote: 'La **mairie d’Aulnay-sous-Bois** ne traite pas les mites chez les particuliers. Selon votre situation, l’interlocuteur est votre **bailleur**, votre **syndic** ou un professionnel que vous choisissez. Un logement laissé dans un état insalubre peut, lui, être signalé au service d’hygiène communal.',
  },
}

export default fiche
