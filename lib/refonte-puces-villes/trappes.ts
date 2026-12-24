// Puces à Trappes : refonte des pages puces par ville (24/12/2026). Angle : locataire du parc social, les démarches et les preuves, qui écrire et dans quel ordre.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/trappes.txt, infos.py et Insee RP 2023 ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('78621', 'Trappes')
const WIKI_T = wiki('Trappes', 'quartiers, cités cheminotes, HBM de l’avenue Marceau, rénovation urbaine et communes limitrophes')
const INSEE = { label: 'Insee, dossier complet, Trappes (78621) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78621' }

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'Vous louez à Trappes, les puces se sont installées, et la même question tourne en boucle : à qui le dire, et que faut-il prouver ? Un dossier clair tient en quatre pièces et quelques phrases. Nous vous montrons comment le constituer, qui contacter en premier, puis comment se passe le traitement.',
  societe: {
    titre: 'Société de désinsectisation à Trappes (78190) : traiter les puces et vous aider à dire les choses par écrit',
    paras: [
      'Près d’un ménage trappiste sur deux occupe un **logement HLM loué vide**, soit 6 084 foyers selon l’Insee. Entre l’accueil du bailleur, le gardien, le numéro d’astreinte et les voisins, l’information se perd facilement. Un locataire dit « j’ai des bêtes », un autre parle de punaises, un troisième ne dit rien. Le premier service que rend une **société de désinsectisation** est de nommer l’insecte avec certitude.',
      'Cette précision change la suite. Des puces amenées par le chat du foyer n’appellent pas la même démarche que des puces trouvées dans une cave ouverte à tous ou présentes le jour de la remise des clés. Nous ne décidons pas à la place du bailleur ou d’un juge. Nous décrivons ce que nous observons : les pièces atteintes, les stades rencontrés, les traces de rongeurs éventuelles.',
      'Notre base se trouve à Saint-Maurice ; l’A86 et la RN10 mènent à Trappes, où nous venons en semaine comme le week-end, de jour et en soirée. Chaque technicien est titulaire du **Certibiocide**. Si l’inspection montre plutôt des punaises, la procédure n’est plus la même : consultez [punaises de lit à Trappes](/punaises-de-lit/trappes) avant de rédiger votre signalement.',
    ],
  },
  chiffres: [
    { valeur: '47,5 %', texte: 'des ménages de la ville habitent un logement HLM loué vide. Pour eux, l’interlocuteur est un organisme avec des services et des délais propres, pas un propriétaire que l’on croise.', source: INSEE },
    { valeur: '14,8 ans', texte: 'd’ancienneté moyenne dans ces logements sociaux. Après une telle durée, l’argument « les puces étaient là avant moi » ne tient guère ; il faut chercher une origine récente.', source: INSEE },
    { valeur: '1 000 à 2 000', texte: 'œufs pondus au cours de la vie d’une seule puce du chat. Attendre une réponse sans rien faire laisse le problème grandir : signalez, et commencez à nettoyer en parallèle.', source: WIKI_FELIS },
    { valeur: '4 semaines', texte: 'après un traitement, des puces encore actives peuvent justifier une nouvelle application. Gardez la date de chaque passage dans votre dossier.', source: KENTUCKY_602 },
  ],
  quartiers: {
    titre: 'Puces à Trappes : avenue Marceau, Dents de Scie, Merisiers, gare ou Village, qui est votre interlocuteur ?',
    intro: 'Une même ville, plusieurs régimes : immeubles sociaux, résidences en accession, pavillons, copropriétés. Avant d’écrire, vérifiez en haut de votre quittance ou de votre bail **le nom de celui qui vous loue le logement**. Les indications ci-dessous partent du bâti, elles ne disent pas qui possède quelle adresse.',
    zones: [
      {
        nom: 'L’avenue Marceau et ses immeubles de brique',
        texte: 'Des habitations à bon marché y ont été construites dans les années 1930, à la même époque que les cités cheminotes (Wikipédia). Dans un immeuble de cet âge, la **cave** et le bas de l’escalier intéressent notre technicien. Pour votre dossier, photographiez l’état des lieux communs sans rien déplacer, et distinguez toujours deux listes : ce qui se passe derrière votre porte, ce que vous avez constaté ailleurs. Le bailleur n’y répondra peut-être pas de la même façon.',
        photo: photoVille('trappes', 'immeuble-brique.jpg', 'Immeuble de brique rouge à balcons de fer et toit de tuiles, derrière une pelouse et une haie, avenue Marceau à Trappes', 'Un **immeuble de l’avenue Marceau** : logement d’un côté, cave et escalier de l’autre, deux constats à écrire séparément.', 'Rémih', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:N%C2%B031_avenue_Marceau_Trappes.jpg'),
      },
      {
        nom: 'Les Dents de Scie et la Cité Nouvelle',
        texte: 'Construites pour les cheminots dans les années 1930, les Dents de Scie alignent des maisons blanches en décrochés, avec un petit devant de porte. Une maison louée n’est pas un appartement : le jardinet, un éventuel cabanon ou une dépendance font partie de la conversation. Indiquez dans votre courrier **s’ils sont à votre usage exclusif**. Signalez aussi un chat qui s’abrite sous une marche ; son passage ne prouve rien, mais il explique où regarder.',
        photo: photoVille('trappes', 'dents-trottoir.jpg', 'File de maisons blanches à toits plats en décrochés, avec arbustes et boîtes aux lettres, cité des Dents de Scie à Trappes', 'Les **Dents de Scie** : une porte, une boîte aux lettres, un devant de maison ; le bail précise ce que vous entretenez.', 'Rémih', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Dents_de_Scie_Trappes_07.jpg'),
      },
      {
        nom: 'Les Merisiers, Farge-Thorez et la Plaine de Neauphle',
        texte: 'Ces quartiers associent logements sociaux, écoles et commerces. À l’échelle d’une tour ou d’une barre, un signalement isolé peut passer pour un problème de ménage ; **trois signalements datés dans la même cage d’escalier** dessinent autre chose. Parlez-en au gardien s’il y en a un, puis confirmez par écrit. Ne frappez pas à toutes les portes : un mot bref, sans nom ni accusation, suffit pour demander si d’autres foyers sont piqués.',
        photo: photoVille('trappes', 'vue-revanche.jpg', 'Trappes vue depuis une colline : des immeubles clairs au milieu des arbres, une friche verte au premier plan', '**Trappes vue de la colline** : derrière chaque façade, un bailleur ou un syndic, et une adresse où envoyer le même courrier précis.', 'Colette PARENT', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Revanche_240731859_3135997993343227_1111357549638551526_n.jpg'),
      },
      {
        nom: 'Le centre-ville, Jaurès et la gare',
        texte: 'Commerces de proximité, marché du dimanche, logements en étage : ici, le propriétaire peut être un particulier, une société ou un organisme. Relisez votre contrat avant de composer un numéro trouvé dans le hall, car le **syndic** affiché gère l’immeuble et non votre bail. Un locataire du privé écrit à son propriétaire ou à l’agence mandatée ; c’est ensuite à eux de saisir le syndic si une réserve ou un sous-sol paraît en cause.',
        photo: photoVille('trappes', 'gare.jpg', 'Le bâtiment voyageurs de la gare de Trappes, façade claire à horloge et volets bruns, avec un autobus à l’arrêt', 'La **gare de Trappes** : autour d’elle, les baux privés et les commerces demandent de vérifier qui gère quoi.', 'ℍenry Salomé', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Trappes_Gare.JPG'),
      },
      {
        nom: 'Le Village et la Boissière',
        texte: 'Autour de l’église Saint-Georges subsistent des murs de pierre et des rues anciennes ; à la Boissière, le pavillon domine et une large part des habitants possèdent leur maison. **Pas de bailleur à relancer** dans ce cas : vous choisissez l’entreprise, la date et l’étendue du traitement. Conservez malgré tout les preuves. Elles seront utiles face à un vendeur, à un voisin ou à un locataire si vous louez une partie du bien.',
        photo: photoVille('trappes', 'rue-abreuvoir.jpg', 'La rue de l’Abreuvoir à Trappes, maison de pierre à lucarne, garages et chaussée pavée', 'La **rue de l’Abreuvoir** : dans une maison ancienne, le propriétaire occupant tient son propre dossier, photos et dates comprises.', 'Rémih', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_de_l%27Abreuvoir_Trappes_02.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre preuves de puces à photographier dans un logement de Trappes, et ce que chacune démontre',
    intro: 'Un cliché n’a de valeur que si l’on sait ce qu’il montre, où il a été pris et quand. Placez une pièce de monnaie à côté de l’insecte, activez la date sur l’appareil, faites une vue proche puis une vue de la pièce.',
    items: [
      {
        nom: 'L’insecte adulte : il établit de quoi l’on parle',
        texte: 'Sans ailes, brun, aplati d’un flanc à l’autre, il mesure **entre 1 et 3 millimètres**. C’est la pièce numéro un, car elle ferme le débat avec la punaise ou le cafard. Collez l’insecte sur une feuille avec un adhésif transparent, notez la chambre et le jour, glissez le tout dans une pochette. Ce qu’il ne prouve pas : la date d’arrivée des puces, ni leur propriétaire.',
        photo: { ...PH_PUCE, legende: 'Pièce n° 1, la **puce adulte** : l’espèce est identifiée, l’échange avec le bailleur peut commencer.' },
      },
      {
        nom: 'La larve : elle établit que des puces se développent là',
        texte: 'Un filament pâle de quelques millimètres, qui se tortille dans la poussière d’une rainure ou sous un tapis. Filmez-la, le mouvement est plus parlant qu’une image fixe. Sa présence montre une **reproduction sur place**, et non le simple passage d’un visiteur. Relevez exactement l’endroit : le long de la gaine, dans la chambre, dans l’entrée. Le technicien partira de ce point.',
        photo: { ...PH_LARVE, legende: 'Pièce n° 2, la **larve** : filmée à l’endroit où elle vit, elle délimite la zone à traiter.' },
      },
      {
        nom: 'Le cocon : il explique un retard, il ne désigne personne',
        texte: 'Une petite enveloppe soyeuse garnie de débris, accrochée à une plinthe ou au bas d’un placard. Dans un logement frais et resté vide, la puce qu’elle contient peut attendre **jusqu’à douze mois**. Pour un locataire arrivé la semaine dernière, c’est un élément sérieux. Pour un foyer présent depuis dix ans avec un chat, il ne dit rien de l’origine. Photographiez-le avant d’aspirer.',
        photo: { ...PH_COCONS, legende: 'Pièce n° 3, les **cocons** : à photographier dès l’entrée dans les lieux, avant le premier coup d’aspirateur.' },
      },
      {
        nom: 'Les piqûres : elles racontent, elles ne suffisent pas',
        texte: 'Des marques rouges au bas des jambes, parfois en petit paquet. Bien d’autres causes donnent des boutons semblables, et un bailleur peut le rappeler à juste titre. Joignez une seule photo, avec sa date, à côté des images de l’insecte. Gardez les certificats et les ordonnances **pour vous et votre médecin**, sauf décision contraire de votre part : votre santé n’a pas à circuler dans un courrier ordinaire.',
        photo: { ...PH_PIQURES, legende: 'Pièce n° 4, les **piqûres** : un complément daté, jamais la seule preuve.' },
      },
    ],
  },
  local: {
    titre: 'Locataire en HLM à Trappes et infesté de puces : cinq démarches, dans l’ordre',
    paras: [
      '**Démarche 1 : réunir les faits, le soir même.** Une photo de l’insecte, la liste des pièces, la date des premières marques, l’état des lieux d’entrée. Ajoutez une ligne sincère sur vos animaux : « nous avons un chat », ou « aucun animal ne vit ici ». La cacher se retournerait contre vous au premier poil trouvé sur le canapé. Ces éléments tiennent sur une page.',
      '**Démarche 2 : prévenir le bailleur par son canal habituel, puis par écrit.** Un appel, un passage à l’accueil ou l’espace locataire ouvre la demande. Relevez la date, l’objet, le numéro de dossier si l’on vous en donne un. Envoyez ensuite un message qui reprend l’essentiel, par exemple : « Je vous signale la présence de puces dans mon logement, constatée le [date] dans [pièces]. Vous trouverez les photos jointes. Je vous remercie de m’indiquer par écrit la suite que vous donnez à cette demande et le traitement prévu, y compris dans les parties communes si elles sont concernées. »',
      '**Démarche 3 : soigner l’animal et nettoyer, sans attendre la réponse.** Ces gestes n’effacent pas votre signalement. Prenez vos photos d’abord, puis rendez-vous chez le vétérinaire, lavage à 60 °C, aspiration lente. Conservez la facture vétérinaire et une note des dates de ménage. Elles montrent que vous avez agi, quelle que soit l’origine retenue plus tard.',
      '**Démarche 4 : relancer avec méthode.** Pas de réponse claire ? Adressez une lettre recommandée avec avis de réception qui rappelle le premier message et y joint les mêmes preuves. Continuez à payer votre loyer : l’interrompre vous placerait en défaut. Avant d’engager une dépense que vous espérez vous faire rembourser, demandez un **accord écrit** ; un remboursement n’a rien d’automatique.',
      '**Démarche 5 : se faire accompagner.** Une association de locataires connaît les usages du bailleur. L’ADIL informe gratuitement sur le droit du logement. Un conciliateur de justice peut réunir les deux parties. À chacun, montrez la même page de faits et la copie des courriers, sans enrichir l’histoire. Notre guide [nuisibles et location : qui doit payer](/blog/nuisibles-location-copropriete-qui-paie) complète ces étapes, notamment pour les parties communes.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Trappes (78190) : quatre étapes, et les documents à garder à chacune',
    etapes: [
      { t: 'Le devis : gratuit, écrit, conservé', x: 'Vos photos et la surface suffisent pour commencer. Un appartement se traite à partir de **120 € TTC** ; une maison reçoit un devis à part. Si vous attendez une décision du bailleur, transmettez-lui ce document avant toute commande : c’est à lui de dire s’il l’accepte ou s’il mandate sa propre entreprise.' },
      { t: 'L’inspection : ce qui est vu, là où c’est vu', x: 'Le technicien examine les lieux de couchage, les tapis, les plinthes, les fentes, les placards bas et, si l’accès est possible, votre cave. Il vous explique ce qu’il trouve et ce qu’il ne trouve pas. Prenez vos propres notes au fil de la conversation, pièce par pièce.' },
      { t: 'L’application : une réponse aux adultes et aux jeunes', x: 'Nous traitons les sols et les textiles atteints avec un insecticide professionnel et un **régulateur de croissance**, qui bloque l’évolution des œufs et des larves. Une vapeur sèche assainit les tissus trop épais pour la machine. Les consignes de retour dans les pièces vous sont données avant le début.' },
      { t: 'L’attestation : la dernière pièce du dossier', x: 'Elle montre qu’une désinsectisation a eu lieu. Envoyez-en une copie à votre bailleur et rangez l’original avec le bail. Notez ensuite les puces aperçues les jours suivants. Si un second passage devient utile, ce relevé permet d’en discuter sur des bases précises.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Trappes (78190) : cinq dossiers types de locataires, du plus simple au plus discuté',
    cas: [
      { t: 'Un chat, un appartement, aucune partie commune touchée', x: 'Situation type la plus lisible : l’animal est porteur, les larves sont sous son panier, la voisine n’a rien remarqué. Le locataire informe le bailleur, soigne son chat et fait traiter son logement à ses frais. Contester l’évidence retarderait seulement le jour où le salon redevient agréable.' },
      { t: 'Des puces le jour de l’emménagement', x: 'Imaginons une famille qui reçoit les clés d’un trois-pièces vidé depuis un moment. Au premier passage, les chevilles sont atteintes. Elle photographie les plinthes et les cocons, demande sans tarder que l’état des lieux soit complété, et le confirme par écrit le lendemain. Une date proche de l’entrée donne du poids à l’hypothèse d’une infestation antérieure.' },
      { t: 'Trois foyers de la même cage d’escalier', x: 'Cas type où l’union sert vraiment. Chacun remplit sa page de faits, puis un courrier commun réunit les trois. Le bailleur peut alors faire vérifier la cave, le local à poussettes et la présence de rongeurs. Traiter une seule porte ne répondrait qu’à une partie de la question.' },
      { t: 'Des nids de souris derrière la gaine', x: 'Pas de chien, pas de chat, mais des crottes dans le placard technique et quelques puces dans le couloir. Le signalement mentionne les deux nuisibles, avec des photos distinctes. Le remède aussi est double : voyez notre page [dératisation à Trappes](/deratisation/trappes) pour ce qui concerne les rongeurs.' },
      { t: 'Le voisin accuse, le bailleur hésite', x: 'Situation type d’un différend : le locataire du dessous affirme que les puces descendent de chez vous. Montrez votre dossier, proposez une date d’inspection, évitez les échanges dans l’escalier. Une puce ne traverse pas une dalle de béton. Si le ton monte, laissez l’écrit et le conciliateur faire leur travail.' },
    ],
  },
  quiPaie: {
    titre: 'Puces dans un logement social ou privé de Trappes : ce que dit la règle, ce que montre le dossier',
    paras: [
      'Le point de départ est **l’article 6 de la loi du 6 juillet 1989** : le bailleur remet un logement décent, exempt de toute infestation d’espèces nuisibles et parasites. Des puces établies avant votre arrivée se rattachent à cette obligation. Encore faut-il pouvoir le montrer, d’où l’intérêt de l’état des lieux, des clichés datés et d’un signalement rapide.',
      'Quand l’infestation vient d’un animal du foyer, la dépense revient plutôt au locataire. Entre ces deux cas, bien des situations restent discutables : ancien occupant et chat récent, cave commune et tapis récupéré, voisin infesté. **Personne ne peut trancher au téléphone**, ni nous, ni l’accueil du bailleur. L’ADIL aide à comprendre ses droits à partir de documents réels.',
      'Les caves, halls et locaux partagés dépendent du bailleur ou, en copropriété, du syndic. Le coût de leur désinsectisation peut être répercuté en partie dans les charges récupérables ; lisez votre décompte annuel si vous souhaitez le vérifier. Les **34,1 %** de ménages propriétaires commandent directement le traitement de leur logement, et passent par le syndic pour le reste de l’immeuble.',
    ],
  },
  faq: [
    { q: 'J’habite un HLM à Trappes : dois-je appeler le bailleur ou une entreprise en premier ?', a: 'Le bailleur d’abord, par écrit, si vous pensez que la prise en charge lui revient ou si une partie commune est touchée. Vous pouvez demander notre devis en parallèle, il est gratuit et n’engage à rien. Attendez en revanche une réponse écrite avant de commander si vous comptez sur un remboursement.' },
    { q: 'Que mettre exactement dans mon courrier ?', a: 'Votre nom, l’adresse complète avec étage et porte, la date de découverte, les pièces atteintes, la présence ou non d’animaux, et une demande claire de réponse écrite. Joignez deux ou trois photos numérotées. Inutile d’écrire plusieurs pages : un texte court se lit et se transmet mieux.' },
    { q: 'Un courriel suffit-il ou faut-il une lettre recommandée ?', a: 'Un courriel ou l’espace locataire convient pour le premier signalement, à condition d’en garder une copie datée. La lettre recommandée devient utile quand la réponse tarde, quand le désaccord porte sur la prise en charge ou quand une date compte vraiment, comme celle d’un emménagement.' },
    { q: 'Le gardien a dit qu’il s’en occupait : est-ce assez ?', a: 'C’est un bon début, pas une preuve. Remerciez-le et envoyez le jour qui suit un message au bailleur : « Comme évoqué avec votre gardien, je vous confirme… ». Vous évitez ainsi qu’un congé ou un changement d’équipe efface votre demande.' },
    { q: 'Mon bailleur envoie sa propre entreprise : puis-je refuser ?', a: 'Mieux vaut éviter, car un refus peut bloquer le traitement de l’immeuble. Demandez plutôt la date, la durée d’absence des pièces et la préparation attendue. Si un empêchement sérieux existe, un nourrisson ou une maladie respiratoire par exemple, exposez-le par écrit et proposez un autre créneau.' },
    { q: 'Puis-je déduire le traitement de mon loyer ?', a: 'Non, pas de votre propre chef. Retenir une somme peut créer un impayé, même quand votre demande paraît juste. Payez le loyer, conservez les factures, réclamez un accord écrit et consultez l’ADIL si la discussion n’avance pas.' },
    { q: 'Comment prouver que les puces étaient là avant mon arrivée à Trappes ?', a: 'Par la date surtout : photos du premier jour, mention à l’état des lieux ou message envoyé dans les heures ou les jours qui suivent. Le témoignage du voisin sur la durée de vacance peut aider. Après plusieurs mois avec un animal, la démonstration devient bien plus difficile.' },
    { q: 'Les trois autres appartements de mon palier sont infestés : que faire ensemble ?', a: 'Écrivez une lettre commune, avec une ligne par logement : nom, porte, date, animaux, pièces. Envoyez-la en un seul exemplaire et gardez chacun une copie. Le bailleur dispose alors d’une vision d’ensemble et peut décider d’inspecter la cave ou les gaines.' },
    { q: 'Les travaux de rénovation dans mon immeuble peuvent-ils faire sortir des puces ?', a: 'Les vibrations et les allées et venues peuvent réveiller des cocons présents dans un local resté calme ; elles ne créent pas de puces. Un chantier peut aussi déranger des rongeurs. Si les piqûres commencent avec les travaux, signalez-le comme une coïncidence de dates à vérifier, non comme une certitude.' },
    { q: 'J’ai récupéré un canapé en bas de l’immeuble : ai-je pu ramener des puces ?', a: 'C’est possible si un animal y dormait. Retournez les coussins, ouvrez les coutures à la lampe, regardez les fentes. En cas de doute, ne le redescendez pas dans le hall : vous exposeriez vos voisins. Isolez-le dans une pièce facile à aspirer et envoyez-nous des photos.' },
    { q: 'Combien coûte le traitement si je le paie moi-même ?', a: 'Pour un appartement, à partir de **120 € TTC**. Le nombre de pièces, les tapis et le mobilier font évoluer le devis. Une maison des quartiers pavillonnaires est chiffrée à part. Retrouvez les éléments du calcul sur [les prix du traitement des puces](/tarifs/puces).' },
    { q: 'Intervenez-vous le dimanche ou tard le soir à Trappes ?', a: 'Oui, les deux. Dites-nous vos contraintes de travail, l’étage, la présence d’un ascenseur et le code d’accès. Une situation d’**urgence** avec un bébé ou une personne fragile se précise dès le premier appel, pour organiser la préparation et l’occupation des pièces.' },
    { q: 'Dois-je vider entièrement mon appartement avant votre venue ?', a: 'Non. Le sol, le dessous des meubles légers et le tour des lits doivent être accessibles ; les armoires fermées et hautes restent en place. Pour un logement très occupé, regroupez les jouets et les chaussures dans des bacs, puis passez l’aspirateur. Le technicien adapte la suite à ce qu’il voit.' },
    { q: 'Un fumigène acheté au supermarché peut-il me dispenser du reste ?', a: 'Non. L’université du Kentucky déconseille les fumigènes contre les puces. Le brouillard ne pénètre pas dans les fissures ni sous les meubles. Dans un immeuble, vous gêneriez en plus vos voisins et vous perdriez une date utile. Laissez le produit à un technicien certifié.' },
    { q: 'Comment distinguer des puces des cafards ou des punaises dans mon signalement ?', a: 'La puce bondit et se loge au sol ; le cafard court vers l’ombre, près de l’eau et de la nourriture ; la punaise de lit marche lentement et vit autour du matelas. Une photo évite l’erreur. L’outil [quel nuisible avez-vous chez vous](/identifier-nuisible) aide à écrire le bon mot.' },
    { q: 'Je vois encore des puces dix jours après la désinsectisation : dois-je écrire de nouveau au bailleur ?', a: 'Notez-le, sans conclure à un échec. Des adultes peuvent quitter leur cocon pendant environ deux semaines. Informez l’entreprise qui est venue et poursuivez l’aspiration. Si l’activité dure plus de quatre semaines, un nouveau message au bailleur, accompagné du relevé, est justifié.' },
    { q: 'Mon chien doit-il être soigné si le bailleur traite l’appartement ?', a: 'Oui, et ce rendez-vous dépend de vous. Aucun intervenant du bâtiment ne traite les animaux, notre équipe non plus. Montrez au vétérinaire l’insecte ou la photo, puis suivez son calendrier. Un chien laissé sans soin peut remettre des œufs sur un sol fraîchement assaini.' },
    { q: 'Les puces présentent-elles un danger pour un bébé qui rampe ?', a: 'Les piqûres et le grattage sont la gêne la plus commune. Un ténia peut, dans de rares cas, se transmettre à un enfant qui avale une puce porteuse. Installez le bébé sur une surface lavable et surélevée du tapis, aspirez son espace de jeu, et parlez au médecin de toute réaction qui vous inquiète.' },
    { q: 'Avec quoi puis-je relire mon dossier avant de l’envoyer ?', a: 'Avec trois questions simples. La date est-elle écrite ? L’insecte est-il reconnaissable ? La demande est-elle formulée ? Si oui, envoyez. Pour comprendre ce que vous décrivez, le guide [tout savoir sur les puces](/blog/puces-tout-savoir) présente les stades et les cachettes.' },
    { q: 'Venez-vous aussi dans les villes qui touchent Trappes ?', a: 'Oui. À l’est, notre page [puces à Montigny-le-Bretonneux](/puces/montigny-le-bretonneux) s’adresse aussi à ceux qui travaillent dans l’agglomération. Élancourt, Plaisir, Bois-d’Arcy, Magny-les-Hameaux et Le Mesnil-Saint-Denis sont voisines également. Vue d’ensemble : [puces en Yvelines](/puces/yvelines).' },
  ],
  faqComplete: true,
  sources: [GEO, WIKI_T, INSEE, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, UC_IPM_PUCES, KENTUCKY_602, NPIC_PUCES, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Puces en location à Trappes : votre dossier résumé en sept points',
      points: [
        '**Identifier** : une puce photographiée vaut mieux qu’un mot vague.',
        '**Dater** : premières marques, arrivée dans le logement, arrivée de l’animal.',
        '**Écrire** : au bailleur nommé sur le bail, avec copie conservée.',
        '**Agir** : vétérinaire, lavage et aspiration sans attendre la réponse.',
        '**Relancer** : lettre recommandée, puis association, ADIL ou conciliateur.',
        '**Payer son loyer** : toujours, même en plein désaccord.',
        '**Traiter** : dès 120 € TTC l’appartement, garantie d’un an et attestation.',
      ],
    },
    barometre: 'Les pourcentages sur Trappes viennent du recensement et portent sur les ménages et leur statut d’occupation. Ils ne disent pas où se trouvent des puces, et aucun quartier n’est ici présenté comme infesté.',
    interventionNote: 'Votre bailleur demande en quoi consiste la prestation avant de répondre ? Joignez le lien de notre page [traitement contre les puces, la méthode complète](/services/puces). Elle décrit le travail sans parler de votre cas personnel.',
    methodes: {
      titre: 'Se débarrasser des puces dans un appartement de Trappes : chaque moyen, et la trace qu’il laisse',
      intro: 'Tous ces moyens ont une utilité, aucun ne gagne seul. Nous indiquons aussi ce qu’il est bon de noter, car un dossier se construit au fil des gestes.',
      items: [
        { t: 'Le soin vétérinaire', x: 'Il protège l’animal et arrête la ponte sur son dos. **À garder** : la facture ou le compte rendu, avec la date. Le choix du médicament ne se discute ni avec nous, ni avec un voisin qui « a la même chose à la maison ».' },
        { t: 'Le lavage des textiles', x: 'Panier, plaids et housses supportent en général 60 °C ; vérifiez l’étiquette. Portez-les à la machine dans un sac fermé, surtout si la laverie se trouve hors de chez vous. **À noter** : le jour, et les textiles que vous n’avez pas pu laver.' },
        { t: 'L’aspiration', x: 'Elle ôte l’essentiel des œufs d’une moquette, pas les larves accrochées. Passez-la le long des murs et sous le lit. **À photographier avant** : les larves, les cocons, les grains noirs. Jetez le sac fermé dans le conteneur, sans l’entreposer sur le palier.' },
        { t: 'La vapeur sèche', x: 'Réservée au technicien, elle s’emploie sur une banquette, un matelas, un tapis épais. Son action est immédiate et locale. **À demander** : quels textiles ont été passés, et lesquels doivent encore être lavés.' },
        { t: 'Le traitement professionnel des sols', x: 'Il agit sur la durée grâce au régulateur de croissance. **À conserver** : le devis, la date, l’attestation. Ne lessivez pas les bords de pièces avant d’y être autorisé, vous retireriez ce qui protège la suite.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que notre société de désinsectisation apporte à un locataire ou à un bailleur de Trappes',
      items: [
        { t: 'Un nom exact sur l’insecte', x: 'Puce, punaise ou autre chose : l’identification se fait sur photo ou sur place, et vos courriers cessent de parler d’« insectes ».' },
        { t: 'Une parole mesurée', x: 'Nous n’écrivons pas que le bailleur est fautif ni que le locataire est négligent. Nous décrivons, vous et lui discutez.' },
        { t: 'Un prix connu avant la décision', x: 'Le devis gratuit peut être montré à un proche, à une association, au bailleur. Aucune intervention ne démarre sans votre accord ou celui du donneur d’ordre.' },
        { t: 'Des rendez-vous compatibles avec le travail', x: 'Horaires postés, enfants à l’école, trajets en train : nous proposons aussi le soir, le samedi et le dimanche, selon les disponibilités.' },
        { t: 'De la discrétion', x: 'Un véhicule banalisé évite les questions au pied de l’immeuble. Demandez-le au téléphone.' },
        { t: 'Un regard sur les rongeurs', x: 'Une gaine ouverte, des crottes, un nid : la recherche ne s’arrête pas aux animaux de compagnie.' },
      ],
    },
    attente: {
      titre: 'À Trappes, entre le signalement et le traitement : protéger sa famille et ses preuves',
      faire: [
        'Ranger **photos, courriers et factures** dans un même dossier, sur papier ou sur téléphone.',
        'Demander au bailleur **qui viendra**, quand, et ce qu’il faut préparer.',
        'Laver le **couchage de l’animal** et le remettre sur un sol aspiré.',
        'Garder les **chaussures et cartables** en hauteur, loin du tapis touché.',
        'Prévenir la **famille ou les amis** qui amènent un chien le dimanche.',
      ],
      eviter: [
        'Arrêter le **paiement du loyer** pour faire pression.',
        'Jeter le matelas ou le canapé **avant l’inspection**, puis réclamer son prix.',
        'Traiter soi-même la **cave commune** ou la porte d’un voisin.',
        'Publier la **photo d’un logement voisin** ou le nom d’une famille.',
        'Répondre à un appel important **sans confirmer par écrit** ce qui a été convenu.',
      ],
      note: 'Vous n’avez aucun animal et l’on vous répond pourtant que « c’est votre chat » ? L’article [puces sans animal domestique](/blog/puces-maison-sans-animal) présente les autres origines possibles, à mentionner calmement dans votre courrier.',
    },
    tarifsIntro: 'Que la dépense soit à votre charge ou à celle du bailleur, le calcul est le même : surface, pièces atteintes, textiles, accès. L’appartement commence à 120 € TTC. Le devis est gratuit et peut accompagner votre demande de prise en charge.',
    garantie: {
      titre: 'Garantie 1 an après un traitement des puces à Trappes : la page à ajouter au dossier',
      paras: [
        'Pendant un an, si les puces se maintiennent ou reparaissent dans le logement que nous avons traité, vous pouvez nous rappeler. Ayez sous la main la date du passage, le relevé des insectes vus et les changements récents : nouvel animal, meuble reçu, cave rouverte. L’inspection reprend, et un traitement supplémentaire est fait si besoin.',
        'Quelques apparitions dans les premiers temps restent normales, puisque le produit ne pénètre pas dans un cocon fermé. Le bon indicateur est la pente : dix puces, puis quatre, puis une. Un voisin infesté ou une partie commune oubliée peut contrarier cette baisse ; prévenez alors aussi le bailleur, qui seul peut faire ouvrir ces accès.',
      ],
    },
    pros: {
      titre: 'Bailleurs, syndics et entreprises de Trappes : répondre à un signalement de puces sans perdre de temps',
      intro: 'Un signalement bien reçu évite dix relances. Nous travaillons avec les gestionnaires sur devis, remettons une attestation et adaptons les horaires aux occupants.',
      items: [
        { t: 'Bailleurs sociaux', x: 'Demandez au locataire la photo, la date et les pièces, puis regroupez les demandes par cage d’escalier. Une cave commune, un logement voisin ou des rongeurs se vérifient quand les faits y conduisent.' },
        { t: 'Syndics de copropriété', x: 'Le conseil syndical ouvre les locaux, nous inspectons et chiffrons. Le règlement et la commande du syndic encadrent l’intervention dans les parties communes, chaque logement restant sous la responsabilité de son occupant ou de son bailleur.' },
        { t: 'Hôtels', x: 'La ville compte **deux hôtels totalisant 117 chambres** (Insee). Une chambre signalée se met à part, son linge aussi, et l’on interroge le séjour précédent avant de traiter.' },
        { t: 'Commerces, bureaux et foyers', x: 'Une réserve, une moquette, un salon commun : nous recherchons la source, puis choisissons un horaire où la zone peut rester vide. La direction reçoit les consignes à relayer.' },
      ],
    },
    prevention: {
      titre: 'Garder un logement sans puces à Trappes : cinq habitudes de locataire averti',
      items: [
        { t: 'Un état des lieux à genoux', x: 'À l’entrée, regardez les plinthes et le fond des placards avec une lampe. Une remarque écrite ce jour-là vaut dix courriers l’année suivante.' },
        { t: 'Un carnet pour l’animal', x: 'Dates des soins vétérinaires, lavages du panier, visites d’autres chiens : quelques lignes suffisent et rassurent en cas de litige.' },
        { t: 'Un tri à la cave', x: 'Un tapis roulé, une vieille couverture ou un matelas y servent d’abri. Gardez des caisses fermées et signalez une porte ou un grillage cassé.' },
        { t: 'Une réserve sur les meubles de rue', x: 'Un fauteuil offert sur le trottoir peut avoir une histoire. Mieux vaut le laisser que d’introduire des œufs dans une chambre d’enfant.' },
        { t: 'Un message dès la première puce', x: 'Au bailleur si l’immeuble paraît concerné, à vos proches si un animal circule. Signalé tôt, le problème reste petit.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Trappes (78190) : le bailleur n’a pas répondu et la nuit approche',
      paras: [
        'Vous ne réglerez pas la question administrative ce soir. Occupez-vous du confort : une chambre aspirée, des draps propres qui ne touchent pas le sol, l’animal sur un carrelage, son couchage dans un sac. Photographiez avant de nettoyer, puis envoyez le message au bailleur, même tard. Si une réaction s’étend, si quelqu’un respire mal ou se sent faible, le 15 passe avant tout.',
        'Pour un conseil ou un rendez-vous, notre numéro est le **07 68 07 72 19**, et WhatsApp reçoit vos photos. En cas d’urgence, dites aussi si vous êtes locataire et si une demande est en cours. L’exterminateur vous indiquera les options, y compris attendre la réponse écrite quand cela vaut mieux pour vous. Vous décidez ensuite du traitement et de l’**élimination** des puces, en connaissance de cause.',
      ],
    },
    mairieNote: 'La mairie de Trappes ne remplace pas votre bailleur et ne règle pas un litige de location. Tournez-vous vers elle pour un animal errant ou des rongeurs sur l’espace public. Si l’état général du logement met la santé en jeu, demandez-lui quel service peut vous orienter.',
  },
}

export default fiche
