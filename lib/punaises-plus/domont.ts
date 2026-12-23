import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '95199',
  signes: {
    titre: 'Domont : reconnaître des punaises de lit sans se tromper d’insecte',
    intro: 'Le mauvais coupable coûte cher en lessives et en nuits blanches. Comparez calmement ce que vous avez sous les yeux avec ces six images, en notant la pièce, le meuble et l’heure.',
    items: [
      'L’adulte mesure 5 à 7 mm et porte une couleur de noisette grillée. Au **vieux village**, il profite d’un plancher disjoint au pied du lit ; ailleurs, d’une simple étiquette de matelas.',
      'Une larve à peine sortie de l’œuf fait 1,5 mm. Sur une moquette, elle est introuvable ; sur la toile tendue sous un sommier, elle devient un point mobile et clair.',
      'Des œufs blancs d’un millimètre, serrés les uns contre les autres. Pensez au creux des rivets, aux sangles et aux agrafes d’un canapé convertible.',
      'Elles ressemblent à des coups de stylo donnés au hasard, puis l’on remarque qu’elles suivent toutes la même couture. Dans un T3 des **années 1960**, vérifiez aussi le dessus de la plinthe.',
      'Des boutons au même endroit chez une personne, nulle part chez l’autre : c’est courant. Demandez à toute la maisonnée, y compris à ceux qui affirment dormir comme des loirs.',
      'Le nid, au sens propre : un recoin sombre où adultes, larves et enveloppes vides se tiennent serrés. Plus il est étendu, plus l’arrivée est ancienne. Une photo nette nous aide à préparer la visite.',
    ],
  },
  chiffres: {
    titre: 'Domont, moitié maisons, moitié appartements : le terrain des punaises de lit en chiffres',
    intro: 'Quelque chose a basculé en dix ans : les appartements ont dépassé les maisons. Pour l’insecte, cela veut dire davantage de cloisons partagées. Pour les habitants, davantage de monde à prévenir.',
    lignes: [
      { i: 'Appartements', v: '3 720, soit 52,8 % des logements', x: 'Ils étaient 2 919 en 2012. Dans ces immeubles, un cas isolé commence par une visite chez les voisins directs.' },
      { i: 'Maisons', v: '3 311, soit 47,0 %', x: 'Leur nombre ne bouge guère : 3 373 en 2012. Le pavillon domontois se transmet plus qu’il ne se construit.' },
      { i: 'Locataires', v: '2 404, soit 36,9 % des ménages', x: 'Contre 1 782 en 2012. Plus d’un foyer sur trois passe par un propriétaire avant de fixer une date.' },
      { i: 'Ancienneté moyenne des locataires', v: '9,5 ans', x: 'Moitié moins environ que les propriétaires, à 18,0 ans. Les lits loués voient défiler plus de dormeurs.' },
      { i: 'Arrivés depuis moins de deux ans', v: '687, soit 10,5 %', x: 'Un foyer sur dix vient de poser ses cartons : le bon moment pour vérifier, avant les étagères.' },
      { i: 'Trois-pièces', v: '1 751, soit 26,9 %', x: 'La surface la plus répandue après les grands logements. Deux chambres, un séjour, une demi-journée d’attention.' },
      { i: 'Construits de 1946 à 1970', v: '1 755, soit 27,7 %', x: 'Des petits immeubles de cette période, avec colonnes communes et cloisons mitoyennes.' },
      { i: 'Familles monoparentales', v: '924, soit 14,2 % des ménages', x: 'Elles étaient 626 en 2012. La préparation y repose sur deux bras : nos consignes restent courtes.' },
      { i: 'Logements vacants', v: '453, contre 329 en 2017', x: 'Un appartement fermé garde ce qu’il contient, y compris un insecte capable de patienter plusieurs mois.' },
    ],
    note: 'Données publiques de l’Insee issues du recensement 2023 ; les comparaisons portent sur 2012 et 2017. Elles éclairent la façon de se loger à Domont. Elles ne disent pas combien de chambres sont touchées, et nous n’en tirons aucune estimation.',
  },
  logements: {
    titre: 'Haut Domont, Bas Domont : quel traitement contre les punaises de lit chez vous ?',
    intro: 'La ville vit sur deux niveaux et plusieurs époques. À chacune ses fentes, ses voisins et sa préparation. Le tableau se lit de gauche à droite : le décor, l’endroit suspect, l’outil, puis ce que vous pouvez faire dès ce soir.',
    lignes: [
      { l: 'Maison du vieux village', risque: 'Plancher, escalier, poutre au-dessus du lit', methode: '**Vapeur sèche** le long des lames, froid sur la literie', preparer: 'Protéger la vaisselle rangée dans la chambre, dégager les plinthes' },
      { l: 'T3 des années 1960', risque: 'Mur commun, passage de tuyaux, dessous de sommier', methode: 'Protocole **mixte**, contrôle du logement jumeau', preparer: 'Demander au bailleur le nom d’un interlocuteur' },
      { l: 'Pavillon d’un « nouveau village »', risque: 'Trois chambres, lit gigogne, canapé du séjour', methode: 'Inspection générale, puis **neige carbonique** là où il y a des traces', preparer: 'Sortir les jeux rangés sous les lits, dans des caisses' },
      { l: 'Maison en lisière du Haut Domont', risque: 'Chambre d’amis en sous-pente, couvertures stockées', methode: 'Vapeur sur les bois, froid sur les textiles épais', preparer: 'Descendre l’escabeau, laisser les couvertures en place' },
      { l: 'Deux-pièces près de la gare', risque: 'Convertible, sac de voyage, tête de lit', methode: '**Cryogénie** du salon et de la chambre', preparer: 'Garder les bagages fermés dans une seule pièce' },
      { l: 'Studio en location', risque: 'Lit unique, cuisine ouverte, penderie', methode: 'Pièce traitée d’un seul tenant, plinthes comprises', preparer: 'Mettre la vaisselle à l’abri, laver les draps à 60 °C' },
    ],
    fin: 'Un studio ou un T1 se traite **dès 290 € TTC**, avec les deux passages compris. Pour les autres lignes, quelques photos suffisent à préparer un devis gratuit. La page [prix du traitement des punaises de lit](/tarifs/punaises-de-lit) détaille ce qui entre dans le calcul.',
  },
  guide: {
    titre: 'Punaises de lit à Domont : le guide pratique, du hall d’immeuble à la lisière de la forêt',
    intro: 'Un traitement des punaises de lit se passe mieux quand on en connaît les règles du jeu. Voici ce que chaque Domontois gagnerait à savoir avant de décrocher son téléphone.',
    blocs: [
      {
        t: 'Les vingt-quatre premières heures : faire moins, mais dans l’ordre',
        paras: [
          'Il y a un avant et un après la première punaise. Juste après, on voudrait tout faire à la fois. Commencez par rien : asseyez-vous et prenez une photo. L’insecte, la tache, le lit entier. Ces trois images valent mieux que dix gestes. Enfermez ensuite la bête dans un bocal ou sous du ruban adhésif. Vous avez votre preuve, elle ne s’enfuira plus. Si vous n’avez trouvé qu’une tache, photographiez-la avant de la frotter : une marque effacée ne renseigne plus personne. Nos photos de [taches noires](/blog/taches-noires-draps-punaises-de-lit) permettent une première comparaison.',
          'Deuxième temps, l’exploration. Défaites le lit au-dessus d’un drap clair, sans secouer. Regardez les coutures du matelas, puis les lattes, puis la tête de lit. Arrêtez-vous dès que vous avez trouvé une zone active, inutile de tout retourner. Mettez les draps dans un sac fermé et lavez-les à 60 °C. Refaites le lit au même endroit, et couchez-vous dedans, même sans enthousiasme.',
          'Troisième temps, l’information. Un message à la famille, un autre au propriétaire si vous louez, un troisième à nous. Donnez la surface, l’étage, le nombre de couchages et la date des premiers boutons. Voilà, la journée est finie. Ce que vous n’avez pas fait compte autant : pas de bombe, pas de matelas dans l’escalier, pas de nuit chez votre sœur. Le **traitement des punaises de lit** part ainsi d’une situation propre.',
        ],
      },
      {
        t: 'Que fait une punaise entre minuit et l’aube ?',
        paras: [
          'Le jour, elle ne bouge presque pas. Elle attend dans une fente, au contact du bois ou du tissu, à courte distance du lit. La nuit venue, elle sort et rejoint le dormeur. Son repas terminé, elle retourne à l’abri et digère, en laissant derrière elle ces points noirs que l’on retrouve au matin. Voilà pourquoi les traces dessinent un trajet entre la cachette et l’oreiller.',
          'La femelle, elle, pond : de 200 à 500 œufs au cours de sa vie, d’un millimètre chacun. Il leur faut 7 à 15 jours pour éclore. La larve traverse cinq stades avant de devenir adulte, en un mois environ quand la chambre affiche entre 21 et 27 °C. Une seule arrivante fécondée peut donc suffire à peupler un sommier avant la fin d’une saison, ce qui donne tout son prix à un appel passé la première semaine plutôt que la sixième.',
          'Ces habitudes dictent notre travail. On cherche près du lit parce que l’insecte n’a aucune raison de s’éloigner, et l’on revient après 10 à 15 jours parce que les œufs de la première visite ont eu le temps de s’ouvrir. Elles expliquent aussi vos nuits calmes : un adulte peut patienter plusieurs mois sans piquer. Pour les stades en images, voyez le [cycle de vie détaillé](/blog/cycle-de-vie-punaise-de-lit).',
        ],
      },
      {
        t: 'Du Bas au Haut Domont : déménager par petits voyages',
        paras: [
          'Quand on change de quartier sans changer de ville, on se passe de camion. Dix allers-retours en voiture, un beau-frère, des sacs de sport en guise de cartons. Ce déménagement au compte-gouttes a un défaut : pendant deux semaines, les deux logements se mélangent. Un oreiller part, un tapis revient, et l’on ne sait plus où une éventuelle punaise a commencé son séjour.',
          'Fixez une frontière. Les textiles voyagent en une seule fois, lavés à 60 °C et enfermés avant de quitter la chambre. Le lit part le dernier, démonté et regardé vis par vis. Rien ne revient en arrière, pas même un coussin. Dans le nouveau logement, faites le tour des plinthes et des placards pendant qu’ils sont vides : vous n’aurez plus jamais une vue aussi dégagée. Donnez à chaque voyage un numéro écrit sur les sacs ; en cas de doute, vous saurez dans quel ordre les pièces ont été remplies.',
          'La voiture sert de sas à tout le monde. Après le dernier trajet, videz le coffre, sortez les couvertures de protection et passez une lampe le long des coutures de la banquette. Si votre ancien logement était infesté, attendez la fin des deux passages avant de charger la literie. L’article sur les [punaises de lit et la voiture](/blog/punaises-de-lit-voiture) indique où porter le regard.',
        ],
      },
      {
        t: 'Bourse aux vêtements, vide-dressing, sac de la cousine : l’élégance sans la surprise',
        paras: [
          'Une commune avec 3 350 enfants de moins de 15 ans fait forcément circuler des manteaux et des combinaisons de ski. Acheter d’occasion est une bonne idée, et l’insecte ne vit pas dans un pull que l’on porte. Il peut en revanche s’être glissé dans un sac resté des semaines au pied d’un lit. C’est donc l’emballage et le stockage qui comptent, plus que le vêtement.',
          'Sur place, regardez les coutures épaisses, les capuches, les poches et le fond du sac. Refusez poliment un lot livré dans un carton taché. Une question suffit au stand ou par message : « Où étaient rangées ces affaires ? » Un placard d’entrée rassure davantage qu’un dessous de lit. À la maison, videz tout dans la salle de bains, jetez l’emballage dehors, et lancez une machine à 60 °C quand la matière le supporte. Pour une doudoune ou un lainage, le congélateur à −20 °C pendant 72 heures au moins prend le relais.',
          'Si vous vendez ou donnez, soyez exigeant avec vos propres sacs. Un vêtement propre, plié sur une table et non sur le lit, emballé dans un sachet neuf, inspire confiance et protège l’acheteur. Et si votre logement est en cours de traitement, patientez. Trois semaines de retard sur une annonce valent mieux qu’une punaise dans la chambre d’un inconnu.',
        ],
      },
      {
        t: 'Dans un « nouveau village » : quand les pavillons partagent plus que la rue',
        paras: [
          'Les ensembles des années 1980 et 1990 ont été pensés pour que l’on se connaisse. On s’y prête une tondeuse, une table pliante, un lit de camp pour les cousins. Ce voisinage chaleureux est précieux en cas d’infestation, à condition de s’en servir dans le bon sens. Le lit de camp mérite une inspection à chaque passage de main ; la tondeuse, on s’en doute, n’a besoin de rien.',
          'Si un foyer est touché, une conversation dans l’allée suffit à alerter ceux qui ont échangé des textiles. Parlez d’objets plutôt que de personnes : « le matelas bleu a peut-être un problème » passe mieux que « les enfants des voisins en ont ramené ». Le propriétaire du matelas cherche alors chez lui, et l’on remonte la piste sans fâcher personne. Tant que la question n’est pas réglée, le lit de camp, les duvets et les coussins de terrasse restent chacun dans leur maison.',
          'Chaque pavillon a ensuite son propre devis, puisque chaque maison a ses pièces touchées et ses horaires. Quand deux voisins immédiats sont concernés, dites-le-nous d’emblée : les visites peuvent être rapprochées. Une petite copropriété de maisons a parfois des locaux communs, comme un abri ou une salle ; le syndic doit être informé si des couchages ou des meubles rembourrés y sont entreposés.',
        ],
      },
      {
        t: 'Locataire depuis peu : votre premier courrier au propriétaire',
        paras: [
          'Les ménages locataires sont passés de 1 782 à 2 404 en onze ans. Pour un nouvel arrivant, écrire à son propriétaire au sujet d’un insecte n’a rien d’agréable. On craint d’être accusé, on repousse. Or le temps joue contre les deux parties. La loi du 6 juillet 1989, dans son article 6, demande au bailleur de fournir un logement exempt de nuisibles : vous signalez, il fait agir.',
          'Votre message peut tenir en cinq lignes. Exemple type : « Le 3 mars, j’ai trouvé des insectes ressemblant à des punaises de lit dans la chambre. Photos jointes. Pouvez-vous me confirmer que vous prenez en charge l’intervention et me proposer une date ? » Restez neutre sur l’origine, joignez les images, gardez une copie. La page [qui paie en location](/blog/nuisibles-location-copropriete-qui-paie) reprend les étapes suivantes. Une société de désinsectisation peut établir le devis directement à son nom.',
          'En l’absence de réponse, relancez par écrit puis appelez le 0806 706 806, service public d’information sur le sujet. Pendant ce temps, préparez l’appartement : literie lavée, abords du lit dégagés, voisins prévenus. La visite pourra ainsi avoir lieu dès l’accord obtenu, sans une semaine de plus à attendre que chacun soit prêt. L’attestation que nous remettons ensuite vaut pour vous comme pour lui.',
        ],
      },
      {
        t: 'Retrouver sa chambre : le mois qui suit la seconde visite',
        paras: [
          'Le technicien est reparti, l’attestation est sur le buffet, et pourtant vous dormez les yeux ouverts. C’est humain. Donnez-vous un cadre. La première semaine, regardez le drap chaque matin, puis refermez le lit et passez à autre chose. À partir de la deuxième, une vérification tous les trois jours suffit. À la fin du mois, revenez au rythme des lessives.',
          'Rouvrez les sacs de linge propre un par un, en commençant par celui de la personne la plus fatiguée. Rangez la chambre avec un peu moins qu’avant : un chevet, une lampe, un livre. Laissez les boîtes sous le lit au placard, le sommier restera visible, et la prochaine inspection commencera sans rien déplacer. Une housse claire autour du matelas aide aussi, car elle rend la moindre marque évidente. Notre article [combien de temps pour s’en débarrasser](/blog/punaises-de-lit-combien-de-temps-pour-s-en-debarrasser) donne des repères semaine par semaine.',
          'Un bouton sans autre trace ne doit pas rouvrir le dossier à lui seul. Cherchez le point noir, la mue, l’insecte. Si vous trouvez l’un des trois dans une pièce traitée, appelez-nous : la garantie d’un an est faite pour cela. Vous saurez aussi mieux qu’avant distinguer un vrai signal d’un souvenir, grâce à notre page sur le [retour des punaises après traitement](/blog/punaises-de-lit-reviennent-apres-traitement).',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit à Domont : le calendrier type d’un trois-pièces en location',
    intro: 'Imaginons une mère et son fils au deuxième étage d’un petit immeuble du Bas Domont. Elle loue, l’insecte vient d’être trouvé dans la chambre du garçon.',
    etapes: [
      { t: 'Mardi, 7 h', x: 'Un point noir, puis un insecte sous la housse. Elle prend la photo avant l’école et l’envoie sur WhatsApp au 07 68 07 72 19.' },
      { t: 'Mardi soir', x: 'Nous confirmons la punaise de lit. Elle écrit au propriétaire, joint nos indications et demande que le devis soit établi à son nom. Elle garde une copie du message et l’heure d’envoi.' },
      { t: 'Accord et préparation', x: 'Le bailleur valide le montant, annoncé à l’avance. Elle lave les literies, libère le dessous du lit et prévient la voisine de palier. Son fils range ses trésors dans une caisse fermée, qui restera dans sa chambre.' },
      { t: 'Intervention', x: 'Le samedi, sans supplément, le technicien inspecte les trois pièces et la plinthe commune. Il traite la chambre du fils et les foyers trouvés dans le canapé.' },
      { t: 'Deuxième passage', x: 'Dix à quinze jours après, comme écrit au devis. Le garçon montre fièrement le carnet où il a coché ses nuits sans piqûre.' },
      { t: 'Clôture et garantie', x: 'Une attestation pour la locataire, une copie pour le bailleur. La garantie s’étend sur douze mois ; le carnet, lui, continue jusqu’aux vacances.' },
    ],
  },
  choisir: {
    titre: 'Six bonnes raisons de dire oui, ou non, à une entreprise contre les punaises de lit à Domont',
    intro: 'Un devis se lit comme un contrat de location : lentement, jusqu’au bas de la page. Voici où poser le doigt. Un traitement des punaises de lit bien décrit se comprend sans dictionnaire.',
    criteres: [
      { t: 'La ligne du prix', x: 'Un total, une surface, des pièces nommées. Elle doit être remplie avant le déplacement et ne pas bouger à la vue de votre salon.' },
      { t: 'La ligne du calendrier', x: 'Deux passages espacés de 10 à 15 jours. Chez nous, ils vont ensemble et ne se facturent pas séparément. Si l’intervalle manque sur le papier, faites-le ajouter avant de signer.' },
      { t: 'La ligne de la méthode', x: 'Froid, vapeur, insecticide ou combinaison : le choix doit être motivé par le logement. « Traitement complet » ne veut rien dire. Demandez ce qui sera appliqué sur le matelas, et ce qui restera au pied des murs.' },
      { t: 'La ligne du technicien', x: 'Son Certibiocide doit exister et pouvoir être lu. Un exterminateur qui travaille dans les règles s’attend à la question.' },
      { t: 'La ligne de la garantie', x: 'Durée, pièces, conditions de préparation. Nous garantissons un an les pièces traitées, si les consignes ont été suivies.' },
      { t: 'La ligne qui n’existe pas', x: 'Majoration du soir, du dimanche, du jour férié : cherchez-la bien. Sur nos devis, vous ne la trouverez pas, même en cas d’urgence.' },
    ],
  },
  faq: [
    { q: 'La forêt de Montmorency toute proche augmente-t-elle le risque ?', a: 'Non, la punaise de lit est un insecte des logements et ne vit pas en forêt. Les bois abritent d’autres espèces, parfois ressemblantes, qui entrent par accident dans une maison. Une photo nous suffit en général pour vous orienter. Inspectez malgré tout votre lit si vous avez aussi des piqûres au réveil.' },
    { q: 'Je suis au rez-de-chaussée : suis-je moins exposé ?', a: 'Non, l’étage ne protège ni n’expose à lui seul. Un appartement au niveau de la rue partage lui aussi des tuyaux et des murs avec ses voisins. Les bagages, les meubles d’occasion et les couchages prêtés comptent davantage. Surveillez la literie de la même façon, en commençant par la chambre la plus occupée.' },
    { q: 'Combien de photos faut-il envoyer pour un devis ?', a: 'Trois suffisent pour commencer : l’insecte ou la tache de près, le lit en entier et une vue de la pièce. Ajoutez la surface, le nombre de chambres, l’étage et la date des premières piqûres. Si un détail manque, nous vous le demandons. Le devis est gratuit et le prix est donné avant la visite.' },
    { q: 'Puis-je continuer à vendre des vêtements d’occasion ?', a: 'Mieux vaut suspendre vos envois jusqu’à la fin du traitement et d’une période d’observation. Les vêtements stockés dans la chambre touchée doivent être lavés à 60 °C ou passés au congélateur selon l’étiquette, puis placés en sacs fermés. Reprenez ensuite vos ventes en les rangeant hors de la chambre.' },
    { q: 'Mon propriétaire veut envoyer sa propre entreprise : dois-je accepter ?', a: 'C’est à lui d’organiser l’intervention, et vous devez pouvoir préparer le logement. Demandez la date, les consignes et la méthode prévue. Vérifiez que deux passages sont programmés et qu’une attestation sera remise. Signalez par écrit la présence d’un bébé, d’une grossesse ou d’un animal. En cas de désaccord, le 0806 706 806 vous informe.' },
    { q: 'Doit-on garder les fenêtres ouvertes pour chasser les punaises ?', a: 'Non, un courant d’air ne les fait pas partir. Elles restent dans leurs fentes et attendent la nuit suivante. Aérez votre chambre pour votre confort, comme d’habitude, et consacrez votre énergie au linge à 60 °C et à l’inspection du lit. Le traitement vise les cachettes, là où l’air ne circule pas.' },
  ],
}
export default plus
