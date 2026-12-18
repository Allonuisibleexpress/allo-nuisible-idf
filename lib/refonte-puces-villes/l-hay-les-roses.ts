// Puces à L’Haÿ-les-Roses : page refondue sur le modèle de Créteil (18/12/2026).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/l-hay-les-roses.txt et infos.py ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94038', 'L’Haÿ-les-Roses')
const WIKI = wiki('L’Haÿ-les-Roses', 'Bièvre, relief, quartiers, logement, espaces verts, géothermie, patrimoine')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Maison du fond de vallée près de la Bièvre, immeuble de rapport de la rue des Tournelles, logement d’un grand ensemble des Jardins Parisiens, maison jumelée avec jardin : à L’Haÿ-les-Roses, la puce passe sa vie dans le logement plus que sur l’animal. Nous trouvons sa source avant de traiter planchers, tapis et couchages.',
  societe: {
    titre: 'Société de désinsectisation à L’Haÿ-les-Roses (94240) : entre vallée de la Bièvre et plateau, des puces à chercher au sol',
    paras: [
      'Le réflexe, quand le chat se gratte, consiste à inspecter son pelage. Or la puce y passe peu de temps : sur une population installée chez vous, environ **5 %** seulement des individus se tiennent sur l’animal, tandis que **95 %**, œufs, larves et cocons confondus, peuplent le logement. Notre **société de désinsectisation** concentre donc son travail à L’Haÿ-les-Roses sur les planchers, les tapis, les fauteuils et le panier.',
      'Devenue sous-préfecture en 1972, la ville compte **31 188 habitants**, d’après l’Insee, pour une superficie de **3,90 km²**. Son territoire se partage, selon Wikipédia, entre la **vallée de la Bièvre** et le **plateau de Longboyau**, avec six quartiers (Centre, Jardin Parisien, Lallier-Bicêtre, Blondeaux, Petit Robinson, Vallée-aux-Renards) et environ **quarante hectares** d’espaces verts. En 2021, **71,7 %** des logements étaient des appartements et **25,6 %** des maisons.',
      'Basées à **Saint-Maurice**, nos équipes **Certibiocide** interviennent à L’Haÿ-les-Roses tous les jours, soirs et fins de semaine inclus. Quand un rongeur apporte les puces, nous traitons aussi les [souris à L’Haÿ-les-Roses](/souris/l-hay-les-roses) ou organisons une [dératisation à L’Haÿ-les-Roses](/deratisation/l-hay-les-roses) ; nous intervenons également contre les [punaises de lit à L’Haÿ-les-Roses](/punaises-de-lit/l-hay-les-roses) et les [acariens à L’Haÿ-les-Roses](/acariens/l-hay-les-roses).',
    ],
  },
  chiffres: [
    { valeur: '8 006 hab/km²', texte: 'soit 31 188 habitants rapportés à 3,90 km² : une ville dense, où chats et chiens d’appartement partagent des sols chauffés toute l’année avec les stades cachés de la puce.', source: GEO },
    { valeur: '25,6 %', texte: 'du parc de logements correspondait à des maisons en 2021 (Wikipédia) : un logement sur quatre a un jardin, un abri ou un sous-sol à inclure dans l’inspection.', source: WIKI },
    { valeur: '18 cm', texte: 'à la verticale et 33 cm d’un bond horizontal : voilà jusqu’où porte le saut d’une puce, d’où des boutons concentrés sur les chevilles et les mollets plutôt que sur le haut du corps.', source: WIKI_FLEA },
    { valeur: 'jusqu’à 12 mois', texte: 'à l’abri d’un cocon, lorsque la température reste fraîche (université de Californie) : un appartement vide entre deux locataires peut conserver ses puces jusqu’au prochain occupant.', source: UC_IPM_PUCES },
  ],
  quartiers: {
    titre: 'Puces à L’Haÿ-les-Roses : de la Bièvre à la Roseraie, cinq lieux et leurs pièges',
    intro: 'Une ville partagée en deux par le relief : d’un côté la **vallée de la Bièvre**, de l’autre le **plateau de Longboyau**. Entre les deux, le **Centre** historique, la **Roseraie**, les grands quartiers d’habitat collectif et les rues de maisons. Pour chacun, voici où nos techniciens portent leur attention.',
    zones: [
      {
        nom: 'La Bièvre, de l’avenue Flouquet au vieux moulin',
        texte: 'La **Bièvre** a longtemps disparu sous terre : couverte au nord à partir de la limite de Fresnes au début des années 1950, et dès 1910 en aval de l’ancien moulin, en direction de Cachan. Depuis 2016, elle coule de nouveau à l’air libre dans le **parc La Fontaine**, au bord de l’**avenue Flouquet** ; en 2019, une centaine de mètres restaient pourtant cachés sous des jardins de pavillons puis sous l’avenue Victor-Hugo. Restauré, le **moulin de la Bièvre** sert désormais de maison des associations. Pour les puces, ce fond de vallée compte par ses jardins : d’après le NPIC, les jeunes puces supportent l’ombre humide mais pas le plein soleil ; haies épaisses, dessous de terrasse et abris méritent un coup d’œil quand le chien se gratte.',
        photo: photoVille('l-hay-les-roses', 'bievre-avenue-flouquet.jpg', 'La Bièvre dans un chenal entre deux talus herbeux, avec une rambarde et une passerelle, avenue Flouquet à L’Haÿ-les-Roses', 'La **Bièvre à ciel ouvert**, avenue Flouquet : talus herbeux et recoins humides à l’ombre conviennent aux jeunes puces, bien plus qu’une pelouse en plein soleil.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:L%27Ha%C3%BF-les-Roses_Bi%C3%A8vre_av._Flouquet.jpg'),
      },
      {
        nom: 'Le Centre, la rue des Tournelles et l’église Saint-Léonard',
        texte: 'Doyenne des voies de la commune, la **rue des Tournelles** a servi de point de départ au village de Lay (Wikipédia). Du château de la Tournelle, dont le fief remonte à 829, il ne reste qu’un **pigeonnier** ; l’**église Saint-Léonard** et un immeuble de rapport de la rue des Tournelles témoignent de ce bâti ancien. Parquets anciens aux lames disjointes, plinthes décollées, caves : voilà des refuges tout trouvés pour les larves et les cocons. Dans ces logements, le traitement anti-puces cible en priorité les jointures du plancher et le bas des murs, d’où l’aspirateur retire peu de chose.',
        photo: photoVille('l-hay-les-roses', 'eglise-saint-leonard.jpg', 'L’église Saint-Léonard de L’Haÿ-les-Roses', 'L’**église Saint-Léonard**, au cœur du bâti ancien : dans les vieux immeubles et les maisons de ce secteur, les fentes des parquets accueillent larves et cocons.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint_L%C3%A9onard_-_L%27Ha%C3%BF-les-Roses_(FR94)_-_2022-05-20_-_1.jpg'),
      },
      {
        nom: 'La Roseraie et les grands espaces verts',
        texte: 'La ville porte depuis 1914 le nom de sa **roseraie**, aujourd’hui intégrée au **parc départemental de la Roseraie**, dont la collection de roses est de dimension internationale selon Wikipédia. Les pelouses exposées au soleil se prêtent mal au développement des puces, que la lumière dessèche ; les massifs touffus, les haies et les coins d’ombre humide s’y prêtent mieux.',
        photo: photoVille('l-hay-les-roses', 'parc-roseraie.jpg', 'Pelouse et grands arbres du parc de la Roseraie à L’Haÿ-les-Roses', 'La **pelouse du parc de la Roseraie** sous les grands arbres : la lumière directe assèche les jeunes puces ; sous les branches basses et dans l’herbe humide, elles résistent davantage.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Roseraie_Val_Marne_-_L%27Ha%C3%BF-les-Roses_(FR94)_-_2024-05-19_-_2.jpg'),
      },
      {
        nom: 'Jardin Parisien, Vallée-aux-Renards, Lallier : les quartiers d’habitat collectif',
        texte: 'En 2024, Wikipédia recense cinq quartiers prioritaires sur la commune : **Vallée-aux-Renards**, **Sorbiers-Lallier**, **Lebon-Hochart-Mermoz** (Lozaits Sud compris), **Jardins Parisiens** et **Jardins Parisiens-Stade**. Un quart au moins de ses résidences principales sont des logements sociaux, comme l’exige la loi SRU. Dans ces grands immeubles, deux scénarios se présentent : le logement attribué après un locataire qui avait un animal, et les piqûres sans animal au rez-de-chaussée, liées à des rongeurs ou à un chat errant au sous-sol (le NPIC les cite parmi les porteurs de puces).',
        photo: photoVille('l-hay-les-roses', 'rue-lallier.jpg', 'La rue Lallier à L’Haÿ-les-Roses, le long d’un chantier', 'La **rue Lallier** et ses palissades : dans un immeuble ancien comme dans un bâtiment récent, un appartement qui a hébergé un chat avant vous peut receler des cocons.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Lallier_-_L%27Ha%C3%BF-les-Roses_(FR94)_-_2022-05-20_-_1.jpg'),
      },
      {
        nom: 'Maisons jumelées, maisons de maître et jardins clos',
        texte: 'Wikipédia illustre ce patrimoine par une **maison jumelée ouvrière** de l’avenue du Général-Leclerc, une **maison de maître** de l’avenue Larroumès et la demeure **Le Moutier**. Derrière les haies taillées et les clôtures de bois, chaque jardin a ses recoins : appentis, tas de bois, dessous de terrasse, niche. Le chat du voisinage qui s’y installe à l’ombre y sème des œufs, que le chien de la maison ramasse au passage puis dépose sur le tapis du salon. Le sous-sol, quand l’animal y dort, entre lui aussi dans notre traitement.',
        photo: photoVille('l-hay-les-roses', 'sentier-des-closeaux.jpg', 'Un sentier goudronné entre une haie taillée et une clôture en bois au sentier des Closeaux à L’Haÿ-les-Roses', 'Le **sentier des Closeaux**, entre haie taillée et clôture : de l’autre côté, au pied des haies des jardins, les chats du quartier abandonnent parfois des œufs de puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Closeaux_-_L%27Ha%C3%BF-les-Roses_(FR94)_-_2022-05-25_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître les puces à L’Haÿ-les-Roses : adulte, larve, cocon, piqûres',
    intro: 'Discrète et rapide, la puce se signale d’abord par ses traces. Ces quatre photos servent de repère ; au moindre doute, une photo prise au téléphone et envoyée sur WhatsApp nous suffit pour vous répondre, gratuitement.',
    items: [
      {
        nom: 'Adulte : un insecte plat, sombre, sans ailes',
        texte: 'Brun sombre, **1 à 3 mm** de long, le corps aplati de droite à gauche, l’adulte se faufile dans le poil et franchit d’un bond **33 cm** à l’horizontale, **18 cm** en hauteur. Neuf fois sur dix au moins (**plus de 90 %**), la puce retrouvée sur un chien ou un chat est une **puce du chat**. Les adultes ne constituent que **5 %** d’une infestation ; quand on en voit, le reste du cycle est déjà en place.',
        photo: { ...PH_PUCE, legende: 'Une **puce du chat** adulte : l’espèce qui pique aussi bien dans une maison de la vallée de la Bièvre que dans un appartement du plateau.' },
      },
      {
        nom: 'Larve : blanchâtre et cachée dans les fibres',
        texte: 'Fine, pâle, **sans pattes**, la larve reste au sol : dans le tapis, sous le lit, dans le panier, entre les lames du parquet. Elle représente **35 %** des effectifs d’une population. Le passage de l’aspirateur sur une moquette enlève près de neuf œufs sur dix, mais seulement **15 à 27 %** des larves ; le traitement des sols reste donc indispensable.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : dans un logement de L’Haÿ-les-Roses, elle se tient au ras du plancher, à l’écart de l’animal.' },
      },
      {
        nom: 'Cocon : le stade qui attend',
        texte: 'La larve s’enferme dans un **cocon** collant qui retient la poussière, contre les plinthes, sous les meubles, dans les coins. À l’intérieur, l’insecte déjà formé peut demeurer **un an** si l’air reste frais. C’est pourquoi, après une pulvérisation contenant un régulateur de croissance, on voit encore des adultes pendant **deux semaines environ** (université de Californie) : ils proviennent de cocons antérieurs à notre passage.',
        photo: { ...PH_COCONS, legende: 'Alignés contre une plinthe, des **cocons de puces** : dans un logement inoccupé de la ville, ils restent clos jusqu’à l’arrivée d’un occupant.' },
      },
      {
        nom: 'Piqûres : des boutons en grappe sur les jambes',
        texte: 'Petites papules rouges qui démangent, rapprochées les unes des autres, autour des malléoles et sur les mollets : partie du sol, la puce ne monte guère plus haut que son saut de 18 cm. Moustiques et punaises de lit ne laissent pas les mêmes marques ([comment les différencier](/blog/piqures-punaise-puce-ou-moustique-difference)). Si une lésion suppure ou si vous réagissez fortement, prenez conseil auprès d’un médecin ou d’un pharmacien.',
        photo: { ...PH_PIQURES, legende: 'Boutons de **piqûres de puces** en petit amas : à L’Haÿ-les-Roses comme ailleurs, chevilles et mollets en portent la majeure partie.' },
      },
    ],
  },
  local: {
    titre: 'L’Haÿ-les-Roses au quotidien : attributions de logement, fond de vallée, caves et chauffage',
    paras: [
      'Avec un parc social qui atteint au moins un quart des résidences principales et **6,9 %** de logements vacants en 2021 (Wikipédia), les changements d’occupants sont réguliers. Un appartement remis en location après le départ d’un locataire qui avait un chat peut garder des cocons sous les plinthes ou dans les fentes du sol. Selon l’université du Kentucky, dans un logement vide, les adultes peuvent tarder à émerger et ne se montrer qu’avec les nouveaux habitants. Si vous êtes piqué dans les premiers jours, prenez des photos datées et écrivez au bailleur ([puces dans un logement resté vide](/blog/puces-retour-de-vacances-logement-vide)).',
      'Deuxième terrain, les jardins, dans la vallée comme sur le plateau. Le NPIC oppose le soleil, qui assèche les jeunes puces, à l’ombre humide, qui leur convient. Un chien qui passe ses journées au fond d’un jardin touffu peut s’y recharger : un antiparasitaire régulier et des recoins dégagés limitent ce va-et-vient entre la pelouse et le salon.',
      'Troisième origine, plus déroutante : des puces dans un foyer sans animal. Rongeurs et animaux sauvages figurent parmi les vecteurs cités par le NPIC. Une souris dans une cave d’immeuble, un chat errant qui passe la nuit dans un local à vélos, et les logements bas sont piqués sans comprendre pourquoi. Nous vérifions la piste des [souris à L’Haÿ-les-Roses](/souris/l-hay-les-roses) avant de traiter, et vous renvoyons vers [notre article sur les puces sans animal](/blog/puces-maison-sans-animal) pour les autres hypothèses, comme le canapé d’occasion.',
      'Reste la question de l’hiver. Entre l’œuf et l’adulte s’écoulent **12 à 174 jours**, la chaleur et l’humidité faisant varier ce délai. Un réseau de chaleur géothermique relie depuis 1985 L’Haÿ-les-Roses, Chevilly-Larue et Villejuif : qu’il soit chauffé par ce réseau ou autrement, un logement aux sols tièdes laisse le cycle se poursuivre en plein hiver. Mieux vaut donc agir dès janvier que patienter jusqu’aux beaux jours.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à L’Haÿ-les-Roses (94240) : nos quatre étapes',
    etapes: [
      { t: 'Le diagnostic à distance', x: 'Avant tout, quelques questions : quel animal, depuis quand dans le logement, un voyage récent, un meuble chiné, des traces de souris ? Un cliché pris au téléphone permet d’écarter une autre bestiole ; le prix suit : **120 € TTC** au plus bas pour un appartement, devis pour une maison ou un local ([détail de nos tarifs](/tarifs/puces)).' },
      { t: 'La visite des cachettes', x: 'Sur place, le technicien part du lieu de repos de l’animal et suit ses passages : canapé, tapis, chambres, interstices du parquet, plinthes. En maison, il inspecte cave, sous-sol, combles accessibles et abris du jardin ; en résidence, il cherche près des caves les traces de rongeurs. Sans animal au foyer, cette visite oriente vers l’origine réelle.' },
      { t: 'L’application sur sols et tissus', x: 'Sur les planchers, en bordure de murs et sur les tissus, nous projetons un **insecticide à usage professionnel, enrichi d’un régulateur de croissance** qui fige œufs et larves à leur stade ; la **vapeur sèche** complète l’action sur les canapés et le couchage. L’animal est traité par votre vétérinaire : notre passage suit son rendez-vous, afin que l’animal et la maison soient débarrassés au même moment.' },
      { t: 'Les quinze jours suivants', x: 'Pendant une quinzaine, des adultes continuent d’émerger. L’aspirateur passe quotidiennement, tous les deux jours au moins, puis son sac part à la poubelle extérieure ; on évite de détremper les sols. Un mois plus tard (**4 semaines**), si les puces sont toujours là, un second traitement peut se révéler nécessaire : la **garantie 1 an** nous fait alors revenir **si besoin**, et le bailleur reçoit notre attestation.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à L’Haÿ-les-Roses (94240) : cinq cas tirés de la vie locale',
    cas: [
      { t: 'L’appartement attribué dans une grande résidence', x: 'Une famille entre dans les lieux, sans animal, et les enfants sont piqués dès la première semaine. L’occupant précédent avait un chat, et les cocons patientaient dans les fentes du sol. Nous traitons tout le logement, attestation à l’appui pour le bailleur.' },
      { t: 'La maison du fond de vallée et son chien', x: 'Le chien, pourtant protégé, se gratte après chaque sortie au jardin. Sous la terrasse, près de la haie humide, un chat du voisinage a pris l’habitude de dormir. Nous traitons la maison et vous indiquons les recoins à dégager pour y laisser entrer le soleil.' },
      { t: 'Le parquet ancien d’un immeuble du Centre', x: 'Dans un appartement au plancher ancien et disjoint, les puces réapparaissent malgré l’aspirateur. Œufs et larves vivent dans les joints, hors de portée de la brosse. Nous traitons le plancher en insistant sur les interstices.' },
      { t: 'Des piqûres sans animal au rez-de-chaussée', x: 'Pas d’animal dans ce logement bas, mais des chevilles couvertes de boutons. Des crottes de souris près des caves mettent sur la voie. Nous traitons l’appartement et recommandons au bailleur une [dératisation à L’Haÿ-les-Roses](/deratisation/l-hay-les-roses) des sous-sols, sans laquelle les puces reviendraient.' },
      { t: 'La maison jumelée rouverte après l’été', x: 'Un mois d’absence, le chat en pension, et des démangeaisons dès le premier soir. Les adultes déjà formés étaient restés dans leurs cocons. Le traitement couvre chaque pièce occupée par le chat avant les vacances, étage et cave inclus, au-delà de la chambre où se concentrent les boutons.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à L’Haÿ-les-Roses : bailleur, locataire ou copropriété, qui doit payer ?',
    paras: [
      'Pour les locataires, la règle vient de l’article 6 de la loi du 6 juillet 1989 : le logement loué ne doit présenter aucune infestation d’espèces nuisibles ni de parasites ; service-public.fr cite de son côté l’absence d’animaux nuisibles comme condition de décence. Que votre bailleur soit un organisme social ou un particulier, des puces présentes dès l’entrée, chez quelqu’un qui n’a pas d’animal, sont en principe à sa charge. Prévenez-le par écrit sans tarder.',
      'Si c’est votre chien ou votre chat qui a apporté les puces après l’emménagement, la facture vous revient habituellement. Autre cas de figure : la source se trouve dans les communs, souris au sous-sol ou chat errant réfugié dans un local. Le **bailleur** ou le **syndic** fait alors traiter ces espaces, et la désinsectisation rejoint la liste des **charges récupérables** répercutées aux occupants.',
      'En copropriété comme en résidence sociale, prévenir ensemble le gestionnaire et les voisins touchés permet d’agir sur la source et sur les logements d’un même mouvement. Sur notre attestation figurent les pièces traitées et la cause retenue ; pour le détail des règles, lisez [location, copropriété : qui règle la note ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour un traitement anti-puces à L’Haÿ-les-Roses ?', a: 'Un appartement se traite pour **120 € TTC** au minimum ; le chiffrage, gratuit, vous parvient avant notre déplacement. Maison avec jardin, infestation étendue ou local professionnel : prix sur devis ([tarifs des puces](/tarifs/puces)).' },
    { q: 'Est-il possible d’obtenir une intervention en urgence à L’Haÿ-les-Roses un soir ou un week-end ?', a: 'Oui : nos techniciens partent de Saint-Maurice tous les jours, jusqu’en soirée et pendant le week-end. Bébé couvert de boutons, état des lieux imminent : précisez-le, nous ajusterons l’horaire.' },
    { q: 'Ma maison est en bas de la vallée, près de l’avenue Flouquet : les puces aiment-elles l’humidité du jardin ?', a: 'Les jeunes puces se maintiennent mieux à l’ombre et à l’humidité qu’en plein soleil, selon le NPIC. Dégagez les recoins sombres du jardin (dessous de terrasse, pied de haie, abri) et faites protéger votre animal. Une fois installées à l’intérieur, elles réclament un traitement des sols.' },
    { q: 'Je promène mon chien autour du parc de la Roseraie : peut-il y ramasser des puces ?', a: 'Sur les pelouses ensoleillées, le risque reste faible. Il augmente dans les massifs touffus, sous les haies ou quand le chien croise d’autres animaux. Une protection antiparasitaire fixée par le vétérinaire, puis un contrôle du poil à la maison, réduisent nettement ce risque.' },
    { q: 'Mon appartement près de la rue des Tournelles a un vieux parquet : faut-il le traiter en priorité ?', a: 'Oui : œufs, larves et cocons se logent dans les rainures, hors d’atteinte de la brosse. Nous traitons ces jointures et le bas des plinthes ; ensuite, passez l’embout plat de l’aspirateur dans les fentes, quotidiennement ou presque.' },
    { q: 'On vient de m’attribuer un logement aux Jardins Parisiens et des boutons apparaissent : à qui m’adresser ?', a: 'Sans animal chez vous, la trace mène à l’occupant précédent, dont les cocons ont pu patienter (université du Kentucky). Gardez des photos datées et la date de remise des clés, puis adressez un courrier au bailleur, tenu de fournir un logement sans parasites.' },
    { q: 'Un chat errant a élu domicile près des caves de notre résidence de la Vallée-aux-Renards : faut-il s’inquiéter ?', a: 'Là où il dort, il peut semer des puces, et les rez-de-chaussée sont aux premières loges. Avertissez le gardien ou le bailleur par écrit ; aux premiers boutons chez vous, faites intervenir avant que larves et cocons ne colonisent le plancher.' },
    { q: 'Ma maison jumelée a une cave et un petit jardin : que faut-il inclure dans le traitement ?', a: 'Les pièces où vit l’animal, son couchage, les textiles, et la cave s’il y descend ou si des rongeurs y passent. Le jardin ne se traite pas en tant que tel : on y supprime plutôt les recoins sombres choisis par les chats du voisinage.' },
    { q: 'Je m’installe près de la station de métro L’Haÿ-les-Roses : un logement récent peut-il avoir des puces ?', a: 'Sans occupant avant vous, la piste des cocons hérités disparaît. Les pistes deviennent votre animal, un meuble chiné ou un rongeur au sous-sol. Une photo des boutons ou de l’insecte, et nous vous disons gratuitement ce qu’il en est.' },
    { q: 'Mon logement est chauffé par le réseau géothermique : les puces survivent-elles l’hiver ?', a: 'Oui, quel que soit le mode de chauffage : des sols tièdes entretiennent le cycle, dont la durée (12 à 174 jours) dépend de la chaleur et de l’humidité. En décembre comme en juillet, la méthode reste identique.' },
    { q: 'J’habite sur le plateau, dans une résidence avec caves : par où commencer si je suis piqué sans animal ?', a: 'Par les caves et les locaux communs, où une souris ou un chat errant peut laisser des puces. Un courrier au gestionnaire lance la recherche ; rongeurs confirmés, une intervention contre les [souris à L’Haÿ-les-Roses](/souris/l-hay-les-roses) évite que le problème revienne.' },
    { q: 'Le chat et l’appartement doivent-ils être traités le même jour ?', a: 'De préférence oui, ou avec un ou deux jours d’écart. Un chat traité seul reprend des puces sur le sol ; un logement traité seul reçoit les puces que porte encore l’animal. Quant au produit pour le chat, c’est l’affaire du vétérinaire.' },
    { q: 'Quand pourrons-nous rentrer, avec nos enfants et le chat ?', a: 'Après séchage complet des sols, à l’horaire donné par le technicien en fonction du produit. Le chat patiente hors du logement, l’aquarium reste couvert pompe arrêtée, et les petits ne jouent par terre qu’une fois le sol sec.' },
    { q: 'Dix jours après le traitement, je vois encore des puces : est-ce un échec ?', a: 'Non, c’est attendu : l’université de Californie décrit une sortie d’adultes qui se prolonge une quinzaine de jours. Gardez l’aspirateur en action ; si des puces sont toujours présentes au-delà de quatre semaines, rappelez-nous, la garantie prévoit un nouveau passage si besoin.' },
    { q: 'Et si j’essayais d’abord un diffuseur insecticide ?', a: 'L’université du Kentucky ne recommande pas ces fumigènes contre les puces. Enfouis dans les fibres et les fentes, larves et cocons restent hors de portée du nuage ; une application au contact des sols et des tissus, elle, va les chercher.' },
    { q: 'Les puces transmettent-elles des vers ?', a: 'Indirectement : un chien ou un chat qui avale une puce peut héberger le ténia **Dipylidium caninum**, et un enfant, rarement, dans les mêmes conditions. Le vétérinaire s’occupe de l’animal ; pour l’enfant, demandez à un médecin ou à un pharmacien. Débarrasser le logement de ses puces coupe la transmission.' },
    { q: 'Comment distinguer des piqûres de puces de celles de punaises de lit ?', a: 'Les puces piquent surtout le bas des jambes, puisqu’elles sautent depuis le sol ; les punaises de lit laissent un autre dessin. Pour comparer, lisez [puce, punaise ou moustique : les différences](/blog/piqures-punaise-puce-ou-moustique-difference), puis envoyez-nous une photo pour confirmation.' },
    { q: 'Je ne vois aucune puce mais mon chat se gratte sans arrêt : faut-il traiter le logement ?', a: 'Faites d’abord examiner le chat par le vétérinaire. Si des puces sont confirmées sur lui, le logement abrite très probablement les autres stades, puisque 95 % de la population vit dans l’habitat. Votre **exterminateur** inspecte alors le couchage et les sols avant de proposer un traitement ([le cycle de vie de la puce](/blog/cycle-de-vie-puce)).' },
    { q: 'Intervenez-vous dans les communes limitrophes de L’Haÿ-les-Roses ?', a: 'Oui : en amont de la Bièvre, [Fresnes](/puces/fresnes) ; en aval, [Cachan](/puces/cachan) ; à l’ouest, Antony, couverte par notre page [Hauts-de-Seine](/puces/hauts-de-seine). Nous venons aussi à [Chevilly-Larue](/puces/chevilly-larue) et à [Villejuif](/puces/villejuif), reliées à L’Haÿ-les-Roses par le même réseau de chaleur, et dans tout le [Val-de-Marne](/puces/val-de-marne).' },
    { q: 'Que joindre à une demande de devis ?', a: 'Une image de l’insecte capturé, des boutons, du panier et du revêtement de sol ; ajoutez quartier, surface et présence d’un animal. Par WhatsApp ou au **07 68 07 72 19**, le chiffrage est offert.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI,
    WIKI_FELIS,
    WIKI_FLEA,
    WIKI_CATFLEA,
    UC_IPM_PUCES,
    KENTUCKY_602,
    NPIC_PUCES,
    WIKI_DIPY,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des puces à L’Haÿ-les-Roses (94240) : sept repères avant d’appeler',
      points: [
        '**Prix** : 120 € TTC minimum pour traiter un appartement contre les puces, devis gratuit pour une maison ou un commerce ([voir les prix](/tarifs/puces)).',
        '**Le logement avant tout** : un vingtième seulement des puces vit sur l’animal.',
        '**Une origine à trouver** : ancien occupant, jardin où dort un chat voisin, souris en cave, retour de congés, meuble chiné.',
        '**Sols et tissus traités** par pulvérisation avec régulateur de croissance, puis vapeur sèche sur les assises.',
        '**Votre vétérinaire** soigne l’animal ; nous ajustons notre date à la sienne.',
        '**Quinze jours d’aspiration** après le passage ; garantie d’un an avec retour si nécessaire.',
        '**Urgence** : nos créneaux couvrent les soirées, les samedis et les dimanches ; voiture sans inscription sur demande.',
      ],
    },
    barometre: 'Hauteur de saut, ponte, durée de vie au cocon, part des stades cachés : pour chaque donnée chiffrée, la source publique figure dans la liste en bas de page. Pour élargir, parcourez [notre page puces en Île-de-France](/services/puces) ou l’article [puces dans un logement sans animal](/blog/puces-maison-sans-animal).',
    interventionNote: 'Comprendre pourquoi deux semaines d’aspiration suivent le traitement : [le cycle de vie de la puce, étape par étape](/blog/cycle-de-vie-puce). Vous hésitez encore sur l’insecte ? [Identifiez-le en quelques clics](/identifier-nuisible).',
    methodes: {
      titre: 'Comment nous menons l’élimination des puces à L’Haÿ-les-Roses',
      intro: 'L’œuf tombe au sol, la larve s’enfouit, le cocon se colle aux plinthes, l’adulte saute sur l’animal : un seul geste ne peut pas tout couvrir. Voici la fonction de chacun.',
      items: [
        { t: 'Pulvérisation professionnelle', x: 'Un technicien titulaire du Certibiocide répand sur les planchers, les bordures de murs et les tissus un insecticide doublé d’un régulateur de croissance. Les adultes sont touchés, les œufs et les larves ne parviennent plus au stade suivant : c’est le pivot du traitement.' },
        { t: 'Vapeur sèche', x: 'Très chaude et presque sèche, elle prolonge l’action de la pulvérisation sur les assises rembourrées et la literie de l’animal, sans aucun produit.' },
        { t: 'Aspirateur', x: 'Sur une moquette, il récupère près de 90 % des œufs, alors que 73 à 85 % des larves lui échappent : utile avant et après notre passage, jamais suffisant seul.' },
        { t: 'Lavage à 60 °C', x: 'Couverture de l’animal, draps, plaids, housses : avant notre venue, tout ce qui se lave tourne à 60 °C ; le reste passe sous la buse de vapeur.' },
        { t: 'Aucun fumigène', x: 'L’université du Kentucky ne conseille pas d’y recourir contre les puces ; nous visons plutôt, au pulvérisateur, les interstices et les fibres.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à L’Haÿ-les-Roses : six engagements contre les puces',
      items: [
        { t: 'Un prix annoncé', x: '120 € TTC pour commencer s’il s’agit d’un appartement, les autres logements chiffrés gratuitement sur photo, sans surprise le jour J.' },
        { t: 'Une enquête sur la source', x: 'Locataire précédent, chat voisin, souris en cave, voyage : sans cause traitée, les puces reviennent. Nous la recherchons systématiquement.' },
        { t: 'Un logement traité en entier', x: 'Les sols parcourus par l’animal, ses couchettes, les tissus, et la cave ou le sous-sol quand il y descend.' },
        { t: 'Des techniciens Certibiocide', x: 'Des produits réservés aux professionnels, manipulés par des techniciens certifiés qui laissent des consignes écrites pour la famille et les animaux.' },
        { t: 'De la discrétion', x: 'Véhicule banalisé sur simple demande, en résidence comme devant une maison.' },
        { t: 'Des garanties écrites', x: 'Un an de garantie, retour si besoin, et un document destiné au bailleur comme à la copropriété.' },
      ],
    },
    attente: {
      titre: 'Préparer votre logement de L’Haÿ-les-Roses avant notre traitement anti-puces',
      faire: [
        'Aspirer pièce par pièce, **plinthes** et dessous des lits compris, puis sortir le sac de l’appartement.',
        'Laver à **60 °C** tout ce qui peut l’être : linge de lit, plaids, couverture de l’animal.',
        'Réserver chez le **vétérinaire** une date voisine de la nôtre.',
        'Dégager les sols des **objets** posés à même le plancher.',
        'Envoyer une **photo** de l’insecte, des boutons ou du couchage pour le devis.',
      ],
      eviter: [
        'Allumer un **fumigène** ou un diffuseur insecticide du commerce.',
        'Passer une **serpillière** détrempée la veille.',
        'Changer le couchage de l’animal de **pièce**, ce qui agrandit la surface à traiter.',
        'Oublier l’**antiparasitaire** de l’animal.',
        'Entasser à la **cave** les coussins suspects : les cocons y attendraient votre retour.',
      ],
      note: 'Piqué sans animal ? Avant de nous écrire, jetez un œil à [notre article sur les puces sans animal](/blog/puces-maison-sans-animal), puis envoyez-nous une photo.',
    },
    tarifsIntro: 'Quatre éléments font varier le prix à L’Haÿ-les-Roses : la surface, les pièces où dort et circule l’animal, la nature du plancher et la présence d’une cave à traiter. Le montant vous est donné en amont, au téléphone ou d’après vos photos.',
    garantie: {
      titre: 'Puces encore présentes après le traitement à L’Haÿ-les-Roses : notre garantie',
      paras: [
        'Revoir quelques puces après notre visite n’a rien d’anormal : pendant deux semaines environ, des adultes émergent encore, et l’université du Kentucky signale qu’une poignée peut se montrer plus longtemps. L’aspiration régulière fait partie du traitement.',
        'Au-delà de **4 semaines**, une présence persistante peut justifier un second traitement. Pendant **un an**, nous revenons vérifier et retraiter si besoin, en cherchant d’abord la raison : animal sans antiparasitaire, souris en cave, chat du voisinage, pièce oubliée.',
      ],
    },
    pros: {
      titre: 'Bailleurs sociaux, syndics et professionnels de L’Haÿ-les-Roses : quand les puces dépassent un seul appartement',
      intro: 'Une source commune peut gagner plusieurs foyers ; rapport et attestation accompagnent chaque intervention.',
      items: [
        { t: 'Bailleurs sociaux et gardiens', x: 'Enquête au sous-sol, dans les locaux à vélos et les cours, puis désinsectisation des communs et des logements concernés, avec une dératisation si des rongeurs apparaissent.' },
        { t: 'Syndics de copropriété', x: 'Désinsectisation des espaces partagés et des lots touchés ; le compte rendu peut être présenté au conseil syndical.' },
        { t: 'Propriétaires qui louent', x: 'Traitement d’un appartement vacant entre deux baux quand le locataire sortant avait un animal, justificatif fourni.' },
        { t: 'Professionnels des animaux', x: 'Toiletteurs, gardiens d’animaux, cliniques : un traitement régulier des sols et des textiles, chiffré sur devis.' },
      ],
    },
    prevention: {
      titre: 'Une fois le traitement fait : garder les puces hors de votre logement à L’Haÿ-les-Roses',
      items: [
        { t: 'Protéger l’animal', x: 'Un antiparasitaire prescrit et renouvelé selon le rythme fixé par le vétérinaire.' },
        { t: 'Aspirer chaque semaine', x: 'Un passage par semaine sur les sols, les plinthes et le canapé retire les œufs à temps.' },
        { t: 'Laver le couchage', x: 'Le linge de l’animal retourne en machine à 60 °C chaque mois.' },
        { t: 'Éclaircir le jardin', x: 'Élaguez les branches basses et rangez le tas de bois : un jardin plus lumineux offre moins de coins humides et ombragés aux jeunes puces.' },
        { t: 'Surveiller la cave', x: 'Si des souris laissent des traces au sous-sol, alertez le gestionnaire : elles peuvent être à l’origine de nouvelles puces.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à L’Haÿ-les-Roses (94240) : une société de désinsectisation joignable 7j/7',
      paras: [
        'Un enfant couvert de boutons, une entrée dans un logement attribué retardée par les puces, une personne âgée qui ne trouve plus le sommeil : nous plaçons ces **urgences** en haut de la liste, y compris le soir et le dimanche.',
        'Un message WhatsApp accompagné d’une photo, ou un appel au **07 68 07 72 19**, suffit pour obtenir le tarif et l’heure de passage. Arrivé de Saint-Maurice, l’**exterminateur de puces** déballe pulvérisateur et générateur de vapeur, puis traite tout le logement en un seul déplacement.',
      ],
    },
    mairieNote: 'Dans une résidence de L’Haÿ-les-Roses, c’est au **bailleur** ou au **syndic** qu’il faut écrire en premier quand souris ou chats errants des communs amènent des puces. Si rien ne bouge et que l’hygiène de l’immeuble en souffre, la mairie peut être alertée.',
  },
}

export default fiche
