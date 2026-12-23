import type { PunPlus } from './type'

const plus: PunPlus = {
  maj: '2026-12-23',
  code: '93013',
  signes: {
    titre: 'Repérer les punaises de lit au Bourget : le contrôle avant décollage, chambre après chambre',
    intro: 'Un pilote fait le tour de l’appareil avant de partir, toujours dans le même sens. Faites pareil avec votre lit : tête, côté mur, pied, côté allée, puis dessous. Les six repères qui suivent servent de liste de vérification.',
    items: [
      'Vue de profil, elle est mince comme une carte de visite ; repue, elle gonfle et fonce. Dans une résidence de la **Molette**, inspectez l’arrière du panneau fixé au mur et ses deux crochets.',
      'De 1,5 à 4,5 mm selon l’âge, elles ont la couleur de la paille. Sur un lit gigogne, tirez le tiroir du bas : les plus jeunes se tiennent contre les roulettes.',
      'Un œuf mesure un millimètre et brille un peu sous la lampe. Cherchez dans les trous de vis inutilisés des lits en kit, puis dans le velours des coussins de tête.',
      'Un chapelet de points bruns à noirs le long d’un ourlet. Vérifiez aussi le rideau, s’il descend jusqu’au matelas, et le bas de la penderie quand elle jouxte l’oreiller.',
      'Une démangeaison au retour d’un déplacement ne dit pas où vous avez été piqué. Notez les deux dernières chambres occupées avant d’accuser la vôtre.',
      'Le foyer, c’est l’endroit où tout se trouve ensemble. Dans un immeuble du **Haut-Bourget**, il se cache parfois sous le bord d’un sol souple qui rebique le long de la plinthe.',
    ],
  },
  chiffres: {
    titre: 'Le Bourget vu par l’Insee : qui dort où, et ce que cela change face aux punaises de lit',
    intro: 'Des chambres d’hôtel, des logements où l’on compte une pièce par personne, des locataires de plus en plus présents : la ville bouge, et ses lits aussi. Neuf valeurs résument ce portrait.',
    lignes: [
      { i: 'Hôtels au 1er janvier 2026', v: '2 hôtels, 205 chambres', x: 'Un parc hôtelier important à côté de 6 603 résidences principales. Les literies y changent d’occupant à chaque séjour.' },
      { i: 'Locataires', v: '4 126, soit 62,5 % des ménages', x: 'Ils représentaient 54,4 % en 2012. L’écrit au bailleur est donc la première étape pour plus de six foyers sur dix.' },
      { i: 'Espace des ménages installés depuis moins de dix ans', v: '1,0 pièce par personne', x: 'Le salon devient chambre le soir. Un canapé déplié toutes les nuits s’inspecte comme un lit.' },
      { i: 'Appartements', v: '5 943, soit 79,6 %', x: 'Huit logements sur dix, ou presque, ont un plancher ou un plafond en commun avec quelqu’un. L’enquête franchit donc le palier.' },
      { i: 'Autres logements', v: '393, soit 5,3 %', x: 'L’Insee range ici ce qui n’est ni maison ni appartement classique, chambre meublée par exemple. Le mobilier y est fourni, donc à vérifier en arrivant.' },
      { i: 'Hommes vivant seuls', v: '1 436, contre 1 040 en 2012', x: 'La plus forte progression parmi les ménages. Un déplacement professionnel, une valise, et personne à la maison pour remarquer un drap taché.' },
      { i: 'Logements achevés de 1946 à 1970', v: '2 031, soit 32,6 %', x: 'Un tiers du parc. Les colonnes d’eau et de chauffage percent chaque dalle : on regarde le bas des tuyaux.' },
      { i: 'Logements vacants', v: '738, contre 474 en 2012', x: 'Entre deux occupants, un meuble laissé derrière une porte peut abriter un insecte à jeun depuis des mois.' },
      { i: 'Personnes de moins de 15 ans', v: '3 362, soit 21,1 % des habitants', x: 'Plus d’un habitant sur cinq. Les chambres partagées entre frères et sœurs réclament un contrôle de tous les couchages, jamais d’un seul.' },
    ],
    note: 'Données publiques de l’Insee : recensement 2023, hôtels au 1er janvier 2026. Nous les citons pour décrire des façons de se loger ; elles ne permettent pas de dire combien de Bourgetins ont affaire à l’insecte. Les enquêtes nationales sont résumées dans le [Baromètre des nuisibles](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026).',
  },
  logements: {
    titre: 'Punaises de lit au Bourget : quelle méthode pour quelle chambre ?',
    intro: 'D’une chambre d’hôtel à un quatre-pièces familial, le protocole garde ses deux passages, mais l’outil principal change. Repérez votre cas.',
    lignes: [
      { l: 'Chambre d’hôtel près du parc des expositions', risque: 'Panneau de tête, banquette, porte-bagages', methode: '**Cryogénie**, sans odeur ni humidité pour le client suivant', preparer: 'Laisser le linge dans la chambre jusqu’à notre arrivée' },
      { l: 'Quatre-pièces où dorment cinq personnes', risque: 'Lit gigogne, canapé du salon, matelas d’appoint', methode: 'Froid sur tous les couchages lors du même rendez-vous', preparer: 'Compter les dormeurs, pas les chambres' },
      { l: 'Immeuble d’après-guerre, sans rénovation récente', risque: 'Bas des colonnes de chauffage, sol souple, plinthes', methode: 'Protocole **mixte**, barrière limitée aux fentes', preparer: 'Obtenir du gardien les noms du dessus et du dessous' },
      { l: 'Résidence récente de la Molette', risque: 'Lit en kit, dressing, cloison sèche', methode: 'Neige carbonique sur la literie, vapeur au bas du dressing', preparer: 'Retrouver la notice du lit pour le démonter sans l’abîmer' },
      { l: 'Chambre meublée louée au mois', risque: 'Matelas fourni, chaise tapissée, valise sous le lit', methode: 'Traitement de la pièce entière, contrôle des chambres voisines', preparer: 'Relire l’inventaire et signaler les meubles du propriétaire' },
      { l: 'Maison ancienne près de l’avenue Jean-Jaurès', risque: 'Escalier, plancher, chambre du fond', methode: '**Vapeur sèche** sur le bois, froid sur les textiles', preparer: 'Dégager les marches des objets qui y traînent' },
    ],
    fin: 'Aucun traitement des punaises de lit ne se décide sans un regard sur place, mais ce tableau vous évite de préparer pour rien. Un studio ou un T1 commence à 290 € TTC, deux passages compris ; les autres surfaces sont sur devis, et les critères sont expliqués sur la page [tarifs](/tarifs/punaises-de-lit).',
  },
  guide: {
    titre: 'Punaises de lit au Bourget : le carnet de route de ceux qui partent, reçoivent et partagent',
    intro: 'Un salon qui remplit les hôtels, une valise toujours prête, trois enfants dans une chambre, des cousins pour l’été : voici sept situations locales, avec les gestes qui comptent.',
    blocs: [
      {
        t: 'Semaine de salon : exposer le jour, dormir vite, contrôler quand même',
        paras: [
          'Quand le parc des expositions affiche complet, la ville change de rythme. Les stands se montent tard, les chambres se remplissent, et l’on s’endort sans avoir regardé autour de soi. C’est humain. Accordez pourtant cinq minutes à la literie avant d’ouvrir la valise, au moment où la fatigue vous dit le contraire.',
          'Posez vos bagages dans la salle de bains, sur le carrelage. Tirez le drap à la tête du lit, d’un côté puis de l’autre. Éclairez la fente entre le panneau et le mur, puis le tissu du fauteuil. Si tout est net, installez-vous. Si une trace vous gêne, **photographiez-la avant d’appeler la réception** et demandez une chambre à un autre étage. Les cartons du stand, eux, ne montent pas : ils restent dans la voiture ou la réserve.',
          'Au retour, le matériel d’exposition mérite un regard. Une nappe, un kakémono roulé, un sac de goodies posé trois nuits au pied du lit ont fait le même séjour que vous. Secouez, lavez ce qui se lave, laissez les housses ouvertes dans l’entrée plutôt que dans la chambre. Si des piqûres apparaissent dans les jours qui suivent, signalez-le aussi à l’hôtel : il pourra vérifier la pièce avant le prochain client. Notre article [que faire à l’hôtel ?](/blog/punaises-de-lit-hotel-que-faire) détaille la conversation avec la réception.',
        ],
      },
      {
        t: 'La valise qui ne se défait jamais',
        paras: [
          'Certains métiers obligent à garder un bagage prêt. Trousse de toilette, deux chemises, un chargeur : on complète la veille, on part à l’aube, on repose le tout au pied du lit en rentrant. Cette valise a dormi dans plus de chambres que n’importe qui dans la famille. Elle est pratique, et elle est suspecte.',
          'Changez-la de place, tout simplement. Le balcon fermé, le placard de l’entrée ou le haut d’une étagère de cuisine valent mieux que la chambre. Choisissez une coque lisse de couleur claire plutôt qu’un sac en toile à douze poches : l’inspection prend une minute au lieu de dix. **Une fois par mois, videz-la entièrement**, retournez la doublure, passez la lampe dans la glissière et autour des roulettes.',
          'Pour les vêtements, adoptez deux sacs intérieurs. L’un part plein de linge propre, l’autre revient plein de linge porté et file dans la machine sans passer par la case fauteuil. Les chaussures et la ceinture se regardent à la main. Si vous découvrez un insecte dans une couture, ne secouez rien au-dessus du lit : enfermez la valise dans un grand sac, prenez une photo, appelez. Le train ou l’avion n’y sont pour rien, c’est la chambre de la dernière étape qui explique la présence. Notez donc vos hôtels dans l’agenda, une ligne suffit. Pour ceux qui prennent la route, un coup d’œil au coffre et aux housses complète le contrôle : nos conseils sont dans [punaises de lit en voiture](/blog/punaises-de-lit-voiture).',
        ],
      },
      {
        t: 'Trois enfants, une chambre : traiter la pièce comme un petit dortoir',
        paras: [
          'Parmi les ménages arrivés au Bourget depuis moins de dix ans, l’Insee compte une pièce par personne. Concrètement, une chambre accueille deux ou trois enfants, avec un lit haut, un tiroir-lit et un matelas roulé contre le mur. Le soir, tout se déplie ; le matin, tout se referme, y compris sur un insecte éventuel.',
          'Quand l’un des enfants se gratte, les parents changent sa place. Il descend, son frère monte, et l’on perd le fil. Faites l’inverse : **chacun garde son lit jusqu’à la visite du technicien**. Collez une étiquette de couleur sur chaque couchage et notez les piqûres de la semaine sur la feuille correspondante. Le lit rouge a trois boutons, le bleu aucun : vous venez de gagner une heure de recherche.',
          'Pour préparer la pièce, commencez par le sol. Les jeux en tissu et les déguisements vont dans un sac, les livres et les briques de plastique dans une caisse. Le linge des trois lits se lave le même jour à 60 °C, sinon le drap propre côtoie le drap suspect. Le traitement des punaises de lit concerne ensuite toute la chambre, tiroirs compris, même si un seul enfant est piqué. Racontez-leur ce qui va se passer avec des mots simples : une neige très froide, un monsieur ou une dame avec une lampe, et leur lit qui les attend le soir. Ce n’est ni une punition ni un secret honteux. Laissez le plus grand cocher les deux dates sur le calendrier de la cuisine : il deviendra votre meilleur allié pour rappeler aux autres que les peluches restent dans leur sac jusqu’au second rendez-vous.',
        ],
      },
      {
        t: 'La famille arrive pour trois semaines : quand le salon devient dortoir',
        paras: [
          'Un mariage, un baptême, un été en France. Les matelas sortent des placards, le salon se couvre de draps, les valises s’alignent sous la fenêtre. Personne ne songe à les inspecter devant une tante qui vient de faire dix heures de voyage, et l’on aurait bien tort de l’accueillir une lampe à la main.',
          'Organisez plutôt l’accueil pour que le contrôle devienne invisible. Installez un portant et un banc dans l’entrée ou le couloir : les bagages y restent, chacun y prend ce dont il a besoin. Proposez une lessive de bienvenue, geste apprécié après un long trajet, à 60 °C pour ce qui le permet. **Attribuez un matelas par personne et gardez-le pour tout le séjour.** Vous saurez ainsi, le cas échéant, d’où viennent les premières marques.',
          'Après le départ, ne rangez pas les matelas le soir de l’aéroport. Laissez-les debout, à la lumière, une journée. Regardez les coutures, lavez les housses, puis remisez-les dans un emballage fermé, loin des chambres. Un œil sur le canapé et sur votre propre lit pendant le mois qui suit complète la surveillance. Et si l’insecte est bel et bien là, écrivez aux invités : ils doivent examiner leur literie, où qu’ils habitent. La phrase est plus facile à dire quand elle commence par « nous avons trouvé quelque chose chez nous ».',
        ],
      },
      {
        t: 'Locataire au Bourget : un dossier de quatre pages vaut mieux que dix appels',
        paras: [
          'Plus de six ménages sur dix louent leur logement ici. Les démarches se perdent facilement au téléphone : on explique, on attend, on rappelle, on recommence avec quelqu’un d’autre. Un dossier écrit, même court, change la conversation. Il montre des faits, dans l’ordre, avec des dates.',
          'Page une, une lettre de cinq lignes : ce que vous avez vu, dans quelle pièce, depuis quand. Page deux, trois photos légendées, l’insecte ou la trace, puis le lit entier, puis l’endroit dans la chambre. Page trois, **la liste des voisins qui se plaignent aussi**, avec leur accord et sans détail inutile. Page quatre, le devis d’un professionnel. Gardez une copie de l’ensemble et la preuve de l’envoi.',
          'Le propriétaire doit un logement exempt de nuisibles, selon l’article 6 de la loi du 6 juillet 1989. S’il tarde, le numéro 0806 706 806 informe locataires et bailleurs. Dans l’attente, évitez de traiter vous-même à la bombe : le résultat visible quelques jours rend les traces plus difficiles à lire et repousse la vraie solution. Nous pouvons adresser le devis directement au gestionnaire si vous nous donnez ses coordonnées. Une fois le traitement des punaises de lit terminé, l’attestation datée vient clore le dossier, au sens propre. Le partage des rôles entre occupant, bailleur et syndic est expliqué dans [qui paie le traitement ?](/blog/nuisibles-location-copropriete-qui-paie)',
        ],
      },
      {
        t: 'Meubles au garde-meuble, carton chez un ami : le retour des affaires oubliées',
        paras: [
          'Entre deux logements, on entrepose. Un box, la cave d’un collègue, le garage d’une sœur : le canapé y attend six mois sous une bâche. L’adulte peut jeûner plusieurs mois ; ce qui était infesté en partant peut l’être encore au retour. Et ce qui était sain a pu voisiner avec les affaires d’un inconnu.',
          'Avant d’entreposer, inspectez et emballez. Un matelas propre se glisse dans une housse intégrale fermée ; un fauteuil se protège par un film sur toute sa surface, pieds compris. Écrivez sur l’étiquette la date et le mot « vérifié ». **Refusez de remiser quoi que ce soit qui provienne d’une chambre touchée** sans traitement préalable : vous ne feriez que déplacer le rendez-vous.',
          'Au retour, ouvrez dehors ou sur le palier, un meuble à la fois. Commencez par les objets rembourrés, plus lents à examiner, et finissez par les cadres et les planches. N’entrez pas tout le même après-midi, sous prétexte que l’ami au camion est pressé. Pour un convertible, suivez les repères de notre article [punaises dans le canapé](/blog/punaises-de-lit-canape). Une zone de quarantaine dans l’entrée, avec une lampe et un rouleau de sacs, vous évitera de regretter la chaise de trop. Si vous découvrez des mues sèches, elles peuvent être anciennes ; la présence d’un insecte vivant, elle, tranche la question. Une photo nette et nous vous disons laquelle des deux situations est la vôtre.',
        ],
      },
      {
        t: 'Chambre meublée, logement de passage : s’installer dans les meubles d’un autre',
        paras: [
          'L’Insee recense 393 « autres logements » au Bourget, une catégorie à part, ni maison ni appartement ordinaire. On y arrive avec peu de choses, parfois seul, pour un contrat ou une période de transition. Le lit est déjà fait, la chaise déjà tapissée, la moquette déjà vécue. L’inventaire signé à l’entrée parle de leur état, rarement de leurs coutures.',
          'Faites vos propres observations le premier jour. Soulevez le matelas, regardez le sommier, ouvrez les tiroirs de la commode et passez un doigt derrière la plinthe si elle bouge. **Signalez par écrit tout ce qui vous paraît suspect dans les vingt-quatre heures**, avec une photo datée. Vous protégez votre sommeil et vous évitez qu’on vous attribue plus tard une présence antérieure à votre arrivée.',
          'Pendant le séjour, gardez vos affaires groupées. Une seule malle, un sac pour le linge sale, rien sous le lit. Si l’alerte survient, ne changez pas de chambre de votre propre chef ; le responsable doit pouvoir faire contrôler les pièces voisines. Un traitement des punaises de lit porte alors sur la chambre entière, avec un retour dix à quinze jours plus tard. En partant, inspectez votre malle comme vous avez inspecté le lit. Le logement suivant commence avec elle.',
        ],
      },
    ],
  },
  calendrier: {
    titre: 'Punaises de lit au Bourget : ce qui se passe entre votre appel et le dernier contrôle',
    intro: 'Imaginons un quatre-pièces du Haut-Bourget, deux parents, trois enfants, un oncle reparti la semaine précédente et des piqûres sur deux des enfants.',
    etapes: [
      { t: 'L’alerte', x: 'La mère envoie la photo d’une larve trouvée dans le tiroir-lit. Nous demandons combien de personnes dorment là, et où l’oncle s’est installé.' },
      { t: 'L’accord', x: 'Un devis gratuit part vers la famille et, à sa demande, vers le bailleur. Rien ne démarre avant une validation écrite.' },
      { t: 'La veille', x: 'Les trois lits sont défaits ensemble, le linge lavé, les jeux rassemblés dans deux caisses. Le canapé du salon est vidé de ses coussins.' },
      { t: 'La visite', x: 'Le technicien traite la chambre des enfants par le froid, reprend le bas des cloisons à la vapeur, puis inspecte le canapé, le lit parental et les murs communs.' },
      { t: 'Le retour', x: 'Dix à quinze jours plus tard, même parcours. Les œufs restants ont éclos et les larves n’ont pas eu le temps de devenir adultes.' },
      { t: 'La garde baissée, pas trop', x: 'Les enfants comparent leurs feuilles de couleur : plus aucun bouton. L’attestation est classée et la garantie court pendant douze mois.' },
    ],
  },
  choisir: {
    titre: 'Entreprise contre les punaises de lit au Bourget : six réponses à obtenir avant de dire oui',
    intro: 'On compare un transporteur, un plombier, un hôtel. On peut comparer de la même façon une société de désinsectisation, à condition de poser les mêmes questions à chacune.',
    criteres: [
      { t: 'Quel est le montant final ?', x: 'Il doit tenir en un chiffre et figurer par écrit. Pour un studio ou un T1, le nôtre commence à **290 € TTC** ; pour un logement plus grand, le devis est gratuit.' },
      { t: 'Combien de fois viendrez-vous ?', x: 'Deux, et ce n’est pas une option. L’écart de dix à quinze jours correspond au temps d’éclosion des œufs laissés après la première visite.' },
      { t: 'Avec quel matériel ?', x: 'Neige carbonique, vapeur sèche, insecticide professionnel ou combinaison des trois. Un exterminateur compétent sait dire pourquoi il écarte l’un ou l’autre chez vous.' },
      { t: 'Qui se présentera à la porte ?', x: 'Une personne titulaire du **Certibiocide**, capable de montrer son certificat. Notez son nom, il figurera sur le compte rendu.' },
      { t: 'Pouvez-vous rester discrets ?', x: 'Un véhicule sans mention particulière peut être demandé. Dites-le au moment de fixer le rendez-vous, surtout pour un hôtel en activité.' },
      { t: 'Et si cela recommence ?', x: 'La garantie d’un an couvre les pièces traitées. Demandez les conditions avant, pas le jour où vous en aurez besoin.' },
    ],
  },
  faq: [
    { q: 'Puis-je attraper des punaises de lit dans un salon ou un parc des expositions ?', a: 'Le risque vient surtout de la chambre où vous dormez pendant l’événement, pas des allées. L’insecte cherche un dormeur et se cache près du lit. Inspectez donc votre hôtel ou votre location à l’arrivée. Au retour, contrôlez la valise et tout le matériel resté dans la chambre, puis lavez vos vêtements à 60 °C.' },
    { q: 'Combien de temps des punaises peuvent-elles vivre dans un garde-meuble ?', a: 'Un adulte peut tenir plusieurs mois sans se nourrir. Six mois de stockage ne suffisent donc pas à écarter le doute. Inspectez chaque meuble avant de le remiser, emballez les textiles dans des housses fermées et recommencez l’examen au moment de les récupérer, un par un, avant qu’ils ne franchissent la porte de votre nouveau logement.' },
    { q: 'Un seul de mes enfants est piqué : faut-il traiter les autres lits ?', a: 'Oui, si les lits se trouvent dans la même chambre. L’insecte ne reste pas attaché à un matelas et tous les enfants ne réagissent pas aux piqûres. Le technicien contrôle chaque couchage, puis traite la pièce comme un ensemble. Évitez en attendant d’échanger les places ou les oreillers, ce qui brouillerait les indices.' },
    { q: 'Mon propriétaire demande une preuve : que lui envoyer ?', a: 'Une photo nette de l’insecte ou des taches, une vue du lit, la date des premières piqûres et un devis professionnel. Joignez le tout à un courrier dont vous gardez une copie. Notre équipe peut confirmer l’identification à partir de vos images. En cas de désaccord, le 0806 706 806 renseigne les deux parties.' },
    { q: 'Que faire en urgence si l’on trouve une punaise la veille d’un départ ?', a: 'Isolez le bagage déjà prêt dans un sac fermé et n’emportez que du linge lavé à 60 °C. Photographiez l’insecte, puis appelez-nous : la visite peut être organisée avec un proche qui ouvrira la porte. Prévenez aussi les personnes qui vous hébergent, afin que votre valise n’entre pas dans leur chambre.' },
    { q: 'Les matelas d’appoint rangés dans un placard sont-ils à surveiller ?', a: 'Oui, surtout après le passage de visiteurs. Examinez les coutures avant de les ranger, lavez les housses et enfermez chaque matelas dans un emballage hermétique. Refaites ce contrôle avant de les ressortir. Un matelas plié dans le noir pendant des mois est un abri tranquille, et le premier dormeur servirait de repas.' },
  ],
}
export default plus
