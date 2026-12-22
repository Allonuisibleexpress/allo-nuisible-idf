import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '94017',
  signes: {
    titre: 'Reconnaître une punaise de lit à Champigny-sur-Marne, du premier doute à la certitude',
    intro: 'Vous avez vu passer quelque chose, ou seulement une tache. Inutile de tout retourner : comparez avec ces six images et suivez l’endroit conseillé sous chacune.',
    items: [
      'Un insecte brun-rouge, large comme l’ongle du petit doigt d’un enfant. Dans un **pavillon campinois**, on le croise au bord du lit parental ou dans l’escalier, un soir où l’on allume sans prévenir.',
      'Leur couleur de sable les cache sur un matelas beige. Inspectez l’étiquette cousue et les poignées latérales, que personne ne regarde en faisant son lit.',
      'Blancs, brillants, allongés, à peine plus gros qu’un grain de poivre moulu. Cherchez-les dans les angles d’un tiroir de lit ou sous le plateau d’un chevet.',
      'De petites coulures sombres le long d’une latte ou au bas d’un rideau. Dans un immeuble d’après-guerre, suivez aussi le tuyau de chauffage là où il traverse le mur.',
      'Une ligne, un triangle, parfois un simple bouton isolé. L’heure compte plus que la forme : aucune marque au coucher, trois au réveil, et cela plusieurs matins de suite.',
      'Le nid au complet, sous une agrafe ou dans un pli épais. Notez l’emplacement exact sur une photo d’ensemble : à **Champigny** comme partout, ce repère fait gagner du temps au technicien.',
    ],
  },
  chiffres: {
    titre: 'Punaises de lit à Champigny-sur-Marne : neuf données de l’Insee à connaître avant d’agir',
    intro: 'Des étages d’un côté, des jardins de l’autre. Le recensement confirme ce partage et permet d’en tirer des conseils différents.',
    lignes: [
      { i: 'Résidences principales de 1946 à 1970', v: '13 388, soit 43,5 %', x: 'Le cœur du parc campinois. Tuyaux apparents, plinthes rapportées et placards d’origine forment la liste des endroits à ouvrir.' },
      { i: 'Appartements', v: '23 074, soit 68,0 %', x: 'Deux logements sur trois environ. On y demande toujours des nouvelles du voisin de chaque côté de la cloison.' },
      { i: 'Maisons', v: '10 424, soit 30,7 %', x: 'Un vrai paysage pavillonnaire, où le linge et les bagages changent d’étage chaque semaine.' },
      { i: 'Logements d’une pièce occupés', v: '2 697 en 2023, 1 547 en 2012', x: 'La plus forte évolution du tableau. Petits espaces, premiers meubles, budget compté : le prix d’un studio est fixé d’avance.' },
      { i: 'Familles monoparentales', v: '5 417, soit 17,1 % des ménages', x: 'Les enfants dorment parfois à deux adresses. Une information partagée vaut un second traitement évité.' },
      { i: 'Moins de 15 ans', v: '15 799 habitants, soit 20,2 %', x: 'Un habitant sur cinq : colonies, soirées pyjama et vêtements donnés rythment l’année des literies.' },
      { i: 'Foyers installés depuis dix ans au moins', v: '16 358, soit 51,6 %', x: 'Plus d’un ménage sur deux connaît son logement par cœur, sauf l’arrière des gros meubles, resté sans lumière depuis l’emménagement.' },
      { i: 'Locataires HLM', v: '10 943 ménages, 16,0 ans d’ancienneté', x: 'Une occupation longue, donc des appartements bien meublés. La préparation prend plus de temps que le traitement lui-même.' },
      { i: 'Hôtellerie', v: '1 hôtel de 84 chambres', x: 'La ville reçoit surtout des proches et des locataires de meublés : le contrôle repose sur les habitants.' },
    ],
    note: 'Origine des données : Insee, recensement 2023, et fichier hôtelier de janvier 2026. Elles décrivent la ville et ses foyers, sans rien dire du nombre de lits infestés, que personne ne recense à l’échelle d’une commune. Les études nationales sont présentées dans notre [baromètre](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Campinois, quel est votre logement ? À chacun son traitement des punaises de lit',
    intro: 'Avant de penser produit, pensez lieu. Le même foyer d’insectes ne se cherche pas au dixième étage et au fond d’un jardin.',
    lignes: [
      { l: 'Quatre-pièces dans une tour du Bois-l’Abbé', risque: 'Traversées de tuyaux, chambres dos à dos', methode: 'Vapeur sur les lits, insecticide aux passages de câbles', preparer: 'Dégager les colonnes et les radiateurs' },
      { l: 'Pavillon de Cœuilly avec combles', risque: 'Chambre sous pente, matelas de réserve', methode: 'Inspection par le haut, **cryogénie** sur la literie', preparer: 'Laisser les combles en l’état, ouvrir la trappe' },
      { l: 'Logement d’une assistante maternelle', risque: 'Lits parapluie, tapis d’éveil, canapé', methode: 'Méthodes sans insecticide autour des enfants', preparer: 'Prévenir les parents, prévoir une solution de garde' },
      { l: 'Studio près du futur métro', risque: 'Lit escamotable, valise sur l’armoire', methode: '**Froid** sur le mécanisme et le matelas', preparer: 'Laisser le lit ouvert et vidé de ses draps' },
      { l: 'Maison ancienne du Plant ou de Polangis', risque: 'Lambris, parquet, chambre côté rivière', methode: '**Vapeur sèche** le long des boiseries', preparer: 'Signaler les bois peints ou fragiles' },
      { l: 'Duplex ou rez-de-jardin aux Coteaux', risque: 'Escalier intérieur, coin nuit ouvert', methode: 'Protocole **mixte** sur les deux niveaux', preparer: 'Libérer les marches et le dessous de l’escalier' },
    ],
    fin: 'Vous hésitez entre deux lignes ? Une vidéo de trente secondes, de la porte d’entrée jusqu’au lit, nous suffit pour établir un devis gratuit. Pour un studio ou un T1, comptez dès 290 € TTC. Tous les facteurs sont expliqués sur la page [prix](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit à Champigny-sur-Marne : de la découverte au retour des nuits calmes',
    intro: 'Le jour où on les trouve, la semaine où l’on s’organise, le mois où l’on n’y croit pas encore. Ce guide suit cette chronologie, avec les situations les plus campinoises.',
    blocs: [
      {
        t: 'Les premières vingt-quatre heures : ne rien casser, tout noter',
        paras: [
          'Il est vingt-trois heures, une punaise traverse l’oreiller. Le cœur s’emballe, la main cherche une chaussure. Attrapez plutôt un rouleau d’adhésif : posez-le sur l’insecte, collez l’ensemble sur une feuille blanche, écrivez la date et la pièce. Vous venez de fabriquer **la meilleure preuve possible**, celle qui évite toute discussion avec un bailleur ou un vendeur de meubles.',
          'Le lendemain matin, faites un tour rapide des autres lits. Cinq minutes chacun : l’angle de tête, la couture, une latte sur deux. Ne videz aucune armoire. En cas d’hésitation sur les cachettes, suivez [ce repérage illustré](/blog/ou-se-cachent-les-punaises-de-lit). Écrivez ensuite deux listes, l’une pour les lits où il y a quelque chose, l’autre pour ceux où il n’y a rien. Les deux intéressent le technicien autant l’une que l’autre. Un lit indemne aujourd’hui sert de point de comparaison pour la suite.',
          'Résistez enfin à trois envies : jeter le matelas, dormir ailleurs, acheter un aérosol. Chacune coûte de l’argent et déplace le problème. Si vous devez faire un achat, prenez des sacs solides et un drap clair. Ils serviront quoi qu’il arrive, même si l’insecte se révèle être un autre. Pour comprendre ce qui se passe dans la chambre pendant ce temps, voyez le [cycle de vie de la punaise](/blog/cycle-de-vie-punaise-de-lit).',
        ],
      },
      {
        t: 'Vous gardez des enfants chez vous : le coin sieste sous surveillance',
        paras: [
          'Une assistante maternelle accueille chaque jour trois manteaux, trois sacs à langer et trois doudous venus de trois foyers. Son salon devient une petite gare. La punaise n’y est pas plus probable qu’ailleurs, mais une découverte y a des conséquences : une famille inquiète, une activité suspendue, un métier exercé dans son propre domicile. S’y préparer n’a rien d’alarmiste, c’est une question d’organisation.',
          'Organisez le coin sieste comme un espace séparé. Chaque enfant a sa turbulette et son drap, rangés dans une **boîte à son nom**. Les sacs restent dans l’entrée, sur des crochets. Le lit parapluie se replie vide, sans couverture oubliée au fond, et ses sangles se vérifient le vendredi. Ces règles rassurent les parents avant même qu’un problème existe. Affichez-les près de la porte : elles valent aussi pour les vêtements de rechange.',
          'Si vous trouvez une trace, parlez vite et simplement : ce qui a été vu, où, ce qui est prévu. Prévenez aussi votre interlocuteur de la protection maternelle et infantile, qui connaît la marche à suivre. Autour des couchages d’enfants, nous privilégions le froid et la vapeur. Les gestes propres aux petits lits sont détaillés [ici](/blog/punaises-de-lit-bebe).',
        ],
      },
      {
        t: 'Duvets, tentes et sacs de colonie : le placard des vacances',
        paras: [
          'En haut d’une armoire ou au fond d’un garage de Cœuilly dorment quatre sacs de couchage, un matelas gonflable et deux tentes. Ils ne sortent qu’en juillet, après onze mois d’oubli. S’ils sont revenus d’un dortoir ou d’un gîte l’été précédent, ils ont peut-être ramené une passagère, qui a depuis trouvé la chambre voisine. Sous une toile de tente repliée, personne ne va vérifier.',
          'La bonne période pour s’en occuper est le retour, pas le départ. Retournez chaque duvet, secouez-le **dehors**, au-dessus d’une toile claire, puis lavez ce qui supporte 60 °C. Pour le reste, une housse fermée et une étiquette « à contrôler » évitent de s’en resservir sans y penser. Le matelas gonflable, lisse, s’essuie en quelques minutes ; son sac de rangement, lui, se retourne. La glacière et les chaises pliantes n’ont pas besoin de cet examen, à moins d’avoir passé la nuit dans la chambre.',
          'Avant une colonie, préparez une valise rigide plutôt qu’un grand sac souple, et glissez-y deux sacs lavables, un pour le propre, un pour le sale. Au retour, l’enfant se change dans la salle de bains et la valise attend à l’écart des lits. Vous pouvez rire de cette cérémonie en famille ; elle vous épargne un automne pénible.',
        ],
      },
      {
        t: 'Quitter la tour pour un pavillon : ne pas emporter l’ancien problème',
        paras: [
          'À Champigny, on peut changer de vie en traversant trois rues. On passe d’un trois-pièces à une maison, on gagne un jardin, on achète des lits. Si l’appartement d’origine était touché, le camion peut transporter la colonie jusqu’à un lieu où elle disposera de bien plus de cachettes. Mieux vaut **traiter avant de partir**, quand les cachettes sont connues.',
          'Le calendrier s’organise à rebours. Deux passages séparés de dix à quinze jours, quelques nuits de contrôle, puis la remise des clés : prévoyez au moins un mois entre l’appel et le déménagement. Si ce délai manque, dites-le. Nous pouvons traiter la literie et les canapés au départ, puis vérifier la maison peu après votre installation.',
          'Prévenez les personnes qui portent vos meubles, amis ou professionnels. Elles pourront protéger leur véhicule et refuser d’empiler vos matelas avec ceux d’un autre client. Vous leur devez cette franchise, comme vous la devez au locataire suivant. Un message la veille suffit, avec le nom des deux meubles à isoler. À l’arrivée, montez les lits au centre des chambres et gardez les cartons fermés une première semaine. Vous aurez ainsi une maison neuve à vos yeux et un doute de moins.',
        ],
      },
      {
        t: 'Un immeuble en travaux : quand les cloisons s’ouvrent',
        paras: [
          'Parmi les résidences principales campinoises, 43,5 % datent de 1946 à 1970. À cet âge, un bâtiment change ses colonnes, ses fenêtres ou ses salles de bains. Des ouvriers percent, déposent une trappe, laissent un trou d’un étage à l’autre pendant quelques jours. Des insectes installés derrière un coffrage peuvent en profiter pour changer d’appartement.',
          'Le calendrier des travaux est en général affiché dans le hall ; servez-vous-en. Si vous avez vu des punaises, signalez-le **avant** l’ouverture des gaines, pour que le bailleur ou le syndic place le traitement des punaises de lit au bon moment. Un ouvrier averti emballe ses protections, un ouvrier surpris les transporte au logement suivant. Au Bois-l’Abbé ou aux Mordacs, un mot du gardien aux entreprises suffit pour déclencher ce réflexe.',
          'Chez vous, écartez le lit du mur concerné, couvrez-le le temps des perçages et vérifiez les trous rebouchés. Un tuyau doit être jointoyé sur tout son tour, derrière le lavabo comme derrière le radiateur. Photographiez les ouvertures avant leur fermeture : si une infestation se déclare plus tard, un exterminateur saura exactement où passer.',
        ],
      },
      {
        t: 'Vêtements donnés et bourses aux jouets : garder le plaisir, ajouter un filtre',
        paras: [
          'Avec un habitant sur cinq âgé de moins de quinze ans, les vêtements d’enfants circulent bien plus vite qu’ils ne s’usent. Un sac passe d’une cousine à une voisine, puis à une collègue. C’est une excellente habitude. Elle demande seulement une étape de plus : le sac s’ouvre au-dessus de la machine, pas sur le lit de l’enfant. Même prudence pour un cartable offert ou une poussette prêtée : on les reçoit dans l’entrée, on les regarde, on les adopte ensuite.',
          'Tout ce qui supporte la chaleur part à 60 °C, même si le linge sent déjà la lessive. Un manteau ou une combinaison passe au congélateur, trois jours au moins à −20 °C, dans un sac bien fermé. Pour les jouets, distinguez **le lisse du cousu** : un camion en plastique se rince, une cabane en tissu ou un tapis de jeu se contrôle ourlet par ourlet.',
          'Quand vous donnez à votre tour, faites la même chose en sens inverse. Si un traitement des punaises de lit est en cours chez vous, suspendez les dons et dites pourquoi. Personne ne vous en voudra, et votre franchise incitera d’autres familles à vérifier. Le contenu du sac peut attendre l’attestation finale dans une boîte étanche. Vos cousins préféreront un colis en avril à une mauvaise surprise en février.',
        ],
      },
      {
        t: 'Après le traitement : réapprendre à dormir',
        paras: [
          'Les insectes sont partis, l’inquiétude reste. On se réveille à trois heures, on allume la lampe, on prend une miette pour un œuf. Cette période est normale et elle passe plus vite avec un cadre. Fixez **un contrôle par semaine**, à jour et heure fixes, pendant deux mois. En dehors de ce rendez-vous, on ne soulève pas le matelas.',
          'Remettez la chambre en état par étapes. D’abord un drap clair, puis les oreillers, puis la table de nuit, enfin le tapis. Chaque ajout se fait après une semaine sans trace. Les sacs de vêtements se rouvrent un par un, en commençant par ce qui sert vraiment. Au passage, ce qui n’a manqué à personne peut quitter la maison. Gardez en revanche la housse du matelas en place, elle transforme chaque contrôle en simple coup d’œil.',
          'Une démangeaison ne signifie pas un retour : la peau irritée réagit au savon, à la sécheresse, au stress. Les enfants, eux, se grattent par imitation. Cherchez la trace, pas la sensation. Si vous trouvez une tache nouvelle ou une mue, photographiez-la et écrivez-nous. La garantie d’un an sert à cela, et une question de trop vaut mieux qu’un mois de doute. Voir aussi : [combien de temps pour s’en débarrasser](/blog/punaises-de-lit-combien-de-temps-pour-s-en-debarrasser).',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Traitement des punaises de lit à Champigny-sur-Marne : une situation type, étape par étape',
    intro: 'Exemple type : un pavillon des Mordacs, un père, deux filles, trois chambres à l’étage et un canapé-lit en bas. La cadette a trouvé « une bête » dans son lit.',
    etapes: [
      { t: 'Mardi : l’identification', x: 'La bête, collée sous un adhésif, est photographiée dans la cuisine. Réponse par message : c’est une punaise adulte, il faut voir les trois lits.' },
      { t: 'Mercredi : le prix', x: 'Le père envoie une vidéo de l’étage. Il reçoit un devis gratuit et détaillé, les deux visites comprises, et choisit un créneau le samedi.' },
      { t: 'Vendredi : la mise en place', x: 'Draps lavés, sacs alignés dans la salle de bains, jouets en tissu à part. Le canapé reste déplié pour l’inspection.' },
      { t: 'Samedi : l’intervention', x: 'Deux chambres présentent des traces, la troisième non. La literie est traitée par le froid, les plinthes et l’escalier à la vapeur, le canapé contrôlé.' },
      { t: 'Dix à quinze jours après : la contre-visite', x: 'Les points marqués au premier passage sont revus un à un. Les larves sorties des derniers œufs n’ont pas le temps de grandir.' },
      { t: 'Jusqu’à la date anniversaire', x: 'La famille contrôle, puis oublie, ce qui est le but. L’attestation et la garantie d’un an restent dans le tiroir de l’entrée.' },
    ],
  },
  choisir: {
    titre: 'Quelle société contre les punaises de lit à Champigny-sur-Marne ? Le test des six réponses',
    intro: 'Appelez, posez vos questions, écoutez comment on vous répond. Une entreprise sérieuse ne s’agace pas d’un client bien renseigné.',
    criteres: [
      { t: '« Combien, tout compris ? »', x: 'La réponse doit inclure le déplacement, les produits et la seconde visite. Chez nous : dès **290 € TTC** en studio, devis gratuit pour un pavillon.' },
      { t: '« Qui viendra ? »', x: 'Un technicien titulaire du **Certibiocide**, dont l’entreprise vous donne le nom. L’attestation de formation doit pouvoir vous être montrée.' },
      { t: '« Que ferez-vous dans la chambre des petits ? »', x: 'Attendez une réponse précise : froid ou vapeur sur les lits, produit réservé aux fentes, consignes de retour dans la pièce.' },
      { t: '« Quand revenez-vous ? »', x: 'Dix à quinze jours après, avec une date inscrite. C’est la durée d’éclosion des œufs qui commande, pas le planning commercial.' },
      { t: '« Que dois-je faire avant ? »', x: 'Une société de désinsectisation organisée envoie une liste adaptée à votre maison ou à votre étage, et répond à vos questions pratiques.' },
      { t: '« Et si elles reviennent ? »', x: 'Demandez la garantie par écrit. La nôtre dure un an pour les pièces traitées, et une attestation est remise à la fin.' },
    ],
  },
  faq: [
    { q: 'Je suis assistante maternelle à Champigny : dois-je arrêter l’accueil ?', a: 'Suspendez la sieste dans la pièce touchée et contactez votre service de protection maternelle et infantile, qui vous dira si l’accueil peut continuer. Informez les parents sans attendre. Nous adaptons la méthode aux couchages d’enfants et remettons une attestation, utile pour rouvrir la pièce en toute transparence.' },
    { q: 'Peut-on laver un sac de couchage infesté ?', a: 'Oui, si l’étiquette autorise 60 °C et si votre tambour est assez grand. Sinon, enfermez-le dans une housse et montrez-le au technicien, qui pourra le traiter par le froid. Contrôlez aussi son sac de rangement, dont le fond double cache une couture épaisse. Évitez de le stocker sous un lit. Au retour d’un camping, ouvrez-le d’abord à l’extérieur, à la lumière.' },
    { q: 'Je déménage dans trois semaines, ai-je le temps de faire traiter ?', a: 'C’est court mais possible, si vous appelez maintenant : les deux passages sont espacés de dix à quinze jours. Commencez par l’appartement actuel, puis transportez la literie sous housse fermée. Prévenez vos déménageurs. Un contrôle de la nouvelle adresse peut être prévu après l’installation, surtout si des meubles rembourrés vous suivent. N’annoncez pas une date ferme au futur occupant avant la seconde visite.' },
    { q: 'Je me gratte encore après le traitement, est-ce un échec ?', a: 'Pas forcément. Des larves peuvent sortir avant la seconde visite, et une peau irritée continue de réagir plusieurs jours. Cherchez une preuve : tache fraîche, mue, insecte. Sans trace nouvelle sur un drap clair, patientez. Avec une trace, envoyez la photo ; nous vérifions et, si besoin, la garantie s’applique.' },
    { q: 'Les travaux de l’immeuble peuvent-ils faire sortir des punaises ?', a: 'Oui, si une cloison ou une gaine occupée est ouverte. Les insectes dérangés cherchent un autre abri, parfois à l’étage voisin. Signalez toute présence avant le début du chantier et demandez que les traversées de tuyaux soient refermées sans tarder. Gardez votre lit écarté du mur concerné pendant cette période.' },
    { q: 'Quel numéro appeler en urgence un dimanche à Champigny-sur-Marne ?', a: 'Le 07 68 07 72 19, par téléphone ou WhatsApp. Joignez une photo de l’insecte et indiquez le nombre de chambres. Le tarif du dimanche est celui de la semaine. En attendant notre venue, dormez à votre place habituelle, ne pulvérisez rien et gardez le linge suspect dans un sac noué.' },
  ],
}
export default plus
