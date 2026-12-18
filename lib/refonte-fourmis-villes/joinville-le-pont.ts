// Fourmis à Joinville-le-Pont : refonte de la page fourmis par ville (18/12/2026).
// Faits sur la ville : geo.api.gouv.fr et dossier maquettes/outils/derat-blocs/dossiers/joinville-le-pont.txt (Wikipédia).
// Voisines : Paris 12e par le bois de Vincennes (dossier de Joinville, dossier de Paris 12e), Saint-Maurice (dossier de
// Saint-Maurice : « voisine de Joinville-le-Pont à l’est »). Saint-Maur, Champigny et Nogent cités sans être dites limitrophes.
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94042', 'Joinville-le-Pont')
const WIKI_VILLE = wiki('Joinville-le-Pont', 'Marne et îles, ru de Polangis, Joinville-le-Haut et Joinville-le-Bas, logement en 2022, maisons de week-end réunies en villas, château du Parangon, label Trois fleurs, écoles, climat')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'À Joinville-le-Pont, la Marne partage la ville en deux rives, avec une île au milieu. Fourmis noires sorties d’un massif fleuri, minuscules ouvrières blondes dans un immeuble chauffé, grosses fourmis sombres dans le bois humide d’une maison du bord de l’eau : chaque cas a son espèce, et chaque espèce son appât. Nous commençons toujours par là.',
  societe: {
    titre: 'Société de désinsectisation à Joinville-le-Pont (94340) : des fourmis sur les deux rives de la Marne',
    paras: [
      'Joinville-le-Pont compte **20 525 habitants** pour **2,29 km²**, soit **8 982 habitants au km²** selon l’Insee (geo.api.gouv.fr). D’après Wikipédia, la **Marne** la traverse en son milieu : **Joinville-le-Haut** à l’ouest, qui réunit le centre, Vautier, les Canadiens, la résidence Espérance et le quai de la Marne ; **Joinville-le-Bas** à l’est, avec **Polangis** et **Palissy**, que sépare l’avenue du Général-Gallieni. L’**île Fanac** occupe le lit de la rivière, l’île des Saints-Pères est bordée par le canal de Saint-Maur, et un canal creusé pour les rameurs, le **ru de Polangis**, serpente dans le quartier du même nom. En 2022, la ville comptait **77,5 %** d’appartements et **22,2 %** de maisons.',
      'Wikipédia rappelle qu’au XIXe siècle, les Parisiens y venaient canoter le dimanche ; au bord de l’eau, des résidences secondaires partagées entre trois ou quatre familles ont vu le jour, avant d’être réunies en villas. Une maison réunifiée, agrandie ou transformée au fil des décennies multiplie les jonctions entre parties anciennes et récentes, les vérandas, les planchers d’époques différentes. Une fourmi y trouve des fentes où passer et, si le bois a pris l’humidité, de quoi nicher. Notre **société de désinsectisation** lit ces bâtiments avant de traiter.',
      'Saint-Maurice, où se trouve notre base, est la commune voisine à l’ouest : nous sommes à Joinville en quelques minutes, chaque jour de la semaine, y compris le soir et le dimanche. Dans la ville, nous intervenons aussi contre les [punaises de lit](/punaises-de-lit/joinville-le-pont), les [cafards](/cafards/joinville-le-pont), les [puces](/puces/joinville-le-pont), les [acariens](/acariens/joinville-le-pont), les [frelons](/destruction-nid-frelon/joinville-le-pont), les [nids de guêpes](/destruction-nid-guepes/joinville-le-pont) et les rongeurs ([dératisation à Joinville-le-Pont](/deratisation/joinville-le-pont)).',
    ],
  },
  chiffres: [
    { valeur: '22,2 %', texte: 'de maisons parmi les logements de la commune en 2022 d’après Wikipédia, soit plus d’un sur cinq. Jardins, terrasses, vérandas et boiseries y offrent à la fourmi noire comme à la charpentière des terrains que l’appartement n’a pas.', source: WIKI_VILLE },
    { valeur: '8 982 hab/km²', texte: 'à Joinville-le-Pont d’après l’Insee : entre immeubles et maisons, les colonies trouvent partout un mur mitoyen, une haie ou une cour pour passer d’une parcelle à l’autre.', source: GEO },
    { valeur: '3 à 5 mm', texte: 'la longueur d’une ouvrière de fourmi noire des jardins, l’espèce des files qui traversent les cuisines au printemps. Sa colonie, de 5 000 à 15 000 individus, reste cachée dehors, sous une dalle ou dans un massif.', source: WIKI_LASIUS },
    { valeur: '5 à 10 jours', texte: 'pour qu’un appât fasse nettement reculer les fourmis, selon l’université de Californie ; il faut parfois plusieurs semaines pour l’élimination de la colonie entière. Un gel qu’on laisse travailler vaut mieux qu’une bombe qu’on vide.', source: UC_IPM_FOURMIS },
  ],
  quartiers: {
    titre: 'Fourmis à Joinville-le-Pont : l’île, les berges, Polangis, le Parangon et les squares fleuris',
    intro: 'Deux rives, une île, un canal, des parcs : Joinville ne se lit pas comme une ville d’un seul tenant. Les cinq lieux photographiés ci-dessous posent chacun une question différente face aux fourmis.',
    zones: [
      {
        nom: 'L’île Fanac, au milieu de la Marne',
        texte: 'L’**île Fanac**, accessible par le pont de Joinville qui prend appui sur elle, accueille l’école municipale des arts et le bâtiment d’aviron construit en 1883, détruit par un incendie en 2005 puis reconstruit à l’identique en 2007 (Wikipédia). Des constructions entourées d’eau, des abords végétalisés, des bois exposés à l’humidité de la rivière : c’est dans ce genre de cadre qu’il faut savoir reconnaître la fourmi charpentière, qui ne creuse que le bois humide ou abîmé. Un tas de sciure claire sous une marche ou un bardage est le signe à signaler.',
        photo: photoVille('joinville-le-pont', 'ile-fanac.jpg', 'L’île Fanac et ses arbres au milieu de la Marne à Joinville-le-Pont', 'L’**île Fanac** au milieu de la Marne : près de l’eau, une boiserie qui reste humide peut attirer la fourmi charpentière.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%8Ele_Fanac_Joinville_Pont_1.jpg'),
      },
      {
        nom: 'Les berges arborées du pont du Petit-Parc',
        texte: 'Autour du **pont du Petit-Parc**, la Marne coule entre des berges plantées d’arbres. Racines, terre meuble, feuilles en décomposition : la fourmi noire des jardins y installe ses colonies loin de tout logement, et c’est très bien ainsi, car au bord de l’eau comme au jardin les fourmis recyclent les débris et aèrent le sol (université du Kentucky). Elles nous concernent seulement quand une file quitte la berge pour une maison riveraine, par un portillon, une haie ou un mur de clôture.',
        photo: photoVille('joinville-le-pont', 'pont-du-petit-parc.jpg', 'Le pont du Petit-Parc franchissant la Marne entre des berges boisées à Joinville-le-Pont', 'Les **berges du pont du Petit-Parc** : les colonies de la rive ne posent problème que si leur file gagne une maison voisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pont_Petit_Parc_-_Joinville-le-Pont_(FR94)_-_2020-08-27_-_6.jpg'),
      },
      {
        nom: 'Polangis, rive est : l’école et son grand toit à chevrons',
        texte: 'Dans le quartier de **Polangis**, l’école élémentaire se reconnaît à son grand toit d’ardoise aux **chevrons apparents**. Sur tout bâtiment de ce type, maison comprise, les bois qui dépassent de la toiture reçoivent la pluie et sèchent lentement ; une extrémité de chevron ou une planche de rive qui pourrit devient un site possible pour la charpentière, dont les ailés sortent surtout en mai et juin. Sous un débord de toit, des fourmis de plus d’un centimètre qui vont et viennent sur le bois méritent une échelle et une photo.',
        photo: photoVille('joinville-le-pont', 'ecole-elementaire-polangis.jpg', 'École élémentaire de Polangis à Joinville-le-Pont, grand toit d’ardoise et chevrons de bois apparents', 'L’**école de Polangis** et son toit à chevrons apparents : sur une maison, ces bois exposés à la pluie sont à surveiller pour la charpentière.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89cole_primaire_Polangis_Joinville_Pont_1.jpg'),
      },
      {
        nom: 'Le château du Parangon et son vaste parc',
        texte: 'Construit dans la seconde moitié du XIXe siècle, le **château du Parangon** appartient au département et abrite des services sociaux ; il est entouré d’un vaste parc, en partie ouvert au public (Wikipédia). Grandes pelouses, allées sablées, bordures : le cadre classique de la fourmi des gazons, qui creuse sous les surfaces tassées et trahit ses galeries par de petits cônes de sable. Dans un jardin privé, la même espèce s’installe sous une allée ou une terrasse et n’intéresse que si elle franchit un seuil.',
        photo: photoVille('joinville-le-pont', 'chateau-du-parangon-allee.jpg', 'Allée et pelouses devant la façade du château du Parangon à Joinville-le-Pont', 'Les **pelouses du Parangon** : sous les allées et les gazons tassés, la fourmi des gazons creuse et rejette son sable.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Parangon_-_Joinville-le-Pont_(FR94)_-_2021-02-25_-_1.jpg'),
      },
      {
        nom: 'Le square de Québec et une ville labellisée « Trois fleurs »',
        texte: 'En 2025, Joinville a obtenu le label **« Trois fleurs »** des villes et villages fleuris (Wikipédia). Le **square de Québec**, avec ses massifs et sa pelouse, en donne un aperçu. Massifs paillés, jardinières et plates-bandes gardent une terre fraîche que la fourmi noire apprécie. Rien de gênant dans un square ; chez vous, en revanche, une jardinière posée contre la façade ou un massif qui touche une fenêtre basse sert de passerelle. L’université de Californie conseille de garder cette végétation à distance des murs.',
        photo: photoVille('joinville-le-pont', 'square-de-quebec.jpg', 'Massifs plantés et pelouse du square de Québec à Joinville-le-Pont', 'Le **square de Québec** et ses massifs : une terre fraîche et paillée que la fourmi noire apprécie, à tenir loin des façades chez soi.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Qu%C3%A9bec_-_Joinville-le-Pont_(FR94)_-_2021-02-07_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Fourmis à Joinville-le-Pont : quatre espèces, quatre façons de les traiter',
    intro: 'Une fourmi de jardin, une fourmi d’immeuble chauffé, une fourmi du bois mouillé et une fourmi des pavés n’ont ni le même nid ni la même nourriture. L’appât qui convient à l’une peut ne rien donner sur l’autre : la taille, la couleur et le lieu de passage suffisent en général à les distinguer sur photo.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Ouvrière brun-noir de **3 à 5 mm**. Ses colonies comptent **5 000 à 15 000 individus** selon la saison et sa reine vit **environ vingt ans**, avec un record de 28 ans et 8 mois en laboratoire. Elle niche dans la terre des massifs, sous les dalles de terrasse, au pied des haies. C’est elle qui trace les files régulières vers le sucre dans les maisons avec jardin et les rez-de-chaussée.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : celle des massifs fleuris, des haies et des terrasses joinvillaises.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Une ouvrière blonde de **1,5 à 2,5 mm**, à peine visible. Son habitat : les **bâtiments chauffés** (immeubles, résidences, hôpitaux), en toute saison. Elle s’y cache dans les cloisons, les gaines et près des arrivées d’eau, et passe d’un logement à l’autre. Elle n’a rien à faire au jardin. Les sprays ne touchent que les ouvrières visibles ; il lui faut un gel adapté, posé dans chaque logement concerné.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : dans un immeuble chauffé, une file blonde qui persiste en hiver doit la faire soupçonner.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Taille d’ouvrière comprise entre **7 et 15 mm**, reine proche de **19 mm**. Le **bois humide ou abîmé** lui sert de logis : elle y taille ses galeries sans s’en nourrir, en rejetant une sciure fine. Les essaimages ont lieu surtout en **mai et juin**, plus rarement en juillet et août. Près de la rivière, sur une île ou dans une maison agrandie en plusieurs fois, nous la cherchons dans les bois exposés : seuils, marches, bardages, chevrons, planchers bas.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : au bord de la Marne, elle signale un bois qui reste mouillé, sous un débord de toit ou un plancher.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: 'Petite fourmi **brun foncé** des **pelouses**, des **dalles** et des **pavés**. Elle vit sous les terrasses et les allées, d’où les cônes de sable fin entre les joints. Elle reste dehors tant qu’aucune fissure ne lui ouvre une véranda, une cuisine d’été ou un séjour de plain-pied.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : brun foncé, elle creuse sous les allées des parcs et les terrasses des maisons de Joinville.' },
      },
    ],
  },
  local: {
    titre: 'Joinville-le-Pont côté fourmis : la rivière, les maisons agrandies, l’hiver et les essaimages',
    paras: [
      'La Marne entretient l’humidité autour des bâtiments qui la bordent : sols frais, bois qui sèchent lentement. Ce n’est pas un problème en soi pour les fourmis noires, qui vivent dehors ; c’est en revanche la condition dont la charpentière a besoin, puisqu’elle ne s’installe que dans un bois humide ou déjà abîmé. Dans une maison riveraine, nous examinons donc en priorité les bois bas et exposés : seuils, marches, poteaux de véranda, lambourdes de terrasse, appuis de fenêtre côté rivière.',
      'Les anciennes maisons de week-end, divisées pour plusieurs familles puis réunies, ont été agrandies et remaniées. Une maison ainsi remaniée présente en général des jonctions de maçonnerie, parfois une extension sur dalle ou une véranda ajoutée. La fourmi noire et la fourmi des gazons s’y glissent par la moindre fente entre l’ancien et le neuf. L’université du Kentucky conseille de suivre la file jusqu’à son entrée, puis de calfeutrer seuils, fenêtres et passages de tuyaux ou de câbles : c’est la deuxième moitié de notre traitement, après l’appât.',
      'Joinville dispose de sa propre station météorologique et relève d’un climat **océanique altéré**, aux hivers froids et au printemps peu arrosé. Dehors, les colonies s’arrêtent presque l’hiver et reprennent leur activité au printemps ; les premières files dans les cuisines suivent. En immeuble chauffé, rien ne s’interrompt : une piste active en janvier, en étage, oriente vers une espèce d’intérieur comme la pharaon. Fourmis ailées en mai ou juin ? Elles ne prouvent pas un nid chez vous, sauf si elles sortent de l’intérieur ([fourmis volantes : que faire](/blog/fourmis-volantes-maison)).',
      'Ville fleurie, Joinville compte aussi, avec ses maisons, des jardins privés. Au potager comme au massif, les fourmis ont leur utilité, et un traitement anti-fourmis n’a de sens que pour la colonie qui entre dans la maison ou abîme quelque chose. Inutile de traiter toute la pelouse : nous posons l’appât sur la file qui pose problème. Le geste préventif le plus efficace ne coûte rien : laisser un espace dégagé entre la végétation, le paillage et les murs.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Joinville-le-Pont (94340) : le protocole en quatre temps',
    etapes: [
      { t: 'Identifier sur photo', x: 'Une image nette de la fourmi avec une pièce de monnaie, une autre de l’endroit où elle circule : nous savons en général s’il s’agit d’une fourmi noire, d’une pharaon, d’une charpentière ou d’une fourmi des gazons. Le tarif suit aussitôt : **dès 120 € TTC** pour un appartement ; maison, jardin, terrasse ou local sur devis ([tarifs fourmis](/tarifs/fourmis)).' },
      { t: 'Trouver l’entrée et le nid', x: 'Sur place, le technicien remonte la file : seuil de véranda, jonction entre deux parties de la maison, joint de carrelage, passage de canalisation, prise. Au jardin, il inspecte massifs, dalles, pieds de murs, et les bois exposés à l’humidité si la charpentière est en cause.' },
      { t: 'Appâter et cibler', x: 'Un **gel appât professionnel adapté à l’espèce** est posé en petites gouttes sur le chemin des ouvrières, qui le rapportent au nid jusqu’à la reine. Un nid accessible, dans une boiserie ou sous une dalle, est traité directement. Nos techniciens sont certifiés **Certibiocide**.' },
      { t: 'Refermer et contrôler', x: 'Les entrées sont colmatées ou signalées, avec la liste de ce qu’il ne faut pas faire pendant que le gel agit. Le résultat est en général visible sous **48 h**, la colonie entière pouvant demander plusieurs semaines. Contrôle, second passage si besoin, **garantie 1 an** et attestation sur demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Joinville-le-Pont (94340) : cinq situations au fil de la Marne',
    cas: [
      { t: 'Une file noire par la véranda d’une maison agrandie', x: 'Les fourmis entrent à la jonction entre la maison ancienne et l’extension. Le nid est dehors, sous la terrasse. Gel sur la piste et au seuil, traitement des joints de dalle, et repérage des fentes à reprendre entre l’ancien et le neuf.' },
      { t: 'Des fourmis jaunes minuscules dans un immeuble, en hiver', x: 'Autour de l’évier et de la salle de bains, en janvier : le profil de la pharaon. Pas d’aérosol, qui ne toucherait que les ouvrières visibles : gel dans les points de passage et coordination avec le syndic si les voisins en signalent.' },
      { t: 'De la sciure sous une marche en bois, près de l’eau', x: 'De gros insectes sombres et un petit tas de copeaux sous l’escalier extérieur : la charpentière a investi un bois humide. Traitement du nid dans la marche, puis conseils pour l’assécher ou la remplacer.' },
      { t: 'Une cuisine de restaurant avant la belle saison', x: 'Terrasse au bord de l’eau, cuisine en activité, fourmis dans la réserve. Passage hors service, gel à l’écart des denrées, attestation conforme au règlement (CE) 852/2004 sur l’hygiène alimentaire.' },
      { t: 'Une pelouse criblée de petits cônes de sable', x: 'Allée et pelouse soulevées par la fourmi des gazons. Si elle reste dehors, nous vous conseillons de la laisser travailler le sol ; si elle passe sous la porte-fenêtre, appât devant le seuil et joints à refaire.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Joinville-le-Pont : maison, location ou copropriété, qui prend en charge le traitement ?',
    paras: [
      'Propriétaire d’une maison, vous réglez le traitement vous-même. En location, l’article 6 de la loi du 6 juillet 1989 oblige le bailleur à fournir un logement **décent**, c’est-à-dire exempt d’animaux nuisibles et de parasites selon service-public.fr. Fourmis présentes à l’entrée dans les lieux ou attirées par un défaut du bâti (bois pourri, joints absents) : écrivez au **propriétaire**, photos à l’appui.',
      'Si la colonie s’est déclarée après l’emménagement et ne quitte pas votre cuisine, sa prise en charge revient en général à l’occupant, comme tout entretien courant. En immeuble, si plusieurs logements sont touchés, ce qui est typique de la pharaon, ou si la file vient d’une cave ou d’un local commun, c’est au **syndic** ou au bailleur d’organiser l’intervention ; le coût de la désinsectisation des parties communes peut figurer dans les charges récupérables.',
      'Restaurateurs et commerçants de bouche doivent pouvoir démontrer qu’ils maîtrisent les nuisibles. Notre attestation indique l’espèce, les zones traitées et les entrées repérées ; elle vaut aussi pour appuyer une demande auprès d’un bailleur ou d’un syndic ([nuisibles en location ou en copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Joinville-le-Pont : que coûte le traitement des fourmis en appartement ?', a: 'Le premier prix est de **120 € TTC** pour un appartement. Pour une maison, un jardin, une terrasse, une boutique ou un immeuble entier, un devis sans frais vous est remis au vu de vos photos ([grille tarifaire fourmis](/tarifs/fourmis)).' },
    { q: 'Ma maison est près du ru de Polangis : l’humidité attire-t-elle les fourmis charpentières ?', a: 'L’eau seule ne suffit pas : il faut un bois humide ou abîmé, le seul qu’elle creuse. Près d’un cours d’eau, surveillez marches, seuils, lambourdes et bas de bardage. Une sciure fine et de grosses fourmis sombres de 7 à 15 mm justifient une photo et un diagnostic.' },
    { q: 'J’habite sur la rive est, à Polangis ou Palissy, avec un jardin : faut-il traiter les fourmis de la pelouse ?', a: 'Non, tant qu’elles restent dehors : selon l’université du Kentucky, elles aèrent le sol et recyclent les débris. Nous traitons la colonie dont la file entre dans la maison, l’abri ou la véranda, avec un appât posé sur son trajet.' },
    { q: 'Notre ancienne maison de week-end a été agrandie en plusieurs fois : pourquoi les fourmis entrent-elles par la jonction ?', a: 'Parce que la rencontre entre deux maçonneries d’époques différentes laisse en général des fentes, que les fourmis exploitent. Nous suivons la file jusqu’à cette fissure, posons l’appât et vous indiquons ce qu’il faut calfeutrer une fois la colonie éliminée.' },
    { q: 'Les bâtiments de l’île Fanac ou des quais sont-ils plus exposés à la fourmi charpentière ?', a: 'Nous n’avons pas de chiffre pour l’affirmer. La règle est simple : là où un bois reste humide, la charpentière peut s’installer. Près de l’eau, nous inspectons donc en priorité les bois bas, les bardages et les pièces sous les débords de toit.' },
    { q: 'Intervenez-vous dans les restaurants et guinguettes des bords de Marne ?', a: 'Oui, rideau baissé, avec un gel placé loin des aliments et des boissons. Les terrasses du bord de l’eau et leurs joints font partie de la visite. Exigence du règlement (CE) 852/2004, la maîtrise des nuisibles se prouve ensuite par notre attestation. Voiture sans marquage possible.' },
    { q: 'Je vis dans un immeuble de Joinville-le-Haut : pourquoi des fourmis blondes en plein hiver ?', a: 'Le chauffage explique tout : dehors, les colonies sont quasi immobiles, alors qu’une file de petites ouvrières blondes encore active en janvier désigne la pharaon, espèce d’intérieur. Il faut un gel spécifique et, idéalement, traiter les logements voisins en même temps.' },
    { q: 'Mes massifs fleuris et mes jardinières attirent-ils les fourmis dans la maison ?', a: 'Ils peuvent héberger des colonies de fourmis noires, qui aiment la terre fraîche et paillée. Le risque vient de la proximité : une jardinière collée à la façade ou un massif qui touche une fenêtre basse sert de pont. Écartez-les des murs, comme le recommande l’université de Californie.' },
    { q: 'Intervenez-vous dans les écoles et collèges de Joinville-le-Pont ?', a: 'Oui. La ville compte, d’après Wikipédia, quatre écoles maternelles, quatre écoles primaires, deux collèges et un lycée professionnel. Nous y intervenons hors des heures de classe, avec un gel posé hors de portée des enfants, et laissons un compte rendu à l’établissement.' },
    { q: 'J’habite côté bois de Vincennes : les fourmis viennent-elles du bois ?', a: 'Pour un rez-de-chaussée, une colonne de fourmis noires partie de la lisière peut longer la façade jusqu’à vous. En étage et l’hiver, l’insecte blond de deux millimètres n’a rien d’un promeneur des bois : il habite l’immeuble. Une photo suffit en général pour faire la différence.' },
    { q: 'Pouvez-vous venir en urgence à Joinville-le-Pont un dimanche ?', a: 'Oui : nos exterminateurs travaillent tous les jours, soirées et dimanches compris, et Saint-Maurice est juste à côté. Une **urgence** (cuisine professionnelle avant un contrôle, chambre de bébé envahie) passe en priorité : **07 68 07 72 19** ou une photo par WhatsApp.' },
    { q: 'Les poudres et sprays anti-fourmis du commerce fonctionnent-ils ?', a: 'Seules les ouvrières aspergées meurent, le nid reste hors d’atteinte (université de Californie) ; les diffuseurs à déclenchement automatique, eux, ne pénètrent pas jusqu’aux insectes abrités (université du Kentucky). La reine survit, et le résidu sur la file éloigne ensuite les fourmis de notre gel.' },
    { q: 'Quand le traitement montre-t-il ses premiers effets ?', a: 'Une différence se remarque en général sous **48 h**. L’université de Californie table sur 5 à 10 jours pour qu’un appât réduise franchement le nombre de fourmis, davantage pour la colonie entière. Les voir rassemblées sur le gel au début prouve qu’elles l’emportent.' },
    { q: 'Pendant que le gel agit, que dois-je éviter ?', a: 'Trois choses : laver la file, la vaporiser, toucher aux dépôts. Le reste du ménage se fait normalement. Mettez de côté sucre, fruits, miel et croquettes pour que le traitement reste la source de nourriture la plus simple d’accès.' },
    { q: 'Où placez-vous le gel quand un chien joue au jardin ?', a: 'Le gel est appliqué en points minuscules, glissé dans des fissures, sous une dalle ou dans un boîtier clos que la truffe du chien n’atteint pas. Mentionnez l’animal au téléphone : les emplacements sont choisis en fonction et vous sont désignés en fin de visite.' },
    { q: 'Comment savoir si j’ai affaire à une fourmi pharaon ?', a: 'Elle mesure 1,5 à 2,5 mm et sa teinte paille se confond avec un carrelage clair. On la voit près des points d’eau, des prises et des plinthes, y compris en hiver dans un bâtiment chauffé. Envoyez-nous une photo pour confirmer.' },
    { q: 'Fourmis ou petits cafards dans ma cuisine ?', a: 'Regardez la silhouette : la fourmi est pincée en son milieu, porte des antennes en coude et circule en colonne. La jeune blatte, trapue et sans étranglement, détale vers l’ombre quand on allume. Pour ce second cas, rendez-vous sur [cafards à Joinville-le-Pont](/cafards/joinville-le-pont).' },
    { q: 'Quelle garantie après votre intervention ?', a: 'Un an pendant lequel toute réapparition de la même espèce, dans les pièces traitées, nous fait revenir compléter le traitement. Il vous suffit de laisser le gel intact, sans aérosol, et de téléphoner dès les premières ouvrières.' },
    { q: 'Intervenez-vous aussi autour de Joinville-le-Pont ?', a: 'Oui : à [Saint-Maurice](/fourmis/saint-maurice), commune voisine où se trouve notre base, et dans le [12e arrondissement de Paris](/fourmis/paris-12), auquel appartient le bois de Vincennes qui borde la ville. Plus loin le long de la Marne, nous couvrons aussi [Saint-Maur-des-Fossés](/fourmis/saint-maur-des-fosses), [Champigny-sur-Marne](/fourmis/champigny-sur-marne) et [Nogent-sur-Marne](/fourmis/nogent-sur-marne).' },
    { q: 'Joinville-le-Pont : comment se passe la demande de devis ?', a: 'Deux clichés suffisent, l’insecte et son itinéraire, à transmettre sur WhatsApp ; le **07 68 07 72 19** reste joignable pour ceux qui préfèrent parler. Une fois l’espèce reconnue et la colonie jaugée, vous recevez une proposition chiffrée par écrit, qui ne vous coûte rien et ne vous lie à rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VILLE,
    WIKI_LASIUS,
    WIKI_PHARAON,
    WIKI_CAMPONOTUS,
    WIKI_TETRAMORIUM,
    UC_IPM_FOURMIS,
    KENTUCKY_619,
    KENTUCKY_603,
    KENTUCKY_643,
    KENTUCKY_458,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Joinville-le-Pont (94340) : l’essentiel en 7 points',
      points: [
        '**Budget** : 120 € TTC au minimum pour un appartement ; maison, jardin ou local d’activité estimés gratuitement sur devis ([tarifs](/tarifs/fourmis)).',
        '**Deux rives, deux habitats** : immeubles et maisons, jardins fleuris, bords de Marne, chacun avec ses espèces.',
        '**Quatre espèces** : fourmi noire des massifs, pharaon des immeubles chauffés, charpentière des bois humides, fourmi des gazons sous les allées.',
        '**L’appât avant tout** : un gel professionnel adapté, que les ouvrières portent à la reine.',
        '**Ni aérosol ni fumigène** de votre côté : ils épargnent le nid et gâchent l’appât.',
        '**Douze mois de garantie**, et un document écrit pour le bailleur, le syndic ou l’inspecteur.',
        '**Base à Saint-Maurice**, la commune voisine : intervention tous les jours, soir et week-end.',
      ],
    },
    barometre: 'Tailles, âge des reines, délais d’action : ces données proviennent d’universités américaines et d’encyclopédies ; les chiffres joinvillais, de l’Insee et de Wikipédia, avec les références réunies en bas de page. Essaimage, fondation, rôle de chaque caste : notre article [vie et reproduction des fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction) raconte le reste.',
    interventionNote: 'Insecte inconnu sur le plan de travail ? Faites le test avec notre [questionnaire d’identification](/identifier-nuisible), puis découvrez la démarche détaillée sur notre page [élimination des fourmis](/services/fourmis).',
    methodes: {
      titre: 'Comment nous traitons les fourmis à Joinville-le-Pont : appât, nid, joints et humidité',
      intro: 'Une colonie sous une terrasse de Polangis, une autre dans les gaines d’un immeuble, une troisième dans une marche en bois au bord de l’eau : trois cas, trois réponses.',
      items: [
        { t: 'Le gel adapté à l’espèce', x: 'L’appétit des ouvrières change avec l’espèce et le mois : plutôt sucré, plutôt protéiné, plutôt gras. La formule retenue est posée sur leur route ; elles la distribuent ensuite aux larves et à la reine.' },
        { t: 'Le nid traité sur place', x: 'Nid repéré sous une dalle, dans un massif ou au cœur d’une boiserie : le technicien **Certibiocide** y applique un traitement localisé, qui s’ajoute au gel. Contre la charpentière, il cible les galeries du bois.' },
        { t: 'Les fentes refermées', x: 'Jonctions de maçonnerie, seuils de véranda, passages de tuyaux et de câbles : nous les repérons en suivant la file, selon la méthode recommandée par l’université du Kentucky.' },
        { t: 'Le bois et l’humidité', x: 'Près de la Marne, un bois mal ventilé attire la charpentière. Nous signalons ce qu’il faut assécher, réparer ou remplacer, et la végétation à éloigner des murs (université de Californie).' },
        { t: 'Ce que nous ne faisons pas', x: 'Ni aérosol sur la file tant que le gel opère, ni bombe fumigène : on se débarrasse des fourmis visibles, jamais de la reine.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation face aux fourmis à Joinville-le-Pont : six atouts',
      items: [
        { t: 'Tarif clair', x: 'Un appartement se traite à partir de 120 € TTC ; ailleurs, chiffrage écrit offert sur photo.' },
        { t: 'Espèce identifiée', x: 'Chaque fourmi a son appât : pas de traitement à l’aveugle.' },
        { t: 'Colonie éliminée', x: 'Nous visons la reine, pas un sol propre pour deux jours.' },
        { t: 'Certification', x: 'Techniciens Certibiocide, produits professionnels autorisés, doses minimes.' },
        { t: 'Regard sur le bâti', x: 'Maisons agrandies, bois humides, jonctions : nous expliquons pourquoi les fourmis entrent.' },
        { t: 'Voisinage immédiat', x: 'Saint-Maurice touche Joinville : contrôle et retour sans délai.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Joinville-le-Pont : ce qui aide, ce qui gêne',
      faire: [
        'Enfermer **sucre, miel, confitures** et gâteaux secs dans des bocaux.',
        'Lever la **gamelle** de l’animal une fois le repas fini.',
        'Suivre des yeux le **chemin** de la file jusqu’à son terminus.',
        'Placer une **pièce** près d’une fourmi et la prendre en photo.',
        'Chercher de la **sciure** près des marches, seuils et boiseries.',
      ],
      eviter: [
        'Vaporiser une **bombe** insecticide sur la file.',
        'Déclencher un **fumigène**.',
        'Effacer la piste au **vinaigre** ou à l’eau de Javel.',
        'Disperser des **appâts du commerce** dans toute la maison.',
        'Boucher l’entrée avant notre visite : la colonie en ouvrirait une autre.',
      ],
      note: 'Placards, évier, poubelle : tous nos gestes pour la pièce la plus visée dans l’article [fourmis en cuisine : les éliminer](/blog/fourmis-dans-la-cuisine-se-debarrasser).',
    },
    tarifsIntro: 'Le coût d’un traitement anti-fourmis à Joinville-le-Pont varie avec l’espèce, les mètres carrés concernés et l’existence d’un jardin, d’une terrasse ou d’une véranda. Vous le connaissez sur photo, avant que nous prenions la route.',
    garantie: {
      titre: 'Des fourmis de retour à Joinville-le-Pont ? Notre garantie d’un an',
      paras: [
        'Avant de retraiter, nous cherchons ce qui a permis le retour : une colonie d’à côté entrée par une autre fente (jonction, véranda, terrasse), un bois toujours mouillé si c’est la charpentière, ou un aérosol utilisé sur la file, qui a tué les porteuses avant la livraison du gel au nid.',
        'Douze mois durant, toute reprise de la même espèce dans les pièces traitées nous fait revenir et compléter le traitement. Une colonie arrivée de chez le voisin ou d’un local commun ? Notre rapport écrit sert alors de base pour exiger une action du syndic ou du bailleur.',
      ],
    },
    pros: {
      titre: 'Restaurants, écoles et copropriétés de Joinville-le-Pont : un suivi contre les fourmis',
      intro: 'Entre restaurants du bord de l’eau, établissements scolaires et immeubles, chaque lieu demande une organisation propre, avec un document à chaque passage.',
      items: [
        { t: 'Restaurants et guinguettes', x: 'Passage hors service, terrasses et réserves comprises, appâts loin des denrées, attestation au titre du règlement (CE) 852/2004.' },
        { t: 'Écoles et crèches', x: 'Intervention hors des heures de classe, gel hors de portée des enfants, conseils pour les offices et les cantines.' },
        { t: 'Syndics et bailleurs', x: 'Une journée pour tous les appartements concernés, puis halls, caves et gaines ; face à la pharaon, il n’y a pas d’autre voie. Fiche détaillée par lot.' },
        { t: 'Bureaux et ateliers', x: 'Dans des locaux tempérés en permanence, espèce vérifiée avant tout traitement, visite en dehors des heures de travail, voiture sans logo si besoin.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder sa maison joinvillaise à l’abri des fourmis',
      items: [
        { t: 'Les jonctions', x: 'Faites reprendre les fentes entre parties anciennes et récentes de la maison, ainsi que les seuils de véranda.' },
        { t: 'Le jardin', x: 'Laissez une bande dégagée au pied des murs : ni paillage, ni jardinière, ni massif contre la façade.' },
        { t: 'Le bois', x: 'Réparez gouttières et fuites, aérez sous les planchers, remplacez marches et lames pourries.' },
        { t: 'La cuisine', x: 'Aucune trace sucrée, fruits couverts, poubelle sortie chaque soir.' },
        { t: 'Le printemps', x: 'Dès avril, surveillez seuils et terrasses : une file repérée tôt se traite plus vite.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Joinville-le-Pont (94340) : notre équipe arrive de la commune voisine',
      paras: [
        'Restaurant envahi à la veille d’un contrôle, fourmis dans la chambre d’un nourrisson, ailés qui sortent d’une boiserie : nous traitons ces **urgences** en priorité, le dimanche et le soir compris.',
        'Un message WhatsApp avec photo ou un coup de fil au **07 68 07 72 19**, et un créneau vous est proposé avec son prix. Notre **exterminateur** quitte Saint-Maurice, à deux pas, avec de quoi traiter chacune des quatre fourmis présentées plus haut.',
      ],
    },
    mairieNote: 'Joinvillais en immeuble : si les fourmis sortent d’un hall, d’une cave ou d’une gaine, écrivez d’abord au syndic ou au bailleur. Un nid situé dans un parc ou un square municipal se signale aux services de la ville.',
  },
}

export default fiche
