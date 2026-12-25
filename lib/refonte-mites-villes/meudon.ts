// Mites à Meudon (25/12/2026). Mites alimentaires ET mites des vêtements.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/meudon.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('92048', 'Meudon')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'La moitié de Meudon est couverte par la forêt : quand un petit papillon brun se pose sur le mur du salon, on accuse vite les arbres. Parfois à raison, parfois non. Notre premier travail est de dire si l’insecte vient du dehors ou s’il est né chez vous, dans la farine ou dans la laine.',
  societe: {
    titre: 'Société de désinsectisation à Meudon (92190, 92360) : la mite vient-elle du bois ou de la maison ?',
    paras: [
      'Une fenêtre ouverte sur les arbres, une lampe allumée, et quelque chose de petit et d’ailé traverse la pièce. Faut-il s’inquiéter ? Un papillon entré par hasard ne s’en prend ni à vos provisions ni à vos lainages. Une **mite alimentaire** ou une **mite des vêtements**, elle, signale des larves en train de manger à l’intérieur. Avant de parler de traitement, notre **société de désinsectisation** répond donc à une question simple : visiteur ou résident ?',
      'Le cadre meudonnais entretient la confusion. La commune étale ses **46 334 habitants** sur **9,94 km²** (Insee), et une forêt domaniale recouvre la moitié de ce territoire, d’après Wikipédia. Des rues entières longent les arbres, des étangs ponctuent les hauteurs, et le quartier de **Meudon-la-Forêt** occupe seul son plateau. Accuser la lisière est tentant. Les deux mites dont il est question sur cette page vivent en réalité dans les réserves sèches et les fibres animales, pas dans les feuillages.',
      'Nos techniciens **Certibiocide** montent de **Saint-Maurice** jusqu’aux coteaux tous les jours de la semaine, soirées et week-ends inclus, sans modifier le prix. Pour les insectes qui, eux, viennent réellement du jardin ou des arbres, nous avons des pages distinctes : [chenilles processionnaires à Meudon](/chenilles-processionnaires/meudon) et [nids de frelons à Meudon](/destruction-nid-frelon/meudon).',
    ],
  },
  chiffres: [
    { valeur: '4 660', texte: 'habitants au km² à Meudon, une moyenne qui cache un contraste : des bois d’un côté, des immeubles serrés de l’autre.', source: GEO },
    { valeur: '52,5 %', texte: 'des logements meudonnais ont été bâtis entre 1946 et 1970 : des placards et des celliers qui ont déjà connu plusieurs cuisines.', source: wiki('Meudon', 'logement, Insee 2018') },
    { valeur: '7 à 10 mm', texte: 'pour la mite des vêtements : au-delà, le papillon posé sur votre rideau mérite une autre hypothèse.', source: WIKI_TINEOLA },
    { valeur: '20 °C environ', texte: 'sont nécessaires pour voir apparaître le papillon de la mite alimentaire : un salon chauffé lui convient mieux qu’un sous-bois en janvier.', source: WIKI_PLODIA },
  ],
  quartiers: {
    titre: 'Mites à Meudon : dehors ou dedans, l’enquête de la forêt jusqu’à la Seine',
    intro: 'De **28 mètres** au bord du fleuve à **179 mètres** sur les hauteurs, la ville change de décor à chaque palier. Nous descendons ici de la lisière aux quais, en cherchant à chaque arrêt ce qui peut venir de l’extérieur et ce qui se fabrique à l’intérieur.',
    zones: [
      {
        nom: 'En lisière de forêt : le faux coupable',
        texte: 'Une maison qui touche les arbres peut recevoir des insectes de passage. Le test est simple : fermez les fenêtres quelques soirs et observez. Si des papillons apparaissent encore, toujours dans la même pièce, l’origine est intérieure. Regardez alors le bac de graines pour oiseaux et le sac de croquettes, deux aliments classés parmi les cibles de la **mite alimentaire**, avant de soupçonner les bois.',
        photo: photoVille('meudon', 'route-des-bois-plantes.jpg', 'Une large route forestière en terre entre de hauts arbres, barrée de poteaux en bois, dans la forêt de Meudon', 'La **route des Bois-Plantés**, en forêt de Meudon : un papillon venu des arbres n’attaque ni votre farine ni vos pulls.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Route_Bois_Plant%C3%A9s_-_Meudon_(FR92)_-_2023-08-20_-_1.jpg'),
      },
      {
        nom: 'Bellevue : la villa et son grenier',
        texte: 'À mi-pente, **Bellevue** et les coteaux alignent maisons, villas et jardins en terrasses. Le grenier y fait office de frontière entre dehors et dedans. Un oiseau s’y installe, l’abandonne, et les **plumes** restent. Voilà un cas où l’extérieur nourrit bel et bien l’intérieur : les larves de la mite des vêtements consomment ce duvet, puis peuvent gagner les couvertures entreposées à côté. Nous inspectons la charpente accessible autant que les armoires.',
        photo: photoVille('meudon', 'notre-dame-assomption.jpg', 'L’église Notre-Dame-de-l’Assomption dans le quartier de Bellevue à Meudon', 'L’église **Notre-Dame-de-l’Assomption**, à Bellevue : sous les toits du quartier, un nid déserté peut mettre des mites en contact avec vos lainages.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Notre_Dame_Assomption_-_Meudon_(FR92)_-_2023-08-26_-_1.jpg'),
      },
      {
        nom: 'Le Val-Fleury et le centre : la cuisine avant tout',
        texte: 'Immeubles en copropriété, commerces de bouche, gare du RER C : dans le vallon et au centre, la fenêtre donne moins sur les arbres que sur la rue. Le raisonnement s’inverse. Un petit papillon gris et cuivré près de la hotte a toutes les chances d’être né dans un paquet. Nous ouvrons les farines, les légumes secs, le cacao, puis nous vérifions la rencontre du mur et du plafond, où les larves tissent leur cocon.',
        photo: photoVille('meudon', 'gare-val-fleury.jpg', 'Le bâtiment de la gare de Meudon - Val Fleury sur la ligne C du RER', 'La gare de **Meudon - Val Fleury** : au centre comme dans le vallon, un papillon de cuisine renvoie d’abord aux denrées sèches.', 'Geralix', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_de_Meudon_-_Val_Fleury_05.jpg'),
      },
      {
        nom: 'Le Bas-Meudon : la fenêtre sur le fleuve',
        texte: 'Face à l’île Seguin, **Meudon-sur-Seine** borde la départementale et le tramway T2. En été, un logement éclairé près de l’eau peut recevoir de petits insectes ailés. Ceux qui tournent autour de l’ampoule ne sont pas des mites des vêtements, puisque celles-ci **évitent la lumière**. Un éclat doré qui file sous un tapis, à l’opposé de la lampe, est autrement plus parlant. Nous soulevons alors ce tapis en priorité.',
        photo: photoVille('meudon', 'bas-meudon-tramway.jpg', 'L’ancienne gare du Bas-Meudon devenue station du tramway T2', 'La station du **Bas-Meudon** : près du fleuve, l’insecte qui fuit la lampe est plus suspect que celui qui tourne autour.', 'Poudou99', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_du_Bas-Meudon_-_20130821_165724.jpg'),
      },
      {
        nom: 'Meudon-la-Forêt (92360) : dix étages au-dessus des arbres',
        texte: 'Malgré son nom, ce quartier des années 1960 se compose d’immeubles très homogènes, presque tous hauts de dix étages. La forêt est en bas, la cuisine en haut, le chauffage entre les deux. Des papillons en hiver ne peuvent guère venir des arbres. Ils sortent d’un cellier, d’un carton de provisions, parfois d’un logement mitoyen. Nous commençons chez vous, puis nous proposons au gestionnaire d’élargir si les traces manquent.',
        photo: photoVille('meudon', 'residence-du-lac.jpg', 'Les immeubles en pierre de la résidence du Lac à Meudon-la-Forêt', 'La **résidence du Lac**, à Meudon-la-Forêt : en plein hiver, des mites dans la cuisine viennent d’une réserve et non du bois voisin.', 'Jmdigne', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Meudon_La_For%C3%AAt_,_Meudon,_R%C3%A9sidence_du_Lac,_France.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Papillon du jardin ou mite de la maison ? Le test en quatre photos pour Meudon',
    intro: 'Nous ne vous demandons pas de devenir entomologiste. Il suffit d’éliminer ce qui ne ressemble à aucune de ces images. Si votre insecte passe les quatre filtres, il vient sans doute du dehors ; sinon, photographiez-le et appelez-nous.',
    items: [
      {
        nom: 'Premier filtre : une aile coupée en deux teintes',
        texte: 'Base **gris clair**, extrémité **cuivrée**, séparation nette : ce dessin est celui de la **mite alimentaire**. Un papillon uniformément brun ou rayé ne correspond pas. Notez aussi l’endroit. Posée dans une cuisine aux fenêtres fermées, elle a grandi dans une denrée sèche ; ses œufs, eux, peuvent éclore en deux jours comme en deux semaines.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : la frontière entre gris et cuivre la sépare des papillons entrés par la fenêtre.' },
      },
      {
        nom: 'Deuxième filtre : le cadavre dans un meuble fermé',
        texte: 'Un insecte mort sur un rebord de fenêtre ne dit pas grand-chose. Le même, trouvé dans un placard clos, a bien plus de valeur : il n’y est pas entré par la croisée. Examinez les paquets alentour. Une larve **blanc sale ou rosée**, des grains pris dans une toile fine, et l’origine intérieure est établie.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : découverte dans un placard fermé, elle prouve que l’affaire se joue dedans.' },
      },
      {
        nom: 'Troisième filtre : la réaction à la lumière',
        texte: 'Éclairez la penderie. Un insecte doré, long de **7 à 10 mm**, qui court se cacher derrière une manche est une **mite des vêtements**. Celui qui fonce vers l’ampoule est autre chose. L’adulte n’a pas besoin de nourriture ; c’est sa descendance, une quarantaine ou une cinquantaine d’œufs, qui s’en prend à vos fibres.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : elle tourne le dos à la lampe, à la différence du papillon venu du jardin.' },
      },
      {
        nom: 'Quatrième filtre : des dégâts, ou rien',
        texte: 'Un visiteur ne laisse pas de trous. Des plages usées sur un lainage, des **résidus de la nuance du fil** et des fourreaux de soie attestent au contraire d’une vie installée. Observez les revers, les emmanchures et l’envers des tapis. Une larve poilue sans soie autour d’elle renvoie à l’anthrène, amateur des mêmes matières.',
        photo: { ...PH_DEGATS, legende: 'De la **laine mangée par des larves** : aucun papillon de passage ne laisse ce type de traces.' },
      },
    ],
  },
  local: {
    titre: 'Entre forêt et salon : ce qui entre, ce qui reste, ce qui fait une vraie invasion de mites à Meudon',
    paras: [
      '**Ce qui entre.** Une aile qui bat contre un abat-jour impressionne, mais elle ne suffit pas à définir une infestation. L’insecte isolé, vu une fois près d’une fenêtre ouverte, n’appelle aucun traitement. Nous le disons au téléphone lorsque la photo le confirme. À l’inverse, trois papillons identiques en une semaine, dans une pièce close, justifient d’ouvrir les paquets sans attendre le quatrième.',
      '**Ce que l’on fait entrer.** Le vrai passage entre dehors et dedans, c’est nous qui l’ouvrons. Une composition d’**épis** ou de **fleurs séchées** peut héberger la mite alimentaire ; l’université du Kentucky le mentionne expressément. Un sac de graines destiné à la mangeoire fait de même. Une couverture de laine restée au fond d’un cabanon peut, elle, abriter des larves qui préfèrent les fibres. L’objet passe la porte, l’insecte avec lui.',
      '**Ce qui reste.** Une maison de coteau possède des niveaux que l’on visite peu, et un appartement de Meudon-la-Forêt un cellier que l’on ouvre d’une main. La mite alimentaire y trouve la chaleur et la nourriture, celle des vêtements le calme et l’ombre. Les larves de cette dernière se développent au mieux vers **28 °C**. Entre un sous-bois changeant et un placard stable, le second leur est bien plus favorable.',
      '**Ce qui trompe.** On peut fermer les volets, poser des moustiquaires, tailler la haie, et continuer à voir des papillons. Ces efforts visent la mauvaise frontière. Le jour où la source intérieure est retirée, puis les fentes traitées, les vols diminuent, fenêtres ouvertes ou non. Voilà pourquoi nous préférons deux minutes d’identification à un été entier passé derrière une vitre close.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Meudon (92190 et 92360) : quatre étapes, du doute à la preuve',
    etapes: [
      { t: 'Lever le doute à distance', x: 'Deux clichés, l’un de l’insecte, l’autre de la pièce avec ses ouvertures. Si le papillon vient de l’extérieur, nous vous le disons et l’affaire s’arrête là. S’il s’agit d’une mite, le tarif est annoncé : **dès 120 € TTC** pour une pièce, sur devis pour une maison ou un local ([prix du traitement anti-mites](/tarifs/mites)).' },
      { t: 'Établir l’origine sur place', x: 'Le technicien contrôle les denrées, les textiles, puis les zones de passage : cellier, grenier, cabanon attenant, rebords de toit accessibles. Un paquet tissé, une couverture rongée ou un amas de plumes transforme l’hypothèse en certitude. La source sort du logement sous emballage, avant tout traitement.' },
      { t: 'Traiter le côté intérieur', x: 'Aspirateur sur les rainures et les cocons, vapeur sèche sur les bois peints, joints et tapis compatibles. Les textiles délicats sont orientés vers le froid. Un insecticide n’intervient qu’en complément, dans des fissures précises, loin de ce que vous mangez, portez ou touchez en dormant.' },
      { t: 'Vérifier, fenêtres ouvertes', x: 'Après le passage, un **piège à phéromones** spécifique à la mite aide à trier : il retient les mâles de l’espèce visée, pas les insectes du jardin. Si les captures ne faiblissent pas, nous revenons si besoin, dans le cadre de la garantie d’un an. Une attestation vous est remise sur demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Meudon : cinq situations types, entre bois et maison',
    cas: [
      { t: 'Le papillon du soir, près de la baie vitrée', x: 'Il est grand, brun, attiré par la lampe, et personne ne l’a revu. Dans ce cas type, pas de mite, pas de traitement. Nous conseillons seulement de garder une photo et de jeter un œil aux lainages, pour dormir tranquille.' },
      { t: 'Les papillons d’hiver au neuvième étage', x: 'Fenêtres fermées depuis des semaines, et pourtant un vol chaque soir. Imaginons un cellier où traîne un sac de semoule ouvert. Le bois n’y est pour rien. La semoule part, puis le traitement du cellier associe aspiration, vapeur et surveillance.' },
      { t: 'Le bouquet cueilli à la campagne', x: 'Des épis dans un vase, posés sur le buffet depuis l’an dernier. Supposons que des fils apparaissent entre les grains : le décor est devenu garde-manger. Il quitte la maison dans un sac, et nous contrôlons les denrées rangées juste dessous.' },
      { t: 'La couverture revenue du cabanon', x: 'Elle a servi au jardin, elle remonte dans la chambre à la fraîcheur. Une bordure pelée, un fourreau de soie : la mite des vêtements a pu voyager ainsi. Le textile est isolé, puis lavé à chaud, confié au pressing ou refroidi ; la penderie voisine est examinée.' },
      { t: 'Le jardinier et ses chenilles', x: 'Des larves au plafond d’une véranda, un pin à proximité, et la crainte des processionnaires. La larve de mite alimentaire, claire, monte seule vers un angle pour y faire son cocon. Une photo suffit à choisir entre deux interventions qui n’ont rien en commun.' },
    ],
  },
  quiPaie: {
    titre: 'Nid sous le toit, forêt voisine, paquet oublié : qui paie contre les mites à Meudon ?',
    paras: [
      'L’origine détermine le payeur. Une denrée ou un vêtement infesté relève de celui qui l’a apporté, donc de l’**occupant**, propriétaire ou locataire. La proximité de la forêt n’y change rien : aucune collectivité ne prend en charge un placard au motif que des arbres poussent en face.',
      'Si la source est un nid ancien sous une toiture, la réponse suit la propriété du **toit**. Maison louée : le bailleur. Immeuble : la copropriété, par l’intermédiaire du **syndic**, avec une désinsectisation des parties communes que le propriétaire peut répercuter dans les charges. Nous précisons dans nos observations où se situait le foyer, sans nous substituer aux parties.',
      'Un locataire qui découvre des mites en arrivant dispose de la loi du **6 juillet 1989** (article 6) : le logement doit être remis libre de toute infestation d’espèces nuisibles et parasites, exigence reprise dans la notion de **logement décent** sur service-public.fr. Signalez-le rapidement, images à l’appui. Pour les situations mixtes, consultez [notre guide sur la prise en charge des nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'J’habite au bord de la forêt de Meudon : les mites viennent-elles des arbres ?', a: 'Les deux espèces que nous traitons vivent de denrées sèches ou de fibres animales. Un papillon forestier peut franchir votre fenêtre, mais il ne fonde pas de colonie dans un paquet de riz. Fermez quelques soirs : si les vols continuent, cherchez à l’intérieur.' },
    { q: 'Comment reconnaître un papillon de nuit d’une mite dans ma maison de Bellevue ?', a: 'Taille, couleur, comportement. La mite des vêtements ne dépasse pas 10 mm, brille d’un doré uni et se cache de la lumière. La mite alimentaire porte deux teintes. Tout autre motif mérite une photo avant une dépense.' },
    { q: 'Intervenez-vous aussi à Meudon-la-Forêt, au code postal 92360 ?', a: 'Oui, dans les mêmes conditions qu’au centre et sur les coteaux. Pour les grands immeubles, donnez-nous l’entrée, l’étage et les règles d’accès. Un gestionnaire peut demander un devis groupé si plusieurs logements sont concernés.' },
    { q: 'Combien coûte l’élimination des mites à Meudon ?', a: 'Une pièce, cuisine ou penderie, est traitée **dès 120 € TTC**. Une villa sur plusieurs niveaux ou un commerce passent par un devis gratuit. Tous les éléments figurent sur la page [tarifs mites](/tarifs/mites).' },
    { q: 'Je nourris les oiseaux au jardin : où garder les graines ?', a: 'Dans un récipient dur à couvercle hermétique, contrôlé à chaque remplissage. Si vous voyez de la soie entre les graines, écartez le sac. Un petit volume encore sain mais douteux peut passer quatre jours au congélateur à −18 °C.' },
    { q: 'Un nid d’oiseau vide dans mon grenier des coteaux peut-il expliquer mes pulls troués ?', a: 'Oui, c’est une source reconnue de mites des vêtements, à cause des plumes. Le lien se confirme si des larves ou des fourreaux se trouvent aussi en haut. Un nid habité reste en place ; nous n’intervenons qu’après le départ des oiseaux.' },
    { q: 'Mes moustiquaires sont neuves et j’ai toujours des papillons : pourquoi ?', a: 'Parce qu’ils naissent de votre côté de la toile. La femelle de la mite alimentaire pond **100 à 300 œufs** près d’une denrée, et la génération suivante apparaît sans jamais sortir. Ouvrez les paquets, décor sec compris.' },
    { q: 'Les étangs et l’humidité de Meudon favorisent-ils les mites ?', a: 'Rien dans nos sources ne permet de l’affirmer. Chaleur, nourriture et tranquillité comptent davantage. Une cave humide pose d’autres problèmes ; un vieux tapis de laine qui y dort, en revanche, reste une cachette classique de la mite des vêtements.' },
    { q: 'Est-ce une larve de mite ou une chenille du jardin au plafond de ma cuisine ?', a: 'Une larve pâle, de 12 à 14 mm au plus, montée le long du mur près d’un placard : pensez à la mite alimentaire. Pour une file de chenilles dehors, consultez plutôt [les processionnaires à Meudon](/chenilles-processionnaires/meudon) et n’y touchez pas.' },
    { q: 'Faut-il garder les fenêtres fermées après le traitement ?', a: 'Suivez la consigne donnée pour la pièce soignée, notamment si un insecticide a été appliqué dans les fentes. Passé ce délai, vivez normalement. L’aération ne ramène pas les mites ; un paquet infesté, oui.' },
    { q: 'Quels aliments faut-il ouvrir en premier ?', a: 'Les farines et semoules, surtout les moutures grossières, puis fruits secs, noix, chocolat, lait en poudre, croquettes. Ajoutez pâtes, thé, café et épices. Pour comprendre leur parcours, lisez [les mites alimentaires dans la cuisine](/blog/mites-alimentaires-cuisine).' },
    { q: 'Comment laver un plaid qui a servi au jardin avant de le ranger ?', a: 'À la température la plus haute que permet son étiquette, ou chez un professionnel du nettoyage à sec. Le sèche-linge aide si la fibre le tolère. Rangez-le ensuite sec et enfermé : une laine salie par la transpiration attire les larves.' },
    { q: 'Un tapis de laine peut-il être traité sans être jeté ?', a: 'Oui dans bien des cas. Aspiration des deux faces, vapeur sèche si les couleurs tiennent, froid pour une petite pièce fragile. Le technicien vous donne un avis franc lorsque la trame est trop entamée.' },
    { q: 'Le congélateur suffit-il pour un pull contaminé ?', a: 'Il traite le pull, pas l’armoire. Comptez deux semaines au moins, dans un sac clos, entre −18 et −20 °C. Pendant ce temps, les larves restées dans la penderie poursuivent leur repas : les deux doivent être soignées.' },
    { q: 'Les mites transmettent-elles des maladies ou piquent-elles ?', a: 'Aucune piqûre, et aucune maladie connue. Des personnes sensibles peuvent réagir à la mite des vêtements par une allergie. Si un insecte vous a piqué au jardin, regardez plutôt nos pages sur les [guêpes à Meudon](/destruction-nid-guepes/meudon).' },
    { q: 'La lavande ou le cèdre du jardin peuvent-ils protéger mes armoires ?', a: 'Ne comptez pas dessus. L’université du Kentucky juge le cèdre rarement efficace, et une senteur agréable n’atteint pas les larves cachées dans un pli. Des lainages propres, enfermés et contrôlés constituent une vraie protection.' },
    { q: 'Quelle différence entre un anthrène et une mite si les deux trouent la laine ?', a: 'La signature. Côté mite, de la soie et des fourreaux ; côté anthrène, des larves velues et leurs mues, sans fil. Notre dossier [anthrènes : origine et traitement](/blog/anthrenes-origine-traitement) compare les deux.' },
    { q: 'Allez-vous traiter le jardin ou la façade contre les mites ?', a: 'Non, cela n’aurait aucun intérêt contre ces espèces. Notre travail porte sur le placard, la penderie, les tapis et, si nécessaire, le dessous de la toiture. Aucun produit n’est appliqué sur les aliments ni sur le linge.' },
    { q: 'Quelles communes proches de Meudon couvrez-vous ?', a: 'Toutes ses voisines : [Boulogne-Billancourt](/mites/boulogne-billancourt), [Chaville](/mites/chaville), [Clamart](/mites/clamart), [Issy-les-Moulineaux](/mites/issy-les-moulineaux), [Sèvres](/mites/sevres) et [Vélizy-Villacoublay](/mites/velizy-villacoublay). La démarche complète est décrite dans [notre service mites](/services/mites).' },
    { q: 'Je ne suis pas certain d’avoir des mites : puis-je tout de même vous écrire ?', a: 'C’est même le bon moment. Envoyez la photo sur WhatsApp ou téléphonez au **07 68 07 72 19**. L’identification est gratuite et peut se conclure par « ce n’est rien ».' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Meudon', 'forêt domaniale, relief, quartiers, Meudon-la-Forêt, logement'),
    WIKI_TINEOLA,
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    UKY_612,
    UKY_609,
    EH_FROID,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Mites à Meudon (92190, 92360) : sept indices pour savoir si l’insecte vit chez vous',
      points: [
        '**Il revient** fenêtres fermées, dans la même pièce : l’origine est intérieure.',
        '**Il a deux teintes**, grise et cuivrée : inspectez les denrées sèches.',
        '**Il est doré et fuit la lampe** : inspectez laine, soie, plumes et tapis.',
        '**Il laisse de la soie** : des larves sont à l’œuvre, un traitement se justifie.',
        '**Il est venu avec un objet** : bouquet sec, sac de graines, couverture de cabanon.',
        '**Notre prix** : dès 120 € TTC la pièce, devis gratuit pour le reste ([détails](/tarifs/mites)).',
        '**Notre suivi** : 7j/7, y compris en **urgence**, avec une garantie d’un an.',
      ],
    },
    barometre: 'Tailles, températures et durées proviennent des références listées après la FAQ. Pour poursuivre le jeu des différences, ouvrez [mites alimentaires ou mites des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    interventionNote: 'Votre insecte ne franchit aucun des quatre filtres ? Essayez l’outil [identifier un nuisible](/identifier-nuisible), qui montre aussi d’autres petites bêtes de la maison et du jardin.',
    methodes: {
      titre: 'Se débarrasser des mites à Meudon : agir dedans, avec quels moyens ?',
      intro: 'Puisque le problème se situe à l’intérieur, nos outils le sont aussi. Voici ce que nous utilisons, de la mécanique la plus simple au traitement le plus ciblé.',
      items: [
        { t: 'L’aspirateur, pour couper le fil', x: 'Cocons, fils de soie et larves partent avec les poussières des rainures. Sur une moquette d’escalier ou un tapis de villa, nous insistons sous les meubles, dans les zones que les pas épargnent.' },
        { t: 'La vapeur sèche, pour les reliefs', x: 'Moulures, joints de placard, passepoils d’un fauteuil : la chaleur s’insinue là où une lingette glisse. Elle n’a pas d’effet durable, donc la source doit être retirée au préalable.' },
        { t: 'Le froid, pour ce qui est précieux', x: 'Un châle ou une peau supporte mieux le congélateur que le fer. Sac étanche, −18 à −20 °C, quinze jours ou davantage : la méthode vaut par sa régularité.' },
        { t: 'L’insecticide, pour l’inaccessible', x: 'Réservé aux larves dispersées dans des fissures que ni l’embout ni la chaleur n’atteignent. Le technicien Certibiocide en limite la surface et vous informe du délai de retour.' },
        { t: 'Le piège à phéromones, pour trancher', x: 'Il répond au doute meudonnais par excellence. S’il se garnit de mâles de mites, l’affaire est domestique. S’il reste vide alors que des papillons tournent, l’identification est à revoir.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Meudon : un avis honnête avant un traitement',
      items: [
        { t: 'Nous savons dire non', x: 'Un papillon de forêt ne justifie pas une facture. Si la photo l’innocente, vous le saurez au téléphone.' },
        { t: 'Nous montons jusqu’au toit', x: 'Dans une maison de coteau, combles et cellier comptent autant que la cuisine. L’accès est étudié avec vous.' },
        { t: 'Nous connaissons les autres insectes', x: 'Frelons, guêpes, chenilles : notre métier couvre aussi le dehors, ce qui évite les confusions au moment du diagnostic.' },
        { t: 'Nous annonçons le prix en premier', x: 'Le prix tient compte du nombre de pièces, pas de la pente de la rue ni du jour de la semaine.' },
        { t: 'Nous restons discrets', x: 'Un véhicule sans marquage peut être envoyé dans une rue calme comme dans une résidence du plateau.' },
        { t: 'Nous laissons une trace écrite', x: 'Attestation pour un syndic, un bailleur ou une inspection, et garantie d’un an sur les pièces soignées.' },
      ],
    },
    attente: {
      titre: 'Visiteur ou infestation ? Les vérifications à faire chez vous avant notre arrivée à Meudon',
      faire: [
        'Fermer les **fenêtres** deux ou trois soirs et noter ce qui vole encore.',
        'Photographier un papillon **posé**, de près et vu de dessus.',
        'Ouvrir le sac de **graines** et regarder si les grains collent entre eux.',
        'Examiner les **bouquets secs** et les couronnes d’épis à la lumière.',
        'Emballer le lainage abîmé, sans le secouer, dans un **plastique fermé**.',
      ],
      eviter: [
        'Traiter la **haie** ou la terrasse pour un problème de placard.',
        'Retirer un **nid d’oiseau** sans savoir s’il est encore occupé.',
        'Rapatrier les affaires du **cabanon** dans la chambre.',
        'Pulvériser autour de la **lampe** : la mite des vêtements n’y vient pas.',
        'Conclure trop vite et vider **toutes les armoires**.',
      ],
      note: 'Les trous sont dans la garde-robe et le papillon reste introuvable ? Suivez les pistes de notre article sur [les mites des vêtements, de l’origine à la prévention](/blog/mites-vetements-origine-traitement-prevention).',
    },
    tarifsIntro: 'À Meudon, un traitement contre les mites se chiffre après identification, jamais avant. Si l’insecte vient du jardin, vous n’avez rien à commander. S’il vit dans une pièce, le prix dépend de sa surface et de ce qu’elle contient.',
    garantie: {
      titre: 'Un papillon après le traitement à Meudon : reste, retour ou simple visiteur ?',
      paras: [
        'Trois explications, trois réactions. Un adulte tardif, issu d’un cocon antérieur, disparaît sans suite. Un insecte du dehors ne ressemble pas aux photos de cette page. Un retour véritable s’accompagne de larves ou de dégâts neufs : c’est lui que couvre la **garantie d’un an**, avec un nouveau passage si besoin.',
        'Dans le doute, envoyez l’image ; nous préférons regarder dix papillons innocents que manquer une reprise. La garantie suppose que vous gardiez les denrées en bocaux, que les lainages soient rangés propres et que tout objet revenu du jardin ou du grenier soit contrôlé avant de rejoindre une armoire.',
      ],
    },
    pros: {
      titre: 'Commerces, restaurants, structures d’accueil à Meudon : prouver l’origine d’une mite',
      intro: 'Pour un établissement ouvert sur l’extérieur, savoir d’où vient l’insecte évite un arrêt inutile ou, au contraire, une négligence. Notre offre pour les [professionnels](/professionnels) comporte un devis et un écrit.',
      items: [
        { t: 'Commerces de bouche du centre', x: 'Porte ouverte sur la rue, farines et fruits secs à l’arrière. Nous vérifions d’abord le stock : une denrée tissée tranche le débat, et la zone est traitée hors présence de la clientèle.' },
        { t: 'Restaurants avec terrasse', x: 'Un papillon en salle n’a pas la même portée qu’une larve en réserve. Le règlement (CE) n° 852/2004 vise la maîtrise des nuisibles près des aliments ; notre attestation documente le contrôle.' },
        { t: 'Hébergements proches de la forêt', x: 'Plaids, tapis et édredons côtoient des fenêtres ouvertes. Nous examinons les textiles, puis nous disons si la chambre peut être louée ou doit être traitée.' },
        { t: 'Ateliers et réserves de costumes', x: 'Laine, feutre et cuir réunis dans un même local demandent un passage régulier du regard. En cas d’atteinte, les pièces sont isolées et le mobilier soigné, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Garder la bonne frontière : cinq réflexes contre les mites dans une maison meudonnaise',
      items: [
        { t: 'Un contrôle au seuil', x: 'Tout ce qui revient du jardin, du cabanon ou du grenier se regarde à la lumière avant d’entrer dans une chambre.' },
        { t: 'Des graines sous clé', x: 'Mangeoire dehors, réserve dans un contenant rigide et clos. Le sac d’origine, une fois ouvert, n’arrête personne.' },
        { t: 'Un décor sec à durée limitée', x: 'Donnez une date de fin à vos épis et à vos bouquets. Leur beauté passe, les larves, elles, peuvent y rester.' },
        { t: 'Un toit suivi après chaque printemps', x: 'Quand les oiseaux sont partis, le nid vide peut être enlevé. Moins de plumes en haut, moins de larves pour les armoires du dessous.' },
        { t: 'Une cuisine lisible', x: 'Des bocaux transparents permettent de voir une larve avant de la servir. Ils arrêtent aussi le passage d’un aliment à l’autre.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Meudon : quand il n’y a plus de doute',
      paras: [
        'Des larves dans les céréales du petit déjeuner, un tapis de famille qui se dégarnit, une réserve de commerce envahie : dedans ou dehors, la question est réglée. Il faut agir. Nous traitons ces **urgences** sept jours sur sept, au centre, sur les coteaux et à Meudon-la-Forêt.',
        'Téléphonez au **07 68 07 72 19** ou postez votre photo sur WhatsApp. L’**exterminateur** vous indique la source la plus probable, ce qu’il faut sortir de la pièce et le prix du traitement, avant de prendre la route.',
      ],
    },
    mairieNote: 'La forêt est domaniale, votre placard ne l’est pas : la **mairie de Meudon** n’a pas à intervenir pour des mites domestiques. Tournez-vous vers votre bailleur ou votre syndic. Son service d’hygiène reste utile lorsqu’un logement insalubre ou un local délaissé attire des insectes chez les voisins.',
  },
}

export default fiche
