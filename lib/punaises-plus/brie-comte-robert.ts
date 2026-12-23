import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '77053',
  signes: {
    titre: 'Brie-Comte-Robert : comment savoir si ces traces viennent de punaises de lit',
    intro: 'Entre une maison étroite du centre et un deux-pièces livré l’an dernier, le décor n’a rien à voir. Les indices, eux, sont rigoureusement les mêmes. Six images pour vous guider, avec l’endroit où nous regarderions d’abord.',
    items: [
      'Vue de dos, elle évoque une minuscule galette brune, large et plate. Glissez une lame de carton entre le matelas et la tête de lit : elle s’y accroche ou s’enfuit à pied.',
      'Au premier stade, une larve mesure 1,5 mm et sa couleur se confond avec celle du drap. Cherchez plutôt la peau vide qu’elle abandonne en grandissant, dans le pli de l’étiquette.',
      'Une femelle en pond de 200 à 500 dans sa vie, jamais bien loin du couchage. Examinez les perçages d’un lit en kit et le dessous des lattes, une par une.',
      'Petites gouttes sèches, brun foncé, alignées le long d’un ourlet. Au centre, dans une chambre sous les toits, vérifiez aussi la poutre qui passe au-dessus de l’oreiller.',
      'Rougeurs au réveil sur l’épaule ou l’avant-bras ? C’est une question, pas une réponse. Posez-la au matelas, au sommier et à la tête de lit, dans cet ordre.',
      'Quelques insectes, des mues, des œufs, le tout dans l’épaisseur d’une charnière. Dans une résidence récente, le coffre du lit remplit ce rôle à merveille.',
    ],
  },
  chiffres: {
    titre: 'Une ville qui s’agrandit : dix chiffres sur le logement briard, vus sous l’angle des punaises de lit',
    intro: 'De 7 165 logements en 2012 à 9 041 en 2023, Brie-Comte-Robert a changé d’échelle. Chaque nouvelle porte s’ouvre sur un camion, des meubles et des voisins inconnus. Voilà ce que nous retenons des tableaux de l’Insee.',
    lignes: [
      { i: 'Logements achevés de 2006 à 2020', v: '2 373, soit 28,5 %', x: 'La première catégorie du parc : des immeubles jeunes où presque tout le mobilier vient d’ailleurs.' },
      { i: 'Appartements', v: '5 570, contre 3 951 en 2012', x: 'Le collectif a pris le dessus. Un signalement concerne aussi la porte d’en face et le plafond.' },
      { i: 'Deux-pièces', v: '1 982, contre 1 208 en 2012', x: 'Le salon sert de bureau, de salle à manger et de chambre d’ami : on y contrôle le canapé d’office.' },
      { i: 'Logements d’avant 1919', v: '356, soit 4,3 %', x: 'Peu de maisons, mais tout en hauteur : trois niveaux, un escalier de bois, une chambre par palier.' },
      { i: 'Familles monoparentales', v: '1 123, contre 717 en 2012', x: 'Des lits en double et des meubles partagés lors d’une séparation : on contrôle ce qui change d’adresse.' },
      { i: 'Personnes seules', v: '3 215, soit 38,5 % des ménages', x: 'Un deux-pièces bien tenu se prépare en une soirée. Encore faut-il oser demander un avis.' },
      { i: 'Propriétaires', v: '4 614, soit 55,1 %', x: 'En immeuble récent, on siège vite au conseil syndical : autant savoir quoi faire d’un signalement.' },
      { i: 'Ménages installés depuis moins de deux ans', v: '1 038, soit 12,4 %', x: 'Ils ne connaissent pas encore leurs voisins, qui ignorent peut-être eux-mêmes le problème.' },
      { i: 'Enfants de moins de 15 ans', v: '3 792, soit 20,0 %', x: 'Siestes, crèche, nounou, cousins : un petit dort rarement toute la semaine dans un seul lit.' },
      { i: 'Hôtels au 1er janvier 2026', v: '3 établissements, 183 chambres', x: 'Des salariés y passent la semaine et rentrent le vendredi, bagage à la main.' },
    ],
    note: 'Valeurs du recensement 2023, sauf l’hôtellerie, arrêtée au 1er janvier 2026 (Insee). La croissance d’une ville ne prouve aucune infestation ; elle multiplie simplement les moments où l’on déplace des lits. Voyez le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026) pour les données de santé.',
  },
  logements: {
    titre: 'Brie-Comte-Robert : quelle méthode contre les punaises de lit, du centre médiéval au Petit Val',
    intro: 'Lisez la première colonne comme une petite annonce. Quand vous reconnaissez votre logement, suivez la ligne : elle résume ce que nous dirions au téléphone.',
    lignes: [
      { l: 'Maison étroite du centre, une chambre par étage', risque: 'Marches, plinthes, poutre près du lit', methode: '**Vapeur sèche** du dernier étage vers le bas, froid sur les matelas', preparer: 'Libérer l’escalier et repérer une place de stationnement' },
      { l: 'Appartement au-dessus d’une boutique', risque: 'Plancher commun, cloison fine, faux plafond', methode: 'Protocole **mixte**, inspection des logements contigus', preparer: 'Prévenir le commerçant du créneau et de l’accès' },
      { l: 'Deux-pièces livré récemment', risque: 'Lit coffre, canapé convertible, meuble en kit', methode: '**Cryogénie** sur les tissus, vapeur au pied des murs', preparer: 'Garder la notice du lit, vider son coffre en sacs fermés' },
      { l: 'Pavillon du Petit Val ou du Moulin fleuri', risque: 'Chambres de l’étage, matelas d’appoint, buanderie', methode: 'Traitement des chambres touchées, contrôle des autres', preparer: 'Réunir la famille cinq minutes pour dater les piqûres' },
      { l: 'Chambre où dorment les petits gardés dans la journée', risque: 'Lits parapluie, tapis d’éveil, peluches', methode: 'Froid uniquement, pièce rendue sans produit', preparer: 'Peluches à −20 °C pendant 72 h, draps à 60 °C' },
      { l: 'Vieille maison de Villemeneux', risque: 'Chambre d’amis, armoire profonde, plancher', methode: 'Vapeur dans les fentes, neige carbonique sur la literie', preparer: 'Chauffer un peu et éclairer les pièces fermées' },
    ],
    fin: 'Vous êtes entre deux logements, avec des meubles dans l’un et un matelas dans l’autre ? Dites-le : cela modifie l’ordre des visites et la liste des meubles à contrôler. Un devis gratuit tient compte des deux adresses. Repères de prix sur la page [tarif punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Vivre à Brie-Comte-Robert et tenir les punaises de lit à distance : sept scènes du quotidien',
    intro: 'Pas de gare, donc des voitures ; des résidences neuves, donc des déménagements ; un vieux centre, donc des escaliers. Les punaises s’adaptent à tout cela. Vous aussi, avec quelques gestes choisis. Exemples types à l’appui.',
    blocs: [
      {
        t: 'Tout le monde reçoit ses clés la même semaine : l’épreuve de la résidence neuve',
        paras: [
          'Imaginons trente appartements livrés un lundi. Dès le samedi, l’ascenseur ne désemplit pas : matelas sanglés, canapés sous plastique, frères et cousins en renfort. Trente logements d’origine déversent leur mobilier dans un même bâtiment. **Il suffit qu’un seul d’entre eux ait été touché.** Les peintures sentent encore le neuf quand l’insecte découvre sa nouvelle chambre.',
          'Votre protection commence dans l’ancien logement. Passez votre lit au crible avant de le démonter, vis et perçages compris, puis enfermez matelas et sommier dans des housses de transport. Dans l’ascenseur, évitez de coller votre canapé contre celui d’un inconnu. À l’arrivée, montez les lits les premiers, à une main du mur, et laissez les cartons de linge fermés jusqu’au lendemain. Un second regard, deux semaines plus tard, couvre le délai d’éclosion des œufs qui auraient fait le voyage.',
          'Le local à encombrants mérite aussi votre attention. En quelques jours, il se remplit de ce qui ne passait pas la porte. Rien n’y est gratuit, au fond : vous ignorez pourquoi chaque objet s’y trouve. Un objet récupéré un soir de fête peut coûter une semaine d’organisation. Si vous siégez au conseil syndical, proposez une phrase dans le livret d’accueil : « Tout doute sur la literie se signale dès la première semaine. » Elle met les nouveaux copropriétaires à l’aise et fait gagner des mois.',
        ],
      },
      {
        t: 'Pas de gare depuis 1953 : la voiture, ce salon où l’on ne dort pas',
        paras: [
          'Ici, on roule. Vers la Francilienne, vers Créteil, vers la station de covoiturage près de l’échangeur. L’habitacle devient un vestiaire : manteau sur la banquette, sac de sport dans le coffre, coussin de cou à l’arrière. Une punaise peut s’y faire transporter. En revanche, elle n’y trouve **aucun dormeur régulier**, ce qui en fait une étape plutôt qu’un domicile.',
          'Agissez donc sur les objets. Le linge d’un week-end voyage en sac noué. Un meuble d’occasion transporté le dimanche se contrôle avant d’être chargé, pas une fois garé devant chez vous. Si vous partagez vos trajets avec des collègues, chacun garde son sac à ses pieds ; la politesse et la prudence se rejoignent. Pour un siège enfant, retirez la housse de temps en temps, lavez-la et regardez la coque : les miettes y cachent n’importe quoi.',
          'Et si votre logement est traité ? Dites-nous que la voiture a servi à transporter des affaires de la chambre. Nous vous indiquerons les points à inspecter : coutures des sièges, glissières, tapis de coffre. Ne videz surtout pas un aérosol dans un espace aussi petit. Notre article [punaises de lit en voiture](/blog/punaises-de-lit-voiture) reprend cette question pas à pas, y compris pour les longs trajets.',
        ],
      },
      {
        t: 'Au-dessus de la boutique : trois étages, un escalier et des horaires d’ouverture',
        paras: [
          'Autour de l’église Saint-Étienne, les maisons montent plus qu’elles ne s’étalent. Une pièce par niveau, un commerce en bas, une chambre sous le toit. L’insecte trouve dans ces planchers superposés un raccourci discret. Un traitement des punaises de lit dans une telle maison se conduit donc étage par étage, sans sauter le palier du milieu. Regardez **le plafond de la pièce située sous la chambre infestée**, le long des poutres : des points sombres à cet endroit indiquent que la descente a commencé.',
          'Le commerce n’est pas une cible, puisque personne n’y passe la nuit. Son locataire doit pourtant être informé, parce qu’il partage un plancher, une porte d’entrée ou une réserve avec vous. Convenez du créneau. En soirée ou le jour de fermeture, nous venons 7j/7 sans majoration. La boutique garde ses clients et vous gardez de bonnes relations.',
          'Reste le stationnement, difficile dans ce quartier. Au moment de fixer la visite, indiquez-nous la rue la plus proche où l’on peut s’arrêter, et le code de la porte. Si vous préférez rester discret, demandez un véhicule sans signe particulier. À l’intérieur, l’escalier reste libre : ni sacs sur les marches, ni matelas dressé contre la rampe. Le [traitement à la vapeur sèche](/blog/vapeur-seche-punaises-de-lit) convient bien à ces vieux planchers.',
        ],
      },
      {
        t: 'Se séparer, se partager les meubles : la question que personne ne pose',
        paras: [
          'En onze ans, le nombre de familles monoparentales est passé de 717 à 1 123 à Brie. Derrière ces chiffres, des couples qui divisent un appartement en deux. « Prends le canapé, je garde le lit, les enfants auront l’armoire. » Dans cette période où chaque phrase pèse, aucun des deux n’ose dire : « Au fait, j’avais des piqûres en mars. » **C’est pourtant la phrase la plus utile de la journée.**',
          'Proposez un contrôle neutre, avant le partage, de tout ce qui était dans les chambres. Une heure à deux, ou avec un ami commun. Prenez des photos des sommiers, des dessous de tiroirs, du dos des têtes de lit. Chacun repart avec les mêmes images et la même information. Si une trace apparaît plus tard, vous chercherez une solution au lieu d’un coupable.',
          'Quand l’infestation est déjà avérée, le traitement des punaises de lit précède la sortie des meubles, même si chacun a hâte d’en finir. Diviser une colonie, c’est la multiplier par deux adresses, donc par deux devis. L’attestation, établie avec la date et les pièces, servira aux deux. Pour les enfants, inutile de dramatiser : on lave les pyjamas, on congèle les doudous et on leur explique que l’on chasse un insecte, rien de plus.',
        ],
      },
      {
        t: 'La sieste chez la nounou : trois petits lits et une seule règle',
        paras: [
          'Avec 3 792 enfants de moins de quinze ans, Brie compte forcément des après-midi où l’on dort ailleurs que chez soi. Une assistante maternelle range trois lits parapluie dans la même pièce ; chaque famille apporte une gigoteuse, un doudou, une couverture. Rien d’inquiétant. Mais **chacun de ces textiles relie deux chambres à coucher**, et mérite un petit rituel.',
          'Un casier par enfant, une pochette lavable, pas de mélange. Le vendredi, tout repart et passe à 60 °C si l’étiquette le permet. Une fois par mois, on déplie les lits à la lumière du jour pour regarder la toile, les ourlets et les articulations. Une date inscrite sur un tableau, à côté du menu, suffit à ne pas l’oublier. La professionnelle protège ainsi son propre logement, celui des parents, et sa tranquillité d’esprit.',
          'Si une famille annonce des punaises chez elle, remerciez-la. Les affaires de l’enfant restent chez ses parents quelque temps, on lui prête un doudou de secours, il continue de venir. L’inverse est tout aussi vrai : la nounou qui découvre un insecte prévient sans attendre. Un froid à −78 °C appliqué sur les couchages évite l’usage d’un produit dans la pièce de sieste. Notre dossier [bébé et punaises de lit](/blog/punaises-de-lit-bebe) répond aux inquiétudes habituelles.',
        ],
      },
      {
        t: 'La semaine à l’hôtel, le week-end à la maison : protéger le vendredi soir',
        paras: [
          'Trois hôtels, 183 chambres : des salariés en déplacement y passent la semaine, loin de leur famille. L’inverse existe aussi : un Briard sur un chantier en province, un commercial qui enchaîne les étapes. Le moment délicat tombe toujours au même instant, à dix-neuf heures, quand on pose son sac **sur le lit conjugal** en disant « enfin ».',
          'Installez un point d’arrivée. Un crochet dans la buanderie, une bassine, une lampe. Le sac s’y arrête, les vêtements portés comme ceux restés pliés passent à la machine, les chaussures de sécurité attendent dehors ou sur le carrelage. En trois semaines, le geste devient machinal et ne vole plus une minute à la soirée.',
          'Sur place, le lundi soir, consacrez deux minutes à la chambre avant de vider le bagage : relever le drap du coin, éclairer la couture, regarder derrière la tête de lit si elle bouge. Demandez à changer si quelque chose vous déplaît, et refusez la chambre voisine : elle partage peut-être la même cloison. Et si votre employeur réserve toujours au même endroit, signalez-lui tout doute par écrit ; il a d’autres équipes sur la route. La page [punaises de lit à l’hôtel](/blog/punaises-de-lit-hotel-que-faire) vous sera utile ce soir-là.',
        ],
      },
      {
        t: 'La ville fête les roses, mais le parfum n’arrête pas une punaise',
        paras: [
          'Lavande sous l’oreiller, huiles diffusées, poudre au pied du lit, spray acheté en vitesse : l’étagère de la salle de bains raconte une longue bataille. Ces produits ont un point commun. Ils donnent l’impression d’agir pendant que les œufs, collés au fond d’une fente, poursuivent leur calendrier. Sept à quinze jours plus tard, une nouvelle génération sort, et l’on rachète un flacon.',
          'Regardez la dépense, aussi : trois flacons, un diffuseur, une poudre, et toujours pas une nuit complète. Le pire effet n’est pourtant pas l’échec, c’est **la dispersion**. Une colonie dérangée quitte le lit pour la plinthe, puis la plinthe pour la pièce voisine. Le technicien qui arrive ensuite doit chercher sur une surface plus grande. Si vous avez déjà essayé quelque chose, ne le cachez pas : le nom du produit, la date et l’emplacement nous aident à choisir la suite.',
          'Que faire de votre énergie, alors ? Laver à 60 °C. Congeler les petits objets. Écarter le lit, dégager ses pieds, prendre des photos datées. Ces gestes sans éclat préparent réellement le terrain. Pour le reste, un traitement des punaises de lit par le froid et la vapeur s’attaque aussi aux œufs, et le second passage vérifie. Notre avis détaillé sur les [répulsifs](/blog/repulsif-punaises-de-lit) vous évitera un achat inutile.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Traitement des punaises de lit à Brie-Comte-Robert : le film complet, dans un deux-pièces récent',
    intro: 'Situation type : une jeune femme installée depuis cinq mois, un lit coffre, un convertible hérité de son frère. Voici ce qui se passe entre la première alerte et le premier anniversaire du traitement.',
    etapes: [
      { t: 'L’alerte', x: 'Un samedi, elle vide le coffre du lit et voit bouger un point brun. Ruban adhésif, photo, message. Nous lui répondons qu’il s’agit bien d’une punaise et l’interrogeons sur le canapé.' },
      { t: 'La proposition chiffrée', x: 'Deux pièces, deux couchages, deux passages. Le devis gratuit arrive par écrit ; elle le transmet à son bailleur avec l’image et la date de découverte.' },
      { t: 'Les préparatifs', x: 'Le contenu du coffre part en sacs, puis à 60 °C par petites charges. Elle ne déplace pas le canapé vers la chambre pour « gagner de la place ».' },
      { t: 'Le jour du froid', x: 'Neige carbonique sur le lit, son coffre et le convertible ; vapeur au bas des murs. Le technicien contrôle aussi les prises et la cloison commune.' },
      { t: 'Quinze jours sans relâcher', x: 'Elle dort dans son lit, regarde le drap le matin, ne traite rien elle-même. Le technicien revient dans la fourchette de dix à quinze jours et reprend chaque point.' },
      { t: 'Un an après', x: 'La garantie se termine, l’attestation reste. Son frère, prévenu dès le début, a pu faire contrôler son propre logement.' },
    ],
  },
  choisir: {
    titre: 'Bien choisir contre les punaises de lit à Brie-Comte-Robert : votre liste en six cases',
    intro: 'Imprimez-la ou recopiez-la. Une société de désinsectisation sérieuse remplit ces six cases au téléphone, sans soupirer.',
    criteres: [
      { t: 'Case 1 : le montant', x: 'Un studio ou un T1 : dès **290 € TTC** chez nous. Un deux-pièces, une maison : devis gratuit, établi avant que quiconque se déplace.' },
      { t: 'Case 2 : les deux dates', x: 'La première visite, puis celle de contrôle, dix à quinze jours après. Notez-les toutes les deux au moment de réserver.' },
      { t: 'Case 3 : la qualification', x: 'Numéro ou carte **Certibiocide** du technicien. Un exterminateur qui n’emploie que la vapeur chez vous doit quand même maîtriser le reste.' },
      { t: 'Case 4 : la méthode par pièce', x: 'Froid pour la chambre d’enfant, vapeur pour l’escalier, produit éventuel dans une fissure. Faites écrire ce découpage, il évite les malentendus.' },
      { t: 'Case 5 : votre part du travail', x: 'Ce qui se lave, ce qui s’emballe, ce qui ne bouge pas. Une consigne claire tient en dix lignes et précise qui déplace les meubles lourds.' },
      { t: 'Case 6 : les papiers de fin', x: 'Attestation datée, garantie d’un an sur les pièces traitées. Une copie pour vous, une pour le bailleur ou le syndic.' },
    ],
  },
  faq: [
    { q: 'Une station de covoiturage ou un bus peuvent-ils transmettre des punaises de lit ?', a: 'Le trajet lui-même présente peu d’occasions : personne n’y dort toute la nuit. L’insecte passe surtout d’un sac à un autre lorsque des affaires restent collées. Gardez le vôtre à vos pieds, évitez de le poser sur un lit en rentrant et contrôlez-le si un passager vous parle de piqûres. Le lavage systématique des manteaux n’est pas nécessaire.' },
    { q: 'Mon lit coffre est-il plus difficile à traiter qu’un lit classique ?', a: 'Il demande surtout plus de temps. Le coffre multiplie les angles, les charnières et les objets stockés à quelques centimètres du dormeur. Videz-le dans des sacs que vous fermerez dans la chambre, sans rien ranger ailleurs. Le technicien ouvre ensuite le mécanisme et traite le cadre, le fond et la literie, généralement par le froid et la vapeur.' },
    { q: 'Une assistante maternelle doit-elle arrêter d’accueillir en cas de punaises ?', a: 'Il faut d’abord prévenir les parents, avec une photo et une date, puis organiser la suite avec eux. Une chambre de sieste touchée ne sert plus de dortoir jusqu’au premier passage. Expliquez la méthode : le froid et la vapeur permettent de traiter les couchages sans insecticide. Lavez les textiles à 60 °C, séparez les affaires de chaque enfant et conservez l’attestation pour la montrer aux familles.' },
    { q: 'Peut-on intervenir dans le centre de Brie sans gêner le commerce du rez-de-chaussée ?', a: 'Oui, en choisissant le créneau ensemble. Nous intervenons tous les jours, soirée et dimanche compris, au même prix. Le commerçant est informé de la date et de l’accès utilisé. Si votre plancher communique avec son plafond ou sa réserve, une inspection de cette zone peut être ajoutée au devis avec son accord.' },
    { q: 'Mon canapé convertible vient d’un proche : dois-je l’avertir si je trouve des punaises ?', a: 'Oui, tout de suite. Son logement est peut-être à l’origine du problème, ou il a pu être touché pendant le transport. Envoyez-lui la photo et la date, sans accuser. Il vérifiera son lit et ses autres sièges. Deux logements traités dans la même période ont moins de chances de se recontaminer lors d’une prochaine visite.' },
    { q: 'En cas d’urgence, faut-il envoyer une photo ou téléphoner ?', a: 'Les deux si possible, la photo d’abord. Une image nette de l’insecte ou des taches, transmise par WhatsApp, permet d’éviter une erreur d’identification. L’appel au 07 68 07 72 19 sert ensuite à préciser les pièces, l’étage et les dormeurs. Vous connaîtrez le prix avant notre venue, même un dimanche ou en soirée.' },
  ],
}
export default plus
