import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

// Fourmis à Meaux, refonte du 23/12/2026. Angle : le calendrier (la date à laquelle on voit les fourmis oriente vers l’espèce et le nid).
// Faits : Insee RP 2023 (77284), geo.api.gouv.fr et article Wikipédia (quartiers, canaux, plage, climat, marché couvert, ligne P).
// Écartés : hôpital, part de logements sociaux des années passées, projets d’aménagement, communes limitrophes sans page fourmis.
const GEO = geo('77284', 'Meaux')
const WIKI_VILLE = wiki('Meaux', 'quartiers, Marne et canaux, plage, parc du Pâtis, marché couvert, climat, gare et ligne P')
const INSEE_MEA = { label: 'Insee, dossier complet, Meaux (77284) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77284' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Des fourmis en janvier dans une salle de bains, en avril sur un plan de travail, en juin avec des ailes au bord d’une fenêtre : à Meaux, la date en dit presque aussi long que l’insecte. Nous partons de ce calendrier pour reconnaître l’espèce, retrouver le nid et poser l’appât qui atteindra la reine.',
  societe: {
    titre: 'Société de désinsectisation à Meaux (77100) : dites-nous le mois, nous chercherons le nid',
    paras: [
      'Meaux compte **56 905 habitants** sur **15,37 km²** (Insee), et l’on y vit surtout en immeuble : **20 979 appartements** pour **4 781 maisons** en 2023. Ces deux façons d’habiter ne connaissent pas les fourmis au même moment. Dans une maison, elles arrivent avec les beaux jours, par la terrasse ou le bas d’une porte. Dans un immeuble chauffé, une espèce minuscule peut circuler douze mois sur douze, sans se soucier du gel qui couvre les berges de la Marne.',
      'Voilà pourquoi notre **société de désinsectisation** commence par une question de date. Depuis quand les voyez-vous ? Étaient-elles déjà là l’an dernier, à la même période ? Disparaissent-elles aux premiers froids ? Les réponses orientent la recherche avant même le déplacement : un nid dehors, un nid dans le bâtiment, ou un bois mouillé que personne n’a encore remarqué. Une photo nette vient ensuite confirmer ou corriger l’hypothèse.',
      'Le technicien qui se rend à Meaux part de **Saint-Maurice** et détient le **Certibiocide**. Il travaille tous les jours de la semaine, en soirée comme le dimanche. S’il s’avère que l’insecte photographié n’est pas une fourmi, nous avons aussi des pages sur les [cafards à Meaux](/cafards/meaux), les [puces à Meaux](/puces/meaux) et les [nids de guêpes à Meaux](/destruction-nid-guepes/meaux), trois confusions possibles quand on n’a vu passer qu’une ombre.',
    ],
  },
  chiffres: [
    { valeur: '80 %', texte: 'des logements de Meaux sont des appartements (Insee, 2023). Ce chiffre décrit le bâti, pas les insectes ; il explique simplement pourquoi nous demandons toujours l’étage et le mode de chauffage.', source: INSEE_MEA },
    { valeur: '4 781 maisons', texte: 'étaient recensées dans la commune en 2023, soit 18,2 % des logements. Pour elles, l’examen commence dehors : seuil, dallage, pied de mur, puis seulement la cuisine.', source: INSEE_MEA },
    { valeur: '5 à 10 jours', texte: 'suffisent en général à voir nettement moins de fourmis avec un appât, selon l’université de Californie. Pour la colonie entière, comptez plutôt en semaines : cochez les dates, vous mesurerez le recul.', source: UC_IPM_FOURMIS },
    { valeur: 'Mai et juin', texte: 'sont les grands mois d’envol de la fourmi charpentière, avec quelques sorties possibles jusqu’en août. Un insecte ailé trouvé à cette période mérite une photo avant l’aspirateur.', source: WIKI_CAMPONOTUS },
  ],
  quartiers: {
    titre: 'Fourmis à Meaux : cinq secteurs, cinq moments de l’année',
    intro: 'La Marne enroule une courte boucle au centre, quatre canaux complètent le dessin et le bâti change d’un quartier à l’autre. Plutôt qu’une carte, nous vous proposons une année : à chaque période, un secteur de Meaux et la question que nous nous y posons.',
    zones: [
      {
        nom: 'Janvier à Beauval et à Dunant : des fourmis malgré le froid',
        texte: 'Beauval est le quartier le plus peuplé de la ville, et Dunant se compose lui aussi d’appartements (Wikipédia). Dehors, la berge du canal de l’Ourcq blanchit sous le givre ; dedans, il fait vingt degrés. Si de très petites fourmis claires se promènent près du lavabo au cœur de l’hiver, l’hypothèse du jardin perd du poids et celle de la **fourmi pharaon** en gagne. Nous regardons alors les plinthes, le passage des tuyaux et la gaine, puis nous demandons aux voisins de palier s’ils ont vu la même chose.',
        photo: photoVille('meaux', 'canal-ourcq-1.jpg', 'Canal de l’Ourcq entre deux talus herbeux enneigés, avec un chemin, un pavillon et des arbres, à Meaux', 'Le **canal de l’Ourcq** sous la neige : quand il gèle sur les talus, des fourmis dans un logement chauffé ne viennent sans doute pas de la pelouse.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Canal_Ourcq_-_Meaux_(FR77)_-_2024-01-20_-_1.jpg'),
      },
      {
        nom: 'Avril au Marché : la première file sur le comptoir',
        texte: 'Le quartier du **Marché**, que la rivière contourne, abrite, comme son nom l’indique, un marché couvert. Au printemps, les portes restent ouvertes, les cageots passent, un fruit s’écrase dans un angle. Il n’en faut pas plus pour qu’une ouvrière noire trouve l’adresse et la communique aux autres. Dans une boutique ou un logement du secteur, nous suivons la file à rebours, du sucre jusqu’à la fissure, avant de nettoyer quoi que ce soit : la piste est notre meilleur renseignement.',
        photo: photoVille('meaux', 'pont-marche-lanternes.jpg', 'Pont de pierre à arches sur la Marne, avec lanternes et suspensions fleuries, devant des immeubles du centre de Meaux', 'Le **pont du Marché** et ses suspensions fleuries : avec les beaux jours, une porte qui reste ouverte suffit à la première éclaireuse.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pont_March%C3%A9_-_Meaux_(FR77)_-_2024-07-20_-_2.jpg'),
      },
      {
        nom: 'Mai et juin au centre ancien : des ailes et du vieux bois',
        texte: 'Près de la cathédrale, le **vieux chapitre** dresse ses murs de pierre à côté d’une maison à colombage. Le bois apparent a son charme et ses exigences : il doit sécher après la pluie. Dans un logement ancien, un appui de fenêtre noirci, un seuil spongieux ou une poutre proche d’une fuite peuvent intéresser la **charpentière**, dont l’envol a lieu surtout en mai et en juin. Nous sondons le bois suspect, nous cherchons de la sciure et nous posons la question de l’eau avant celle du produit.',
        photo: photoVille('meaux', 'vieux-chapitre.jpg', 'Le vieux chapitre de Meaux, bâtiment de pierre à tourelles et maison à colombage accolée', 'Le **vieux chapitre** et la maison à colombage voisine : sur un bois ancien, c’est l’humidité qu’il faut traquer en premier.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Meaux_%2877%29_Palais_%C3%A9piscopal_Vieux_Chap%C3%AEtre_313.jpg'),
      },
      {
        nom: 'Juillet au bord de la Marne : les fourmis chez elles',
        texte: 'Meaux possède une **plage** au bord de la rivière, fait plutôt rare. L’herbe, le sable, les goûters renversés : ici, croiser une fourmi n’a rien d’anormal et ne demande aucun traitement. Le sujet change si vous habitez un rez-de-chaussée près des quais et que la colonne passe votre porte-fenêtre. Nous traitons alors l’endroit où elle entre, sans chercher à vider la berge de ses fourmis, qui remuent la terre et recyclent les débris.',
        photo: photoVille('meaux', 'plage-marne.jpg', 'Plage de sable au bord de la Marne avec des promeneurs au loin, une pelouse, un sentier et de grands arbres, à Meaux', 'La **plage de Meaux** en bord de Marne : dehors, une fourmi fait son travail ; c’est au seuil du logement que commence le nôtre.', 'Ggaldrat', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Plage_de_Meaux.jpg'),
      },
      {
        nom: 'Septembre aux Hauts de Chantereine : fermer avant l’hiver',
        texte: 'Sur la route de Varreddes, près du mémorial américain, ce quartier se compose entièrement de **pavillons** selon Wikipédia. La fin de l’été est le bon moment pour y faire le tour de la maison à pas lents : joint de terrasse ouvert, câble qui traverse un mur, paillis appuyé contre la façade, bûches empilées sous une fenêtre. Ce que l’on bouche en septembre ne servira plus de porte en avril. Nous intervenons sur les colonies qui entrent et vous montrons le reste.',
        photo: photoVille('meaux', 'monument-americain.jpg', 'Le monument américain de Meaux, grand groupe sculpté sur un socle de pierre, sous un ciel bleu', 'Le **monument américain**, repère des Hauts de Chantereine : dans ce quartier de pavillons, l’inspection débute par le tour extérieur.', 'P.poschadel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Meaux_%2877%29%2C_monument_de_la_Libert%C3%A9_%C3%A9plor%C3%A9_%28m%C3%A9morial_am%C3%A9ricain%29_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quelle fourmi à quel mois ? Les quatre espèces à reconnaître à Meaux',
    intro: 'Aucune date ne remplace un bon examen, mais elle élimine des pistes. Voici quatre portraits, avec la période où chacune se fait remarquer. Pour les comparer en images, notre page sur les [espèces de fourmis](/fourmis) va plus loin.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger), celle des beaux jours',
        texte: 'Sombre, longue de **3 à 5 mm**, elle vit en colonies de **5 000 à 15 000** individus, un effectif qui varie avec la saison. Elle niche en terre, sous une dalle ou au pied d’un mur, et entre pour le sucre. Sa reine dure bien plus longtemps que nos souvenirs de l’invasion précédente : autour de vingt ans. Une colonne qui revient chaque printemps au même angle de cuisine ne relève donc pas de la malchance ; c’est peut-être la même famille.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : dans une maison de Meaux, elle annonce le printemps, et la même reine peut en voir passer une vingtaine.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis), sans saison',
        texte: 'Elle est jaune pâle et ne mesure que **1,5 à 2,5 mm** : sur un carrelage beige, on la prend pour une miette qui bouge. Elle habite toute l’année les bâtiments chauffés, immeubles, hôpitaux ou résidences. Son calendrier est plat, et c’est justement ce qui la trahit. À Meaux, où huit logements sur dix sont des appartements, une présence en plein hiver mérite d’être photographiée de près, puis signalée au gestionnaire si un autre foyer est concerné.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : claire, minuscule et active en décembre comme en juillet dans un immeuble chauffé.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda), le signal de mai',
        texte: 'Difficile de la confondre avec les précédentes : l’ouvrière atteint **7 à 15 mm** et la reine environ **19 mm**. Elle ne mange pas la maison, elle s’y loge, en creusant un bois **humide ou abîmé**. Deux indices comptent plus que sa taille : un petit tas de sciure sous une boiserie, et des individus ailés à l’intérieur au printemps. Dans les deux cas, il y a un travail de désinsectisation et un travail de réparation.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : au centre ancien comme en pavillon, elle désigne un bois qui a pris l’eau.' },
      },
      {
        nom: 'La petite fourmi des gazons (Tetramorium), sous les dalles',
        texte: 'Brun foncé et discrète, elle aime les pelouses, les dalles et les pavés. On la remarque à ses allées et venues entre deux joints, les après-midi de beau temps. Au milieu d’une allée, ce n’est qu’un détail. Devant une porte-fenêtre, le même va-et-vient invite à regarder de plus près, car un joint fatigué peut servir de couloir vers le séjour. C’est là, et seulement là, que nous proposons un traitement.',
        photo: { ...PH_TETRAMORIUM, legende: '**Tetramorium** : des allées et venues entre deux dalles, à surveiller si elles se rapprochent de la baie.' },
      },
    ],
  },
  local: {
    titre: 'Une année de fourmis à Meaux : chauffage, vieux murs, canaux et fenêtres ouvertes',
    paras: [
      'Météo-France classe la commune dans un climat **océanique altéré**, avec un hiver froid et des pluies réparties régulièrement sur l’année (d’après Wikipédia). Ce contraste rend le calendrier utile. Entre un extérieur hivernal et un logement chauffé, l’écart est assez grand pour que la saison trie les suspects à notre place. Une fourmi vue près d’un radiateur en février raconte une autre histoire que sa cousine aperçue sur une terrasse en mai.',
      'L’âge des murs joue également. Sur les résidences principales construites avant 2021, **7 952** datent des années 1971 à 1990 et **5 710** des années 2006 à 2020 (Insee). Dans un bâtiment récent, on regarde les gaines, les joints de baignoire et les seuils de balcon. Dans un plus ancien, on ajoute les fissures d’enduit et les réparations successives. Aucune époque ne protège des fourmis ; chacune leur laisse simplement un type de passage différent.',
      'Il y a aussi l’eau. Avec la Marne et ses canaux, Wikipédia dénombre cinq cours d’eau à Meaux, et **4,3 %** du territoire en est couvert. Habiter près d’un quai ne signifie pas avoir des fourmis. En revanche, un bois qui ne sèche jamais, au bas d’un volet ou sous une gouttière percée, convient à la charpentière où que l’on habite. Nous distinguons donc toujours le paysage, qui n’y est pour rien, et la fuite, qui se répare.',
      'Reste la vie de tous les jours. En été, un appartement sous le soleil garde ses fenêtres ouvertes, un balcon accueille des pots de fleurs, un bol de croquettes attend au sol. Une ouvrière peut grimper une façade à la recherche de nourriture, et rien n’interdit à une colonne d’atteindre un étage. Pour comprendre comment une colonie se divise le travail, notre article [mode de vie et reproduction des fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction) complète utilement cette page.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Meaux (77100) : quatre dates à retenir',
    etapes: [
      { t: 'Le jour du message : photo, étage, ancienneté', x: 'Sur WhatsApp, envoyez une image nette avec une règle ou une pièce, le quartier, l’étage et le mois où tout a commencé. Nous vous répondons sur l’espèce probable et sur le prix : **dès 120 € TTC** pour un appartement, sur devis pour une maison, un jardin ou un local professionnel. Le détail figure sur la page [tarifs fourmis](/tarifs/fourmis).' },
      { t: 'Le jour de l’intervention : la piste avant le produit', x: 'Le technicien observe les ouvrières sans les déranger. Il repère d’où elles viennent, où elles disparaissent, si elles portent quelque chose. En appartement, il suit les tuyaux ; en maison, il sort et inspecte le pied de façade. L’espèce est confirmée sur place, car deux fourmis voisines par la taille n’appellent pas le même appât.' },
      { t: 'La première semaine : laisser faire les ouvrières', x: 'Un **gel appât professionnel**, choisi pour l’espèce, est déposé près des passages. Les ouvrières s’en chargent, retournent au nid et le partagent jusqu’à la reine. C’est le chemin vers l’élimination de la colonie. Un nid accessible, dans la terre ou dans une boiserie, reçoit en plus un traitement ciblé. Le recul se voit en général sous **48 heures**.' },
      { t: 'Les semaines suivantes : fermer et vérifier', x: 'Quand la file s’est éteinte, les entrées sont colmatées. Si quelques fourmis persistent, nous contrôlons et prévoyons un second passage si besoin. Vous conservez une attestation, utile auprès d’un bailleur, d’un syndic ou d’un contrôleur d’hygiène, et une **garantie d’un an** sur les zones traitées.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Meaux (77100) : cinq situations types, de janvier à octobre',
    cas: [
      { t: 'Situation type 1, janvier : des points jaunes dans la salle de bains', x: 'Un appartement chauffé, des insectes jaune pâle autour du siphon, aucune trace en cuisine. La pharaon est l’hypothèse à vérifier. Le gel est posé près des tuyaux et sous la plinthe, aucune bombe n’est utilisée, et l’occupant prévient le gestionnaire pour savoir si d’autres logements sont touchés.' },
      { t: 'Situation type 2, avril : la file qui revient au même angle', x: 'Chaque printemps, la même fissure derrière le grille-pain. Jusqu’ici, un coup d’éponge suffisait à oublier le problème. Nous laissons la colonne en place le temps de la suivre, nous appâtons au plus près de l’entrée, puis nous bouchons la fissure quand plus rien n’en sort.' },
      { t: 'Situation type 3, juin : des ailes sur un rebord de fenêtre', x: 'De grandes fourmis ailées apparaissent dans une chambre sous les toits, et l’appui de fenêtre sonne creux. L’exterminateur recherche la sciure, traite les galeries de la charpentière et indique la partie du bois à remplacer. Sans réparation de l’infiltration, le remède serait incomplet.' },
      { t: 'Situation type 4, août : le retour de vacances', x: 'Deux semaines d’absence, un pot de miel mal fermé, et la cuisine est traversée de part en part. Rien de grave si l’on garde son calme : on isole la nourriture, on photographie, on ne pulvérise pas. Le traitement se concentre ensuite sur le point d’entrée et non sur toute la surface du plan de travail.' },
      { t: 'Situation type 5, octobre : la terrasse que l’on range', x: 'En soulevant une dalle bancale, un propriétaire découvre un nid contre le mur de la maison. Comme la colonie s’était invitée dans le séjour tout l’été, elle est traitée sur place. Le joint entre terrasse et façade est ensuite à refaire, idéalement avant les gelées.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis en location à Meaux : pourquoi la date de votre signalement compte',
    paras: [
      'À Meaux, **61,1 %** des ménages sont locataires (Insee, 2023). Le bailleur doit remettre un logement décent, sans infestation de nuisibles ni de parasites : c’est l’article 6 de la loi du 6 juillet 1989, rappelé par service-public.fr. Des fourmis constatées dès l’entrée dans les lieux, ou logées dans une boiserie pourrie, se signalent donc à lui sans attendre, par un écrit daté accompagné de photos.',
      'Quand elles arrivent plus tard, la cause départage. Une fissure, un joint de façade ou une fuite relèvent plutôt du bâtiment ; des aliments laissés ouverts, plutôt de l’occupant. En cas de désaccord, restez sur les faits et demandez conseil à l’**ADIL**, qui renseigne gratuitement, ou à un conciliateur de justice. Une attestation d’intervention mentionnant l’espèce aide aussi à sortir des suppositions.',
      'Dans une copropriété, les parties communes se traitent à l’initiative du **syndic**. La désinsectisation de ces espaces figure parmi les charges que le bailleur peut récupérer auprès du locataire. Pour un cas partagé entre logement et gaine commune, notre article [qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) détaille la répartition des frais.',
    ],
  },
  faq: [
    { q: 'Pourquoi ai-je des fourmis en plein hiver dans mon appartement de Meaux ?', a: 'Parce que certaines vivent dans le bâtiment. La **pharaon** reste active toute l’année dans un immeuble chauffé. Une colonie logée dans un bois ou derrière un mur tiède est une autre possibilité. Dans tous les cas, une photo de près prise maintenant vaut mieux que d’attendre le printemps.' },
    { q: 'Les fourmis de mon pavillon partiront-elles toutes seules en automne ?', a: 'Elles deviennent moins visibles quand il fait froid, mais la colonie n’a pas disparu pour autant. Une reine de fourmi noire vit autour de vingt ans, et les mêmes passages peuvent resservir au retour du beau temps. L’automne est un bon moment pour refaire les joints.' },
    { q: 'Quel est le meilleur mois pour faire traiter des fourmis à Meaux ?', a: 'Celui où vous les voyez. Un appât fonctionne parce que des ouvrières actives le transportent, il faut donc qu’elles circulent. Inutile d’attendre un pic : une file de dix fourmis en mars se suit plus facilement qu’une cuisine envahie en juin.' },
    { q: 'J’habite Beauval, au sixième étage : des fourmis peuvent-elles arriver jusque-là ?', a: 'Oui. Elles peuvent monter par une façade, suivre une gaine ou vivre directement dans l’immeuble. À cet étage, nous regardons d’abord les tuyaux et les plinthes, puis le balcon et ses jardinières. Demandez à vos voisins du dessus et du dessous s’ils en voient aussi.' },
    { q: 'Mon balcon donne sur le canal de l’Ourcq : est-ce lui qui attire les fourmis ?', a: 'Rien ne permet de l’affirmer. Le canal fait partie du décor, tandis que des pots de fleurs, une soucoupe humide ou des miettes de goûter offrent un motif concret. Déplacez les pots, regardez dessous et suivez la file jusqu’à l’endroit où elle franchit le rebord.' },
    { q: 'Je tiens un étal ou une boutique au Marché : comment traiter sans fermer ?', a: 'Nous venons en dehors des heures de vente, le soir ou le dimanche par exemple. Le gel se place dans les interstices, loin des denrées et des surfaces de travail. Le règlement (CE) 852/2004 demande de maîtriser les organismes nuisibles : l’attestation remise rejoint vos documents d’hygiène.' },
    { q: 'Une maison du centre ancien a du colombage : comment savoir si une charpentière y vit ?', a: 'Cherchez de la **sciure** au sol, une zone de bois qui sonne creux ou de grandes fourmis en soirée. Un simple passage ne prouve pas un nid. Nous sondons les pièces de bois accessibles et nous remontons jusqu’à l’humidité, sans démonter une façade pour rien.' },
    { q: 'Aux Hauts de Chantereine, faut-il traiter les petits tas de sable sur l’allée ?', a: 'Pas s’ils restent sur l’allée. Il peut s’agir de la terre rejetée par une colonie qui creuse sous les dalles, et dehors elle ne gêne personne. Regardez plutôt la ligne où l’allée rejoint le mur : c’est l’endroit à surveiller et, si elles entrent, à traiter.' },
    { q: 'Intervenez-vous dans un studio d’étudiant près de l’IUT ?', a: 'Oui, comme dans tout appartement de Meaux, **à partir de 120 € TTC**. Dans une petite surface, la piste se lit vite : évier, fenêtre, plinthe. Si le studio est loué, prévenez d’abord le propriétaire par écrit, afin de savoir qui commande et qui règle le traitement.' },
    { q: 'Traitez-vous les fourmis dans une péniche habitée amarrée à Meaux ?', a: 'Les péniches habitées font partie des logements que nous traitons. Des fourmis peuvent embarquer par une amarre, une passerelle ou un pot de fleurs. Nous vérifions surtout les boiseries restées humides, les coffres et le coin cuisine. Donnez-nous le lieu d’amarrage et quelques photos pour établir le devis.' },
    { q: 'J’ai trouvé dix fourmis ailées un soir de juin : dois-je m’inquiéter ?', a: 'Pas si elles sont entrées par une fenêtre éclairée. Il faut agir si elles sortent d’une plinthe, d’une poutre ou d’un plafond, car un nid peut alors se trouver dans le bâtiment. Gardez-en deux dans un bocal et lisez notre article sur les [fourmis volantes](/blog/fourmis-volantes-maison).' },
    { q: 'Je pars en congés en août : comment éviter de retrouver une colonne au retour ?', a: 'Videz la poubelle, essuyez le dessous du grille-pain, mettez miel, sucre et croquettes en bocaux fermés, puis lavez la gamelle. Videz aussi les soucoupes sous les plantes. Une cuisine sans nourriture à découvert perd presque tout son intérêt pour une éclaireuse.' },
    { q: 'Combien de temps le gel reste-t-il efficace après la pose ?', a: 'Il agit pendant que les ouvrières le consomment, ce qui se compte en jours puis en semaines pour une colonie entière. Ne l’essuyez pas, même si la file grossit un peu au début : ces allées et venues servent au transport vers le nid.' },
    { q: 'Puis-je laver mon sol pendant le traitement ?', a: 'Oui, partout sauf sur les points de gel et leurs abords immédiats, que le technicien vous montre. Évitez la Javel et les produits très parfumés à cet endroit pendant la durée indiquée. Le reste de la cuisine doit au contraire rester bien propre, pour que l’appât n’ait pas de concurrence.' },
    { q: 'Les bombes et les fumigènes du commerce règlent-ils le problème plus vite ?', a: 'Ils donnent cette impression. Les ouvrières visibles meurent, mais le nid n’est pas atteint, explique l’université de Californie. Celle du Kentucky ajoute que les diffuseurs automatiques ne touchent pas les insectes cachés. Deux semaines plus tard, la file peut reprendre, parfois ailleurs, et la recherche repart de zéro.' },
    { q: 'Mon bébé marche à quatre pattes : le traitement est-il compatible ?', a: 'Dites-le-nous dès le premier message. Le gel se dépose en très petites quantités dans des fentes, derrière une plinthe ou sous un meuble fixe, à des endroits qu’une petite main n’atteint pas. Nous vous indiquons chaque emplacement et nous respectons les consignes du fabricant.' },
    { q: 'Un locataire peut-il commander le traitement lui-même à Meaux ?', a: 'Oui, mais mieux vaut un accord écrit du bailleur si vous comptez lui demander d’en supporter le coût. Envoyez-lui le devis et les photos avant l’intervention. En cas de blocage, l’ADIL vous renseigne gratuitement sur vos droits.' },
    { q: 'Pouvez-vous venir en urgence un dimanche à Meaux ?', a: 'Oui, les urgences du week-end se traitent aussi. Expliquez ce qui presse : une chambre d’enfant envahie, un commerce qui ouvre lundi, des ailées qui sortent d’un mur. Appelez le **07 68 07 72 19** ; un créneau vous est proposé en fonction du planning.' },
    { q: 'Vous déplacez-vous dans les villes autour de Meaux ?', a: 'Oui, notamment à Villenoy, Crégy-lès-Meaux, Nanteuil-lès-Meaux et Mareuil-lès-Meaux. Plus à l’ouest, sur la ligne P du train, une page est consacrée aux [fourmis à Chelles](/fourmis/chelles). La méthode complète, valable partout en Île-de-France, est décrite sur la page [traitement des fourmis](/services/fourmis).' },
    { q: 'Que se passe-t-il si les fourmis reviennent au printemps suivant ?', a: 'La **garantie d’un an** s’applique aux zones traitées. Envoyez une photo et la date de réapparition : nous vérifions s’il s’agit de la même espèce et du même passage, puis nous complétons le traitement. Une autre colonie, arrivée par un autre côté de la maison, fait l’objet d’un nouvel examen.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_MEA, WIKI_VILLE, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Fourmis à Meaux (77100) : le calendrier en 7 lignes',
      points: [
        '**De décembre à février**, dans un logement chauffé : pensez à la pharaon, claire et minuscule.',
        '**En mars et avril**, une file noire en cuisine : le nid est probablement dehors, tout près.',
        '**En mai et juin**, de grandes fourmis ailées : examinez les bois humides.',
        '**En été**, dehors, on les laisse vivre ; on ne traite que ce qui entre ou abîme.',
        '**À l’automne**, on rebouche joints, seuils et passages de câbles.',
        '**Toute l’année**, le bon outil est un gel adapté à l’espèce, pas une bombe insecticide.',
        '**Prix et garantie** : dès 120 € TTC en appartement, devis gratuit pour le reste, un an de garantie ([tarifs](/tarifs/fourmis)).',
      ],
    },
    barometre: 'Tailles, durées et périodes d’envol proviennent d’universités et d’articles encyclopédiques cités en bas de page. Les chiffres de l’Insee décrivent les logements de Meaux, jamais une quantité de fourmis : à notre connaissance, aucune statistique publique ne les compte ville par ville.',
    interventionNote: 'Vous hésitez entre une fourmi ailée et un autre insecte ? L’[outil d’identification](/identifier-nuisible) vous guide en quelques questions, et la page [traitement des fourmis](/services/fourmis) montre comment se déroule la pose du gel.',
    methodes: {
      titre: 'Se débarrasser des fourmis à Meaux : la bonne méthode à la bonne saison',
      intro: 'Un même produit posé partout, toute l’année, donne des résultats irréguliers. Notre traitement anti-fourmis s’ajuste à l’endroit où vit la colonie et à ce qu’elle fait au moment où nous arrivons.',
      items: [
        { t: 'Gel en intérieur, toute l’année', x: 'C’est la base en appartement, surtout si la pharaon est en cause. De petites gouttes sont placées près des tuyaux, des plinthes et des gaines. On accepte de voir encore passer des ouvrières quelques jours, car ce sont elles qui livrent la colonie.' },
        { t: 'Traitement du nid, quand la terre est ouverte', x: 'Sous une dalle descellée ou au pied d’un mur, la fourmilière peut être atteinte directement. Le geste est local, limité au nid qui alimente la maison. Le reste du jardin garde ses fourmis, utiles au sol selon l’université du Kentucky.' },
        { t: 'Bois : assécher, traiter, remplacer', x: 'Pour la charpentière, l’ordre compte. On trouve l’arrivée d’eau, on traite les galeries, puis on change la pièce trop abîmée. Un appui de fenêtre neuf posé sous une gouttière qui fuit ne resterait pas sain longtemps.' },
        { t: 'Colmatage, de préférence après la baisse', x: 'Boucher trop tôt coupe la route de l’appât. Nous attendons que la file s’éteigne, puis le joint, le mastic ou la grille ferment le passage. Seuils, contours de fenêtre, tuyaux et câbles sont les quatre points que recommande de vérifier l’université du Kentucky.' },
        { t: 'Abords : dégager avant le printemps', x: 'Une haie qui touche le mur, un paillis collé à la façade ou un tas de bûches offrent un abri et une passerelle. L’université de Californie conseille de les éloigner. C’est un travail d’hiver, sans produit et sans fourmis pour vous gêner.' },
      ],
    },
    pourquoi: {
      titre: 'Une désinsectisation à Meaux qui tient compte de la date, de l’étage et de l’espèce',
      items: [
        { t: 'Un diagnostic raisonné', x: 'Le mois, le lieu et la taille de l’insecte sont croisés avant de choisir un appât. Nous expliquons ce qui est sûr et ce qui reste à vérifier.' },
        { t: 'Une cible : la reine', x: 'Vider un plan de travail prend une minute. Arrêter la ponte demande un gel accepté par les ouvrières et un peu de patience.' },
        { t: 'Un prix connu tôt', x: 'Appartement dès 120 € TTC, devis gratuit sur photo pour une maison, un commerce ou des parties communes.' },
        { t: 'Des techniciens certifiés', x: 'Le Certibiocide encadre l’usage des produits professionnels. Les quantités sont limitées et les emplacements vous sont montrés.' },
        { t: 'Des horaires de vraie vie', x: 'Soir, samedi, dimanche : nous venons quand vous êtes là, avec un véhicule banalisé si vous le demandez.' },
        { t: 'Un document en main', x: 'L’attestation nomme l’intervention et sa date. Un bailleur, un syndic ou un contrôleur y trouve ce qu’il cherche.' },
      ],
    },
    attente: {
      titre: 'Fourmis chez vous à Meaux : que faire entre l’appel et notre arrivée ?',
      faire: [
        'Notez la **date** et l’heure des premières observations.',
        'Filmez la **file** pendant une minute, sans la toucher.',
        'Placez **sucre, miel et fruits** dans des boîtes fermées.',
        'Capturez une **ailée** dans un bocal, si vous en voyez.',
        'Libérez l’accès à l’**évier** et au bas des fenêtres.',
      ],
      eviter: [
        'Vider une **bombe** sur la colonne.',
        'Boucher la **fissure** avant de savoir où elle mène.',
        'Changer d’**appât** tous les deux jours.',
        'Laver à la **Javel** le passage juste avant le rendez-vous.',
        'Jeter une **boiserie** abîmée avant que nous l’ayons vue.',
      ],
      note: 'Une cuisine à sauver avant le dîner ? Notre article [fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) donne les gestes qui ne gêneront pas le traitement.',
    },
    tarifsIntro: 'À Meaux, le prix d’un traitement contre les fourmis dépend de l’espèce, du nombre de pièces concernées et de l’endroit où se trouve le nid. Un studio avec une seule piste ne se chiffre pas comme un pavillon où il faut soulever des dalles ou sonder une boiserie.',
    garantie: {
      titre: 'Garantie fourmis à Meaux : un an, donc un printemps compris',
      paras: [
        'Traiter en novembre et oublier serait tentant, puisque les ouvrières se montrent moins. C’est au retour du beau temps que l’on juge le travail. Notre **garantie d’un an** sur les zones traitées couvre forcément cette période, quel que soit le mois de l’intervention. Gardez l’attestation et, si possible, une photo de la piste d’origine.',
        'Si des fourmis réapparaissent, ne pulvérisez rien : photographiez-les au même endroit. Nous comparons l’espèce et le passage, puis nous revenons compléter le traitement dans les zones couvertes. Si le bois est encore mouillé ou le joint toujours ouvert, nous vous le dirons franchement, car aucun gel ne remplace une réparation.',
      ],
    },
    pros: {
      titre: 'Commerces, hôtels et immeubles de Meaux : anticiper la saison des fourmis',
      intro: 'L’Insee recense quatre hôtels à Meaux, et le centre-ville concentre boutiques et rues piétonnes. Pour un professionnel, le bon moment est celui qui précède les premiers clients gênés.',
      items: [
        { t: 'Restaurants et boulangeries', x: 'Sucre, farine et portes ouvertes au printemps : nous examinons réserve, plonge et seuil de service. Le gel est posé hors des surfaces alimentaires, établissement fermé, et l’attestation complète vos documents prévus par le règlement (CE) 852/2004.' },
        { t: 'Hôtels', x: 'Une file près d’un plateau de courtoisie suffit à ternir un séjour. La chambre concernée et les gaines voisines sont examinées, avec une arrivée discrète convenue avec la réception.' },
        { t: 'Syndics et bailleurs', x: 'Pour une fourmi d’immeuble, traiter un seul logement peut laisser le nid dans la gaine. Nous proposons d’examiner les appartements signalés et les parties communes dans la même opération.' },
        { t: 'Bureaux et foyers', x: 'Coin café, corbeilles, distributeur : les points à voir sont peu étendus. L’intervention se cale avant l’arrivée des équipes ou en soirée, et les emplacements du gel sont communiqués au responsable.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les fourmis à Meaux : une tâche par saison, et une pour toute l’année',
      items: [
        { t: 'Hiver : les bois', x: 'Regardez les appuis de fenêtre, les volets et les poutres accessibles après une semaine de pluie. Ce qui reste sombre et mou doit sécher ou être remplacé.' },
        { t: 'Printemps : les seuils', x: 'Passez un doigt sous la porte-fenêtre et le long du carrelage. Un joint qui s’effrite se refait en une heure, avant que la première éclaireuse ne le trouve.' },
        { t: 'Été : la table', x: 'Assiettes du balcon rentrées, poubelle fermée, fruits mûrs au frais. Les repas dehors sont permis, les restes laissés jusqu’au lendemain nettement moins.' },
        { t: 'Automne : la façade', x: 'Écartez paillis, feuilles et bois de chauffage du mur. Profitez-en pour repérer le trou d’un ancien câble, que l’on oublie toujours de reboucher.' },
        { t: 'Toute l’année : la gamelle', x: 'Servez les croquettes en portions et rincez le bol. Un animal bien nourri laisse des miettes que les fourmis savent apprécier.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Meaux : quand faut-il appeler sans attendre ?',
      paras: [
        'Toutes les fourmis ne sont pas une **urgence**. Une file de printemps peut attendre un rendez-vous choisi. En revanche, contactez-nous rapidement si des insectes ailés sortent d’un mur, si une poutre perd de la sciure, si un lit d’enfant est atteint ou si votre commerce doit ouvrir. Dans ces cas, chaque journée passée à pulvériser complique la recherche du nid.',
        'Le numéro est le **07 68 07 72 19**, sept jours sur sept, soirée comprise, avec WhatsApp pour les photos. Trois informations nous font gagner du temps : le mois où les premières fourmis sont apparues, l’étage, et la présence ou non d’un jardin. Notre exterminateur prépare alors le bon appât avant de prendre la route de Meaux.',
      ],
    },
    mairieNote: 'Une fourmilière dans un parc, sur un quai ou au pied d’un arbre de rue relève de la commune, et n’appelle en général aucun traitement. Dans un logement, une cave privée ou un jardin, c’est l’occupant, le propriétaire, le bailleur ou le syndic qui décide de faire intervenir une entreprise.',
  },
}
export default fiche
