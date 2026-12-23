import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '75111',
  signes: {
    titre: 'Punaises de lit à Paris 11e : que cherche-t-on dans un studio où tout se touche ?',
    intro: 'Quand le lit frôle le bureau et que le bureau frôle la penderie, chaque joint compte. Une lampe frontale laisse les deux mains libres : avancez du matelas vers les murs, sans rien déplacer.',
    items: [
      'De profil, à jeun, elle n’est guère plus épaisse qu’un ticket. Elle tient donc sous une cale de lit, dans un pas de vis, derrière l’équerre d’une **étagère posée au-dessus de l’oreiller**.',
      'Il y a cinq stades avant l’âge adulte, tous affamés. Les larves restent groupées sous le passepoil, près de la tête, parce qu’elles parcourent de moins longues distances.',
      'Une loupe aide : l’œuf mesure 1 mm et brille un peu. Dans un ancien atelier du **faubourg Saint-Antoine**, suivez les assemblages du plancher de la mezzanine, côté matelas.',
      'Ces ponctuations sont du sang digéré. Sur un mur blanc de location, elles forment parfois une petite constellation à hauteur du drap, juste au-dessus de la plinthe.',
      'On compte les boutons, on incrimine la soirée en terrasse. Changez les draps, dormez deux nuits et regardez de nouveau : de nouvelles marques orientent vers la chambre.',
      'Tout le cycle est réuni sur quelques centimètres. Dans un deux-pièces de **Sainte-Marguerite**, une telle découverte impose d’ouvrir aussi le canapé du séjour, à trois pas de là.',
    ],
  },
  chiffres: {
    titre: 'Paris 11e en neuf données : ce que l’habitat change face aux punaises de lit',
    intro: 'Ici, on vit seul ou à deux dans peu de mètres carrés, et les étages se renouvellent par morceaux. Le recensement le confirme ligne après ligne. À droite, nous traduisons chaque valeur en geste utile.',
    lignes: [
      { i: 'Deux-pièces', v: '28 989, soit 35,7 % des résidences principales', x: 'Premier format de l’arrondissement : une chambre, un séjour, et un canapé qui dépanne. Il faut donc prévoir deux zones de couchage.' },
      { i: 'Logements d’une pièce', v: '21 081, soit 26,0 %', x: 'On ne peut pas y fermer une porte entre soi et l’insecte. En échange, le chantier est court et peu de meubles sont concernés.' },
      { i: 'Cinq pièces ou plus', v: '4 782, soit 5,9 %', x: 'Rares, ces grands appartements demandent une carte des chambres : qui dort où, qui a changé de lit depuis un mois.' },
      { i: 'Personnes vivant seules', v: '47 799, soit 58,6 % des ménages', x: 'Aucun autre dormeur pour comparer les marques. Un ami qui vient éclairer le sommier rend un vrai service.' },
      { i: 'Couples sans enfant', v: '15 871, soit 19,5 %', x: 'Deux passés, deux jeux de meubles, un seul appartement : l’installation à deux est un moment de vérification.' },
      { i: 'Habitants de 25 à 39 ans', v: '44 060, soit 31,9 %', x: 'La tranche d’âge la plus présente, celle des sacs de week-end et des achats entre particuliers.' },
      { i: 'Immeubles de 1971 à 1990', v: '18 909 logements, soit 23,4 %', x: 'On oublie ces résidences derrière les cours pavées. Gaines verticales et plinthes creuses y guident l’inspection.' },
      { i: 'Résidences secondaires et occasionnels', v: '7 991 en 2023, contre 4 855 en 2012', x: 'Un lit prêté à des inconnus de passage mérite un examen après chaque séjour, pas une fois par an.' },
      { i: 'Résidences de tourisme', v: '6 établissements, 1 263 places', x: 'Cuisine, canapé et chambre dans la même unité : il y a davantage de textiles à contrôler que dans une chambre d’hôtel classique.' },
    ],
    note: 'Insee, recensement 2023 ; capacités touristiques au 1er janvier 2026. Ces données photographient des logements et des ménages, pas des insectes. L’enquête nationale sur les foyers touchés est résumée dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Paris 11e : à chaque plan d’appartement, sa stratégie contre les punaises de lit',
    intro: 'Un même insecte se poursuit autrement sous une poutre et dans une gaine en béton. Retrouvez votre plan, puis préparez seulement ce qui est indiqué : trop déplacer nuit au repérage.',
    lignes: [
      { l: 'Studio sous les toits, côté Oberkampf', risque: 'Lit d’angle, linge suspendu au-dessus, étagère basse', methode: '**Cryogénie** du lit et des tissus, vapeur au ras du sol', preparer: 'Décrocher les vêtements directement dans un sac fermé' },
      { l: 'Atelier devenu loft, faubourg Saint-Antoine', risque: 'Garde-corps, poteaux fendus, banquette fabriquée sur mesure', methode: '**Vapeur sèche** lente sur les bois, froid sur les mousses', preparer: 'Donner accès au dessous de la mezzanine' },
      { l: 'Deux-pièces d’un couple à Saint-Ambroise', risque: 'Sommier à tiroirs, canapé du séjour, panier à linge', methode: 'Les deux couchages le même jour, sans exception', preparer: 'Vider les tiroirs du lit, laver par petites quantités' },
      { l: 'Résidence construite entre 1971 et 1990, vers Nation', risque: 'Cache-tuyaux, plinthe électrique, placard intégré', methode: 'Protocole **mixte**, insecticide fin dans les passages techniques', preparer: 'Repérer la gaine et prévenir le gardien' },
      { l: 'Grand appartement partagé, Richard-Lenoir', risque: 'Chaque chambre, puis la pièce télé', methode: 'Toutes les chambres en une seule visite', preparer: 'Désigner un interlocuteur unique pour les clés' },
      { l: 'Meublé loué à la nuitée', risque: 'Coussins décoratifs, banc d’entrée, matelas d’appoint', methode: 'Neige carbonique, puis vérification avant réouverture', preparer: 'Conserver les dates d’arrivée et de départ' },
    ],
    fin: 'Le plan de votre logement sort de l’ordinaire ? Filmez-le en marchant, trente secondes suffisent, et ajoutez une photo rapprochée du lit. Le traitement des punaises de lit d’un studio ou d’un T1 commence à 290 € TTC, avec deux passages compris ; les autres configurations reçoivent un devis gratuit ([détail des tarifs](/tarifs/punaises-de-lit)).',
  },
  guide: {
    titre: 'Vivre serrés sans punaises de lit : petites leçons d’espace pour le 11e arrondissement',
    intro: 'Dans l’arrondissement, le mètre carré sert à tout. On travaille où l’on dort, on range sous le lit, on lave dehors. Sept habitudes à ajuster, sans pousser les murs.',
    blocs: [
      {
        t: 'S’installer à deux : quel lit garde-t-on ?',
        paras: [
          'Deux studios deviennent un deux-pièces. Il y a deux matelas, trois tables basses, une collection de coussins, et chacun défend les siens. La discussion porte sur le confort ; ajoutez-y une question moins romantique : **d’où vient ce meuble, et qui a dormi dessus ?** Un sommier acheté neuf il y a deux ans n’a pas la même histoire qu’un convertible passé par trois locations.',
          'Faites l’examen avant de rendre le premier studio, tant que l’un des deux logements peut encore servir de sas. Le matelas retenu se pose debout, contre un mur clair, et se lit comme une page : coutures, poignées, étiquette, aérateurs. Le sommier se retourne, toile vers vous. Un traitement des punaises de lit coûte plus cher qu’un sommier. Un doute sur un seul meuble suffit pour le laisser là-bas quelques jours de plus, le temps d’avoir un avis.',
          'Et si les deux appartements étaient suspects ? Dites-le tout de suite. Traiter l’un sans l’autre reviendrait à remplir une baignoire percée. Nous établissons un seul calendrier pour les deux adresses, puis le déménagement a lieu entre les visites ou après, selon ce que nous trouvons. Le lit abandonné ne finit pas chez un ami : on ne fait pas ce cadeau à quelqu’un que l’on aime bien.',
        ],
      },
      {
        t: 'La laverie du bout de la rue : un aller propre, un retour propre',
        paras: [
          'Pas de machine à laver, faute de place : la scène se joue alors dans une laverie, le dimanche matin, avec un grand cabas. Pendant un traitement des punaises de lit, ce cabas devient le maillon faible. Il touche le lit, l’épaule, la banquette de la laverie, puis revient avec du linge propre posé au même endroit.',
          'La parade demande deux sacs. Le premier, jetable et noué dans la chambre, contient le linge à laver ; il s’ouvre au-dessus du tambour et part à la poubelle, fermé. Le second, neuf, ne reçoit que ce qui sort du séchoir encore chaud. **Ne pliez rien sur la table commune** : vous le ferez chez vous, sur une surface essuyée. Le programme à 60 °C reste la référence, à condition que le tissu le supporte.',
          'Reste ce que l’on ne peut pas laver ainsi : une couette en plumes, un manteau de laine, des rideaux doublés. Le grand séchoir de la laverie en règle une partie, le congélateur s’occupe des petites pièces. Pour les étiquettes délicates, notre fiche [traiter ses vêtements](/blog/traiter-vetements-punaises-de-lit) classe les solutions par matière. Étalez les lessives sur deux ou trois soirs plutôt que de vider l’armoire d’un coup : ce qui n’a pas approché la chambre peut rester plié.',
        ],
      },
      {
        t: 'Le record de densité, vu depuis votre palier',
        paras: [
          'Nulle part à Paris on ne vit plus près les uns des autres. Derrière ce record, il y a des portes très proches : trois studios sur un demi-palier, une cuisine adossée à la chambre d’en face, une colonne qui monte du premier au sixième. Le voisinage n’est pas une abstraction, c’est l’épaisseur d’une brique.',
          'Les messageries d’immeuble ont remplacé l’affiche du hall. Elles vont vite, parfois trop. Une phrase maladroite, et l’on désigne un étage, une nationalité, un métier. Écrivez plutôt un message utile : la nature du problème, la date du passage, les deux endroits à éclairer chez soi, et la personne qui centralise les réponses. Précisez que l’insecte **ne signale aucun manque d’hygiène**. Les réponses arrivent mieux quand personne ne se sent visé.',
          'Triez ensuite les retours. Un appartement avec piqûres et taches passe en premier, un logement sans rien se contente d’une vérification. Les résidents absents comptent aussi, car un studio vide depuis l’été peut cacher un foyer silencieux. Ce tri fait gagner une visite et de l’argent au syndic. Le partage des frais entre lots et parties communes est expliqué dans [qui paie quoi ?](/blog/nuisibles-location-copropriete-qui-paie)',
        ],
      },
      {
        t: 'Au pays du bois : construire un lit que l’on pourra inspecter',
        paras: [
          'Le faubourg Saint-Antoine a fait vivre des ébénistes, et l’envie de meubles sur mesure y est restée. Une estrade à tiroirs, un lit suspendu, une alcôve lambrissée : voilà de beaux gains de place. Pour l’insecte, ce sont aussi des kilomètres de joints, à trente centimètres de votre épaule.',
          'Parlez-en au menuisier dès le dessin. Demandez des **panneaux démontables par vis apparentes** plutôt que collés, un fond de coffre amovible, un espace libre d’une main entre l’estrade et le mur. Un bois lisse, clair et verni se lit d’un regard ; un contreplaqué brut et sombre avale les indices. Les tasseaux cloués à l’aveugle sont à proscrire : ils créent des galeries que personne ne rouvrira.',
          'Votre estrade existe déjà et vous avez un doute ? Ne sortez pas la scie. Une lame qui vibre fait fuir les adultes dans la pièce et rend la suite plus longue. Le technicien dévisse ce qui peut l’être, passe la vapeur sèche dans les rainures et traite les mousses au froid. L’article [vapeur sèche et punaises](/blog/vapeur-seche-punaises-de-lit) décrit cette technique, qui convient bien aux assemblages anciens.',
        ],
      },
      {
        t: 'Un colocataire s’en va, un autre arrive : le jour des clés',
        paras: [
          'La chambre se libère un samedi à midi, le remplaçant sonne à quatorze heures. Entre les deux, on passe l’aspirateur, on ouvre la fenêtre, on oublie de regarder. C’est pourtant la seule heure où la pièce est nue, lit démonté, placard béant. Celui qui part n’a plus rien à cacher, celui qui arrive n’a encore rien déballé.',
          'Instituez un rituel de vingt minutes, à deux, avec une lampe. Le lattis d’abord, puis les angles du placard, la plinthe derrière la tête, les trous de punaises de bureau dans le mur (celles-là sont sans conséquence). Prenez quatre photos datées et rangez-les dans le dossier commun. Le jour où une question se pose, elles éviteront une dispute sur **qui a apporté quoi**.',
          'Si l’examen révèle quelque chose, le nouvel arrivant garde ses affaires en sacs fermés dans la cuisine, et le propriétaire est averti dans la soirée. Une colocation met en contact des gens qui ne partagent ni les mêmes voyages ni les mêmes horaires ; l’honnêteté y vaut tous les produits du commerce. Celui qui part doit être informé, lui aussi, pour surveiller son nouveau lit.',
        ],
      },
      {
        t: 'Bureau sur les genoux, ordinateur sous l’oreiller',
        paras: [
          'Dans un logement d’une pièce, la journée de travail se passe à un mètre du matelas, parfois dessus. Le fauteuil à roulettes, la sacoche, le tapis de sol et les câbles rejoignent alors le terrain de chasse de l’insecte. Il apprécie les blocs multiprises, tièdes et pleins de fentes, surtout quand ils traînent sous le lit.',
          'Rendez au couchage son territoire. Une multiprise fixée au mur, la sacoche pendue à un crochet, le chargeur sur la table : quelques vis suffisent. Le fauteuil en tissu mérite le même contrôle que le canapé, assise retournée, une fois par mois. **Ne vaporisez jamais de liquide sur un appareil électrique**, et n’enfermez pas un ordinateur au congélateur. Pour ces objets, le technicien contrôle et choisit une méthode à sec.',
          'Vous rejoignez parfois un espace de travail partagé ? Un ordinateur transporté dans une pochette lisse pose peu de questions. Un sac à dos rembourré, posé chaque soir sur la couette, en pose davantage. Si vous découvrez des punaises de lit chez vous, un mot au gestionnaire des lieux est courtois, avec la date du traitement. Il n’y a pas de honte à avoir, seulement une chaîne à interrompre. Et si vous télétravaillez depuis le lit, changez au moins la taie plus régulièrement : c’est elle qui parle la première.',
        ],
      },
      {
        t: 'Seize ans dans le même appartement social : traiter sans tout bouleverser',
        paras: [
          'Dans le parc HLM du 11e, l’Insee relève une ancienneté moyenne de 16,7 ans. Une vie entière tient dans les placards : albums, couvertures, vaisselle de mariage, valises d’un autre temps. Entendre « videz tout avant vendredi » donne envie de ne pas appeler. Nous ne le demandons pas. La chambre et le coin repos passent d’abord, le reste se décide après inspection.',
          'Commencez petit. Un sac pour les draps, un sac pour les vêtements de la semaine, le dessus du chevet dégagé. Un proche peut se charger de la lessive, la gardienne prévenir l’étage. Si une armoire est trop lourde, laissez-la : le technicien juge s’il faut la bouger. Prévenez-le d’un **problème respiratoire** ou d’un lit médicalisé avant la visite, la méthode en tiendra compte.',
          'Côté démarches, un courrier au bailleur avec la date des premiers signes et deux photos ouvre le dossier. Gardez-en une copie. Le logement doit être exempt de nuisibles, et le numéro national 0806 706 806 renseigne ceux qui n’obtiennent pas de réponse. Les étapes propres au parc social figurent dans [punaises de lit en HLM](/blog/punaises-de-lit-hlm-logement-social). Après le second passage, chaque chose retrouve sa place, et les souvenirs restent où ils étaient.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Du premier doute au dernier contrôle : les punaises de lit dans un T2 de Paris 11e',
    intro: 'Situation type : un couple au troisième étage, un deux-pièces près du boulevard Voltaire, un lit à tiroirs, un canapé et une voisine qui se gratte aussi.',
    etapes: [
      { t: 'La boîte d’allumettes', x: 'L’insecte capturé y attend sa photo. Nous l’identifions à distance et demandons un plan rapide, avec la position des couchages.' },
      { t: 'Le prix par écrit', x: 'Un T2 se chiffre sur devis, sans frais. Le couple est locataire : le document est transmis au propriétaire, qui donne son accord.' },
      { t: 'Le tri des tiroirs', x: 'Le contenu du lit part en machine, par lots. Le reste de l’appartement ne bouge pas, le canapé garde ses coussins.' },
      { t: 'La visite numéro un', x: 'Tiroirs sortis, sommier relevé, froid puis vapeur. La voisine accepte un contrôle de sa chambre dans la même matinée.' },
      { t: 'La visite numéro deux', x: 'Deux semaines plus tard au maximum, le technicien compare avec ses notes et traite ce qui vient d’éclore.' },
      { t: 'Les mois tranquilles', x: 'Un œil sur la housse chaque dimanche, l’attestation dans le dossier du bail. La garantie d’un an reste ouverte si un signe réapparaît.' },
    ],
  },
  choisir: {
    titre: 'Punaises de lit à Paris 11e : la bonne entreprise en six questions simples',
    intro: 'Notez les réponses au fur et à mesure. Celle qui hésite sur deux points n’est peut-être pas prête à venir chez vous, et cela vaut pour nous aussi.',
    criteres: [
      { t: '« Combien, tout compris ? »', x: 'La réponse doit tenir en un chiffre et deux visites. Pour une seule pièce, la nôtre est **290 € TTC** ; au-delà, un devis gratuit le précise.' },
      { t: '« Que ferez-vous de ma mezzanine ? »', x: 'Une société de désinsectisation habituée au bâti de faubourg parle de démontage, de vapeur et d’accès, pas seulement de pulvérisation.' },
      { t: '« Qui vient, et avec quel certificat ? »', x: 'Demandez le nom du technicien et son **Certibiocide**. Un exterminateur qualifié trouve la question normale.' },
      { t: '« Et mes voisins ? »', x: 'On doit vous proposer d’avertir les logements qui touchent le vôtre, avec leur accord, et de remettre un écrit au syndic.' },
      { t: '« Quand revenez-vous ? »', x: 'La date du retour se fixe dès le départ, entre dix et quinze jours. Sans elle, les œufs restants auraient le dernier mot.' },
      { t: '« Que me restera-t-il ? »', x: 'Une attestation de traitement et une garantie d’un an, avec la liste des pièces concernées. Rangez-les avec votre bail.' },
    ],
  },
  faq: [
    { q: 'Peut-on aller à la laverie quand on a des punaises de lit ?', a: 'Oui, à condition d’y aller avec un sac noué et de vider son contenu directement dans la machine. Jetez ce sac, puis rapportez le linge sec dans un sac neuf. Choisissez 60 °C quand le tissu l’accepte. Évitez d’étaler vos affaires sur les tables et les bancs, par respect pour les clients suivants.' },
    { q: 'Mon colocataire refuse le traitement : que faire dans le 11e ?', a: 'Prévenez le propriétaire par écrit, puisque c’est lui qui organise la remise en état du logement. Expliquez à votre colocataire que laisser sa chambre de côté ferait échouer celle des autres. Une visite d’inspection, sans engagement, débloque parfois la situation. Si le refus persiste, le 0806 706 806 informe sur les recours possibles.' },
    { q: 'Les punaises de lit montent-elles jusqu’à un lit en hauteur ?', a: 'Oui, elles grimpent sur le bois, le plâtre et le tissu. Une échelle ou un poteau leur suffit, et elles se laissent aussi transporter dans une couverture. La hauteur ne protège donc pas. Elle complique surtout votre inspection : éclairez le dessous du plancher de couchage et les fixations murales, pas uniquement le matelas.' },
    { q: 'Je viens de rencontrer quelqu’un qui a des punaises : comment lui rendre visite ?', a: 'Attendez la fin du traitement pour passer la nuit chez cette personne, ou invitez-la sans son sac de couchage. Si vous y allez, laissez vos affaires dans l’entrée, sur une chaise lisse. Au retour, vêtements en machine à 60 °C. Ce n’est pas une question de confiance, seulement deux semaines de prudence partagée.' },
    { q: 'Un prélèvement sur ruban adhésif permet-il d’identifier une punaise ?', a: 'Oui, si l’insecte reste entier. Appuyez doucement un morceau transparent, collez-le sur un papier blanc et photographiez-le à côté d’une règle. Forme ovale, absence d’ailes et taille de 5 à 7 mm orientent vers l’adulte. Comparez ensuite avec notre page [à quoi ressemble une punaise de lit](/blog/punaise-de-lit-a-quoi-ca-ressemble), ou envoyez-nous l’image.' },
    { q: 'Un appartement du 11e avec poutres apparentes demande-t-il un traitement en urgence ?', a: 'Le bois n’impose pas l’urgence, le nombre de piqûres et les personnes présentes, si. Un nouveau-né, une insomnie qui dure ou un voisin déjà touché justifient un rendez-vous rapide, soir et week-end compris. Les poutres éloignées du lit se contrôlent calmement. Celles qui le bordent font partie du traitement des punaises de lit dès la première visite.' },
  ],
}
export default plus
