// Puces à Houilles : refonte des pages puces par ville (24/12/2026). Angle : voisins mitoyens, chats qui passent d'un jardin à l'autre.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/houilles.txt, infos.py et Insee RP 2023 ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('78311', 'Houilles')
const WIKI_H = wiki('Houilles', 'tissu pavillonnaire, village ancien, quartiers, remontée de nappe et limites communales')
const INSEE = { label: 'Insee, dossier complet, Houilles (78311) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78311' }

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'Un chat dort chez vous, déjeune chez le voisin et traverse trois jardins entre les deux. À Houilles, une histoire de puces concerne vite deux maisons. Reste à savoir comment aborder le sujet par-dessus la clôture, qui traite quoi, et dans quel ordre. Nous vous aidons sur ces trois points, et sur le quatrième : le traitement.',
  societe: {
    titre: 'Société de désinsectisation à Houilles (78800) : des puces d’un côté de la clôture, parfois des deux',
    paras: [
      'Les maisons avec jardin couvrent les **deux tiers de la commune**, d’après Wikipédia. On s’y connaît, on se prête l’échelle, on garde le chat pendant les congés. Puis quelqu’un se gratte les chevilles, et la conversation devient plus délicate. Notre **société de désinsectisation** préfère la prendre par le bon bout : chercher où les puces se développent, avant de chercher à qui elles seraient.',
      'Car l’animal aperçu sur le mur n’explique pas tout. Il transporte des adultes ; il laisse surtout tomber des œufs là où il s’arrête. Si votre salon en a reçu, des larves y grandissent désormais, et votre propre sol entretient le problème. Renvoyer le chat chez son maître n’y changera rien. À l’inverse, traiter votre salon en laissant un visiteur poilu revenir chaque après-midi expose à recommencer.',
      'Nous venons de Saint-Maurice par l’A86, tous les jours de la semaine, y compris en soirée. Nos techniciens possèdent le **Certibiocide**, indispensable pour employer les produits réservés aux professionnels. Dans une maison ovilloise, ils regardent aussi si des rongeurs circulent : la page [souris à Houilles](/souris/houilles) traite ce cas, qui peut donner des puces dans un foyer sans chat ni chien.',
    ],
  },
  chiffres: [
    { valeur: '6 615', texte: 'maisons sont recensées à Houilles, soit 42,1 % des logements. L’Insee compte des habitations, pas des jardins ni des chats ; ce total rappelle seulement que le voisin direct est ici un interlocuteur courant.', source: INSEE },
    { valeur: '18,2 ans', texte: 'c’est l’ancienneté moyenne des ménages propriétaires dans leur logement. Quand on se côtoie aussi longtemps, une phrase bien choisie vaut mieux qu’un courrier sec.', source: INSEE },
    { valeur: '95 %', texte: 'environ des puces d’un foyer atteint se trouvent dans l’habitat sous forme d’œufs, de larves et de cocons. Le pelage du chat, le vôtre ou celui d’à côté, n’en porte que 5 %.', source: WIKI_FELIS },
    { valeur: '33 cm', texte: 'de longueur pour un saut de puce, 18 cm en hauteur. Une clôture l’arrête, un chat la lui fait franchir.', source: WIKI_FLEA },
  ],
  quartiers: {
    titre: 'Puces à Houilles : du vieux village au Tonkin, à chaque bâti sa façon d’être voisins',
    intro: 'La ville se divise en **sept quartiers** : Belles-Vues, Blanches, Centre-ville, Main de Fer, Pierrats, Réveil-Matin et Tonkin (Wikipédia). Plutôt que d’en dresser la liste, nous avons retenu cinq manières de partager un mur, une cour ou un sous-sol. C’est ce partage qui oriente la recherche des puces.',
    zones: [
      {
        nom: 'Le village, près de la mairie, du marché couvert et de l’église',
        texte: 'Rues étroites, maisons de ville alignées, un seul étage en général, des combles et une **cour intérieure** : Wikipédia décrit ainsi le noyau le plus ancien. Une cour close sert de raccourci aux chats et de rangement aux habitants. Nous y regardons le dessous des abris, les vieux paillassons, la chaise longue où l’animal du quartier fait la sieste. Si plusieurs logements donnent sur la même cour, notez qui y laisse des textiles : le rangement se décide ensemble, sans attendre le technicien.',
        photo: photoVille('houilles', 'place-eglise-1.jpg', 'La place de l’Église à Houilles, dallée de gris, avec des arbres, des bancs, une corbeille et des tables de terrasse', 'La **place de l’Église** : dans le vieux village, les logements se touchent et une cour peut servir à plusieurs foyers.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_%C3%89glise_-_Houilles_%28FR78%29_-_2025-07-14_-_1.jpg'),
      },
      {
        nom: 'Les rues de pavillons, jardin contre jardin',
        texte: 'Des maisons de meulière du début du XXe siècle, d’autres en brique ou en béton, des terrains parfois divisés par leurs propriétaires : on vit ici plus près les uns des autres qu’autrefois. Entre deux jardins, une haie n’arrête aucun chat. Suivez **sa route habituelle** depuis une fenêtre, un matin de repos. Le muret chauffé par le soleil n’est pas l’endroit qui nous préoccupe ; le coussin de la véranda où il termine sa tournée, oui.',
        photo: photoVille('houilles', 'rue-grilles.jpg', 'Maison à façade jaune derrière un portail et des piliers de brique, face à une clôture métallique verte, dans une rue de Houilles', 'Un **portail, des piliers, une grille** : la limite est nette pour les habitants, bien moins pour le chat du bout de la rue.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Docteur_Zamenhof_-_Houilles_(FR78)_-_2025-07-14_-_1.jpg'),
      },
      {
        nom: 'Les maisons de ville serrées le long des grands axes',
        texte: 'Sur la D308 et la D311, des façades se suivent sans intervalle. Vos deux voisins habitent alors derrière une cloison, et la question se pose vite : les puces passent-elles au travers ? Un mur plein ne se traverse pas en sautant. Un passage de tuyau, un grenier commun ou un sous-sol ouvert peuvent en revanche laisser circuler des **rongeurs**, et leurs parasites. Nous cherchons donc un trou avant d’accuser un mur.',
        photo: photoVille('houilles', 'rue-pavillons-haie.jpg', 'Rue de Houilles bordée d’une haie et de voitures stationnées à gauche, d’un immeuble ancien à soubassement clair à droite', '**Haie d’un côté, façade sur rue de l’autre** : deux façons d’être voisins, deux pistes différentes pour les puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Danton_-_Houilles_(FR78)_-_2025-07-14_-_1.jpg'),
      },
      {
        nom: 'Pharaon, Genêts et les immeubles proches du parc',
        texte: 'Livrés en 1982 avec la première ZAC, les immeubles **Pharaon et Genêts** changent l’échelle : le voisin est au-dessus, en dessous, en face. Plus de haie à surveiller : nous demandons plutôt par où passent les chiens de l’immeuble, et s’il existe une cave où dorment de vieux tapis. L’échange se fait d’abord entre deux portes palières. Si un second foyer est piqué, le gestionnaire de l’immeuble prend la suite, parce qu’une partie commune ne se traite pas à l’initiative d’un seul habitant.',
        photo: photoVille('houilles', 'genets-pharaon.jpg', 'Photo ancienne en noir et blanc des immeubles Pharaon et Genêts à Houilles, volumes en gradins devant un terrain encore nu', 'Les **immeubles Pharaon et Genêts** à leurs débuts : ici, la conversation entre voisins commence sur le palier.', 'PharaonHouilles', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cit%C3%A9_Des_G%C3%AAnets-Pharaon.jpg'),
      },
      {
        nom: 'Le Tonkin et les Pierrats, là où le sous-sol peut prendre l’humidité',
        texte: 'Le Tonkin occupe le point le plus bas de la ville, et des remontées de nappe y ont été constatées, comme aux Pierrats (Wikipédia). Une inondation n’amène pas de puces. Un **sous-sol resté humide**, en revanche, avec un vieux canapé et un chat qui y passe l’hiver, convient mieux à des larves qu’une pièce sèche. Dans ces rues, demandez à votre voisin si sa cave a pris l’eau : l’information vous servira à tous les deux, avec ou sans insecte.',
        photo: photoVille('houilles', 'vieux-mur.jpg', 'Long mur de clôture en pierre sous un arbre au feuillage pourpre, face à une maison claire aux fenêtres grillagées, à Houilles', 'Un **long mur de pierre** dans une rue ovilloise : solide contre les regards, sans effet sur les tournées d’un chat.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Martyrs_R%C3%A9sistance_-_Houilles_(FR78)_-_2025-07-14_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Avant de sonner à côté : quatre preuves de puces à reconnaître dans votre maison de Houilles',
    intro: 'On n’aborde pas un voisin avec un soupçon, on lui montre quelque chose. Une photo nette de l’un de ces quatre signes suffit à ouvrir la discussion sur des faits.',
    items: [
      {
        nom: 'L’adulte, le seul que le chat transporte vraiment',
        texte: 'Brun sombre, étroit, long de **1 à 3 mm**, il file entre les poils puis bondit dès qu’on le dérange. C’est lui qui passe d’un jardin à l’autre, accroché à son hôte. Chez le chien comme chez le chat, il s’agit dans plus de 90 % des cas de la puce du chat. Le trouver chez vous prouve sa présence ; cela ne dit pas encore d’où il vient.',
        photo: { ...PH_PUCE, legende: 'La **puce adulte** : une photo à montrer au voisin, bien plus parlante qu’une plainte.' },
      },
      {
        nom: 'La larve, qui ne doit rien au passage du matin',
        texte: 'Blanchâtre, allongée, sans pattes, elle vit au fond d’un tapis ou dans la poussière d’une rainure. Aucun chat ne l’a déposée hier en traversant votre terrasse : elle est née sur place, d’un œuf tombé plus tôt. Si vous en voyez, la question n’est plus seulement « quel animal ? » mais « **quelle pièce** ? ». Cette découverte change le ton de l’échange, car elle vous place, vous aussi, du côté de ceux qui doivent traiter.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : elle grandit dans votre sol, pas sur le mur mitoyen.' },
      },
      {
        nom: 'Le cocon, une affaire de patience partagée',
        texte: 'Collé au bas d’une plinthe, couvert de poussière, il ressemble à une miette grise. À l’intérieur, une puce achevée peut attendre des mois quand il fait frais, **douze au plus** selon l’Université de Californie. Voilà pourquoi une maison peut paraître calme pendant que sa voisine se plaint, puis connaître le même sort plus tard. L’absence de piqûre d’un côté de la clôture ne prouve donc rien.',
        photo: { ...PH_COCONS, legende: 'Des **cocons au pied d’une plinthe** : le voisin qui « n’a rien » gagne à regarder là aussi.' },
      },
      {
        nom: 'Les piqûres, à comparer entre foyers',
        texte: 'Des boutons rouges en petit groupe, bas sur la jambe : l’insecte saute à une vingtaine de centimètres tout au plus. Comparez les dates avec la famille d’à côté plutôt que les démangeaisons, qui varient d’une personne à l’autre. Un bouton seul ne permet jamais d’affirmer qu’il s’agit d’une puce. Si la peau gonfle fortement ou si une fièvre s’installe, consultez un médecin ou un pharmacien.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** groupées : ce sont les dates, notées des deux côtés, qui éclairent l’histoire.' },
      },
    ],
  },
  local: {
    titre: 'Des puces entre deux jardins à Houilles : en parler au voisin et organiser le traitement',
    paras: [
      '**Observer trois jours, puis parler.** Notez quel animal passe, à quelle heure, et surtout où il se couche. Un chat qui longe la haie sans s’arrêter compte peu. Celui qui dort sur votre fauteuil de jardin ou entre par la porte de la cuisine compte davantage. Regardez aussi votre propre intérieur : si votre chien vit sur le tapis, l’enquête commence chez vous, et le dire d’emblée désarme les reproches.',
      '**Choisir les mots.** « Votre chat nous a donné des puces » ferme la porte. Essayez plutôt : « Nous avons trouvé des puces à la maison, nous faisons venir un professionnel. Votre chat vient de temps en temps chez nous ; est-ce que vous avez remarqué quelque chose de votre côté ? » Vous donnez une information, vous posez une question, vous n’accusez personne. Un mot glissé dans la boîte aux lettres peut reprendre ces trois phrases, avec un numéro et un prénom.',
      '**Se répartir les tâches.** Le maître du chat voit le vétérinaire pour son animal et vérifie ses couchages. Vous faites traiter les pièces touchées et vous retirez du jardin les textiles qui servent de lit au visiteur. Chacun aspire chez lui la même semaine. Rien n’oblige les deux foyers à agir à la même minute ; **des dates proches** évitent simplement que l’un nettoie pendant que l’autre réapprovisionne.',
      '**Et si le voisin ne veut rien entendre ?** Traitez quand même. Votre intérieur ne dépend pas de sa bonne volonté : les œufs, les larves et les cocons qui vous gênent sont chez vous. Fermez l’accès de la maison au chat, gardez les portes basses closes, retirez gamelles et coussins dehors. Conservez une trace écrite et courtoise de votre message. Si le désaccord s’installe, un conciliateur de justice peut entendre les deux parties, et l’ADIL renseigne sur les questions de logement.',
      '**Quand personne ne connaît le chat.** Avant de le dire errant, demandez dans la rue : il a peut-être une maison à deux clôtures de là. Ne le capturez pas et ne lui appliquez aucun produit. Un animal sans maître se signale en mairie. Pour comprendre comment il a pu introduire des insectes dans une maison où aucun compagnon ne vit, l’article [des puces à la maison sans animal](/blog/puces-maison-sans-animal) complète cette page.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Houilles (78800) : quatre étapes pour votre maison, en tenant compte de celle d’à côté',
    etapes: [
      { t: 'Raconter la maison et ses visiteurs', x: 'Quels animaux vivent avec vous ? Lesquels passent ? Avez-vous gardé celui d’un ami, reçu un fauteuil, échangé un tapis avec un proche ? Ces questions, posées au téléphone ou par WhatsApp, préparent un devis gratuit. Le prix part de **120 € TTC pour un appartement** ; une maison se chiffre au cas par cas.' },
      { t: 'Inspecter les points de contact', x: 'Le technicien commence par les lieux où un animal entre, se couche et se frotte : bas de porte, véranda, tapis d’entrée, canapé, marches. Il poursuit vers les plinthes et les fentes du sol, descend au sous-sol si vous en avez un, puis jette un œil aux abris extérieurs proches de la maison.' },
      { t: 'Traiter les sols et les textiles', x: 'Un insecticide à usage professionnel, associé à un **régulateur de croissance**, est appliqué sur les surfaces retenues. Le premier effet vise les adultes, le second empêche les générations suivantes de se former. Pour le canapé et les tissus qui ne vont pas en machine, la vapeur sèche prend le relais.' },
      { t: 'Repartir avec des consignes à transmettre', x: 'Vous savez quand revenir dans les pièces, quand aspirer, quoi laver. Rien ne vous empêche de partager ces consignes de bon sens avec la maison voisine : aspiration tous les jours ou un jour sur deux, couchages à 60 °C, visite chez le vétérinaire. Un second passage se décide si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Houilles (78800) : cinq histoires de voisinage types, et comment en sortir',
    cas: [
      { t: 'Le chat aux deux adresses', x: 'Situation type : il mange chez l’un, dort chez l’autre, et chacun croit que l’autre s’occupe du vétérinaire. Le premier geste ne coûte rien, il consiste à se parler et à désigner qui prend le rendez-vous. Ensuite, les deux couchages se lavent. Nous traitons la maison où des puces sont repérées ; l’autre se contrôle à la lampe, tapis après tapis.' },
      { t: 'La garde des vacances', x: 'Imaginons un couple qui a nourri la chatte d’à côté pendant quinze jours en août, chez elle, en traversant la pelouse. En septembre, des piqûres apparaissent aux chevilles. Les chaussettes et le bas du pantalon ont pu suffire à ramener quelques insectes. Prévenir la voisine n’est pas un reproche : elle a peut-être retrouvé la même surprise en rentrant.' },
      { t: 'Deux maisons collées, un seul foyer piqué', x: 'Cas type d’une maison alignée sur la rue. La famille imagine des puces qui arrivent par le mur. L’inspection s’intéresse plutôt au grenier, au passage des tuyaux et au tapis de l’entrée. Si des crottes de souris apparaissent, la discussion avec le voisin change d’objet : il faut chercher ensemble où les rongeurs entrent.' },
      { t: 'Le lapin, la cabane et les enfants des deux jardins', x: 'Situation type d’un passage ouvert dans la clôture pour que les petits jouent. Une cabane garnie de coussins reçoit aussi le chien. Avant de refermer le passage, videz la cabane, lavez les tissus, laissez le soleil entrer. Le lapin, comme tout animal de compagnie, relève du vétérinaire ; n’utilisez jamais sur lui un produit prévu pour un autre.' },
      { t: 'La maison d’à côté est vide depuis des mois', x: 'Rideaux tirés, herbes hautes, et des piqûres chez vous. Le raccourci est tentant. Or des cocons endormis dans une maison close n’en sortent pas pour franchir une clôture. Vérifiez d’abord votre propre logement et la présence de rongeurs entre les deux terrains. Si vous connaissez le propriétaire, un message lui sera utile avant qu’il n’ouvre la porte.' },
    ],
  },
  quiPaie: {
    titre: 'Puces entre voisins à Houilles : qui règle quoi, chacun chez soi ou ensemble ?',
    paras: [
      '**62,3 % des ménages ovillois sont propriétaires** (Insee, 2023). Pour eux, le principe pratique est simple : chacun commande et règle le traitement de sa maison. Prouver que des puces viennent du chat d’en face est difficile, puisque l’insecte ne porte pas d’adresse. Nous déconseillons donc de bloquer une intervention en attendant une participation. Rien n’interdit en revanche de s’entendre à l’amiable, par écrit, avant les travaux.',
      'Pour les **5 230 ménages locataires**, un troisième interlocuteur entre dans la conversation : le bailleur. Il doit remettre un logement sans infestation d’espèces nuisibles ou parasites, selon l’article 6 de la loi du 6 juillet 1989. Des puces présentes à la remise des clés le concernent. Un foyer apparu plus tard, en lien avec votre animal, vous revient plutôt. Signalez le problème par un écrit daté, puis demandez l’avis de l’ADIL si l’origine est contestée.',
      'En immeuble, distinguez toujours le logement et la partie commune. La cave, le hall ou le local à poussettes relèvent du syndic ou du bailleur ; la désinsectisation de ces espaces peut entrer dans les charges récupérables. Vous trouverez les différents cas dans [nuisibles en location ou en copropriété, qui paie](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Le chat du voisin peut-il vraiment apporter des puces dans ma maison de Houilles ?', a: 'Oui, s’il entre chez vous ou s’il se couche sur un textile que vous rentrez ensuite. Un chat porteur perd des œufs et peut laisser un adulte derrière lui. S’il se contente de longer la clôture, le lien devient bien plus fragile. Cherchez d’abord les endroits où il s’arrête.' },
    { q: 'Comment annoncer à mon voisin que nous avons des puces, sans le vexer ?', a: 'Commencez par votre propre situation, pas par son animal. Dites ce que vous avez trouvé, ce que vous comptez faire, puis demandez-lui s’il a remarqué des piqûres. Une photo de l’insecte aide. Évitez le message groupé à toute la rue, qui transforme un souci domestique en réputation.' },
    { q: 'Faut-il que les deux maisons soient traitées ensemble ?', a: 'Seulement si les deux sont infestées. Un voisin sans insecte ni piqûre n’a pas besoin d’un insecticide par précaution ; une inspection de ses tapis et du couchage de son animal suffit pour commencer. Quand les deux foyers sont touchés, des dates rapprochées limitent les allers-retours de puces.' },
    { q: 'Mon voisin peut-il refuser de laisser inspecter son logement ?', a: 'Oui, nous n’entrons chez personne sans son accord. Le traitement de votre maison garde tout son intérêt, car les jeunes stades qui vous concernent se trouvent dans vos sols. Expliquez-lui ce que vous faites et laissez la porte ouverte ; il changera peut-être d’avis en lisant ce qu’il faut chercher.' },
    { q: 'Les puces traversent-elles un mur mitoyen ?', a: 'Non, pas un mur plein. Elles se déplacent sur un animal, sur un vêtement ou en petits bonds au sol. Une gaine ouverte, un comble commun ou un soupirail peuvent laisser passer une souris, qui transporte parfois ses propres parasites. Vérifiez donc les trous avant de soupçonner la cloison.' },
    { q: 'Je n’ai pas d’animal et ma maison de Houilles est infestée : par où chercher ?', a: 'Pensez aux invités à quatre pattes, au chat qui s’abrite sur la terrasse, aux souris du garage et au dernier meuble d’occasion. Un sous-sol fermé mérite aussi une visite. Si des crottes apparaissent, notre page [dératisation à Houilles](/deratisation/houilles) explique comment nous traitons les rongeurs, sans quoi les puces peuvent se maintenir.' },
    { q: 'Dois-je fermer la chatière pendant le traitement ?', a: 'Pour les chats des autres, oui, c’est judicieux. Pour le vôtre, tout dépend de ses habitudes : organisez son absence des pièces traitées et demandez au technicien quand il pourra y revenir. Une chatière laissée libre à tous les passants annule une partie des efforts.' },
    { q: 'Mon terrain est au Tonkin et mon sous-sol a pris l’eau : cela favorise-t-il les puces ?', a: 'L’eau ne les crée pas. L’humidité qui reste ensuite, ajoutée à de vieux textiles et à la présence d’un animal, peut leur convenir. Séchez, aérez, retirez les tissus abîmés. Si personne n’est piqué en bas et qu’aucun animal n’y dort, rien ne justifie un traitement contre les puces.' },
    { q: 'Faut-il traiter le jardin entre les deux maisons ?', a: 'Pas en entier, et pas sans avoir trouvé une raison. Une pelouse exposée se révèle hostile, car le soleil dessèche les jeunes puces. Les recoins couverts, le dessous d’un cabanon ou d’une terrasse, le coin d’un chien s’examinent. Le premier geste reste d’enlever ce qui sert de couchage.' },
    { q: 'Le poulailler ou le potager du voisin est-il en cause ?', a: 'Un potager n’attire pas les puces du chat. Les poules peuvent avoir leurs propres parasites, différents, et l’identification prend alors tout son sens. Envoyez une photo de l’insecte à notre équipe ou utilisez l’outil [identifier un nuisible](/identifier-nuisible) avant de parler de puces dans le quartier.' },
    { q: 'Le prix baisse-t-il si deux maisons voisines vous appellent ?', a: 'Nous ne l’annonçons pas à l’avance, chaque situation se chiffre d’après ses surfaces. Signalez simplement que votre voisin est concerné lui aussi et envoyez les photos. Le devis est gratuit ; un appartement se traite dès 120 € TTC, une maison sur devis. Les critères sont décrits sur la page [prix d’un traitement contre les puces](/tarifs/puces).' },
    { q: 'Intervenez-vous le week-end, quand tout le monde est chez soi ?', a: 'Oui, samedi et dimanche compris, et aussi en soirée. C’est un bon moment pour que les voisins échangent avec le technicien sur le palier ou devant la grille, s’ils le souhaitent. En cas d’**urgence**, appelez plutôt que d’attendre une réponse par écrit.' },
    { q: 'Je préfère que les voisins ne sachent rien : est-ce possible ?', a: 'Oui. Un véhicule banalisé peut être demandé au moment de la réservation. Notre exterminateur n’a pas à expliquer sa visite à la rue. Pesez toutefois l’intérêt du silence si un animal circule entre deux foyers : une phrase dite à la bonne personne peut éviter une seconde infestation.' },
    { q: 'J’habite un immeuble Pharaon ou Genêts : à qui parler en premier ?', a: 'Au voisin du même palier, simplement, puis au syndic ou au bailleur si un second logement est touché ou si la cave semble en cause. Décrivez les lieux et les dates. Un hall ou un local commun ne se pulvérise jamais de sa propre initiative, même avec de bonnes intentions.' },
    { q: 'Combien de temps verrai-je des puces après votre passage ?', a: 'Des adultes peuvent quitter leur cocon pendant une quinzaine de jours, parfois un peu au-delà, et ils rencontrent alors le produit. Continuez d’aspirer. Si vous en comptez toujours après quatre semaines, rappelez-nous : un nouveau traitement peut devenir nécessaire et l’origine doit être revue.' },
    { q: 'Le ténia des puces peut-il passer du chat du voisin à mon enfant ?', a: 'Il faudrait que l’enfant avale une puce porteuse, ce qui reste rare. Caresser un chat ne suffit pas. Faites laver les mains après les jeux avec les animaux et avant le goûter. En cas de doute sur la santé, le médecin répond pour l’enfant, le vétérinaire pour le chat.' },
    { q: 'Un fumigène placé entre deux maisons ou dans le garage réglerait-il tout ?', a: 'Non. L’université du Kentucky ne recommande pas ces appareils contre les puces. Leur nuage ne descend pas dans les cachettes où se trouvent les jeunes stades. Un garage relié à la maison demande une recherche précise, puis un produit posé au bon endroit par un professionnel.' },
    { q: 'Mes invités repartent-ils avec des puces ?', a: 'Le risque existe pour un chien ou un chat venu en visite, qui peut devenir l’hôte suivant. Pour une personne, il est plus réduit : l’insecte pique et retourne au sol. Reportez la venue d’un animal jusqu’à la fin du traitement et prévenez franchement vos proches.' },
    { q: 'Et si les puces reviennent après le traitement parce que le chat d’à côté n’est toujours pas soigné ?', a: 'Contactez-nous avec vos observations. Notre garantie dure un an ; elle permet de reprendre la recherche et, si besoin, de traiter de nouveau. Nous regarderons par où l’animal rentre et ce qu’il trouve chez vous. Fermer cet accès reste votre meilleure protection.' },
    { q: 'Traitez-vous les communes qui touchent Houilles ?', a: 'Oui, du côté de Carrières-sur-Seine comme de Bezons, dans le Val-d’Oise. Au nord-ouest, la ville continue avec Sartrouville, qui a sa page [puces à Sartrouville](/puces/sartrouville). Pour les autres communes du département, consultez la page [puces dans les Yvelines](/puces/yvelines).' },
  ],
  faqComplete: true,
  sources: [GEO, WIKI_H, INSEE, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, UC_IPM_PUCES, KENTUCKY_602, NPIC_PUCES, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Puces et voisinage à Houilles (78800) : ce qu’il faut retenir en sept points',
      points: [
        '**Vérifiez chez vous d’abord** : la majeure partie d’une infestation se trouve dans le sol et les tissus.',
        '**Parlez sans accuser** : un fait, une photo, une question.',
        '**L’animal** : son maître voit le vétérinaire ; personne ne traite le chat d’un autre.',
        '**Le logement** : chaque foyer touché fait traiter ses pièces, à des dates proches si possible.',
        '**Le jardin** : on retire les couchages et on regarde l’ombre, pas la pelouse au soleil.',
        '**Le prix** : dès 120 € TTC en appartement, sur devis gratuit pour une maison.',
        '**La suite** : garantie d’un an, attestation, second passage si besoin.',
      ],
    },
    barometre: 'Les données sur Houilles décrivent des logements et des ménages ; aucune ne mesure les chats du quartier ni les puces. Les valeurs sur l’insecte sont tirées d’universités et de fiches encyclopédiques citées plus bas.',
    interventionNote: 'Votre voisin veut comprendre ce que nous faisons avant de se décider ? Envoyez-lui notre page [traitement professionnel des puces](/services/puces), ou le [guide complet sur les puces](/blog/puces-tout-savoir) s’il préfère commencer par l’insecte.',
    methodes: {
      titre: 'Se débarrasser des puces à Houilles : ce qui se fait chez soi, ce qui se fait à deux, ce qui nous revient',
      intro: 'Un traitement anti-puces réussi ressemble à un partage de tâches. Certaines appartiennent au maître du chat, d’autres à l’occupant, les dernières au technicien.',
      items: [
        { t: 'Chez chacun : l’aspirateur', x: 'Il enlève près de neuf œufs sur dix dans une moquette, mais laisse en place la plus grande part des larves. On le passe donc plusieurs fois, dans les coins où l’animal s’installe, et l’on sort le sac fermé. Le prêter au voisin infesté n’est pas une bonne idée à ce moment-là.' },
        { t: 'Chez chacun : le lavage', x: 'Coussins de terrasse, plaid du chat, tapis de voiture : ce qui supporte 60 °C passe en machine. Ce que le chat des autres utilisait dans votre jardin se lave ou se jette, sans attendre la fin des négociations.' },
        { t: 'À deux : la porte fermée', x: 'Convenir que l’animal reste quelques jours chez son maître, supprimer la gamelle de dehors, refermer l’abri. Ces accords tout simples réduisent les échanges pendant que les maisons s’assainissent.' },
        { t: 'Au vétérinaire : le chat et le chien', x: 'Le praticien choisit ce qui convient à l’âge, au poids et à l’état de santé. Un produit destiné au chien peut être dangereux pour un chat : ne dépannez jamais un voisin avec une pipette sortie de votre placard.' },
        { t: 'À notre équipe : les sols et la durée', x: 'Le produit professionnel est posé dans les fentes, sous les meubles et sur les textiles choisis. Son régulateur de croissance agit sur les générations à venir, ce que ni le lavage ni la bonne entente ne savent faire.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation dans une rue de Houilles : discrète, claire, utile aux deux côtés',
      items: [
        { t: 'Nous partons des indices', x: 'Le technicien explique ce qu’il voit. Il ne désigne pas de coupable, parce qu’une puce ne permet pas de remonter avec certitude jusqu’à une adresse.' },
        { t: 'Nous parlons à qui vous voulez', x: 'Si votre voisin est présent et que vous êtes d’accord, il peut poser ses questions. Dans le cas contraire, la visite reste entre nous.' },
        { t: 'Nous connaissons la maison entière', x: 'Entrée, étage, sous-sol, abri accolé : la recherche suit les habitudes de vos animaux, pas un parcours tout fait.' },
        { t: 'Nous traitons aussi les rongeurs', x: 'Quand la clôture cache un passage de souris, la même équipe prend en charge les deux sujets au lieu de vous renvoyer ailleurs.' },
        { t: 'Nous remettons une attestation', x: 'Elle peut être montrée à un bailleur, à un syndic, ou à un voisin qui souhaite savoir que le problème a été pris au sérieux.' },
        { t: 'Nous répondons les jours de jardinage', x: 'Samedi, dimanche, fin de journée : c’est là qu’on se croise au portail et que l’on découvre qu’on est deux à se gratter.' },
      ],
    },
    attente: {
      titre: 'À Houilles, avant la visite : préparer sa maison et ménager la relation avec les voisins',
      faire: [
        'Dessiner un **plan rapide** du jardin et du rez-de-chaussée, avec les endroits où dorment les animaux.',
        'Demander au maître du chat s’il a un **rendez-vous vétérinaire** prévu, sans exiger de preuve.',
        'Rentrer et laver les **textiles de terrasse**, puis les garder à l’intérieur dans un sac propre.',
        'Dégager le **sol et les bas de murs** des pièces où l’on est piqué.',
        'Aspirer à fond, vider l’appareil **dehors** et fermer le sac.',
      ],
      eviter: [
        'Déposer un **produit** sur la clôture, dans la haie ou près d’un animal qui n’est pas le vôtre.',
        'Afficher un **message accusateur** sur un portail ou dans un groupe de quartier.',
        'Donner à un proche un **fauteuil** ou un tapis de la pièce infestée.',
        'Enfermer le chat d’autrui **dans le garage** en attendant son maître.',
        'Attendre que l’autre commence : **chaque maison** peut agir dès maintenant.',
      ],
      note: 'Vous hésitez encore entre puces et autre chose ? La comparaison des [piqûres de punaise, de puce et de moustique](/blog/piqures-punaise-puce-ou-moustique-difference) mérite cinq minutes avant tout échange avec le voisin.',
    },
    tarifsIntro: 'Une maison de deux niveaux, un appartement en étage et un sous-sol encombré ne demandent pas le même travail. Le devis gratuit tient compte des surfaces touchées et des textiles. Il ne dépend pas de l’origine supposée des puces, ni de la réponse de votre voisin.',
    garantie: {
      titre: 'Garantie d’un an contre les puces à Houilles, même si un chat continue ses tournées ?',
      paras: [
        'Notre garantie d’un an couvre le traitement réalisé chez vous. Si des puces persistent au bout de quatre semaines ou réapparaissent plus tard, contactez-nous et décrivez ce qui a changé : animal soigné ou non, fenêtre laissée ouverte, chaise de jardin de nouveau occupée. Nous reprenons l’inspection à partir de ces éléments, sans repartir de zéro.',
        'Durant les quinze premiers jours, ne concluez pas trop vite à une réinfestation. Une puce croisée dans le couloir a pu sortir d’un cocon formé bien avant la visite. Ce n’est ni la preuve d’un échec, ni celle d’une nouvelle livraison par le chat d’à côté. Continuez l’aspiration, notez les dates, et gardez pour plus tard la seconde conversation au portail.',
      ],
    },
    pros: {
      titre: 'Copropriétés, commerces et bureaux de Houilles : quand les voisins sont des clients, des collègues ou des résidents',
      intro: 'En milieu professionnel, le voisinage a un nom : bail, règlement, planning. Nous intervenons sur devis, à des heures qui dérangent peu, et laissons une attestation à la personne qui nous a mandatés.',
      items: [
        { t: 'Syndics et conseils syndicaux', x: 'Deux signalements au même étage ne prouvent pas que tout l’immeuble soit touché. Recueillez les dates, visitez cave et local à vélos, puis faites traiter ce qui doit l’être. Les logements privés se visitent avec l’accord de leurs occupants.' },
        { t: 'Commerces proches du marché couvert', x: 'Une réserve mitoyenne d’une cour où passent des chats se vérifie au sol, derrière les cartons. S’il y a des rongeurs, leur traitement s’organise en même temps et les marchandises sont protégées.' },
        { t: 'Bureaux en rez-de-chaussée de résidence', x: 'Une moquette et un chien accueilli certains jours suffisent à ouvrir l’enquête. Nous regardons les postes concernés, puis choisissons un créneau sans personnel.' },
        { t: 'Foyers et Ehpad', x: 'La visite d’un animal de famille peut être l’origine. Le traitement se prépare avec la direction, chambre par chambre, en tenant compte des résidents qui ne peuvent pas quitter leur étage facilement.' },
      ],
    },
    prevention: {
      titre: 'Un voisinage sans puces à Houilles : cinq accords qui tiennent mieux qu’une clôture',
      items: [
        { t: 'Un seul foyer pour la gamelle', x: 'Nourrir le chat d’un autre revient à l’installer. Si vous y tenez, décidez avec son maître du lieu, et gardez-le dehors plutôt que sur le canapé.' },
        { t: 'Une date commune chez le vétérinaire', x: 'Rien de formel : un message au printemps, « c’est l’heure du soin », et deux animaux suivis à peu près ensemble.' },
        { t: 'Des coussins qui rentrent le soir', x: 'Le salon de jardin plaît à tous les chats du pâté de maisons. Une housse lavable, rangée à l’abri, leur ôte un lit.' },
        { t: 'Des ouvertures basses fermées', x: 'Soupirail, abri, dessous de terrasse : un grillage adapté tient à distance chats de passage et rongeurs, après avoir vérifié qu’aucun animal n’est à l’intérieur.' },
        { t: 'Une parole donnée tôt', x: 'Le premier qui trouve une puce prévient l’autre. Entre voisins qui s’entendent, ce simple message fait gagner des semaines.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Houilles (78800) : les deux maisons se grattent, que faire ce soir ?',
      paras: [
        'Ne cherchez pas ce soir qui a commencé. Dans chaque maison, gardez les animaux loin des lits, mettez le couchage dans un sac fermé, aspirez la pièce la plus touchée et sortez le sac de l’aspirateur. Échangez une photo de l’insecte pour vérifier que vous parlez du même. En cas de malaise ou de réaction étendue après des piqûres, appelez le 15 ou un médecin avant toute chose.',
        'Pour une urgence, appelez ensuite le **07 68 07 72 19**, ou écrivez sur WhatsApp, en précisant que deux foyers sont concernés. Notre exterminateur vous dira quelles pièces préparer et fixera un rendez-vous selon les disponibilités. L’**élimination** des puces commence chez celui qui ouvre sa porte ; l’autre maison peut suivre, avec les mêmes repères.',
      ],
    },
    mairieNote: 'La mairie de Houilles ne tranche pas un différend entre voisins et ne traite pas les maisons privées. Elle peut en revanche vous orienter pour un animal sans maître ou des rongeurs aperçus dans la rue. Pour un désaccord qui dure, tournez-vous vers un conciliateur de justice.',
  },
}

export default fiche
