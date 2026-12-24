// Puces à Combs-la-Ville, refonte du 24/12/2026. Angle : l’adoption d’un chat ou d’un chien, et ses premières semaines.
// Faits sur la ville : geo.api.gouv.fr (77122 : 23 350 habitants, 14,52 km²), Insee RP 2023 (types de logements, pièces, périodes d’achèvement,
// statut, ménages, population par âge, hôtel) et article Wikipédia (forêt de Sénart à l’ouest, Yerres au nord, communes limitrophes,
// occupation des sols en 2018, gare du RER D reconstruite en 1981, église Saint-Vincent, château de la Fresnaye, parcs, promenades).
// Aucune commune limitrophe n’a de page puces : Savigny-le-Temple est citée comme non limitrophe. Soins de l’animal : renvoi au vétérinaire.
// Écartés : enseignes nommées, personnalités, lieux de culte (hors église), refuges et éleveurs locaux, règles juridiques de l’adoption (non sourcées ici).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('77122', 'Combs-la-Ville')
const WIKI_VILLE = wiki('Combs-la-Ville', 'situation, communes limitrophes, Yerres, forêt de Sénart, occupation des sols, gare, église Saint-Vincent, château de la Fresnaye, espaces verts')
const INSEE_COMBS = { label: 'Insee, dossier complet, Combs-la-Ville (77122) : logements, ménages et population, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77122' }

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'Il a choisi son coin de canapé dès le premier soir, tout le monde est conquis, et puis il se gratte. L’arrivée d’un chat ou d’un chien reste l’un des chemins les plus simples pour qu’une puce entre dans une maison de Combs-la-Ville. Rien de dramatique si l’on agit tôt : l’animal voit son vétérinaire, le logement reçoit son propre traitement, et la famille garde ses bonnes habitudes. Cette page raconte comment réussir ces premières semaines.',
  societe: {
    titre: 'Société de désinsectisation à Combs-la-Ville (77380) : un nouvel animal à la maison, et des puces avec lui',
    paras: [
      'Personne n’adopte des puces exprès. Un chaton né dans une grange, un chien qui a partagé un panier, un vieux matou cédé par une voisine : tous peuvent être soignés et aimés, et porter malgré tout quelques passagères. Les plus gênantes ne sont pas celles que l’on voit. Une femelle installée dans le pelage dépose environ 25 œufs par jour, et ces œufs ne restent pas accrochés aux poils. Ils tombent là où l’animal se couche.',
      'Voilà pourquoi une **société de désinsectisation** a sa place à côté du vétérinaire, et non à sa place. Lui soigne le chat ou le chien ; nous nous occupons des sols, des tissus et des recoins. À Combs-la-Ville, cela veut dire aussi bien un trois-pièces près de la gare qu’une maison avec étage et garage : l’Insee y compte **5 100 maisons** et **4 876 appartements** en 2023, presque à égalité.',
      'Nos techniciens **Certibiocide** arrivent de Saint-Maurice et travaillent aussi le samedi, le dimanche et en soirée, ce qui arrange les foyers où tout le monde rentre tard. Une précision avant de poursuivre : si vous cherchez un remède pour le pelage de votre compagnon, cette page ne vous en donnera pas. Aucun nom de produit, aucune dose, c’est l’affaire du cabinet vétérinaire.',
    ],
  },
  chiffres: [
    { valeur: '50,7 %', texte: 'des logements combs-la-villais sont des maisons (Insee, 2023). Pour un animal qui arrive, ce sont des étages, un escalier, parfois un garage : des lieux de sieste à identifier très vite.', source: INSEE_COMBS },
    { valeur: '4 619 enfants', texte: 'de moins de 15 ans vivent à Combs-la-Ville, soit 19,8 % de la population (Insee, 2023). Ce sont eux qui jouent par terre avec le nouveau venu.', source: INSEE_COMBS },
    { valeur: '25 œufs', texte: 'par jour en moyenne pour une femelle de puce du chat, et de 1 000 à 2 000 dans toute sa vie. Quinze jours d’hésitation se comptent donc en centaines.', source: WIKI_FELIS },
    { valeur: '90 %', texte: 'et davantage : la part de puces du chat parmi celles que l’on trouve sur les chats et sur les chiens. L’espèce ne dépend pas de l’animal que vous adoptez.', source: WIKI_CATFLEA },
  ],
  quartiers: {
    titre: 'Puces à Combs-la-Ville : le même chaton, cinq maisons différentes',
    intro: 'Imaginons que le même petit chat soit adopté cinq fois, dans cinq coins de la ville. Ses puces, elles, ne changent pas. Ce qui change, c’est l’endroit où il ira dormir, et donc celui où il faudra chercher.',
    zones: [
      {
        nom: 'Le vieux bourg, sous le clocher de Saint-Vincent',
        texte: 'Dans une maison de village, notre chaton découvre un escalier, un palier, peut-être un grenier. L’Insee recense 486 résidences principales achevées avant 1946 dans la commune. Un plancher de cet âge a des interstices, et les œufs y roulent sans bruit. Installez son panier dans une seule pièce au début, avec une couverture lavable. Vous saurez où regarder si le vétérinaire trouve des puces.',
        photo: photoVille('combs-la-ville', 'rue-clocher.jpg', 'Une rue de Combs-la-Ville qui file vers le clocher carré de l’église, entre des arbres et des maisons', 'La **rue Sommeville** et le clocher de Saint-Vincent : dans une maison ancienne, on limite d’abord le nombre de pièces offertes au nouveau venu.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Sommeville_-_Combs-la-Ville_(FR77)_-_2024-10-20_-_4.jpg'),
      },
      {
        nom: 'La Fresnaye, l’appartement et son canapé',
        texte: 'Autour du château de la Fresnaye, des résidences dominent la pelouse. En étage, pas de jardin ni d’abri : le petit chat a pour royaume le canapé, le lit et le rebord de la fenêtre. Les stades cachés se concentrent alors sur quelques mètres carrés de tissu. C’est commode à traiter, à condition de ne pas en oublier un, comme la housse de couette ou le fauteuil de bureau.',
        photo: photoVille('combs-la-ville', 'fresnaye.jpg', 'Le château de la Fresnaye à Combs-la-Ville, façade claire et toit d’ardoise, devant une pelouse, avec des résidences de part et d’autre', 'Le **château de la Fresnaye** et les résidences voisines : en appartement, le foyer se trouve là où l’animal passe ses nuits.', 'Yulyan', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_la_Fresnaye_%C3%A0_Combs-la-Ville.JPG'),
      },
      {
        nom: 'Aux abords de la gare, le studio et le premier chat',
        texte: 'La gare de Combs-la-Ville-Quincy, sur la ligne D du RER, a été reconstruite en 1981. Imaginons un actif qui la prend chaque matin et laisse le chaton seul jusqu’au soir. Dans la commune, 3 243 ménages se composent d’une seule personne (Insee). L’animal dort partout pendant ces longues heures. Au retour, regardez les creux dans les plaids : ils dessinent la carte des endroits à aspirer.',
        photo: photoVille('combs-la-ville', 'gare.jpg', 'La gare de Combs-la-Ville-Quincy : un bâtiment à bardage gris sur piliers orangés, au bout d’une rue bordée de clôtures', 'La **gare de Combs-la-Ville-Quincy** : pendant votre journée de travail, le nouveau chat visite tous les textiles du logement.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Combs_Ville_Quincy_-_Combs-la-Ville_(FR77)_-_2024-10-20_-_1.jpg'),
      },
      {
        nom: 'Les rues de pavillons, la maison des années 1970 et 1980',
        texte: 'Entre 1971 et 1990 ont été achevées 4 129 des résidences principales de la commune, soit 44,1 %. Dans un pavillon de cette période, l’adoption concerne en pratique tout un étage : chambres d’enfants, couloir, marches, parfois un sous-sol. Si l’animal a déjà circulé partout, inutile de discuter pour savoir quelle chambre épargner. On traite l’ensemble des pièces visitées, et l’on ferme les autres avant qu’il ne les découvre.',
        photo: photoVille('combs-la-ville', 'rue-pins.jpg', 'Une rue en pente de Combs-la-Ville, bordée d’une pelouse avec de grands pins et un arbre au feuillage rouge', 'La **rue des Acacias** à l’automne : avant la première promenade du chiot, demandez au vétérinaire où en est sa protection.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Acacias_-_Combs-la-Ville_(FR77)_-_2024-10-20_-_1.jpg'),
      },
      {
        nom: 'L’Yerres et la forêt de Sénart, les premières sorties',
        texte: 'La rivière borde la commune au nord, la forêt de Sénart la limite à l’ouest. Quand le chien adopté découvre ces chemins, il fourre son museau partout. Rongeurs et animaux sauvages peuvent apporter des puces, d’après le NPIC. La promenade reste une excellente idée, une fois l’animal protégé. Passez un peigne fin au retour, au-dessus d’un linge blanc, et regardez ce qui y tombe.',
        photo: photoVille('combs-la-ville', 'yerres-1.jpg', 'L’Yerres à Combs-la-Ville, eau brune entre des buissons au premier plan et une prairie verte sur l’autre rive', 'L’**Yerres** et sa prairie : un but de balade pour le chien adopté, dès que le vétérinaire a donné son feu vert.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rivi%C3%A8re_Yerres_-_Combs-la-Ville_(FR77)_-_2024-10-20_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Ce que votre nouvel animal peut laisser derrière lui : reconnaître les puces à Combs-la-Ville',
    intro: 'Vous guettez les bêtises, les miaulements, les pipis à côté de la litière. Ajoutez à la liste quatre indices discrets, que l’on repère mieux quand on sait à quoi ils ressemblent.',
    items: [
      {
        nom: 'Dans ses poils : l’adulte',
        texte: 'Écartez le pelage à la base de la queue ou dans le cou, sous une bonne lumière. L’insecte est brun foncé, long de 1 à 3 mm, comprimé sur les côtés, et file entre les poils au lieu de s’envoler, puisqu’il n’a pas d’ailes. Vous n’en voyez qu’un ? C’est déjà une raison d’appeler le vétérinaire : les adultes ne pèsent qu’environ 5 % dans une population installée.',
        photo: { ...PH_PUCE, legende: 'Une **puce du chat** adulte : chez un chaton comme chez un grand chien, c’est presque à coup sûr cette espèce que l’on découvre.' },
      },
      {
        nom: 'Sous sa couverture : la larve',
        texte: 'Un vermisseau clair, sans pattes, qui se tortille quand on soulève la couverture. À ce stade, l’insecte ne vit pas sur l’animal et ne pique personne ; il grandit dans le couchage et autour. Une larve trouvée trois semaines après l’adoption signifie que des œufs ont déjà éclos sous votre toit. Il ne s’agit plus seulement de soigner le chat.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : si vous en trouvez une sous le panier, la maison a pris le relais de l’animal.' },
      },
      {
        nom: 'Derrière le panier : le cocon',
        texte: 'Il ressemble à une peluche de poussière, il colle un peu, et il ne bouge pas. À l’intérieur se prépare un adulte qui attendra le bon moment pour sortir. Le panier poussé contre un mur, au même endroit depuis un mois, est l’emplacement type. Décalez-le chaque semaine, passez le suceur étroit dans l’angle, et ne vous fiez pas à l’aspect du centre de la pièce.',
        photo: { ...PH_COCONS, legende: 'Des **cocons** le long d’une plinthe : c’est le recoin que masque le panier quand il ne change jamais de place.' },
      },
      {
        nom: 'Sur les mollets des enfants : les piqûres',
        texte: 'Ils passent des heures assis par terre à lancer la balle ; ils sont donc servis les premiers. De petites bosses rouges, rapprochées, sur les jambes. Ce signe n’accuse pas forcément l’animal : une punaise ou un moustique restent possibles, et notre [comparatif des piqûres](/blog/piqures-punaise-puce-ou-moustique-difference) aide à trier. Pour soulager la peau, demandez au pharmacien, ou au médecin si la réaction s’étend.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** : chez un enfant qui joue au sol avec le chiot, les jambes sont les premières touchées.' },
      },
    ],
  },
  local: {
    titre: 'Adopter un chat ou un chien à Combs-la-Ville : réussir les premières semaines sans puces',
    paras: [
      '**Tout commence avant qu’il n’arrive.** Téléphonez au vétérinaire pour fixer une consultation dès les premiers jours, et demandez à la personne qui vous confie l’animal ce qu’il a déjà reçu, et à quelle date. Un carnet, un papier, un message : gardez la trace. Pendant ce temps, préparez la maison. Retirez le grand tapis du salon, choisissez deux couvertures qui supportent 60 °C (l’une sert pendant que l’autre tourne en machine), et décidez de la pièce d’accueil. Un sol dur, une porte qui ferme, une fenêtre : ce n’est pas une punition, c’est un sas qui rassure aussi un animal craintif.',
      '**Ensuite vient l’arrivée, et l’envie de tout lui montrer.** Résistez un peu. Une maison de cinq pièces ou plus, comme 3 103 résidences principales de Combs-la-Ville, offre à une puce un choix d’endroits considérable. Tant que le vétérinaire n’a pas vu l’animal, limitez son territoire et tenez-le loin des lits. La caisse de transport mérite un geste à part : ouvrez-la dehors ou dans la baignoire, videz le fond, lavez le linge aussitôt. Elle a voyagé avec lui, elle peut donc héberger les mêmes passagères.',
      '**Puis il prend ses aises, et c’est le moment d’observer.** Où dort-il vraiment ? Rarement dans le beau panier. Notez les trois places qu’il préfère et aspirez-les en priorité, tous les jours ou un jour sur deux. L’appareil ramasse autour de 90 % des œufs d’une moquette, ce qui freine sérieusement les choses, mais il laisse sur place la plus grande partie des larves. Si l’animal se gratte encore, si une puce saute sur une chaussette, ne changez pas de lessive : rappelez le vétérinaire pour lui, et appelez-nous pour la maison.',
      '**Reste le cas de celui qui était là avant.** Un chat âgé, un chien placide, un lapin en liberté : le nouveau partage avec eux ses gamelles, ses jeux et ses parasites. Le vétérinaire doit examiner tout le groupe, sans quoi l’un repeuple l’autre. Et quand l’ancien se met à se gratter après l’arrivée du second, évitez les conclusions hâtives. L’infestation peut très bien l’avoir précédé, dormir dans un coin, et n’apparaître au grand jour que parce que la maison compte soudain un hôte de plus. L’inspection remet les choses dans l’ordre, sans chercher de coupable à quatre pattes.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Combs-la-Ville (77380) : la maison pendant que le vétérinaire soigne l’animal',
    etapes: [
      { t: 'On accorde les agendas', x: 'Dites-nous quand l’animal est arrivé, quand il voit le vétérinaire et dans quelles pièces il a dormi. Traiter le logement sans soigner l’animal, ou l’inverse, ferait tourner la famille en rond. Le devis est gratuit, à partir de photos, et le traitement d’un appartement commence à **120 € TTC**. Pour une maison, le prix est établi sur devis, d’après la surface réelle.' },
      { t: 'On suit ses traces', x: 'Le technicien vous demande de lui montrer les endroits préférés : panier, coussin, marche au soleil, dessous de lit. Il inspecte autour, puis élargit aux tapis, aux fentes du plancher, au garage ou au sous-sol si l’animal y va. Les indices trouvés (adulte, larve, cocon) délimitent la zone à traiter.' },
      { t: 'On traite ce qui l’entoure', x: 'Compagnon et enfants attendent dehors. Un **insecticide professionnel** vise les adultes au ras du sol ; un **régulateur de croissance** empêche les jeunes stades d’aboutir ; la **vapeur sèche** passe sur les textiles adaptés. Aucun de ces produits ne s’applique sur l’animal, ni sur son écuelle, à ranger avant notre venue.' },
      { t: 'On reprend la vie commune', x: 'L’animal rentre quand les surfaces sont sèches et que le technicien vous l’indique. Remettez une couverture propre, aspirez chaque jour ou tous les deux jours, et continuez à vivre dans les pièces. Des adultes peuvent encore sortir des cocons pendant deux semaines environ. Si des puces persistent, un second passage est envisagé.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Combs-la-Ville (77380) : cinq adoptions types, cinq façons de réagir',
    cas: [
      { t: 'Le chaton donné sur un parking', x: 'Exemple type. On vous l’a tendu dans un carton, sans papier ni explication. Bon réflexe : le carton part dehors dans un sac fermé, le chaton s’installe dans la salle de bains, le vétérinaire le voit vite. Prise à ce stade, l’affaire se limite parfois à une pièce, et un simple contrôle dit s’il faut traiter davantage.' },
      { t: 'Le grand chien adulte qui avait un autre foyer', x: 'Situation imaginée : quatre ans, très doux, il grimpe sur tous les lits d’un pavillon dès le premier jour. Trois semaines passent avant les premières piqûres. Ici, le salon ne suffit pas. Chambres, palier et escalier sont à passer en revue avec le technicien. Pensez aussi à laver la couverture du trajet et à aspirer la banquette où il a voyagé.' },
      { t: 'Le deuxième chat, pour tenir compagnie au premier', x: 'Cas type : l’un des deux n’avait jamais eu de puces. Ils dorment enroulés. Le foyer s’inquiète pour le nouveau, alors que l’ancien doit être vu lui aussi. On prévoit une consultation commune et un traitement de l’ensemble des pièces, puisque deux chats occupent deux fois plus de coussins.' },
      { t: 'La garde provisoire qui dure', x: 'Supposons qu’un parent parti en convalescence vous confie son chien. Personne n’a pensé aux puces, et l’on ne veut pas l’inquiéter. Il y a peut-être deux logements touchés : celui du parent, fermé pour quelques semaines, et le vôtre. Traiter le vôtre protège votre famille ; un contrôle de l’autre avant le retour évite que tout recommence.' },
      { t: 'L’adoption dans un logement déjà habité par les puces', x: 'Scénario type : le chiot arrive sain, vu la veille par le vétérinaire. Une semaine plus tard, il se gratte. L’appartement avait connu un chat avant vous. Les cocons attendaient, un hôte est venu. Ce n’est pas l’animal qui a infesté les lieux, c’est l’inverse, et la présence de cocons au bout de huit jours met l’**exterminateur** sur la voie : un cycle complet en demande au moins douze.' },
    ],
  },
  quiPaie: {
    titre: 'Un animal adopté, un logement loué à Combs-la-Ville : à qui revient la facture des puces ?',
    paras: [
      'Dans le cas le plus simple, la réponse l’est aussi : l’animal est à vous, il est venu avec ses puces, le traitement du logement vous revient. À Combs-la-Ville, **62,0 % des ménages** possèdent leur résidence principale et **36,6 %** la louent (Insee, 2023). Pour les premiers, aucune discussion. Pour les seconds, mieux vaut prévenir le bailleur soi-même que d’attendre qu’un voisin s’en charge.',
      'Mais l’adoption ne doit pas devenir l’explication commode de tout. Si les piqûres datent d’avant l’animal, si le locataire précédent avait un chat, l’article 6 de la loi du 6 juillet 1989 rappelle que le logement doit être exempt de nuisibles et de parasites à la remise des clés. Vos preuves ? La date de la première consultation, la date d’entrée, un message envoyé au moment des premières piqûres. Rassemblez-les pendant qu’elles sont fraîches.',
      'En immeuble, un chat errant nourri dans un local ou des rongeurs dans une cave placent le syndic au centre du jeu ; la désinsectisation des parties communes compte parmi les charges que le bailleur peut récupérer. L’ADIL explique gratuitement ce qui s’applique à votre bail. Et si le ton monte, un conciliateur de justice peut proposer une issue. Notre guide [locataire, bailleur ou syndic : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie) reprend ces situations une par une.',
    ],
  },
  faq: [
    { q: 'Je viens d’adopter un chat à Combs-la-Ville et il se gratte : est-ce forcément des puces ?', a: 'Non, d’autres causes existent et seul le vétérinaire peut trancher pour l’animal. De votre côté, peignez-le au-dessus d’un linge blanc et regardez si un insecte brun, plat et sauteur y tombe. Dans ce cas, surveillez aussi les sols.' },
    { q: 'Dois-je faire traiter la maison avant l’arrivée de l’animal ?', a: 'Seulement si des puces y sont déjà. Sans indice, un bon ménage suffit : aspiration des tapis, des angles et du dessous des lits. Si l’occupant précédent avait un chat ou un chien, un contrôle peut éclairer votre décision avant de poser le panier.' },
    { q: 'Le vétérinaire a soigné mon chien : pourquoi reste-t-il des puces chez moi ?', a: 'Parce que le chien ne portait qu’une petite partie du problème. Environ 95 % des puces d’un foyer vivent dans l’habitat, à l’état d’œufs, de larves et de cocons. Celles que vous voyez maintenant en sortent. Il manque le traitement du logement.' },
    { q: 'Combien de temps laisser le chaton dans une seule pièce ?', a: 'Au moins jusqu’à la visite chez le vétérinaire, dont l’avis fixera la suite. Rendez cet espace agréable : une cachette, un jouet, votre présence. Un sol dur et une couverture lavable simplifient l’entretien, et vous évitez de chercher des œufs dans toute la maison.' },
    { q: 'Mon nouveau chien va dans le jardin : faut-il traiter la pelouse ?', a: 'Rarement utile sur une herbe rase et ensoleillée, où les jeunes puces se dessèchent. Regardez plutôt la niche, le dessous de la terrasse et le coin d’ombre où il s’allonge. Nettoyer ces endroits et protéger le chien compte davantage que d’arroser le gazon de produit.' },
    { q: 'Où l’animal peut-il aller le jour du traitement ?', a: 'Chez un proche prévenu, en promenade ou en consultation : le rendez-vous chez le vétérinaire peut justement tomber ce jour-là. Emportez une couverture propre, pas celle du panier. Les poissons, les rongeurs de compagnie et les oiseaux doivent être signalés avant, pour organiser leur mise à l’écart.' },
    { q: 'Quel est le prix du traitement des puces à Combs-la-Ville ?', a: 'Un appartement est traité **dès 120 € TTC**. Pour un pavillon, le devis gratuit additionne la surface, les niveaux et les annexes où l’animal est allé. Voyez aussi [combien coûte un traitement contre les puces](/tarifs/puces).' },
    { q: 'La maison où je prends mon chiot semble propre : puis-je me passer du vétérinaire ?', a: 'Non, la propreté des lieux ne renseigne pas sur les puces. Leurs œufs sont minuscules et une portée partage tout. La consultation d’adoption sert à bien d’autres choses, et l’examen du pelage n’y prend que quelques instants.' },
    { q: 'Puis-je utiliser sur mon chaton le produit que j’avais pour mon chien ?', a: 'Surtout pas sans avis vétérinaire : un produit prévu pour une espèce ou un poids peut être grave pour une autre. Rangez la boîte et appelez le cabinet. Cette règle vaut aussi pour les restes d’un ancien traitement, même achetés pour un chat adulte.' },
    { q: 'Mes enfants dorment avec le chat : que faut-il laver ?', a: 'Draps, taies, plaid, doudou et pyjamas portés au sol, à 60 °C si l’étiquette l’autorise. Aspirez le matelas, le sommier et l’espace sous le lit. Le temps que le vétérinaire et nous ayons terminé, essayez de fermer la chambre la nuit, même si les protestations sont vives.' },
    { q: 'On trouve des sprays et des poudres pour le panier : suffisent-ils ?', a: 'Non. Ils visent un seul endroit, alors que les œufs sont tombés partout où l’animal s’est couché. L’université du Kentucky déconseille aussi les diffuseurs fumigènes contre les puces. Et certains produits peuvent nuire à l’animal : demandez au vétérinaire avant d’en approcher un de son couchage.' },
    { q: 'Je rends l’animal parce qu’il a des puces : cela règle-t-il la question ?', a: 'Hélas non, et ce serait dommage pour lui. Les œufs déjà tombés poursuivent leur développement sans lui, et les adultes à venir piqueront les humains présents. Un animal soigné et un logement traité retrouvent ensemble une vie tranquille.' },
    { q: 'Quand puis-je remettre le grand tapis du salon ?', a: 'Attendez que l’animal soit pris en charge, que le traitement soit fait et que plus aucune puce ne se montre depuis plusieurs jours. Si le tapis était présent pendant l’infestation, il doit avoir été traité ou lavé avant de revenir. Roulé dans la cave en l’état, il garderait ses cocons.' },
    { q: 'Mon chat adopté a eu le ténia : quel rapport avec les puces ?', a: 'Le ver **Dipylidium caninum** se transmet quand l’animal avale une puce porteuse en se toilettant. Le vétérinaire traite le ver ; éliminer les puces du logement réduit la possibilité que cela recommence. Un enfant peut être concerné, rarement : parlez-en au médecin.' },
    { q: 'Nous habitons près de la forêt de Sénart : notre chien rapportera-t-il des puces toute l’année ?', a: 'Pas forcément, si sa protection est suivie avec le vétérinaire. Le bois héberge des animaux sauvages qui peuvent porter des puces, mais un passage sur un chemin n’a rien d’une condamnation. Peigne au retour, serviette lavable dans l’entrée, et la maison reste tranquille.' },
    { q: 'Et si ce sont des souris, et non le chat, qui ont amené les puces ?', a: 'C’est une piste à vérifier quand on trouve des crottes, des emballages grignotés ou un nid. Les rongeurs peuvent porter des puces. Il faut alors mener les deux actions, en commençant par lire [souris à Combs-la-Ville](/souris/combs-la-ville). Un chat adopté pour les chasser ne remplace ni l’une ni l’autre.' },
    { q: 'Combien de temps après l’adoption les puces apparaissent-elles dans la maison ?', a: 'De quelques jours à plusieurs mois. L’adulte porté par l’animal peut sauter dès le premier soir, tandis que la génération née chez vous met de 12 à 174 jours selon la chaleur et l’humidité. Trois semaines calmes ne suffisent donc pas à écarter le sujet.' },
    { q: 'Intervenez-vous à Lieusaint, Quincy-sous-Sénart ou Brie-Comte-Robert ?', a: 'Oui, ces communes touchent Combs-la-Ville, tout comme Moissy-Cramayel, Tigery, Évry-Grégy-sur-Yerre et Varennes-Jarcy. Plus au sud, sans être limitrophe, [Savigny-le-Temple](/puces/savigny-le-temple) a sa page. Toutes les villes du département sont réunies sous [puces en Seine-et-Marne](/puces/seine-et-marne).' },
    { q: 'L’animal de mon voisin a des puces : dois-je m’inquiéter pour le mien ?', a: 'Restez attentif sans vous brouiller. Le risque vient surtout des visites, des jeux communs et des coussins partagés. Demandez à votre vétérinaire si la protection de votre animal est à jour, et surveillez son couchage. Un traitement de votre logement n’a de sens que si des puces y sont trouvées.' },
    { q: 'Le bébé arrive dans quinze jours et le chien a des puces : que faire ?', a: 'Traitez-le comme une urgence d’organisation : vétérinaire et traitement du logement sans tarder, chambre du bébé fermée au chien, linge lavé et stocké dans des housses. Vous aurez encore le temps d’aspirer et de voir disparaître les dernières puces. Pour la santé du nourrisson, votre médecin reste l’interlocuteur.' },
  ],
  faqComplete: true,
  sources: [
    WIKI_FELIS,
    WIKI_CATFLEA,
    WIKI_FLEA,
    INSEE_COMBS,
    GEO,
    WIKI_VILLE,
    NPIC_PUCES,
    UC_IPM_PUCES,
    KENTUCKY_602,
    WIKI_DIPY,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Nouvel animal et puces à Combs-la-Ville (77380) : la feuille à coller sur le frigo',
      points: [
        '**Le vétérinaire d’abord** : lui seul choisit ce qui convient au chat, au chien ou au chaton.',
        '**La maison ensuite** : l’essentiel des puces se trouve dans les sols et les tissus, pas sur l’animal.',
        '**Une seule pièce** pour commencer, avec un sol facile à nettoyer.',
        '**Deux couvertures** lavables à 60 °C, à faire tourner.',
        '**Les anciens animaux** du foyer sont à examiner aussi.',
        '**Le budget** : dès 120 € TTC en appartement, devis gratuit pour un pavillon ([voir les tarifs](/tarifs/puces)).',
        '**La patience** : quelques puces peuvent encore sortir pendant deux semaines ; la garantie court sur un an.',
      ],
    },
    barometre: 'Maisons, ménages, enfants : les nombres cités pour Combs-la-Ville proviennent du recensement et ne comptent ni les animaux ni les puces. Pour comprendre d’où viennent ceux qui concernent l’insecte, lisez [les quatre stades de la puce](/blog/cycle-de-vie-puce) et les références en bas de page.',
    interventionNote: 'Vous n’avez encore rien vu, mais vous préférez vous préparer ? Commencez par [l’essentiel à savoir sur les puces](/blog/puces-tout-savoir). Le déroulement complet d’une prestation est présenté sur la page [élimination des puces](/services/puces).',
    methodes: {
      titre: 'Traitement anti-puces à Combs-la-Ville : qui s’occupe de quoi quand un animal vient d’arriver ?',
      intro: 'Trois intervenants, une seule réussite. Si l’un des trois manque, les deux autres travaillent pour rien ou presque. Voici le partage des tâches que nous proposons aux familles.',
      items: [
        { t: 'Le vétérinaire : le corps de l’animal', x: 'Il examine, prescrit et explique la durée de protection. Chaque compagnon du foyer passe entre ses mains, y compris celui qui ne se gratte pas.' },
        { t: 'Le technicien : les sols', x: 'Il applique l’insecticide et le régulateur de croissance sur les surfaces où l’animal a circulé, avec une attention particulière pour les bords et les fentes.' },
        { t: 'Le technicien encore : les tissus fixes', x: 'Canapé, sommier, moquette d’escalier : ce qui n’entre pas dans une machine à laver se traite sur place, à la vapeur sèche lorsque la matière l’accepte.' },
        { t: 'La famille : le linge et l’aspirateur', x: 'Sans ces deux gestes, le traitement perd en efficacité. L’aspiration déloge des œufs et pousse des adultes à sortir ; le lavage vide le couchage.' },
        { t: 'Tout le monde : le calendrier', x: 'Animal soigné et logement traité à des moments proches, voilà ce qui prive les puces d’un refuge pendant que l’autre moitié du travail se termine.' },
      ],
    },
    pourquoi: {
      titre: 'Se débarrasser des puces à Combs-la-Ville après une adoption : ce que nous apportons à la famille',
      items: [
        { t: 'Des consignes faciles à partager', x: 'Pourquoi le chat ne dort plus sur le lit cette semaine, pourquoi il y reviendra : quand la règle est claire, les enfants la respectent mieux.' },
        { t: 'Une limite nette', x: 'Nous ne jouons pas au vétérinaire. Le logement est notre métier, l’animal est le sien.' },
        { t: 'Un budget lisible', x: 'Entre la litière, les vaccins et la gamelle, vous avez déjà dépensé. Le devis est gratuit et vous le recevez avant de décider.' },
        { t: 'Des horaires de famille', x: 'Soir, samedi ou dimanche : l’intervention peut se caler hors de l’école et du bureau.' },
        { t: 'Des applicateurs certifiés', x: 'Le Certibiocide atteste une formation à l’usage des produits professionnels, précieuse quand un chaton lèche tout ce qu’il trouve.' },
        { t: 'Une année pour souffler', x: 'La garantie couvre un an. Si des puces se maintiennent, vous ne repartez pas de zéro : nous connaissons déjà le logement.' },
      ],
    },
    attente: {
      titre: 'Puces à Combs-la-Ville : l’animal est là, le technicien arrive bientôt, que faire ?',
      faire: [
        '**Appeler le vétérinaire** pour tous les animaux de la maison.',
        'Regrouper les **jouets en tissu** et laver ceux qui le supportent.',
        'Garder les **portes des chambres** fermées dès maintenant.',
        'Repérer et noter ses **trois couchages favoris**.',
        'Aspirer **la voiture** qui a servi au trajet, coffre compris.',
      ],
      eviter: [
        'Donner un **bain improvisé** avec un produit ménager.',
        'Appliquer sur un chat un **produit pour chien**.',
        'Jeter le panier **sans le mettre en sac** : il sèmerait des œufs dans l’escalier.',
        'Le **présenter à tout le quartier** avant la consultation.',
        'Punir l’animal ou le **reléguer** dans un garage froid : les puces de la maison, elles, resteraient.',
      ],
      note: 'L’animal n’est pas encore arrivé et vous êtes déjà piqué ? Ce n’est donc pas lui. Explorez les autres origines avec [des puces sans animal à la maison](/blog/puces-maison-sans-animal).',
    },
    tarifsIntro: 'À Combs-la-Ville, un chaton resté dans la salle de bains et un chien qui a dormi dans quatre chambres ne donnent pas le même chantier. Le prix suit la surface réellement concernée. Racontez-nous son parcours, joignez des photos des sols : le devis gratuit s’appuie sur ces éléments.',
    garantie: {
      titre: 'Traitement des puces à Combs-la-Ville : garantie d’un an et animal qui grandit',
      paras: [
        'Pendant les premières semaines, comptez les puces plutôt que de les craindre. Deux un lundi, une le jeudi, plus rien ensuite : la population s’éteint. L’université du Kentucky admet que l’on en voie encore quelques-unes durant cette période, et fixe à quatre semaines le repère au-delà duquel un nouveau traitement peut se justifier.',
        'La **garantie d’un an** vous permet de nous rappeler si l’infestation résiste. Elle fonctionne d’autant mieux que l’animal conserve sa protection : un chaton prend du poids, change d’âge, commence à sortir, et ce qui lui convenait à deux mois doit être revu. Posez la question à chaque visite chez le vétérinaire, comme on vérifie la taille des chaussures d’un enfant.',
      ],
    },
    pros: {
      titre: 'Foyers, hôtel et copropriétés de Combs-la-Ville : quand l’animal d’un autre laisse des puces',
      intro: 'Un professionnel n’a pas choisi l’animal qui est passé chez lui, mais il hérite de ses puces. Nous établissons un devis selon les locaux et l’organisation du site.',
      items: [
        { t: 'Hôtel', x: 'L’Insee en compte un dans la commune, de 70 chambres. Après le séjour d’un chien porteur, on isole la chambre, on contrôle moquette et literie, puis on traite si les indices sont là.' },
        { t: 'Foyers et Ehpad', x: 'Un chat de la maison ou celui d’un visiteur profite à tous les résidents, ses puces aussi. Le passage se prépare avec l’équipe, pièce commune par pièce commune.' },
        { t: 'Copropriétés', x: 'Quand un chat errant a pris pension dans un local, il faut traiter l’endroit, retirer les vieux cartons et convenir avec les résidents de ne plus y déposer de nourriture.' },
        { t: 'Bureaux et commerces', x: 'Le chien du patron vient tous les jours ? Son tapis sous le bureau est le premier lieu à examiner, avec la moquette qui l’entoure.' },
      ],
    },
    prevention: {
      titre: 'Vivre longtemps avec son animal à Combs-la-Ville, et sans puces : cinq rituels simples',
      items: [
        { t: 'Le peigne du dimanche', x: 'Une minute sur le dos et la base de la queue. Il s’habitue, et vous remarquez tout changement avant que la maison ne soit concernée.' },
        { t: 'La machine des couvertures', x: 'Même jour, même programme à 60 °C, avec la seconde prête à servir. Le roulement évite d’attendre qu’elle soit « vraiment sale ».' },
        { t: 'Le panier qui voyage', x: 'Changez-le d’emplacement régulièrement et aspirez l’ancien. Un couchage immobile finit par cacher ce qui s’y passe.' },
        { t: 'Le rappel dans le téléphone', x: 'Notez la prochaine date fixée par le vétérinaire. L’oubli de l’hiver est classique, et une maison chauffée ne connaît pas l’hiver.' },
        { t: 'L’accueil des copains', x: 'Un chien en vacances chez vous ? Demandez gentiment où en est sa protection, prêtez-lui un plaid, lavez-le à son départ.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Combs-la-Ville (77380) : quand l’adoption tourne mal en quelques jours',
      paras: [
        'Si l’animal est abattu ou refuse de manger, c’est une **urgence vétérinaire**, et elle passe avant tout le reste. Pour le logement, appelez-nous dès que les puces sautent dans plusieurs pièces ou que les enfants sont piqués chaque nuit.',
        'Nous décrochons sept jours sur sept, au **07 68 07 72 19**, et nous lisons vos photos sur WhatsApp. Trois renseignements font gagner du temps : la date d’arrivée de l’animal, les pièces où il a dormi, la date de sa consultation. À partir de là, l’**exterminateur** sait quoi préparer, et vous savez quoi laver.',
      ],
    },
    mairieNote: 'Vous avez recueilli à Combs-la-Ville un chat ou un chien qui semble perdu ? La mairie peut vous indiquer la démarche à suivre avant de le garder. Pour les puces présentes dans un logement, c’est à l’occupant, au bailleur ou au syndic d’organiser le traitement.',
  },
}

export default fiche
