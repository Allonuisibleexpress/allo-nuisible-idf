import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94076',
  signes: {
    titre: 'Villejuif, chambre par chambre : six photos pour démasquer les punaises de lit',
    intro: 'Le bon moment, c’est maintenant, lit défait et volets ouverts. Commencez par l’oreiller, finissez par la porte. Et gardez une boîte d’allumettes vide sous la main, pour y mettre un éventuel suspect.',
    items: [
      'Un insecte de 5 à 7 mm, large et mince comme une écaille. Dans un logement d’**après-guerre**, éclairez l’espace entre le radiateur et l’allège, surtout si le lit est poussé sous la fenêtre.',
      'De la taille d’une tête d’épingle à celle d’un grain de blé. Sur un matelas à rayures, suivez chaque raie du bout du doigt : ce qui avance n’est pas un motif.',
      'Ils brillent un peu sous la lampe. Dans une **résidence étudiante**, retournez la planche du bureau intégré et le caisson du lit, deux surfaces brutes que personne ne nettoie.',
      'Du sang digéré, donc brun très foncé, jamais rouge vif. Un trait rouge sur le drap vient plutôt d’un insecte écrasé ou d’un bouton gratté pendant la nuit.',
      'Elles arrivent par séries et sans douleur sur le moment. Un groupe d’amis touché au même retour de week-end pointe vers le lieu de séjour.',
      'Une colonie se trahit par son désordre : peaux sèches, poussière noire, œufs vides, insectes gorgés. Refermez le meuble, **scotchez un mot dessus** pour que personne ne le déplace.',
    ],
  },
  chiffres: {
    titre: 'Punaises de lit et logement à Villejuif : dix données locales, et le conseil qui va avec chacune',
    intro: 'La ville se remplit : plus de studios, plus de jeunes, plus de logements occupés une partie de l’année. Pour un insecte qui voyage dans les bagages, ces mouvements comptent plus que la taille des immeubles.',
    lignes: [
      { i: 'Habitants de 15 à 24 ans', v: '9 580, contre 7 555 en 2017', x: 'Premier logement, stages, échanges d’appartement : une tranche d’âge qui change de lit plusieurs fois par an.' },
      { i: 'Logements d’une pièce', v: '3 477, contre 2 294 en 2017', x: 'Le nombre de studios occupés a fortement grandi. Le tarif d’entrée les concerne directement.' },
      { i: 'Résidences secondaires et logements occasionnels', v: '1 185, contre 394 en 2012', x: 'Trois fois plus en onze ans. Le lit y reste vide des semaines, puis reçoit une valise : ouvrez-la ailleurs.' },
      { i: 'Résidences de tourisme', v: '2 adresses, 636 lits', x: 'On y dort pour un stage, un soin, une mission. Demandez à voir le dessous du matelas dès la remise du badge.' },
      { i: 'Hôtels', v: '4 établissements, 381 chambres', x: 'Trois sont classés trois étoiles. Le classement parle de confort, pas d’insectes : la lampe reste utile partout.' },
      { i: 'Logements bâtis de 1946 à 1970', v: '9 299, soit 35,9 %', x: 'Plus d’un sur trois. Allèges creuses, placards maçonnés, loggias : des recoins constants d’un étage à l’autre.' },
      { i: 'Ménages installés depuis moins de deux ans', v: '3 355, soit 12,7 %', x: 'Un ménage sur huit environ vient de poser ses cartons. Le contrôle d’arrivée évite de discuter plus tard de l’origine.' },
      { i: 'Ménages de plusieurs personnes sans famille', v: '1 387, soit 5,3 %', x: 'Des colocataires, en clair. Un accord écrit sur la conduite à tenir vaut mieux qu’une réunion de crise.' },
      { i: 'Logements vacants', v: '2 003, contre 1 100 en 2012', x: 'Un appartement clos entre deux locataires n’est pas neutre : visitez-le lampe à la main avant de signer.' },
      { i: 'Propriétaires installés', v: '18,3 ans en moyenne', x: 'Côté pavillons surtout, les habitudes sont anciennes. Déplacez une fois l’an le lit que personne n’a bougé.' },
    ],
    note: 'Valeurs de l’Insee : recensement de 2023, avec 2012 ou 2017 en regard, et hébergement touristique au 1er janvier 2026. Elles racontent des arrivées et des départs, elles ne recensent aucun insecte. Pour la part de foyers touchés en France, voyez le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Étudiant, famille ou soignant à Villejuif : quel traitement des punaises de lit choisir ?',
    intro: 'Le plateau et les coteaux n’ont pas été construits à la même époque, et l’on n’y vit pas de la même manière. Voici six logements familiers et la réponse que nous leur donnons.',
    lignes: [
      { l: 'Studio de résidence étudiante', risque: 'Caisson de lit, bureau intégré, rideau', methode: '**Cryogénie** sur la literie, vapeur dans les angles du mobilier fixe', preparer: 'Demander l’accès au gestionnaire et vider le caisson' },
      { l: 'Quatre-pièces des Lozaits', risque: 'Allège sous fenêtre, placard maçonné, loggia', methode: 'Protocole **mixte**, avec les cloisons communes', preparer: 'Libérer la loggia et l’avant des radiateurs' },
      { l: 'Colocation près de Louis-Aragon', risque: 'Trois ou quatre lits, salon commun, sacs', methode: 'Toutes les chambres dans la même séance', preparer: 'Fixer une date où chacun peut ouvrir sa porte' },
      { l: 'Chambre en résidence de tourisme', risque: 'Tête de lit fixe, banquette, porte-bagages', methode: 'Froid, sans humidité ni résidu sur les tissus', preparer: 'Garder la chambre fermée et changer de linge' },
      { l: 'Pavillon du Bas-Villejuif', risque: 'Chambre sur garage, vieux lit de coin, couloir', methode: 'Recherche étage par étage, vapeur sur les bois', preparer: 'Lister les lits et les dates de piqûre' },
      { l: 'Deux-pièces d’un soignant de nuit', risque: 'Lit occupé le jour, fauteuil, sac de service', methode: 'Froid et vapeur, à une heure compatible avec le repos', preparer: 'Laisser le sac et les chaussures dans l’entrée' },
    ],
    fin: 'Pour les studios et les T1, comptez dès 290 € TTC avec deux passages compris. À partir du T2, le devis est gratuit et se fait sur photos, sans visite préalable. Le mode de calcul est présenté sur la page [prix punaises de lit](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Villejuif, ville d’allées et venues : sept réflexes contre les punaises de lit, sans se compliquer la vie',
    intro: 'Un stage à l’autre bout du pays, un casier partagé, un échange d’appartement, une rumeur dans le groupe de l’immeuble. Ce guide s’adresse à ceux qui bougent, et à ceux qui vivent avec eux.',
    blocs: [
      {
        t: 'Alternance et stages : une semaine ici, trois semaines là-bas',
        paras: [
          'Votre vie tient dans un sac de quarante litres. Une chambre près du campus, une autre près de l’entreprise, et entre les deux un train ou un covoiturage. Deux lits fixes seraient faciles à suivre ; les vôtres changent à chaque période. Le seul élément stable, c’est **le sac**, et c’est donc lui qu’il faut surveiller.',
          'Prenez-le de préférence en toile lisse, sans rembourrage au dos. À chaque arrivée, il va sur une chaise ou dans la salle d’eau, pas au pied du lit. Emportez vos deux jeux de draps, clairs et marqués. En rentrant à Villejuif, videz tout d’un geste dans la machine, puis retournez le sac et regardez le fond des poches. Cinq minutes montre en main. Accrochez-le ensuite à la porte, ouvert et vide, jusqu’au prochain départ.',
          'Vous découvrez une trace dans votre chambre de stage ? Prévenez le logeur par écrit et ne ramenez que l’indispensable, enfermé. Le reste attendra. Prévenez aussi les personnes de votre second logement, même si rien ne s’y voit, et contrôlez-y votre lit pendant un mois. Les textiles qui ne passent pas à 60 °C peuvent être gardés dans un sac hermétique, comme l’explique notre guide des [vêtements](/blog/traiter-vetements-punaises-de-lit).',
        ],
      },
      {
        t: 'Échange d’appartement, sous-location : à qui est le lit cet été ?',
        paras: [
          'Vous partez deux mois, quelqu’un reprend le studio, un autre vous prête le sien. L’arrangement est pratique, à condition que la chaîne soit connue. Vérifiez d’abord que votre bail et votre bailleur l’autorisent, puis faites ce que feraient deux agences : **un état des lieux de la literie**, avec des photos datées envoyées aux deux parties.',
          'Le document tient en quatre images. Le matelas des deux côtés, le sommier, la tête de lit. Chacun les reçoit le jour de la remise des clés et les compare à la fin du séjour. Laissez une housse intégrale sur le lit et un drap propre dans le placard. Le remplaçant apporte sa couette, il repart avec : les échanges de couvertures brouillent toute enquête. Notez aussi les nuits où un ami a dormi sur le canapé.',
          'Si l’occupant vous signale des boutons en plein mois de juillet, ne lui demandez pas de « tenir jusqu’à la rentrée ». Prévenez votre propriétaire, demandez-lui de faire intervenir une entreprise, et transmettez les coordonnées de la personne sur place. Un traitement des punaises de lit peut se dérouler en votre absence, du moment qu’une personne ouvre deux fois à dix ou quinze jours d’écart.',
        ],
      },
      {
        t: 'Le casier du vestiaire : entre la blouse et le retour à la maison',
        paras: [
          'Trois grands hôpitaux, des écoles, des équipes qui se relaient. Dans un vestiaire, les casiers se touchent, les sacs attendent au sol, les blousons s’empilent un soir de pluie. Ce n’est pas un lieu où l’insecte s’installe, faute de dormeur. C’est un **carrefour**, où il peut changer de sac comme on change de quai.',
          'Laissez au travail ce qui appartient au travail. Chaussures, gilet, lampe et trousse restent dans le casier ; la tenue suit le circuit de l’établissement quand il existe, ou rentre dans un sac noué. Essuyez l’étagère du haut une fois par mois et regardez les charnières. Si le casier d’à côté pose question, parlez-en au cadre, avec un fait et une date.',
          'À la maison, évitez de déposer votre sac sur le lit où vous allez dormir à huit heures du matin. L’insecte s’adapte à l’horaire du dormeur : votre sommeil de jour lui convient très bien, volets fermés. Un crochet dans l’entrée règle la question. Et si vous êtes la personne piquée, prévenez votre service sans gêne ; notre page [punaises au travail](/blog/punaises-de-lit-au-travail) donne des formules simples.',
        ],
      },
      {
        t: 'Rumeur dans la messagerie de l’immeuble : rester utile, rester juste',
        paras: [
          'Un message tard le soir : « il paraît qu’il y a des punaises au troisième ». En dix minutes, vingt réponses, deux accusations, une photo de cloporte. Ces groupes sont formidables pour avertir et redoutables pour juger. Celui qui est touché lit tout, et **la prochaine fois il ne dira rien**. L’immeuble entier y perd.',
          'Proposez un autre ton. Une phrase neutre : « Un logement signale un doute, chacun peut vérifier son matelas ce week-end et prévenir le bailleur ou le syndic si besoin. » Ajoutez la photo d’une véritable punaise adulte, la taille, de 5 à 7 mm, et le nom des lieux à regarder. Pas d’étage, pas de prénom, pas de théorie sur l’origine.',
          'Demandez ensuite à une seule personne, gardien, référent ou conseil syndical, de recueillir les réponses en privé. Elle notera les appartements concernés et transmettra la liste au gestionnaire. C’est cette liste, et non le fil de discussion, qui permet d’organiser les visites. Quand tout est réglé, écrivez-le aussi : une bonne nouvelle apaise plus vite qu’un silence.',
        ],
      },
      {
        t: 'L’appartement d’après-guerre : sous la fenêtre, derrière la porte, sur la loggia',
        paras: [
          'De 1946 à 1970, on a bâti ici plus d’un tiers du parc actuel. Les plans se ressemblent, ce qui a un mérite : une fois les bons endroits connus, on les retrouve à chaque étage. Le premier est l’**allège**, ce muret sous la fenêtre où passe le chauffage. Le lit vient s’y coller parce que la pièce est étroite.',
          'Le deuxième est le placard maçonné, dont l’étagère du bas repose sur des tasseaux de bois brut. Le troisième, la loggia transformée en débarras, avec un matelas d’appoint debout contre le mur. Ajoutez l’encadrement de la porte, quand la baguette bâille. Une lampe, un cure-dent, et vous avez fait le tour en un quart d’heure.',
          'Quelques travaux modestes complètent un traitement des punaises de lit : resserrer un tasseau, combler le tour d’un tuyau, remplacer un tapis collé par un sol lisse. Faites-les après les deux passages et avec l’accord du bailleur, jamais au milieu. Lors de la visite, signalez ce qui a été ajouté depuis la construction, faux plafond, cloison, estrade : nous ne pouvons pas deviner ce qu’il y a derrière. Un plan griffonné au dos d’une enveloppe convient parfaitement.',
        ],
      },
      {
        t: 'Bien aspirer, un petit métier : utile, mais pas suffisant',
        paras: [
          'L’aspirateur est le seul appareil que tout le monde possède déjà. Il retire des insectes visibles, des mues, de la poussière, et il rend le contrôle suivant plus lisible. Il laisse les œufs, collés à leur support, et ce qui se trouve à trois centimètres de profondeur. Voyez-le comme **un allié d’attente**, pas comme un traitement des punaises de lit.',
          'Montez l’embout le plus fin et travaillez lentement, un centimètre après l’autre, le long des coutures, des lattes et des plinthes. Ne passez pas la brosse rotative : elle projette. À la fin, sortez le sac dans la salle de bains, nouez-le dans un sachet, descendez-le aussitôt au conteneur extérieur. Un modèle sans sac se vide de la même façon, puis son bac se lave à l’eau chaude.',
          'Terminez en nettoyant l’embout et le flexible, faute de quoi votre appareil deviendrait un moyen de transport. Ne le prêtez pas durant cette période. Et avant de tout aspirer, prenez vos photos : un lit trop bien nettoyé la veille de notre venue nous prive d’indices. Arrêtez simplement deux ou trois jours plus tôt. Pour les autres gestes, consultez [la préparation du logement](/blog/preparer-logement-traitement-punaises-de-lit).',
        ],
      },
      {
        t: 'Près d’un proche hospitalisé : une chambre louée au jour le jour',
        paras: [
          'On vient de loin pour accompagner quelqu’un, on réserve pour trois nuits, on reste trois semaines. La tête est ailleurs, et c’est bien normal. Donnez-vous une seule consigne le premier soir : poser le bagage **dans la baignoire**, soulever un coin du matelas, regarder la tête de lit. Ensuite, n’y pensez plus. Cela suffit à écarter l’essentiel du risque.',
          'Évitez d’apporter à l’hôpital l’oreiller ou le plaid de la chambre louée, et inversement. Un petit sac réservé aux visites, avec un livre et un gilet lavable, fait très bien l’affaire. Si l’on vous signale une punaise dans le lieu où vous dormez, dites-le à l’équipe soignante avant la visite suivante : elle vous indiquera comment procéder.',
          'Au moment de rentrer chez vous, le linge part en machine et la valise attend dehors le lendemain. Vous êtes épuisé et vous ne voulez pas gérer cela ? Appelez-nous, envoyez une photo, laissez-nous faire le tri entre une vraie alerte et une fausse. La [conduite à tenir à l’hôtel](/blog/punaises-de-lit-hotel-que-faire) résume le reste en quelques points.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Quatre colocataires, des punaises de lit et un canapé à Villejuif : l’intervention heure après heure, puis mois après mois',
    intro: 'Situation type : un grand appartement partagé, quatre chambres, quatre emplois du temps. L’un revient d’un stage avec des marques aux chevilles.',
    etapes: [
      { t: 'Lundi, l’alerte', x: 'Une photo circule, chacun regarde son matelas et répond par oui ou par non. Nous confirmons l’insecte dans la conversation.' },
      { t: 'Mardi, le chiffrage', x: 'Le devis gratuit est adressé au bailleur, avec la liste des chambres. Il couvre l’appartement entier et les deux visites.' },
      { t: 'Le week-end, le rangement', x: 'Deux personnes au linge, deux au salon. Chaque sac porte un prénom. Personne ne part dormir chez des amis.' },
      { t: 'Le jour J, le traitement', x: 'Quatre portes ouvertes à la même heure. Lits et canapé au froid, mobilier fixe à la vapeur, insecticide dans deux allèges.' },
      { t: 'Le retour, noté sur le calendrier', x: 'La seconde visite, dix à quinze jours après la première, revoit les quatre chambres, y compris celles qui n’avaient rien.' },
      { t: 'L’année universitaire', x: 'L’attestation est transmise au bailleur, une copie reste sur le réfrigérateur. La garantie couvre un an les pièces traitées.' },
    ],
  },
  choisir: {
    titre: 'Quelle entreprise contacter à Villejuif pour des punaises de lit ? Six filtres rapides avant de réserver',
    intro: 'Vous comparez trois onglets ouverts sur votre téléphone. Voici ce qui permet d’en fermer deux, quelle que soit la société de désinsectisation affichée.',
    criteres: [
      { t: 'Filtre 1, le prix visible', x: 'Un premier prix doit être écrit quelque part. Chez nous, **290 € TTC** pour un studio ou un T1, dimanche et soirée au même niveau.' },
      { t: 'Filtre 2, la réponse aux photos', x: 'Envoyez une image nette. On doit vous dire ce que c’est, même quand ce n’est pas une punaise et qu’il n’y a rien à vendre.' },
      { t: 'Filtre 3, le certificat', x: 'Certibiocide au nom du technicien. Un exterminateur habitué aux locataires le présente sans attendre la question.' },
      { t: 'Filtre 4, la méthode sans détour', x: 'Froid sur la literie, vapeur dans les fentes, insecticide seulement si nécessaire : on vous explique l’ordre et la raison.' },
      { t: 'Filtre 5, le second rendez-vous', x: 'Deux passages compris, à dix ou quinze jours l’un de l’autre. Un forfait à visite unique oublie les œufs.' },
      { t: 'Filtre 6, le papier utile', x: 'Attestation acceptée par un bailleur, garantie d’un an, compte rendu lisible. Demandez à voir un modèle avant de vous engager.' },
    ],
  },
  faq: [
    { q: 'Je sous-loue mon studio à Villejuif cet été : qui gère les punaises de lit ?', a: 'Le traitement relève du propriétaire du logement, à qui vous devez signaler le problème sans attendre. Assurez-vous que la sous-location a été autorisée, sinon la discussion se compliquera. Échangez des photos de la literie avec l’occupant au début et à la fin. Il suffit ensuite qu’une personne présente ouvre la porte aux deux rendez-vous.' },
    { q: 'Les punaises de lit piquent-elles les personnes qui dorment le jour ?', a: 'Oui. L’insecte s’active la nuit par habitude, mais il s’adapte à une personne immobile dans une pièce obscure. Un soignant ou un veilleur qui dort volets clos est donc exposé comme les autres. Contrôlez la literie avant de vous coucher et précisez vos horaires au téléphone, afin que la visite ne tombe pas pendant votre repos.' },
    { q: 'Peut-on aspirer des punaises de lit sans les répandre ?', a: 'Oui, avec l’embout fin et un sac noué puis jeté aussitôt au conteneur extérieur. Nettoyez ensuite le tube et ne prêtez pas l’appareil. L’aspiration réduit le nombre d’insectes visibles, elle ne retire pas les œufs collés. Elle complète un traitement professionnel et doit s’arrêter deux ou trois jours avant notre visite.' },
    { q: 'Que répondre quand un voisin parle de punaises sur le groupe de l’immeuble ?', a: 'Remerciez-le et proposez une vérification collective, sans chercher de responsable. Rappelez la taille de l’insecte et les endroits à inspecter, puis orientez les réponses vers une seule personne, en message privé. Le bailleur ou le syndic recevra une liste exploitable. Évitez de publier des noms, des étages ou la photo d’une porte.' },
    { q: 'Un casier de vestiaire peut-il contenir des punaises de lit ?', a: 'C’est rare, car personne n’y dort, mais un insecte peut y passer d’un sac à l’autre. Gardez vos affaires dans un sac fermé, essuyez l’étagère et regardez les charnières de temps en temps. En cas de découverte, signalez-la à votre responsable. Votre chambre, elle, reste l’endroit à contrôler en priorité.' },
    { q: 'En urgence, un étudiant de Villejuif peut-il obtenir un devis sans visite ?', a: 'Oui, et gratuitement. Envoyez au 07 68 07 72 19 une photo de l’insecte, une du lit et une de la pièce entière, avec la surface. Nous répondons aussi le soir et le week-end. Transmettez ensuite ce document à votre bailleur : c’est à lui de le valider lorsque vous êtes locataire.' },
  ],
}
export default plus
