import type { ComplementArticle } from './types'

const complement: ComplementArticle = {
  blocks: [
    { t: 'h2', x: "Combien de rats en un an à partir d'un seul couple ?" },
    { t: 'p', x: "**15 000 sur le papier, beaucoup moins dans la vraie vie.** Ce nombre circule partout : deux rats au départ, 15 000 un an plus tard. L'encyclopédie Wikipédia le cite pour le rat brun, en précisant qu'il suppose des conditions idéales, avec de la place, de la nourriture et aucune perte. La même page estime pourtant la mortalité annuelle à **95 %**, à cause des prédateurs et des bagarres entre rats. Aucune cave ne se remplit donc de 15 000 animaux." },
    { t: 'p', x: "Le chiffre à retenir est celui des petits qui **survivent**. L'université de Californie, qui suit les rats installés près des maisons, compte **4 à 6 portées par an** et au moins **20 jeunes menés jusqu'au sevrage** pour une femelle moyenne. Voici pourquoi les nombres que vous lisez en ligne se contredisent autant : ils ne mesurent pas la même chose." },
    { t: 'table', head: ["Chiffre annoncé", "Ce qu'il mesure", "Source"], rows: [
      ["2 rats deviennent 15 000 en un an", "Un calcul théorique, sans aucune perte", "Wikipédia (en anglais)"],
      ["Environ 1 000 descendants en un an", "Un calcul théorique, enfants et petits-enfants compris", "Wikipédia (en français)"],
      ["Jusqu'à 60 petits par an", "Les naissances d'une seule femelle très féconde", "Animal Diversity Web, université du Michigan"],
      ["20 petits ou plus par an", "Les jeunes d'une femelle qui atteignent le sevrage", "Université de Californie"],
      ["95 % de mortalité par an", "Les pertes estimées dans une population sauvage", "Wikipédia (en anglais)"],
    ] },
    { t: 'p', x: "Même la version prudente reste sérieuse. Vingt jeunes par femelle, dont la moitié environ de femelles à leur tour fécondes, suffisent à transformer un bruit isolé dans la cave en un problème d'immeuble. Pour estimer ce que vous avez chez vous aujourd'hui, partez des indices et non d'une multiplication : notre guide [un rat vu, combien cachés](/blog/un-rat-vu-combien-en-tout) les passe en revue." },

    { t: 'h2', x: "De l'accouplement au jeune adulte : le calendrier d'une portée" },
    { t: 'p', x: "**Trois semaines dans le ventre, trois à quatre semaines au nid, puis l'autonomie.** La gestation dure 20 à 24 jours selon les sources. Les ratons naissent nus, aveugles et pèsent autour de 5 grammes, le poids d'une feuille de papier. Tout va ensuite très vite, comme le montre ce calendrier compté à partir de l'accouplement." },
    { t: 'table', head: ["Moment", "Ce qui se passe", "Ce que vous pouvez remarquer"], rows: [
      ["Jour 0", "La femelle est réceptive quelques heures seulement", "Rien, ou des courses et des cris la nuit"],
      ["Vers le jour 14", "Le ventre s'arrondit, la femelle prépare le nid", "Papier, tissu ou isolant arraché et transporté"],
      ["Jours 20 à 24", "Naissance d'environ 8 petits de 5 g", "Presque rien : le nid est caché et silencieux"],
      ["2 semaines après la naissance", "Les yeux s'ouvrent, entre 14 et 17 jours", "Petits couinements près du nid"],
      ["3 à 4 semaines après la naissance", "Sevrage, premières sorties", "Crottes de tailles différentes sur le même trajet"],
      ["4 à 5 semaines après la naissance", "Les jeunes se débrouillent seuls", "Des rats plus petits, moins prudents, parfois visibles"],
    ] },
    { t: 'p', x: "Le mélange de crottes **grandes et petites** au même endroit mérite votre attention. Il peut trahir des jeunes dans la colonie, mais aussi des souris : les deux se confondent. Prenez une photo avec une pièce à côté et comparez avec notre page [crottes de rat ou de souris](/blog/crottes-de-rat-ou-de-souris-reconnaitre)." },
    { t: 'img', src: '/blog/jeune-rat-curieux.jpg', alt: "Jeune rat brun regardant l'objectif, posé sur un tissu gris", legende: "Un **jeune rat** : tête et pattes paraissent grandes par rapport au corps. C'est ce détail qui le distingue d'une souris adulte de même taille.", credit: 'Cat Ball', licence: 'CC0', page: 'https://commons.wikimedia.org/wiki/File:Shy_baby_rat_looking_curious.jpg' },

    { t: 'h2', x: "À quel âge un rat est-il adulte ? Pourquoi les sources ne sont pas d'accord" },
    { t: 'p', x: "**Entre 5 semaines et 4 mois selon la source ; 2 mois est le repère de l'Office français de la biodiversité.** L'écart vient de ce que l'on compte. Wikipédia parle de cinq semaines environ, c'est-à-dire de l'âge où le corps devient capable de se reproduire. L'université du Michigan donne 3 à 4 mois, un âge plus proche de celui où une femelle sauvage élève vraiment des petits." },
    { t: 'p', x: "Pour vous, la conséquence est simple. Une portée née début janvier peut contenir des femelles fécondes **dès le début du mois de mars**. Attendre « de voir si ça passe » pendant deux mois revient donc à laisser une génération entière prendre la relève. Côté fin de carrière, la fécondité du rat brun s'arrête entre 12 et 18 mois d'après la fiche française de Wikipédia. La plupart des rats sauvages n'atteignent pas cet âge." },

    { t: 'h2', x: "Période de reproduction : y a-t-il des mois plus chargés ?" },
    { t: 'p', x: "**Oui, les mois chauds, même si aucun mois n'est à l'arrêt.** L'université du Michigan note une hausse des accouplements pendant la saison chaude, chez un animal qui n'a pourtant pas de vraie saison. Dehors, le printemps apporte de la nourriture et des abris végétaux. Dedans, une chaufferie, un vide sanitaire ou un local à poubelles offrent les mêmes conditions en décembre qu'en juin." },
    { t: 'ul', items: [
      "**De mars à septembre** : la colonie grossit au jardin, sous l'abri, dans le compost. C'est le moment de surveiller les trous frais.",
      "**D'octobre à décembre** : les jeunes de l'été cherchent où se loger. Les bruits commencent dans les murs et les caves.",
      "**De janvier à février** : la colonie déjà entrée continue de se reproduire au chaud. Un traitement d'hiver évite d'aborder le printemps avec des femelles gestantes.",
    ] },
    { t: 'p', x: "Le rythme dépend aussi du garde-manger. Quand la nourriture manque, une femelle qui allaite peut **retarder de plus de deux semaines** la naissance de la portée suivante, puis mettre bas normalement (Wikipédia). Fermer les poubelles ne supprime pas une colonie, mais cela ralentit bel et bien les naissances." },
    { t: 'img', src: '/blog/rat-sur-dechets.jpg', alt: "Rat brun au pied d'une palissade, au milieu de déchets éparpillés", legende: "Un **rat brun** parmi des déchets éparpillés. Des restes accessibles chaque nuit donnent à une femelle de quoi nourrir une portée et préparer la suivante.", credit: 'Nikolai Bulykin', licence: 'CC BY-SA 4.0', page: 'https://commons.wikimedia.org/wiki/File:%D0%90%D0%BB%D0%BC%D0%B0%D1%82%D1%8B,_%D0%BA%D1%80%D1%8B%D1%81%D0%B0_%D0%BD%D0%B0_%D0%BF%D0%BE%D0%BC%D0%BE%D0%B9%D0%BA%D0%B5_%D0%BD%D0%B0_%D0%93%D0%B0%D0%B3%D0%B0%D1%80%D0%B8%D0%BD%D0%B0-%D0%9A%D1%83%D1%80%D0%BC%D0%B0%D0%BD%D0%B3%D0%B0%D0%B7%D1%8B_(1).jpg' },

    { t: 'h2', x: "Rat d'égout, rat noir, souris : qui se reproduit le plus vite ?" },
    { t: 'p', x: "**La souris gagne en nombre de portées.** Le surmulot compense avec des portées plus fournies, et le rat noir ferme la marche. Pour comparer sur la même base, ce tableau reprend les fiches de l'université de Californie, complétées par l'université du Michigan pour les portées du surmulot." },
    { t: 'table', head: ["Animal", "Portées par an", "Petits par portée", "Où il fait son nid"], rows: [
      ["Surmulot (rat d'égout)", "4 à 6", "Environ 8, de 2 à 14", "Terrier, cave, bas des bâtiments"],
      ["Rat noir", "3 à 5", "Jusqu'à 8", "Combles, étages, arbres"],
      ["Souris domestique", "5 à 10", "5 ou 6", "Cloison, placard, derrière un appareil"],
    ] },
    { t: 'p', x: "Surmulot et rat noir **ne se croisent pas entre eux**, rappelle l'université de Californie. Quand ils partagent un immeuble, le premier tient la cave et le rez-de-chaussée, le second les étages hauts. Deux colonies peuvent donc grandir en même temps, chacune à son rythme, et un traitement limité au sous-sol en laisserait une intacte. Au jardin, le « rat des champs » est encore un autre animal : voyez [rat taupier, taupe ou campagnol](/blog/rat-taupier)." },
    { t: 'img', src: '/blog/rat-noir-longue-queue-rambarde.jpg', alt: "Rat noir à longue queue sur la rambarde d'un balcon", legende: "Un **rat noir** sur une rambarde. Moins de portées que le surmulot, mais des nids en hauteur, souvent découverts tard.", credit: "Alex O'Neal", licence: 'CC BY-SA 2.0', page: 'https://commons.wikimedia.org/wiki/File:Long-tailed_black_rat_(Rattus_rattus).jpg' },

    { t: 'h2', x: "Pourquoi éliminer deux ou trois rats ne casse pas la reproduction" },
    { t: 'p', x: "**Parce qu'une femelle peut attendre une portée tout en allaitant la précédente, et que les autres prennent le relais.** Environ 18 heures après la naissance, la mère est de nouveau réceptive (université du Michigan). Les femelles partagent souvent le même nid et nourrissent les petits sans distinction. Si l'une d'elles meurt, ses voisines élèvent sa portée." },
    { t: 'p', x: "Une tapette posée au hasard capture surtout un animal de passage. Les reproductrices, elles, restent près du nid et à l'abri. C'est pour cette raison qu'un dératiseur raisonne en **colonie**, avec un ordre précis :" },
    { t: 'ol', items: [
      "**Situer le nid** à partir des trajets, des traces grasses et des matériaux arrachés, avant de poser quoi que ce soit.",
      "**Couvrir tous les trajets la même semaine**, à la cave comme au rez-de-chaussée, pour ne pas laisser un groupe en réserve.",
      "**Maintenir le dispositif** au-delà de la première disparition des bruits, car une portée encore au nid sortira trois à quatre semaines après sa naissance.",
      "**Fermer les accès** une fois l'activité arrêtée, au mortier ou à la grille métallique, jamais à la mousse seule.",
    ] },
    { t: 'p', x: "Ce délai explique une déception fréquente. Dix jours de silence, puis de nouveaux grattements légers : le traitement n'a pas forcément échoué, une portée vient peut-être de quitter le nid. Le passage de contrôle sert précisément à cela. Si vous préférez éviter les raticides, la [dératisation écologique](/services/deratisation-ecologique), c'est-à-dire par piégeage et fermeture des accès, suit la même logique." },

    { t: 'h2', x: "Vous découvrez un nid avec des petits : que faire dans l'heure ?" },
    { t: 'p', x: "**N'y touchez pas, éloignez enfants et animaux, prenez une photo de loin.** Une mère dérangée peut mordre, et la litière d'un nid est imprégnée d'urine. Retirer les petits à la main ne règle rien non plus : les adultes restent sur place et recommencent ailleurs. Voici la bonne conduite selon l'endroit." },
    { t: 'ul', items: [
      "**Dans un carton ou un meuble de cave** : reposez doucement ce que vous avez soulevé, sortez et fermez la porte.",
      "**Sous une terrasse ou un abri** : ne rebouchez pas l'entrée et n'y versez rien. Eau, essence ou javel ne règlent rien et vous exposent.",
      "**Dans un faux plafond** : ne retirez pas une dalle de plus. Notez l'emplacement et l'heure des bruits.",
      "**Dans un moteur de voiture ou de tondeuse** : ne démarrez pas, des fils peuvent être rongés.",
    ] },
    { t: 'callout', tone: 'warn', title: "Morsure, griffure ou contact avec l'urine", x: "Lavez tout de suite à l'eau et au savon, puis appelez votre médecin, ou le 15 si votre état vous inquiète. Dites clairement qu'il s'agit d'un rat. En cas de fièvre dans les semaines qui suivent, signalez de nouveau ce contact." },
    { t: 'p', x: "Un nid habité dans un logement justifie une **dératisation en urgence**. Nous répondons 7j/7, de jour comme de nuit, sans majoration, et une photo suffit pour vous dire quoi faire en attendant le technicien. Si le nid se trouve dans une partie commune, prévenez aussi le syndic par écrit : les gestes utiles sont dans notre guide [rats dans la cave d'un immeuble](/blog/rats-cave-immeuble)." },

    { t: 'h2', x: "Attendre un mois, deux mois, trois mois : ce qui change dans la colonie" },
    { t: 'p', x: "**Au bout de trois mois et demi environ, les petits de la première portée ont eux-mêmes des petits.** Le calcul repose sur les repères déjà cités : gestation de trois semaines, maturité à deux mois (OFB). Prenons une femelle qui vient de s'accoupler dans votre cave un 1er janvier." },
    { t: 'table', head: ["Date", "État probable de la colonie", "Conséquence pour le traitement"], rows: [
      ["1er janvier", "Une femelle gestante, un ou plusieurs mâles", "Peu de trajets, repérage rapide"],
      ["Fin janvier", "Première portée au nid, nouvelle gestation possible", "Le passage de contrôle devient indispensable"],
      ["Fin février", "Jeunes autonomes, deuxième portée née", "Plusieurs trajets, davantage de postes"],
      ["Fin mars", "Les premières filles sont fécondes à leur tour", "Zone élargie : caves voisines, cour, réseau"],
      ["Mi-avril", "Naissance de la génération suivante", "Traitement plus long, dégâts à réparer"],
    ] },
    { t: 'p', x: "Ces dates illustrent un rythme possible, pas une fatalité : le froid, la faim et les prédateurs freinent beaucoup de colonies. Elles montrent surtout que la bonne question est « depuis quand ? ». Des bruits entendus depuis trois jours et des bruits entendus depuis la Toussaint n'appellent pas le même traitement. Notez la date du premier signe, l'endroit et l'heure, puis donnez ces trois informations au téléphone : elles orientent le nombre de postes, les zones à inspecter et la date du contrôle prévu par la société de dératisation." },
    { t: 'img', src: '/blog/terrier-rat-surmulot-entree-lisse.jpg', alt: "Trou rond de terrier de surmulot creusé dans la terre sous un banc public, au pied d'une haie", legende: "Une **entrée de terrier** au pied d'une haie. Un trou net, sans toile d'araignée ni feuilles, est un trou qui sert.", credit: 'NY State IPM Program at Cornell University', licence: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Norway_Rat_Burrow_(10069459124).jpg' },

    { t: 'h2', x: "Comment vérifier que la reproduction est vraiment arrêtée ?" },
    { t: 'p', x: "**Quatre semaines sans le moindre signe frais : c'est le minimum à viser.** Ce délai couvre la sortie du nid d'une portée déjà née au moment du traitement. Trois contrôles simples, sans produit, vous permettent de suivre l'évolution entre deux visites du technicien." },
    { t: 'ul', items: [
      "**Le nettoyage repère** : après ramassage humide des crottes, photographiez le sol propre. Toute crotte nouvelle est datée.",
      "**La bande de farine ou de talc** : une fine couche le long du mur, le soir, sur 50 cm. Des empreintes le matin prouvent un passage. Gardez-la loin des denrées et des enfants.",
      "**Le papier froissé** : glissé à l'entrée d'un trou, sans boucher, il est repoussé si un rat circule encore.",
    ] },
    { t: 'p', x: "Relevez ces trois points deux fois par semaine et notez la date. Un seul signe frais dans la quatrième semaine relance le compteur. Transmettez vos photos : elles évitent un déplacement inutile ou, au contraire, justifient d'avancer le contrôle. En copropriété, ce petit journal aide aussi le conseil syndical à faire traiter la cave et le [local à poubelles](/blog/rats-local-poubelles) en même temps que les logements. Le détail des prix, à partir de 120 € TTC, figure sur la page [tarifs de dératisation](/tarifs/deratisation)." },
  ],
  faq: [
    { q: "Combien de temps dure la gestation d'un rat ?", a: "Environ trois semaines : de 20 à 24 jours selon les sources consultées." },
    { q: "Combien de bébés dans la première portée d'un rat ?", a: "En principe 10 au maximum pour une jeune femelle, d'après la fiche française de Wikipédia. Les portées suivantes peuvent être plus nombreuses." },
    { q: "Une femelle rat peut-elle être enceinte et allaiter en même temps ?", a: "Oui. Elle est de nouveau réceptive environ 18 heures après la naissance, et peut donc attendre une portée pendant qu'elle nourrit la précédente." },
    { q: "Comment s'appelle le bébé du rat ?", a: "Le raton. Le même mot désigne parfois le raton laveur, un animal sans aucun rapport." },
    { q: "Un raton peut-il survivre sans sa mère ?", a: "Dans un nid partagé, oui : les autres femelles du groupe le nourrissent. Seul et non sevré, il ne survit pas longtemps." },
    { q: "Le rat et la souris peuvent-ils avoir des petits ensemble ?", a: "Non, ce sont deux espèces trop éloignées. Même le surmulot et le rat noir ne se croisent pas." },
    { q: "Un chat suffit-il à empêcher les rats de se reproduire ?", a: "Non. Selon l'université de Californie, les prédateurs ne maîtrisent pas des animaux aussi prolifiques, et la gamelle laissée dehors attire même les rongeurs." },
    { q: "Pourquoi entend-on de nouveau du bruit deux semaines après le traitement ?", a: "Une portée née avant le traitement peut quitter le nid à ce moment-là. Signalez-le : le contrôle est prévu pour vérifier et compléter le dispositif." },
    { q: "Une femelle gestante peut-elle entrer par un petit trou ?", a: "Un jeune rat se glisse sous une porte avec un jour d'un peu plus d'un centimètre. Une adulte gestante est plus large, mais elle peut ronger le bois ou le plastique pour agrandir le passage." },
  ],
  sources: [
    { label: "Université du Michigan, Animal Diversity Web : Rattus norvegicus (gestation, portées, sevrage, nids partagés)", url: 'https://animaldiversity.org/accounts/Rattus_norvegicus/' },
    { label: "Université de Californie (UC IPM), fiche Rats : portées, jeunes sevrés, rat noir, prédateurs", url: 'https://ipm.ucanr.edu/home-and-landscape/rats/' },
    { label: "Université de Californie (UC IPM), fiche House Mouse : portées de la souris", url: 'https://ipm.ucanr.edu/PMG/PESTNOTES/pn7483.html' },
    { label: "Wikipédia, Rattus norvegicus (gestation, première portée, fin de fécondité)", url: 'https://fr.wikipedia.org/wiki/Rattus_norvegicus' },
    { label: "Wikipedia (en), Brown rat : croissance théorique, mortalité annuelle, gestation retardée", url: 'https://en.wikipedia.org/wiki/Brown_rat' },
  ],
}
export default complement
