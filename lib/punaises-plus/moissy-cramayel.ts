import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '77296',
  signes: {
    titre: 'Punaises de lit à Moissy-Cramayel : six traces à reconnaître avant qu’elles ne se multiplient',
    intro: 'Mettez les enfants à contribution, ils ont de bons yeux et adorent les loupes. Un adulte tient la lampe, l’autre soulève, et l’on compare ce que l’on trouve avec ces six descriptions.',
    items: [
      'Un grain de café écrasé, avec des pattes : voilà l’adulte, 5 à 7 mm. Dans une résidence de **Lugny**, cherchez-le sous le protège-matelas, au niveau des élastiques.',
      'Les plus jeunes mesurent 1,5 mm et passent pour une poussière. Soufflez doucement : la poussière s’envole, la larve s’accroche au tissu.',
      'Des œufs nacrés, déposés à l’écart des regards. Le dessous d’un lit évolutif, avec ses trous de réglage, en offre toute une rangée.',
      'Un semis de points bruns sur la couture ou au dos d’un sticker mural. Dans la chambre d’un enfant, décollez un coin de la décoration placée près de l’oreiller.',
      'Un bras marqué, un dos rougi : la peau alerte, elle n’explique pas. Avec des petits à la maison, la varicelle ou les moustiques brouillent aussi les cartes.',
      'Le foyer se cache là où personne ne range : derrière un panneau de tête, dans l’angle d’un caisson. Dans une maison du **bourg**, ajoutez les poutres basses à la tournée.',
    ],
  },
  chiffres: {
    titre: 'Moissy-Cramayel en chiffres : une ville jeune face aux punaises de lit',
    intro: 'Près d’un habitant sur quatre a moins de quinze ans, et 85 résidences principales seulement datent d’avant 1919. Une ville jeune, des murs récents : la recherche d’un insecte de literie s’y oriente vers les meubles et les objets plus que vers la pierre.',
    lignes: [
      { i: 'Habitants de moins de 15 ans', v: '4 275, soit 23,1 %', x: 'Des lits à barreaux, évolutifs, superposés : autant à démonter qu’à éclairer, et un tournevis à garder sous la main.' },
      { i: 'Habitants de 25 à 39 ans', v: '4 285, soit 23,1 %', x: 'L’âge des premiers achats et des premières naissances, quand la maison se remplit de meubles venus d’ailleurs.' },
      { i: 'Familles monoparentales', v: '1 111, soit 15,8 % des ménages', x: 'Elles étaient 839 en 2012. Les enfants y partagent parfois leur semaine entre deux chambres.' },
      { i: 'Bâti de 1971 à 1990', v: '3 143, soit 46,6 %', x: 'La première vague de la ville nouvelle : cloisons légères, placards préfabriqués, plinthes à inspecter sur toute la longueur.' },
      { i: 'Bâti de 1991 à 2005', v: '2 193, soit 32,5 %', x: 'La seconde vague. Les logements y sont plus lisses, mais les combles et les mezzanines demandent un escabeau.' },
      { i: 'Appartements et maisons', v: '3 814 contre 3 316', x: 'Deux villes en une : dans la première, on frappe chez le voisin ; dans la seconde, on monte l’escalier.' },
      { i: 'Ménages arrivés depuis moins de deux ans', v: '829, soit 11,9 %', x: 'Un ménage sur huit ou neuf vient de poser ses cartons. La vigilance commence dans l’entrée.' },
      { i: 'Studios', v: '417, contre 249 en 2012', x: 'De plus en plus de logements où le lit occupe le centre de la vie quotidienne.' },
      { i: 'Ancienneté moyenne des locataires', v: '9,1 ans', x: 'Elle atteint 12,1 ans dans le parc HLM : assez pour connaître ses voisins par leur prénom.' },
      { i: 'Hôtels et résidences de tourisme', v: 'aucun au 1er janvier 2026', x: 'Les visiteurs dorment chez l’habitant. C’est le canapé familial qui joue le rôle de la chambre d’hôtel.' },
    ],
    note: 'Ce relevé provient de l’Insee (recensement de 2023, hébergement au 1er janvier 2026). Une ville jeune n’est pas une ville infestée : ces nombres aident à savoir où regarder, rien de plus. Les données sur l’insecte lui-même se trouvent dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Pavillon, résidence ou premier studio : quel traitement des punaises de lit à Moissy-Cramayel ?',
    intro: 'Les logements de la ville nouvelle paraissent faits au moule. Leurs habitants, non. Voici six situations types et la réponse que chacune appelle.',
    lignes: [
      { l: 'Chambre de bébé et chambre parentale voisines', risque: 'Lit à barreaux, table à langer, tapis d’éveil', methode: '**Froid** et vapeur uniquement, sans insecticide', preparer: 'Laver la gigoteuse et le tour de lit à 60 °C' },
      { l: 'Appartement des Marronniers', risque: 'Chambres d’enfants, placard préfabriqué, gaine', methode: 'Contrôle de la cage avec le bailleur, **vapeur** aux plinthes', preparer: 'Écrire au gardien ou au bailleur, joindre les photos' },
      { l: 'Maison de lotissement avec mezzanine', risque: 'Lit en hauteur, garde-corps, coin lecture', methode: 'Inspection à l’escabeau, **cryogénie** des couchages', preparer: 'Descendre les coussins un par un, dans un sac' },
      { l: 'Maison du bourg aux poutres visibles', risque: 'Assemblages de bois, plancher, volets intérieurs', methode: '**Vapeur sèche** dans les joints, froid sur la literie', preparer: 'Dépoussiérer sans déplacer les meubles' },
      { l: 'Colocation entre jeunes actifs', risque: 'Trois chambres, un canapé commun, meubles de seconde main', methode: 'Toutes les chambres visitées ensemble', preparer: 'Se mettre d’accord sur une date où chacun ouvre sa porte' },
      { l: 'Studio proche de la gare de Lieusaint-Moissy', risque: 'Lit deux places contre deux murs, sac de travail', methode: 'Neige carbonique, contrôle des rangements', preparer: 'Tirer le lit au milieu, vider la penderie basse' },
    ],
    fin: 'Vous attendez un enfant ou vous recevez un proche fragile ? Signalez-le dès la première ligne de votre message, la méthode en dépend. La page [tarif du traitement](/tarifs/punaises-de-lit) explique ce que comprend le prix.',
  },
  guide: {
    titre: 'Jeunes familles de Moissy-Cramayel : le guide complet contre les punaises de lit',
    intro: 'Naissances, bourses aux vêtements, week-ends alternés, colocations : dans une ville jeune, tout circule. Ce guide ne demande pas de vivre sous cloche. Il propose de regarder un peu mieux ce qui passe la porte.',
    blocs: [
      {
        t: 'Un bébé arrive : la chambre à préparer dans le bon ordre',
        paras: [
          'Il y a la liste de la maternité, et il y a la liste des proches. Une tante prête un berceau, une amie donne une commode, les grands-parents ressortent le lit à barreaux du grenier. En quinze jours, une pièce vide se remplit d’objets qui viennent de quatre chambres différentes. Aucun n’est suspect par principe, aucun n’a été examiné non plus, et la fatigue des dernières semaines n’aide pas à y penser.',
          'Prenez-les dans l’ordre inverse de l’envie. D’abord **l’inspection, ensuite la peinture, enfin la décoration**. Le lit se démonte complètement : barreaux, tasseaux, fond réglable, sachet de vis. Un chiffon blanc passé dans chaque trou ressort propre ou ne ressort pas propre, c’est aussi simple que cela. Le matelas, lui, s’achète neuf autant que possible. Quant aux textiles offerts, une machine à 60 °C leur souhaite la bienvenue.',
          'Et si l’on découvre une punaise au septième mois ? On garde son calme, d’abord. Selon l’Anses, l’insecte ne transmet pas de maladie connue. Prévenez-nous de la grossesse au premier message : nous travaillons alors par le froid et la vapeur, sans insecticide dans la pièce. Le second passage se cale avant l’arrivée de l’enfant lorsque le calendrier le permet. Nos réponses aux jeunes parents sont réunies dans l’article [punaises de lit et bébé](/blog/punaises-de-lit-bebe).',
        ],
      },
      {
        t: 'Troc et puces, bourses, sacs de vêtements : grandir coûte moins cher d’occasion',
        paras: [
          'Un enfant change de taille avant d’avoir usé son manteau. À Moissy, le Troc et puces et les réseaux de parents font tourner des garde-robes entières. C’est une excellente habitude, qui mérite une règle d’accueil. Tout sac reçu reste **fermé jusqu’à la machine**. On ne le vide pas sur le lit pour s’extasier devant les petites robes, même si c’est tentant.',
          'Triez au-dessus du tambour. Coton et linge de lit : 60 °C, sans discussion. Laine, doudoune, déguisement à paillettes : ces pièces-là passent au congélateur dans un sachet clos, à −20 °C, pendant 72 heures au moins, ou bien elles attendent un examen à la lampe. Chaussures, sacs à dos et casquettes se regardent couture par couture. Pour les cas délicats, la page [traiter ses vêtements](/blog/traiter-vetements-punaises-de-lit) passe les matières en revue.',
          'Donner demande le même soin que recevoir. Lavez avant de remettre en circulation, pliez dans un sac neuf, indiquez la taille et la date. Si votre logement a été touché récemment, attendez la fin du second passage avant de reprendre vos échanges. Personne ne vous en voudra d’avoir retardé un don de trois semaines. On vous en voudrait davantage de l’avoir avancé.',
        ],
      },
      {
        t: 'Le lotissement où les enfants entrent sans sonner',
        paras: [
          'Dans certaines rues, une bande de sept enfants circule de maison en maison du mercredi au dimanche. On ne sait plus à qui appartient le ballon, ni la cape de super-héros. Les parents partagent un barbecue, une remorque, parfois un lit pliant. C’est ce qui rend la vie agréable, et c’est aussi ce qui fait voyager les petits textiles d’un étage à l’autre du quartier.',
          'Inutile de fermer le portail. Concentrez-vous sur **ce qui dort**, pas sur ce qui joue. Un ballon ne transporte rien. Une cabane de couvertures montée au salon, avec les oreillers de trois maisons différentes, mérite d’être triée le soir même : chaque oreiller repart chez lui, les plaids vont à la lessive. Une soirée pyjama se prépare avec un drap par enfant et un sac par duvet.',
          'Si l’un des foyers découvre un problème, prévenez les autres parents ensemble, dans un seul message, plutôt qu’au fil des rencontres. Donnez trois informations : ce qui a été trouvé, la date du traitement, ce que chacun peut regarder chez soi. Laissez les enfants jouer dehors comme d’habitude. Nous pouvons contrôler plusieurs maisons d’une même rue si elles le souhaitent, avec un devis pour chacune. Dans un lotissement, la réputation se protège mieux par une phrase honnête que par des volets tirés.',
        ],
      },
      {
        t: 'Au cinéma, au spectacle : faut-il craindre son fauteuil ?',
        paras: [
          'La Rotonde ouvre sa salle, la file avance, et une question surgit : et s’il y en avait dans les sièges ? Reprenons les faits. L’insecte s’établit là où une personne **dort chaque nuit, au même endroit**. Une salle vide à minuit, éclairée et nettoyée entre deux séances, ne lui offre pas ce confort. Le trajet d’un individu isolé, tombé d’un manteau, reste possible, mais ce n’est pas une installation.',
          'Vos habitudes suffisent donc largement. Gardez la veste sur les genoux plutôt que tassée entre l’assise et le dossier. Posez le sac sur vos pieds, fermé. De retour, suspendez le tout dans l’entrée. Cela prend moins de temps que de retrouver ses clés, et vaut pareillement après une réunion de parents d’élèves ou une salle d’attente.',
          'Le danger vient plutôt de l’imagination. Une démangeaison pendant le générique, et l’on repasse la soirée en revue pendant une semaine. Avant de renoncer aux sorties, regardez votre lit : si vous y trouvez des traces, elles y étaient sans doute déjà. Si vous n’y trouvez rien, retournez au spectacle. Notre article sur les [punaises de lit au cinéma](/blog/punaises-de-lit-cinema) détaille ce qui relève du risque réel et ce qui relève de la rumeur.',
        ],
      },
      {
        t: 'Famille recomposée : cinq lits le vendredi, deux le lundi',
        paras: [
          'Un week-end sur deux, la maison double de volume. Les lits d’appoint se déplient, une chambre de bureau redevient chambre d’enfant, un matelas glisse de derrière l’armoire. La commune compte 1 111 familles monoparentales ; quand deux d’entre elles se rapprochent, les couchages se comptent autrement. Le dimanche soir, tout se range, et **personne n’a regardé les coutures**.',
          'Attribuez un responsable par lit. Le plus grand vérifie le sien, un adulte celui des petits. On replie le matelas sur une surface claire, on jette un œil aux quatre angles, on range l’ensemble debout, à l’écart du mur. Écrivez au feutre, sur la housse, la date du dernier contrôle. Ce petit rituel trouve sa place entre la recherche des chaussures et le départ en voiture.',
          'Lorsque les enfants rejoignent leur autre parent, l’information doit les suivre sans passer par eux. Un message entre adultes, factuel et bref : « nous avons eu un doute dans la chambre du bas, photo jointe, réponse demain ». Demander à un enfant de huit ans de porter la nouvelle, c’est lui faire porter la honte. Si les deux foyers sont touchés, faites-les traiter dans des dates proches et gardez chacun votre attestation. L’école, les vacances et le reste peuvent continuer.',
        ],
      },
      {
        t: 'Le linge, vrai chantier de la semaine',
        paras: [
          'On parle toujours du matelas. Pourtant, dans une maison avec trois enfants, c’est la buanderie qui décide de la réussite. Un traitement des punaises de lit se prépare avec des lessives, et une famille mal organisée finit avec du propre et du douteux dans la même corbeille. Fixez une règle de circulation : **le linge ne fait que descendre, puis remonter en sac fermé**.',
          'Procédez par chambre, jamais par type de vêtement. Une chambre, une couleur de sac, une étiquette. Les draps d’abord, à 60 °C, puis les pyjamas, puis ce qui traînait au sol. Ce qui sort du sèche-linge ne repose pas sur le lit : il entre directement dans un sac neuf, que l’on ferme. Ce sac reste clos jusqu’à la fin des deux passages, sauf un, celui des tenues de la semaine.',
          'Ne visez pas la perfection. Les vêtements suspendus loin du lit et jamais posés dessus n’ont pas la même priorité que la couette. Demandez-nous de trier avec vous au téléphone : nous vous dirons ce qui doit absolument passer en machine et ce qui peut attendre l’inspection. Deux soirées bien menées valent mieux qu’une semaine d’épuisement. Et prévoyez un sac poubelle pour ce que vous aviez déjà décidé de donner ou de jeter : c’est le moment idéal.',
        ],
      },
      {
        t: 'Colocation, premiers contrats et meubles à trois propriétaires',
        paras: [
          'Entre les zones d’activités et le RER D, Moissy attire des salariés qui débutent. À trois, on loue un appartement, on réunit un canapé, deux matelas et une table de camping. Le logement partagé fait partie des facteurs de risque relevés par l’Anses, tout comme l’occasion et la location. Ici, les trois se cumulent, ce qui justifie un quart d’heure de discussion le premier soir.',
          'Mettez-vous d’accord sur **une phrase et un numéro**. La phrase : « celui qui voit quelque chose le dit le soir même, et personne ne rit ». Le numéro : celui du bailleur, affiché dans la cuisine, puisque c’est à lui de fournir un logement exempt de nuisibles. Décidez aussi du sort des invités. Le canapé commun peut dépanner un ami une nuit ; s’il devient une quatrième chambre, il se contrôle comme telle.',
          'En cas de découverte, l’erreur classique consiste à traiter la seule chambre du colocataire qui se gratte. Les autres dorment peut-être avec l’insecte sans réagir. Ouvrez les trois portes, montrez les trois lits, et laissez le technicien décider. Celui qui prévoit de quitter l’appartement attend le second passage avant d’emporter son matelas, sinon le problème déménage avec lui. L’attestation, elle, profite à tous, y compris au jour de l’état des lieux.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Traitement des punaises de lit à Moissy-Cramayel : à quoi s’attendre, cas type à l’appui',
    intro: 'Exemple type : une maison de quatre pièces, un couple, deux enfants et un troisième à naître. Un lit évolutif donné par des amis porte des points noirs.',
    etapes: [
      { t: 'On remarque', x: 'Le père resserre une vis, son doigt ressort taché. Il cesse le montage, prend une photo, nous l’envoie avec la mention « grossesse en cours ».' },
      { t: 'On chiffre', x: 'Nous confirmons, posons nos questions, puis transmettons un devis gratuit. Il précise que l’insecticide est écarté et que le froid et la vapeur suffiront si l’inspection le confirme.' },
      { t: 'On lave', x: 'Deux soirées de machines, une couleur de sac par chambre. Le lit donné reste dans la pièce où il a été découvert, à demi monté.' },
      { t: 'On traite', x: 'Le technicien inspecte les trois chambres et le canapé, traite celle du lit évolutif et ses abords, puis explique aux enfants pourquoi son appareil fume.' },
      { t: 'On vérifie', x: 'Dix à quinze jours plus tard, second passage compris dans le devis. Il recherche les larves issues des derniers œufs et recontrôle les vis, une à une.' },
      { t: 'On tourne la page', x: 'L’attestation rejoint le carnet de la maison. Les pièces traitées sont garanties un an, et la peinture de la future chambre peut commencer.' },
    ],
  },
  choisir: {
    titre: 'Choisir une société contre les punaises de lit à Moissy-Cramayel : la liste des parents pressés',
    intro: 'Entre la sortie d’école et le dîner, vous disposez de dix minutes. Elles suffisent pour poser ces six questions et noter la réponse.',
    criteres: [
      { t: 'Savez-vous traiter une chambre d’enfant ?', x: 'La réponse doit citer le froid et la vapeur, et dire où l’insecticide est exclu. Un simple « ne vous inquiétez pas » ne suffit pas.' },
      { t: 'Combien coûte mon logement à moi ?', x: 'Chez nous, le studio et le T1 commencent à **290 € TTC** ; pour une maison, le devis gratuit suit le nombre de pièces concernées. Vous l’avez avant le rendez-vous.' },
      { t: 'Combien de fois venez-vous ?', x: 'Deux fois, à dix ou quinze jours d’écart. Une société de désinsectisation qui annonce une seule visite doit vous expliquer ce qu’elle fait des œufs.' },
      { t: 'Pouvez-vous venir un samedi ?', x: 'Les familles ne posent pas toujours une journée. Nous intervenons sept jours sur sept, au même tarif, soirée comprise.' },
      { t: 'Avez-vous votre certificat sur vous ?', x: 'Tout exterminateur qui utilise un produit professionnel détient un **Certibiocide**. Il l’a dans sa sacoche, ou il devrait.' },
      { t: 'Que se passe-t-il dans six mois ?', x: 'La garantie d’un an s’applique aux pièces traitées, et l’attestation en garde la date. Un rappel suffit pour déclencher un contrôle.' },
    ],
  },
  faq: [
    { q: 'Peut-on garder un lit à barreaux qui a eu des punaises de lit ?', a: 'Oui, s’il a été traité puis vérifié. Un lit en bois ou en métal se démonte, se passe à la vapeur, et ses assemblages s’inspectent un par un. Attendez le second passage pour le remettre en service. Le matelas de l’enfant, lui, se traite par le froid. Signalez l’âge du bébé, nous n’utilisons pas d’insecticide dans sa chambre.' },
    { q: 'Les punaises de lit s’attaquent-elles davantage aux enfants ?', a: 'Rien dans nos données ne permet de l’affirmer. L’insecte pique le dormeur qu’il trouve, et une chambre d’enfant peut être la première touchée simplement parce que le lit vient d’une autre maison. Les marques se voient aussi mieux sur une peau claire et découverte. Contrôlez toujours le lit des parents en même temps.' },
    { q: 'Un drap de protection en plastique empêche-t-il les punaises de monter ?', a: 'Non. Une alèse protège le matelas des taches, pas des insectes, qui se glissent entre elle et la couture. Seule une housse intégrale, fermée de tous côtés, supprime ces replis. Elle facilite la surveillance sans traiter le cadre ni les plinthes. Voyez-la comme un complément après l’intervention, pas comme une solution à elle seule.' },
    { q: 'Que dire à la crèche ou à la nounou ?', a: 'La vérité, en deux phrases : des punaises ont été trouvées à la maison, un traitement est prévu tel jour. Proposez de laisser sur place un doudou et une gigoteuse lavés à 60 °C, qui ne feront plus le trajet. L’enfant peut être accueilli normalement, l’insecte ne transmet pas de maladie connue selon l’Anses.' },
    { q: 'Peut-on faire l’état des lieux de sortie pendant un traitement ?', a: 'Mieux vaut attendre la seconde visite, dix à quinze jours après la première, et partir avec l’attestation. Si la date ne peut pas bouger, prévenez le bailleur par écrit et remettez-lui le devis, la date du passage effectué et celle du suivant. Vos cartons ne partent qu’avec du linge lavé et des meubles contrôlés.' },
    { q: 'Une mezzanine protège-t-elle des punaises de lit ?', a: 'Non, la hauteur ne les arrête pas. Elles grimpent le long des montants, du mur ou de l’échelle. La mezzanine complique surtout l’inspection, car on voit mal le dessous du matelas et l’arrière du garde-corps. Contrôlez-la avec une lampe et un escabeau stable, et signalez-la au devis pour que le technicien prévoie le nécessaire.' },
  ],
}
export default plus
