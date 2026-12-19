// Puces au Kremlin-Bicêtre : page refondue sur le modèle de Créteil (19/12/2026).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/le-kremlin-bicetre.txt (extrait Wikipédia) et infos.py ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94043', 'Le Kremlin-Bicêtre')
const WIKI = wiki('Le Kremlin-Bicêtre', 'logement, avenue de Fontainebleau, hôpital, carrières, espaces verts, transports')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Studio loué à deux pas de la station Hôpital Bicêtre, immeuble de rapport sur l’avenue de Fontainebleau, maison basse d’un ancien lotissement, appartement retrouvé après des semaines d’absence : au Kremlin-Bicêtre, la puce s’installe là où vit un animal, ou là où il a vécu. Nous remontons d’abord sa piste, puis le traitement couvre chaque pièce touchée.',
  societe: {
    titre: 'Société de désinsectisation au Kremlin-Bicêtre (94270) : chasser les puces du parquet avant celles du pelage',
    paras: [
      'Instinctivement, on fouille le poil du chien ou du chat. Mauvaise cible : quand une maison est envahie, une puce sur vingt seulement (**5 %**) se tient sur l’animal, et les **95 %** qui manquent à l’appel vivent au sol, encore œufs, larves ou nymphes en cocon, entre moquette, joints de parquet, coussins et panier. Notre **société de désinsectisation** concentre donc son traitement sur cette population cachée chaque fois qu’elle vient au Kremlin-Bicêtre.',
      'La commune loge **24 110 personnes** sur **1,54 km²** (Insee) et vit presque tout entière en étage : Wikipédia relève **93,6 %** d’appartements dans le parc de 2020, et à peine **28,2 %** d’habitants propriétaires de leur toit. Ville de locataires, donc, où les baux s’enchaînent entre l’**avenue de Fontainebleau**, l’**hôpital Bicêtre** et les rues tracées derrière l’ex-nationale 7. Chaque remise de clés peut réveiller les cocons d’un précédent occupant.',
      'Nos techniciens **Certibiocide** partent de **Saint-Maurice**, du lundi au dimanche, y compris en soirée. Quand des rongeurs de cave ont amené les puces, nous enchaînons avec une [dératisation au Kremlin-Bicêtre](/deratisation/le-kremlin-bicetre) ou une intervention contre les [souris au Kremlin-Bicêtre](/souris/le-kremlin-bicetre) ; et si vos boutons évoquent plutôt un autre insecte, la page [punaises de lit au Kremlin-Bicêtre](/punaises-de-lit/le-kremlin-bicetre) aide à trancher.',
    ],
  },
  chiffres: [
    { valeur: '15 647 hab/km²', texte: 'au Kremlin-Bicêtre, soit 24 110 résidents serrés sur 1,54 km² : chiens et chats y vivent dans des pièces chauffées douze mois sur douze, un confort dont profitent aussi les larves du plancher.', source: GEO },
    { valeur: '9 %', texte: 'du parc était inoccupé en 2020 d’après Wikipédia. Attention : des puces peuvent dormir au cocon dans un appartement vide et n’en sortir qu’avec les prochains arrivants (université du Kentucky).', source: WIKI },
    { valeur: '50 %', texte: 'des puces d’une maison sont encore des œufs ; viennent ensuite les larves (35 %), les cocons (10 %) et, bons derniers, les adultes (5 %). Ceux qui sautent sur vos chevilles ne sont que la pointe émergée.', source: WIKI_FLEA },
    { valeur: '25 œufs', texte: 'chaque jour pour une femelle de puce du chat, soit 1 000 à 2 000 sur toute son existence : trois ou quatre adultes ramenés d’une cour suffisent à ensemencer un tapis.', source: WIKI_FELIS },
  ],
  quartiers: {
    titre: 'Puces au Kremlin-Bicêtre : de l’ex-RN 7 aux pelouses, cinq lieux passés au crible',
    intro: 'Sur à peine plus d’un kilomètre et demi carré se côtoient une grande artère marchande, un domaine hospitalier, deux parcs et des équipements de quartier. La puce n’a que faire des adresses : elle suit l’hôte qui la nourrit. Tour d’horizon de ce qui l’aide ou la freine, lieu par lieu.',
    zones: [
      {
        nom: 'Avenue de Fontainebleau : immeubles de rapport et planchers anciens',
        texte: 'Première commune rencontrée par l’ancienne **route nationale 7** au sortir de la porte d’Italie, Le Kremlin-Bicêtre a grandi le long de l’**avenue de Fontainebleau**, jadis bordée de dépôts de tramways et d’omnibus, d’immeubles de rapport et d’un grand marché. Dans ces vieux bâtiments, les **parquets** ont joué avec les décennies : les larves s’enfoncent entre deux lames, hors de portée de la brosse. Le traitement suit donc les rainures du plancher une pièce après l’autre, au lieu de se limiter au tapis où l’animal fait sa sieste.',
        photo: photoVille('le-kremlin-bicetre', 'avenue-de-fontainebleau.jpg', 'Façades d’immeubles et vitrines de commerces le long de l’avenue de Fontainebleau', 'Sur l’**avenue de Fontainebleau**, derrière les façades anciennes, des planchers aux lames disjointes où les larves de puces trouvent refuge.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Fontainebleau_-_Le_Kremlin-Bic%C3%AAtre_(FR94)_-_2021-10-24_-_1.jpg'),
      },
      {
        nom: 'Autour du domaine hospitalier, de la faculté et du métro',
        texte: 'Le passé de la commune se lit dans celui de **Bicêtre** : château médiéval incendié à plusieurs reprises, puis hôpital fondé en **1632**, successivement hospice, prison et asile. Le site accueille aujourd’hui un grand centre hospitalier, une **faculté de médecine** et une école de **soins infirmiers** (Wikipédia, état de 2010), au bout de la station **Hôpital Bicêtre** sur la **ligne 14**. Vous emménagez dans le coin pour des études ou un poste ? Retenez ce scénario : un prédécesseur propriétaire d’un chat laisse parfois derrière lui des cocons qui n’attendaient qu’un nouvel hôte.',
        photo: photoVille('le-kremlin-bicetre', 'hopital-chapelle.jpg', 'Planche de dessins anciens montrant l’hôpital de Bicêtre, sa porte d’entrée et sa chapelle', 'Bicêtre dessiné au XIXe siècle : aux abords du domaine, piqué sans animal dans un logement repris en cours d’année, on soupçonne d’abord le locataire précédent.', 'Leymonnerye, Léon (1803 - 1879), dessinateur', 'CC0', 'https://commons.wikimedia.org/wiki/File:Bic%C3%AAtre_Porte_de_la_Chapelle._D.8021(807).jpg'),
      },
      {
        nom: 'Square des Tortues, dans le parc de Bicêtre',
        texte: 'Face aux bâtiments hospitaliers, le **parc de Bicêtre** aligne pavés, graminées hautes et pelouses, avec les jeux du **square des Tortues**. Les familles s’y installent sur l’herbe, et elles ont raison de ne pas trop s’inquiéter : les rayons du soleil déshydratent les jeunes puces, si bien qu’un gazon dégagé ne leur vaut rien. Le danger, s’il existe, loge dans un massif épais et humide où un animal aurait passé la nuit. Pour un enfant qui rentre du parc les mollets piqués, songez aussi aux moustiques avant d’accuser la puce.',
        photo: photoVille('le-kremlin-bicetre', 'square-des-tortues.jpg', 'Aire de jeux du square des Tortues avec demi-sphères en acier, hamac et ganivelle dans le parc de Bicêtre au Kremlin-Bicêtre', 'Les jeux du **square des Tortues** : au grand soleil, les jeunes puces se dessèchent, d’où leur goût pour l’ombre humide des massifs.', 'Société d’histoire locale et de protection du patrimoine de Villejuif', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Kremlin-Bic%C3%AAtre_-_parc_de_Bic%C3%AAtre_-_square_des_Tortues_01.jpg'),
      },
      {
        nom: 'Parc Pinel : le seul grand jardin de la ville',
        texte: 'Wikipédia ne s’en cache pas : la ville manque d’espaces verts au regard de sa population, et le **parc Pinel** demeure l’unique parc d’une surface notable. Sur un territoire bâti à plus de 90 % (même source), promeneurs et enfants y convergent, et c’est sans doute là que vous sortez votre chien si vous en avez un. Ce qui l’expose : les buissons humides et les rencontres avec d’autres bêtes. Avant de regagner un appartement surchauffé, la meilleure assurance reste une pipette ou un comprimé renouvelé selon l’ordonnance du vétérinaire.',
        photo: photoVille('le-kremlin-bicetre', 'batiment-pinel.jpg', 'Le petit bâtiment du parc Pinel sous la neige', 'Le **parc Pinel** enneigé : dehors, le froid freine la puce ; derrière un radiateur, son cycle ne connaît pas de pause hivernale.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:B%C3%A2timent_Parc_Pinel_Kremlin_Bic%C3%AAtre_1.jpg'),
      },
      {
        nom: 'Gymnases, stade des Esselières : un faux suspect',
        texte: 'Trois gymnases municipaux, dont **Jacques-Ducasse** et sa voûte en arcs de bois, le **stade des Esselières**, une piscine intercommunale : la ville est bien équipée. Y ramasse-t-on des puces ? Guère. L’adulte se nourrit sur un hôte vivant et ses œufs roulent là où celui-ci se couche, ni sur un tapis de gym ni sur un banc de vestiaire. Votre enfant revient de l’entraînement avec des boutons aux chevilles ? Cherchez plutôt à la maison : corbeille du chat, canapé, descente de lit.',
        photo: photoVille('le-kremlin-bicetre', 'gymnase-jacques-ducasse.jpg', 'Intérieur du gymnase Jacques-Ducasse avec sa voûte en arcs de bois et ses gradins au Kremlin-Bicêtre', 'Le **gymnase Jacques-Ducasse** : un lieu public sans hôte à quatre pattes, donc peu propice aux puces.', 'Remi Mathis', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Le_Kremlin-Bic%C3%AAtre_-_Gymnase_Jacques-Ducasse.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre images pour identifier une puce au Kremlin-Bicêtre, de l’œuf à la piqûre',
    intro: 'On sent les démangeaisons bien avant d’apercevoir le coupable. Ces clichés montrent l’insecte adulte, deux de ses formes immatures et la trace qu’il laisse sur la peau. Toujours un doute ? Prenez la bestiole en photo et envoyez-la sur WhatsApp : l’avis de notre technicien ne coûte rien.',
    items: [
      {
        nom: 'L’adulte, minuscule acrobate brun',
        texte: 'Entre 1 et 3 mm, couleur chocolat, le corps comme écrasé latéralement pour filer entre les poils : aucune aile, mais des pattes postérieures qui l’envoient à **18 cm** vers le haut et **33 cm** vers l’avant. Qu’il s’agisse d’un chien ou d’un chat, plus de **90 %** des spécimens prélevés sur ces animaux sont des puces du chat. Et ces sauteuses ne pèsent que **5 %** de l’effectif total.',
        photo: { ...PH_PUCE, legende: 'La **puce du chat**, la même qui assaille les maîtres de chiens dans les appartements kremlinois.' },
      },
      {
        nom: 'La larve, ver pâle des moquettes',
        texte: 'Fine, blanchâtre, sans la moindre patte, elle ne grimpe jamais sur l’animal : son monde, ce sont les fibres d’un tapis, le dessous du canapé, les rainures d’un plancher. Elle compte pour **35 %** de la colonie. L’aspirateur s’en sort mal avec elle : environ **90 %** des œufs d’une moquette partent dans le sac, mais **15 à 27 %** des larves seulement. Raison pour laquelle un traitement des sols s’ajoute au ménage.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce**, habitante des tapis et des planchers d’un logement du Kremlin-Bicêtre, jamais du pelage.' },
      },
      {
        nom: 'Le cocon, abri de longue durée',
        texte: 'Avant sa métamorphose, la larve s’entoure d’une coque si discrète qu’on la prend pour un grain de poussière, contre une plinthe ou sous un meuble. La puce formée y patiente **jusqu’à 12 mois** au frais et peut retarder sa sortie tant que personne n’occupe les lieux (université du Kentucky). C’est pour cela que des adultes surgissent encore une quinzaine de jours après notre traitement avec régulateur de croissance.',
        photo: { ...PH_COCONS, legende: 'Une rangée de **cocons** contre une plinthe : dans un appartement inoccupé de la commune, ils guettent le futur locataire.' },
      },
      {
        nom: 'La piqûre, signature au ras du sol',
        texte: 'Plusieurs petites papules rouges, groupées, qui démangent sur la cheville ou le mollet : c’est la hauteur du bond qui fixe la zone visée. Les punaises de lit ou les moustiques ne laissent pas des marques identiques ([puce, punaise ou moustique : comparer les piqûres](/blog/piqures-punaise-puce-ou-moustique-difference)). Si une lésion rougit, chauffe ou suinte, montrez-la au pharmacien ou au médecin.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** en grappe : au Kremlin-Bicêtre comme ailleurs, la cheville trinque la première.' },
      },
    ],
  },
  local: {
    titre: 'Vivre au Kremlin-Bicêtre avec des puces : baux qui tournent, appartements vides, caves et courettes',
    paras: [
      'Moins de trois habitants sur dix possèdent leur logement ici (**28,2 %**, quand le Val-de-Marne en compte **44,8 %**, selon Wikipédia). Avec une telle proportion de locataires, les entrées dans les lieux se succèdent, et un risque passe sous le radar : le studio briqué où vivait un matou. Les cocons ont résisté au ménage de départ, et les démangeaisons commencent avec le déballage des cartons. Photographiez, conservez l’état des lieux d’entrée, puis adressez un courrier au bailleur ([puces au retour de vacances ou dans un logement inoccupé](/blog/puces-retour-de-vacances-logement-vide)).',
      'Deuxième donnée qui compte : un logement sur onze environ (**9 %**) était vacant en 2020. Porte fermée ne veut pas dire logement assaini. D’après l’université du Kentucky, l’éclosion des adultes peut être repoussée tant qu’aucun occupant ne revient ; l’université de Californie précise qu’une nymphe achevée survit jusqu’à un an dans sa coque si la pièce reste fraîche. Le raisonnement vaut au retour des congés : au soir de votre arrivée, aspirateur dans chaque pièce, sac noué puis descendu au conteneur.',
      'Le sous-sol a été creusé pour son calcaire, en galeries comme à ciel ouvert, et les immeubles anciens ont conservé leurs **caves**. Les rongeurs s’y abritent, or le NPIC, centre américain d’information sur les pesticides, signale que rongeurs et animaux sauvages peuvent faire entrer des puces dans une habitation. Rez-de-chaussée piqué, aucun chat ni chien à la maison : regardez sous vos pieds (crottes de souris, chat errant sous l’escalier). Notre article [puces à la maison sans animal](/blog/puces-maison-sans-animal) passe ces hypothèses en revue, et la [dératisation au Kremlin-Bicêtre](/deratisation/le-kremlin-bicetre) se mène dans la foulée si un rongeur se confirme.',
      'Derrière l’avenue, jusqu’aux murs de l’hôpital, des pavillons sont apparus dès la fin du XIXe siècle, puis des lotissements, le long de rues rebaptisées Danton, Quatorze-Juillet ou Convention. Ces maisons ne pèsent plus que **5,5 %** des logements, mais certaines gardent une courette où les chats viennent se coucher. Quant à la saison, le cycle de la puce boucle en **12 à 174 jours** selon chaleur et humidité ; dans un immeuble chauffé, il continue en plein hiver, et une invasion repérée en janvier appelle le même traitement qu’en plein été.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces au Kremlin-Bicêtre (94270) : notre visite, étape après étape',
    etapes: [
      { t: 'L’interrogatoire, avant tout chiffrage', x: 'Chat, chien, lapin ? Date d’emménagement, absence prolongée, fauteuil chiné en brocante ? Ces réponses dessinent notre plan. Sur une photo de l’insecte ou de vos boutons, nous confirmons la puce et donnons le prix du traitement : **dès 120 € TTC** pour un appartement, devis spécifique pour une maison ou un local d’entreprise ([nos tarifs puces](/tarifs/puces)).' },
      { t: 'La traque des foyers', x: 'Point de départ : l’endroit où l’animal dort. Le technicien suit ensuite ses circuits, du canapé au tapis, des rainures du plancher au bas des plinthes, jusque sous les lits. Immeuble ancien de l’avenue : il s’attarde sur les lames disjointes. Pavillon : cave et combles passent aussi à l’inspection. Sans animal au foyer, il recherche des indices de rongeurs.' },
      { t: 'Le traitement des sols et des tissus', x: 'Nous pulvérisons un **insecticide professionnel** additionné d’un **régulateur de croissance**, molécule qui empêche œufs et larves de devenir adultes, sur les revêtements de sol et le tissu des fauteuils. La **vapeur sèche** se charge des coussins, du canapé et de la corbeille. L’animal, lui, relève du vétérinaire : la date de notre passage se cale sur sa consultation.' },
      { t: 'Le suivi des semaines suivantes', x: 'Une quinzaine de jours durant, des puces neuves quittent leurs cocons : aspirez quotidiennement ou tous les deux jours, oubliez la serpillière bien mouillée et descendez le sac sans attendre. Encore des puces après **4 semaines** ? Un second traitement peut se justifier : nous revenons **si besoin**, au titre de la **garantie 1 an**, et laissons une attestation destinée au propriétaire ou au syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces au Kremlin-Bicêtre (94270) : cinq scénarios typiques de la commune',
    cas: [
      { t: 'Un stage qui commence mal près de l’hôpital', x: 'Nouveau poste, studio impeccable, et des chevilles en feu dès la deuxième nuit. Pas d’animal chez vous ; votre prédécesseur en avait un. Nous assurons le traitement des sols et des textiles, rédigeons une attestation, et vous transmettez au bailleur un courrier illustré : il lui revenait de remettre un logement sain.' },
      { t: 'Un chien qui se gratte sur l’avenue', x: 'La pipette date du mois dernier, et pourtant il se démange. Le plancher ancien héberge des larves que le soin cutané n’atteint pas. Le vétérinaire renouvelle la protection, nous traitons lattes, tapis et panier dans la même semaine : on coupe le cycle sur ses deux fronts.' },
      { t: 'Des visiteurs piqués dans un appartement à louer', x: 'Un propriétaire fait visiter un logement fermé depuis des mois ; les candidats ressortent en se grattant. Les cocons n’attendaient que du passage. Nous faisons le traitement avant l’entrée du nouveau locataire et fournissons un compte rendu à verser au dossier.' },
      { t: 'Le premier niveau piqué, sans chat ni chien', x: 'Immeuble avec caves, puces au rez-de-chaussée : on suspecte un rongeur ou un chat errant en sous-sol. Nous traitons l’appartement, consignons les indices pour le syndic ou le bailleur, puis proposons une intervention contre les [souris au Kremlin-Bicêtre](/souris/le-kremlin-bicetre) si leurs crottes se confirment.' },
      { t: 'Un matou de lotissement qui découche', x: 'Il passe l’après-midi dans la courette et sous les haies d’à côté, puis se roule sur la couette le soir. Les œufs pleuvent sur le lit et le tapis. Traitement de toute la maison, escalier de bois et cave inclus, et visite des coins d’ombre à dégager dehors.' },
    ],
  },
  quiPaie: {
    titre: 'Puces au Kremlin-Bicêtre : propriétaire, locataire ou syndic, qui règle la facture ?',
    paras: [
      'L’article 6 de la loi du 6 juillet 1989 oblige le bailleur à louer un bien débarrassé de tout nuisible et de tout parasite, et la définition du logement décent écarte la présence d’animaux nuisibles (service-public.fr). Pour une ville où les locataires dominent, l’enjeu est concret : des piqûres apparues dès les premiers jours du bail désignent en principe le **propriétaire**. Écrivez-lui rapidement, clichés datés joints.',
      'Si votre propre chien ou chat a introduit les puces en cours de location, le traitement reste à votre charge dans la règle. Tout bascule quand l’origine est collective : souris en sous-sol, chat logé dans un local commun. C’est alors au **syndic** ou au **bailleur** de commander la désinsectisation des parties communes, une dépense rangée parmi les **charges récupérables** sur les locataires.',
      'Près d’une résidence principale sur trois relève du logement social (**31,2 %** en 2020, toujours selon Wikipédia) : votre interlocuteur sera alors le bailleur social, à prévenir par écrit, tout comme vos voisins de palier. Notre attestation indique les pièces traitées et la source présumée ([nuisibles en location ou en copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel budget pour se débarrasser des puces dans un appartement kremlinois ?', a: 'Comptez **120 € TTC** au minimum pour un appartement, chiffrés gratuitement avant notre venue. Pavillon, infestation étendue ou commerce : le montant se fixe sur devis ([grille de prix](/tarifs/puces)).' },
    { q: 'En cas d’urgence, venez-vous au Kremlin-Bicêtre un samedi ou un dimanche ?', a: 'Oui, nous travaillons 7j/7, soirées et fins de semaine comprises, depuis Saint-Maurice. Signalez d’emblée un nourrisson piqué ou un déménagement imminent : le créneau en tiendra compte.' },
    { q: 'Je loue un studio près de la station Hôpital Bicêtre et je suis piqué depuis mon arrivée : que faire ?', a: 'Pas d’animal chez vous ? Pensez au locataire d’avant : un logement resté inhabité peut garder des puces au cocon jusqu’à ce qu’un nouvel occupant arrive (université du Kentucky). Gardez trace des piqûres, de votre date d’entrée, et alertez le bailleur.' },
    { q: 'Mon immeuble de l’avenue de Fontainebleau a de vieux parquets : faut-il les traiter à part ?', a: 'Non, ils sont au cœur du traitement. Les interstices entre lames gardent œufs, larves et cocons que l’aspirateur n’attrape qu’à moitié. Le technicien pulvérise le long des jointures et des plinthes ; à vous ensuite de passer l’embout fin dans ces sillons un jour sur deux au moins.' },
    { q: 'Les anciennes carrières sous la ville jouent-elles un rôle dans les infestations de puces ?', a: 'Pas en elles-mêmes : la puce suit un hôte. En revanche, les caves des vieux immeubles peuvent héberger des rongeurs, eux-mêmes porteurs possibles de puces (NPIC). Des logements bas piqués sans animal ? Demandez au gestionnaire de faire inspecter le sous-sol.' },
    { q: 'J’emmène mon enfant au square des Tortues : peut-il en revenir avec des puces ?', a: 'Peu probable sur une aire de jeux ou une pelouse ensoleillée, car la lumière assèche les jeunes puces. Les recoins ombragés et humides où un animal a dormi sont plus à risque. Si votre enfant se gratte les jambes, cherchez d’abord dans le logement et du côté de votre propre animal.' },
    { q: 'Je promène mon chien vers le parc Pinel : comment éviter qu’il rapporte des puces ?', a: 'Sa protection antiparasitaire, prescrite et renouvelée sans trou par le vétérinaire, passe avant tout. Dehors, les zones baignées de soleil gênent les puces ; buissons humides et congénères les favorisent. Un coup de brosse au retour et un couchage lavé à 60 °C de temps en temps complètent la routine.' },
    { q: 'Notre appartement du Kremlin-Bicêtre est resté vide tout l’été : pourquoi des puces au retour ?', a: 'Une puce déjà formée peut se tenir **jusqu’à 12 mois** dans sa coque quand il fait frais (université de Californie), puis s’en extraire dès que la vie reprend. Le jour du retour, aspirez partout, jetez le sac dehors, et appelez-nous si les démangeaisons ne cessent pas.' },
    { q: 'Je suis locataire d’un logement social au Kremlin-Bicêtre : à qui signaler des puces ?', a: 'À votre bailleur, par courrier ou par mail, en joignant photos et références du logement. Si plusieurs foyers se plaignent ou si la piste mène aux caves, il lui appartient de faire traiter les parties communes. En attendant, aspirez quotidiennement et passez draps et plaids à 60 °C.' },
    { q: 'J’habite une maison de lotissement, du côté de la rue Danton : d’où viennent les puces de mon chat ?', a: 'D’un coin extérieur, selon toute vraisemblance : dessous d’escalier, pied de haie, cabanon où somnolent les chats du quartier. Les œufs y tombent, puis votre félin rentre avec des adultes. Débroussaillez ces zones d’ombre et faites soigner l’animal pendant que nous traitons la maison.' },
    { q: 'Dans un immeuble ancien du centre, des puces peuvent-elles gagner plusieurs appartements ?', a: 'Oui, quand l’origine est partagée : chat errant qui dort dans la cage d’escalier, souris dans une cave commune. Ce sont ces hôtes qui font le lien d’un logement à l’autre. Avertir syndic et voisins évite de traiter un appartement tandis que la source continue d’alimenter l’immeuble.' },
    { q: 'Chat et appartement : doit-on tout traiter le même jour ?', a: 'Le même jour, ou avec un ou deux jours d’écart tout au plus. L’animal soigné seul se fait recoloniser par les puces du sol ; le logement traité seul voit revenir des adultes portés par le pelage. Le produit vétérinaire, lui, se choisit en consultation.' },
    { q: 'Combien de temps faut-il quitter le logement après le passage du technicien ?', a: 'Jusqu’à ce que les surfaces traitées soient bien sèches : le technicien vous donne une heure de retour selon le produit. Sortez l’animal, couvrez l’aquarium après avoir arrêté le bulleur, et attendez le séchage avant de laisser un bébé jouer par terre.' },
    { q: 'Une semaine après votre passage, je vois encore des puces : est-ce normal ?', a: 'Oui : pendant deux semaines environ, des adultes émergent encore après un traitement avec régulateur de croissance (université de Californie), et quelques individus peuvent se montrer durant plusieurs semaines (université du Kentucky). Aspirez sans relâche, puis prévenez-nous si rien n’a changé passé quatre semaines.' },
    { q: 'Une puce peut-elle donner des vers à la famille ?', a: 'Par ricochet : le ténia **Dipylidium caninum** passe à l’animal qui avale une puce infestée, et exceptionnellement à un enfant. Un doute ? Vétérinaire ou médecin. Supprimer les puces du logement coupe ce circuit.' },
    { q: 'Une bombe insecticide du supermarché peut-elle suffire ?', a: 'Les diffuseurs automatiques, dits fumigènes, sont déconseillés contre les puces par l’université du Kentucky. Mieux vaut viser précisément sols, plinthes et textiles, refuges des larves et des cocons.' },
    { q: 'Piqué uniquement aux chevilles : s’agit-il forcément de puces ?', a: 'C’est un indice sérieux, la puce bondissant jusqu’à 18 cm, mais pas une certitude. Piégez l’insecte sur un morceau de scotch, photographiez-le, et nous l’identifions gratuitement ; votre **exterminateur** saura alors quel traitement prévoir ([questionnaire d’identification](/identifier-nuisible)).' },
    { q: 'Faut-il laver tout le linge de la maison avant votre venue ?', a: 'Non : seulement ce qui traîne au sol ou sert à l’animal (corbeille, plaids, housses amovibles, draps si le chat dort sur le lit), à 60 °C. Les vêtements pliés dans une armoire close échappent en principe à la corvée ; les autres tissus reçoivent la vapeur sèche lors de notre visite.' },
    { q: 'Traitez-vous aussi les puces dans les villes autour du Kremlin-Bicêtre ?', a: 'Oui : à [Gentilly](/puces/gentilly) et à [Villejuif](/puces/villejuif), communes limitrophes, dans le [13e arrondissement](/puces/paris-13) juste derrière la porte d’Italie, et partout dans le [Val-de-Marne](/puces/val-de-marne).' },
    { q: 'Quelles photos envoyer pour obtenir un devis rapidement ?', a: 'L’insecte s’il s’est laissé attraper, vos boutons, la corbeille de l’animal et le revêtement de sol (lames, moquette, carrelage). Indiquez la surface et votre rue, puis contactez-nous sur WhatsApp ou au **07 68 07 72 19** : chiffrage offert, sans engagement.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI,
    WIKI_FELIS,
    WIKI_FLEA,
    WIKI_CATFLEA,
    UC_IPM_PUCES,
    KENTUCKY_602,
    NPIC_PUCES,
    WIKI_DIPY,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Puces au Kremlin-Bicêtre (94270) : 7 repères pour en venir à bout',
      points: [
        '**Prix** : à partir de 120 € TTC pour un appartement, chiffrage sur devis pour une maison ou un local ([détail](/tarifs/puces)).',
        '**Où sont-elles ?** 95 % au sol (œufs, larves, cocons), 5 % sur l’animal.',
        '**Origine traquée** : animal, ancien locataire, appartement resté vide, rongeurs de cave, chat errant.',
        '**Traitement des sols et tissus** à l’insecticide doublé d’un régulateur de croissance, vapeur sèche sur la corbeille.',
        '**Vétérinaire** : il soigne l’animal pendant que nous traitons le logement.',
        '**Ensuite** : aspirateur quotidien ou un jour sur deux, nouveau passage si besoin, garantie d’un an.',
        '**Urgence** : 7j/7, en soirée comme le week-end, au départ de Saint-Maurice ; voiture sans logo si vous le souhaitez.',
      ],
    },
    barometre: 'Taille, détente, ponte, durée de développement : aucun chiffre de cette page n’est inventé, tous renvoient aux sources publiques listées plus bas. Pour approfondir, lisez notre dossier [les puces, tout savoir](/blog/puces-tout-savoir) ou la page [traitement des puces en Île-de-France](/services/puces).',
    interventionNote: 'Pourquoi chaque stade réclame une réponse différente ? Notre article [le cycle de vie de la puce](/blog/cycle-de-vie-puce) l’explique. Encore un doute sur l’insecte en cause ? Le questionnaire [identifier un nuisible](/identifier-nuisible) vous oriente en quelques clics.',
    methodes: {
      titre: 'Produit, vapeur, aspiration : les leviers de l’élimination des puces au Kremlin-Bicêtre',
      intro: 'Œuf, larve, nymphe et adulte occupent des cachettes distinctes et ne craignent pas les mêmes armes. D’où une combinaison d’outils, chacun dans un rôle bien défini.',
      items: [
        { t: 'Insecticide et régulateur de croissance', x: 'Le technicien Certibiocide le dépose sur les revêtements, les plinthes et les tissus d’ameublement : les adultes meurent, les stades immatures n’achèvent jamais leur développement. C’est le pilier du traitement, puisqu’il touche ce qu’on ne voit pas.' },
        { t: 'Vapeur sèche', x: 'Très chaude, presque sans eau, elle agit sans produit sur les coussins, le canapé et la corbeille de l’animal, en renfort de la pulvérisation.' },
        { t: 'Aspirateur', x: 'Neuf œufs sur dix quittent la moquette, contre 15 à 27 % des larves à peine. Précieux avant comme après notre visite, il ne remplace jamais le traitement.' },
        { t: 'Lavage à 60 °C', x: 'Corbeille, plaids, housses et draps tournent en machine à 60 °C la veille ; ce qui ne passe pas en machine reçoit la vapeur.' },
        { t: 'Diffuseurs fumigènes : non', x: 'Déconseillés contre les puces par l’université du Kentucky. Nous misons sur une application dirigée vers sols et tissus, refuges des larves et des cocons.' },
      ],
    },
    pourquoi: {
      titre: 'Puces au Kremlin-Bicêtre : six raisons de faire appel à notre société de désinsectisation',
      items: [
        { t: 'Le tarif avant la visite', x: '120 € TTC minimum pour un appartement, devis offert sur photo dans les autres cas, toujours avant de nous déplacer.' },
        { t: 'La source cherchée', x: 'Animal, bail précédent, logement fermé, rongeurs, fauteuil de brocante : sans origine identifiée, les puces reviennent.' },
        { t: 'Le logement entier', x: 'Tous les sols où circule l’animal, les tissus et la corbeille, et pas uniquement la chambre où l’on se gratte.' },
        { t: 'Le Certibiocide', x: 'Des techniciens certifiés, des produits professionnels autorisés et des précautions expliquées pour les petits comme pour les bêtes.' },
        { t: 'La discrétion', x: 'Voiture sans logo sur simple demande : le voisinage n’a pas à connaître le motif de notre visite.' },
        { t: 'Le suivi', x: 'Garantie d’un an, retour si besoin, attestation remise au bailleur ou au syndic.' },
      ],
    },
    attente: {
      titre: 'Préparer votre logement du Kremlin-Bicêtre avant notre passage contre les puces',
      faire: [
        'Un grand coup d’**aspirateur** (sols, plinthes, canapé, dessous de lit), puis le sac noué direction le conteneur de la rue.',
        'Une machine à **60 °C** pour corbeille, plaids, housses et draps.',
        'Un rendez-vous chez le **vétérinaire** calé sur la date de notre visite.',
        'Des **sols** dégagés : jouets, chaussures, sacs et cartons rangés en hauteur.',
        'Une **photo** de puce, de piqûre ou de la corbeille pour le chiffrage.',
      ],
      eviter: [
        'Les **aérosols** et diffuseurs achetés en grande surface.',
        'Une **serpillière** détrempée juste avant notre arrivée.',
        'Le **déménagement** de la corbeille dans une autre pièce, qui élargit la zone.',
        'Un animal laissé **sans soin** au motif que le logement sera traité.',
        'Des tissus infestés **remisés à la cave** : les puces y patienteront.',
      ],
      note: 'Aucun animal et des piqûres quand même ? Commencez par [des puces à la maison sans animal](/blog/puces-maison-sans-animal), puis envoyez-nous une photo.',
    },
    tarifsIntro: 'Au Kremlin-Bicêtre, le coût d’un traitement anti-puces dépend des mètres carrés, du nombre de pièces parcourues par l’animal et du revêtement de sol. Vous le connaissez sur photo ou par téléphone, avant tout rendez-vous.',
    garantie: {
      titre: 'Des puces encore présentes après notre passage au Kremlin-Bicêtre ? La garantie en pratique',
      paras: [
        'Croiser une puce ou deux durant les semaines suivantes est prévu : des adultes sortent de leurs cocons pendant deux semaines environ, et selon l’université du Kentucky quelques-uns se montrent plus longtemps encore. Continuez l’aspirateur, le produit fait son œuvre.',
        'Passé **4 semaines**, en revanche, un nouveau traitement peut se justifier. Durant **douze mois**, nous revenons vérifier, cherchons ce qui a coincé (animal non soigné, rongeur, chat errant, pièce négligée) et traitons de nouveau si besoin.',
      ],
    },
    pros: {
      titre: 'Syndics, bailleurs sociaux et gestionnaires du Kremlin-Bicêtre : les puces à l’échelle d’un immeuble',
      intro: 'Ville de locataires et de logement social : une même origine peut contaminer plusieurs foyers. Rapport écrit et attestation à chaque passage.',
      items: [
        { t: 'Copropriétés et bailleurs', x: 'Enquête dans les caves, locaux et cours (rongeurs, chats installés), traitement des parties communes et des appartements concernés, articulation avec la dératisation.' },
        { t: 'Studios étudiants et colocations', x: 'Chambre ou studio traité entre deux baux, rapport individuel par logement.' },
        { t: 'Bailleurs privés et agences', x: 'Logement vacant assaini avant l’arrivée du locataire, attestation à verser au dossier.' },
        { t: 'Métiers animaliers', x: 'Salon de toilettage, pension, refuge : passages réguliers sur sols et textiles, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Une fois les puces parties : éviter leur retour au Kremlin-Bicêtre',
      items: [
        { t: 'Protection de l’animal', x: 'Un antiparasitaire choisi avec le vétérinaire et renouvelé sans interruption protège la bête, et l’appartement avec elle.' },
        { t: 'Aspiration', x: 'Des passages réguliers sur sols, plinthes et canapé retirent les œufs avant leur éclosion.' },
        { t: 'Corbeille', x: 'Coussin et plaids de l’animal repassent à 60 °C de temps à autre.' },
        { t: 'Coins d’ombre', x: 'Courette, dessous de marches, pied de haie : dégagez, laissez passer la lumière, fatale aux jeunes puces.' },
        { t: 'Sous-sols', x: 'Signalez au gestionnaire la moindre crotte de rongeur en cave : une colonie peut renvoyer des puces vers les étages.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces au Kremlin-Bicêtre (94270) : notre société de désinsectisation répond 7j/7',
      paras: [
        'Nourrisson criblé de boutons, emménagement suspendu, parent âgé qui ne ferme plus l’œil : voilà des cas d’**urgence**, placés en tête de notre planning, soirées et week-ends compris.',
        'Une photo sur WhatsApp ou un appel au **07 68 07 72 19**, et vous obtenez tarif et créneau. Votre **exterminateur de puces** quitte Saint-Maurice avec son pulvérisateur et sa machine à vapeur sèche pour traiter tout l’appartement en une seule visite.',
      ],
    },
    mairieNote: 'Puces venues d’une cave, d’une cour ou d’un local partagé : adressez-vous d’abord au syndic ou au bailleur. S’ils restent sourds et que la salubrité du bâtiment se dégrade, les services de la mairie du Kremlin-Bicêtre, compétents en matière d’hygiène, peuvent être sollicités.',
  },
}

export default fiche
