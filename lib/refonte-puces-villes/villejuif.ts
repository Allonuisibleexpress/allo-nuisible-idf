// Puces à Villejuif : refonte des pages puces par ville (18/12/2026).
// Faits sur la ville : geo.api.gouv.fr (94076) et dossier maquettes/outils/derat-blocs/dossiers/villejuif.txt (extraits Wikipédia).
// Voisines dites limitrophes (Wikipédia) : Ivry et Vitry à l’est, Arcueil et Cachan à l’ouest, Le Kremlin-Bicêtre (point bas « à la limite
// du Kremlin-Bicêtre et d’Ivry »). Lozaits et Alexandre-Dumas (cités par notre ancienne page seulement) écartés.
// Faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94076', 'Villejuif')
const WIKI_V = wiki('Villejuif', 'plateau de Longboyau, Haut et Bas-Villejuif, Hautes-Bruyères, Monsivry, Sorrières et Gournay, logement en 2022, logement social, parcs, métro et tramway')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Un studio repris près de la ligne 14 où l’on se réveille couvert de boutons, un pavillon du Bas-Villejuif dont le chat dort au fond du jardin, un appartement de grand ensemble piqué sans le moindre animal : sur le plateau de Villejuif, les puces ont plusieurs portes d’entrée. Nous identifions la bonne, puis nous traitons le logement de fond en comble.',
  societe: {
    titre: 'Société de désinsectisation à Villejuif (94800) : traquer les puces du plateau aux coteaux',
    paras: [
      'Villejuif coiffe la pointe septentrionale du **plateau de Longboyau**, que bordent la Bièvre d’un côté et la Seine de l’autre ; l’Insee y compte **60 183 habitants** pour **5,28 km²**. L’essentiel de la ville, le **Haut-Villejuif**, s’étale sur ce replat, tandis que le **Bas-Villejuif** dévale les pentes orientale et occidentale. Aucune rivière ne traverse la commune, et Wikipédia y comptait **81,2 % d’appartements** en 2022 : la puce se cherche donc d’abord dans un immeuble.',
      'Chasser les puces de l’animal ne règle que le début de l’histoire. Wikipédia, à propos de la puce du chat, situe **95 %** d’une infestation dans l’habitat (œufs, larves, cocons) contre un vingtième sur la bête. Ce stock au sol, dans les tissus et le couchage, revient à notre **société de désinsectisation** ; l’animal, au vétérinaire.',
      'Nos équipes, titulaires du **Certibiocide**, viennent de **Saint-Maurice** et se déplacent à Villejuif chaque jour, le soir et le week-end inclus. Nous y traitons également les rongeurs qui apportent des puces dans les sous-sols ([dératisation à Villejuif](/deratisation/villejuif), [souris à Villejuif](/souris/villejuif)) et les [punaises de lit à Villejuif](/punaises-de-lit/villejuif), dont les piqûres sèment parfois le doute.',
    ],
  },
  chiffres: [
    { valeur: '11 399 hab/km²', texte: 'à Villejuif, soit 60 183 habitants pour 5,28 km² : paliers, caves et halls partagés multiplient les occasions pour une infestation de passer d’une porte à l’autre.', source: GEO },
    { valeur: '32,3 %', texte: 'des résidences principales relevaient du logement social en 2018, d’après Wikipédia : le bailleur fait partie des premiers interlocuteurs quand une source de puces touche les parties communes.', source: WIKI_V },
    { valeur: '18 cm', texte: 'de hauteur et 33 cm de longueur : la portée d’un saut de puce explique que les piqûres se concentrent sur les chevilles de ceux qui marchent sur un sol infesté.', source: WIKI_FLEA },
    { valeur: '2 semaines', texte: 'environ, c’est la période pendant laquelle des puces sortent encore de leurs cocons après un traitement avec régulateur de croissance (université de Californie) : les voir n’est pas un échec.', source: UC_IPM_PUCES },
  ],
  quartiers: {
    titre: 'Puces à Villejuif : du toit du Val-de-Marne aux coteaux, cinq secteurs à part',
    intro: 'Ancienne terre de vignes, de plâtrières et de briqueteries, Villejuif a grandi le long de la route de Fontainebleau, l’actuelle RD 7. Entre ses immeubles, Wikipédia recense plus d’une trentaine d’hectares de parcs et de squares ; sur ses pentes, des pavillons. Voici ce que chaque secteur change pour une recherche de puces.',
    zones: [
      {
        nom: 'Les Hautes-Bruyères, les squares et leurs haies',
        texte: 'Tout en haut de la commune, au point culminant du département, le parc des **Hautes-Bruyères** a remplacé une ancienne carrière de sablons ; il garde une redoute, des équipements sportifs et **85 parcelles de jardins familiaux**. La ville compte aussi une série de squares (Condorcet, la Charmoie, les Guipons, Jean-Ferrat, Pasteur, les Sapeurs-Pompiers) où haies et massifs ménagent des coins d’ombre. C’est ce contraste qui compte pour les puces : le gazon exposé les dessèche, le pied humide d’une haie touffue leur convient (NPIC). Un jardinier qui rapporte de la cabane un vieux coussin, ou un chien qui fouille sous les arbustes, peut ramener l’infestation au logement.',
        photo: photoVille('villejuif', 'square-des-sapeurs-pompiers.jpg', 'Une allée étroite entre deux haies épaisses au square des Sapeurs-Pompiers à Villejuif', 'Le **square des Sapeurs-Pompiers**, entre deux haies denses : à leur pied, l’ombre humide profite aux jeunes puces.', 'Société d’histoire locale et de protection du patrimoine de Villejuif', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villejuif_2022_-_square_des_Sapeurs-Pompiers_05.jpg'),
      },
      {
        nom: 'Le cœur de ville, ses immeubles et ses équipements',
        texte: 'Autour de l’**hôtel de ville**, avec le **parc Pablo-Neruda** juste derrière, la ville s’est bâtie en immeubles le long de l’ancienne Grande rue, aujourd’hui rue Jean-Jaurès et avenue de Paris. En appartement, la première piste se trouve sous votre toit : animal du foyer, occupant précédent qui en avait un, meuble acheté d’occasion. Les œufs glissent du pelage vers le sol, les larves s’enfouissent dans le tapis et les rainures du parquet, les cocons se collent aux plinthes.',
        photo: photoVille('villejuif', 'stade-nautique-gagarine.jpg', 'La façade vitrée, le bas-relief en béton et les arceaux à vélos du stade nautique Youri-Gagarine à Villejuif', 'Le **stade nautique Youri-Gagarine** : dans les immeubles qui font la ville, la recherche des puces commence par l’intérieur du logement.', 'Société d’histoire locale et de protection du patrimoine de Villejuif', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villejuif_2022_-_avenue_Karl_Marx_27.jpg'),
      },
      {
        nom: 'Le Bas-Villejuif, ses coteaux et ses pavillons',
        texte: 'Sur les pentes tournées vers la Seine et vers la Bièvre, le **Bas-Villejuif** garde des maisons avec jardin ; le lieu-dit des **Sorrières**, sur le coteau est, survit dans le nom de l’allée des Hautes-Sorrières. Avec **15,6 %** de maisons individuelles dans la commune (Wikipédia, 2022), c’est ici que se concentrent niches, terrasses et abris de jardin. Le chat d’un voisin qui dort sous une terrasse y laisse des œufs, que le chien de la maison rapporte au salon. Nous traitons alors l’intérieur, puis le dessous de la terrasse et la cabane si l’animal y a ses habitudes.',
        photo: photoVille('villejuif', 'sentier-du-trou-fary.jpg', 'Un sentier étroit longé d’un mur blanc et de jardins, le sentier du Trou-Fary', 'Le **sentier du Trou-Fary**, entre mur et jardins : derrière les clôtures, les coins d’ombre où dorment les chats retiennent les œufs de puces.', 'Société d’histoire locale et de protection du patrimoine de Villejuif', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villejuif_-_Sentier_du_Trou-Fary_01.jpg'),
      },
      {
        nom: 'Gournay, le parc Émile-Zola et les terrains de jeux',
        texte: 'Au nord-est, vers Ivry et Le Kremlin-Bicêtre, se trouve le point bas de la commune ; l’ancien **hameau de Gournay**, ferme mentionnée dès 1672, y a laissé son nom à une avenue. Le **parc Émile-Zola**, ouvert en 1967 à la limite de Vitry, réunit boulodrome, aires de jeux et grands conifères. Là où les chiens se retrouvent, un animal qui se roule à l’ombre ou joue avec ses congénères peut repartir avec quelques puces adultes ; une femelle pond ensuite environ **25 œufs par jour** dans le panier et sur le tapis.',
        photo: photoVille('villejuif', 'stade-louis-dolly.jpg', 'Les abords stabilisés, un rocher et des arbres au stade Louis-Dolly à Villejuif', 'Les abords du **stade Louis-Dolly** : là où les chiens se croisent, quelques puces adultes peuvent changer d’hôte.', 'Société d’histoire locale et de protection du patrimoine de Villejuif', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villejuif_2022_-_stade_Louis-Dolly_01.jpg'),
      },
      {
        nom: 'Le sud-est, entre parc des Lilas et parc Normandie-Niemen',
        texte: 'Le sud-est de la ville abrite deux espaces verts : le **parc des Lilas**, inauguré en 1977 avec ses deux aires de jeux, et le **parc Normandie-Niemen**, présenté par Wikipédia comme le plus ancien de Villejuif. Dans les logements voisins, l’animal se gratte, la famille se fait piquer aux chevilles, et les puces sont déjà dans le parquet. Le vétérinaire traite l’animal ; nous traitons sols et tissus au même moment.',
        photo: photoVille('villejuif', 'parc-des-lilas.jpg', 'Troncs de platanes, conifères et banc grillagé dans le parc des Lilas', 'Le **parc des Lilas**, au sud-est : un chien promené sous les platanes revient parfois avec des puces, qui pondent ensuite à la maison.', 'Société d’histoire locale et de protection du patrimoine de Villejuif', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Villejuif_2022_-_parc_des_Lilas_04.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Villejuif : reconnaître l’adulte, la larve, le cocon et la piqûre',
    intro: 'Ce sont rarement les puces elles-mêmes que l’on remarque en premier, mais un chat agité ou des démangeaisons au bas des jambes. Vérifiez avec ces quatre photos. Un doute ? Votre photo par WhatsApp, et l’identification est gratuite.',
    items: [
      {
        nom: 'L’adulte, un insecte de quelques millimètres',
        texte: 'Entre **1 et 3 mm**, brun foncé, sans ailes, il présente un corps **aplati sur les flancs** (NPIC). Plus de **90 %** des puces recueillies sur les chiens et les chats appartiennent à l’espèce **puce du chat**. Les adultes ne représentent qu’environ **5 %** de l’effectif : quand on en voit, l’essentiel se cache déjà ailleurs.',
        photo: { ...PH_PUCE, legende: 'La **puce du chat** adulte : à Villejuif, chiens et chats hébergent la même espèce.' },
      },
      {
        nom: 'La larve, cachée dans les fibres',
        texte: 'Allongée, blanchâtre, dépourvue de pattes, la larve laisse l’animal tranquille et grandit à terre : sous la banquette, au creux du coussin de l’animal, dans la laine d’une descente de lit, et pèse **35 %** de la population. L’aspirateur en retire mal : entre **15 et 27 %** des larves d’une moquette, alors qu’il capte environ **90 %** des œufs (Wikipédia). Le régulateur de croissance compense cette faiblesse.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : dans un appartement villejuifois, elle reste dans le tapis ou le panier, jamais sur l’animal.' },
      },
      {
        nom: 'Le cocon, collé aux plinthes',
        texte: 'Pour se transformer, la larve s’entoure d’un **cocon** peu visible, plaqué contre une plinthe, sous un lit, dans un recoin. À ce stade, qui réunit environ **10 %** de la population, la puce est à l’abri : quand il fait frais, elle peut y patienter **jusqu’à douze mois** (université de Californie). C’est la raison des quelques sorties que l’on observe encore après notre passage.',
        photo: { ...PH_COCONS, legende: 'Des **cocons** le long d’une plinthe : dans un logement de Villejuif resté vide entre deux locataires, ils attendent le suivant.' },
      },
      {
        nom: 'Les piqûres, regroupées aux chevilles',
        texte: 'Petits boutons rouges rassemblés, qui démangent, autour des chevilles : partie du plancher, la puce ne vise guère au-dessus du mollet. Pour faire la différence avec d’autres insectes, consultez notre article [piqûres de punaise, de puce ou de moustique](/blog/piqures-punaise-puce-ou-moustique-difference). Pour une piqûre qui vous inquiète, demandez conseil à un médecin ou à un pharmacien.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** en grappe sur le bas de la jambe, à la hauteur d’un saut depuis le plancher.' },
      },
    ],
  },
  local: {
    titre: 'Villejuif au quotidien : immeubles, emménagements, jardins familiaux et retours de congés',
    paras: [
      'Avec plus de huit logements sur dix en appartement et un tiers de logement social, la vie villejuifoise se passe d’abord en immeuble. Quand un rongeur s’installe au sous-sol ou qu’un chat errant dort sous un escalier, les logements du rez-de-chaussée peuvent être piqués sans avoir d’animal : rongeurs et animaux sauvages peuvent apporter des puces dans un bâtiment (NPIC). Nous signalons alors la source au bailleur ou au syndic, qui peut faire intervenir une [dératisation à Villejuif](/deratisation/villejuif).',
      'Les emménagements sont l’autre moment sensible. Wikipédia relevait **6,7 %** de logements vacants dans la commune en 2022, et le métro y a gagné une station de la ligne 14, **Villejuif - Gustave Roussy**, aux abords de l’hôpital du même nom. Le chat d’un ancien locataire peut avoir laissé des cocons dans les lames ou la moquette, et l’université du Kentucky note que, faute d’occupants, les adultes tardent parfois à éclore jusqu’à l’arrivée des suivants. Gardez l’état des lieux, photographiez les piqûres et écrivez au propriétaire.',
      'Les retours de vacances suivent le même mécanisme. L’appartement est fermé, l’animal en pension, et les puces formées attendent dans leurs cocons au frais. Il faut à la puce entre **12 et 174 jours** pour aller de l’œuf à l’adulte, au gré du thermomètre et de l’hygrométrie (Wikipédia) : un logement laissé quelques semaines ne s’en débarrasse pas tout seul. Dès le retour, un passage d’aspirateur dans chaque pièce s’impose, sac évacué ; notre page de blog [puces au retour de vacances ou dans un logement vide](/blog/puces-retour-de-vacances-logement-vide) décrit la suite.',
      'Enfin, les jardins. Ceux des pavillons du Bas-Villejuif comme les parcelles familiales des Hautes-Bruyères accueillent des chats du voisinage, qui choisissent l’ombre d’une haie ou d’une cabane pour dormir. Sans chien ni chat, pensez au meuble d’occasion ou au rongeur : notre article [puces à la maison sans animal](/blog/puces-maison-sans-animal) passe ces pistes en revue, et notre page [souris à Villejuif](/souris/villejuif) traite la source quand elle est au sous-sol.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Villejuif (94800) : les quatre temps de notre intervention',
    etapes: [
      { t: 'Le diagnostic au téléphone', x: 'Un animal à la maison ? Une arrivée récente dans le logement ? Un retour de vacances, un canapé ou un tapis d’occasion ? Vos réponses dessinent déjà la piste. Avec un cliché de l’insecte ou de vos boutons, nous confirmons et chiffrons : **dès 120 € TTC** pour un appartement, sur devis pour un pavillon ou un local ([tarifs du traitement des puces](/tarifs/puces)).' },
      { t: 'Une inspection qui suit l’animal', x: 'Le technicien commence par le panier ou le coussin où dort l’animal, puis suit ses parcours : canapé, tapis, rebord de fenêtre, dessous de lit, plinthes, rainures du parquet. En pavillon, il descend à la cave, regarde sous la terrasse et dans l’abri de jardin ; en immeuble, il relève les traces de rongeurs près des caves. Dans un foyer sans animal, ce repérage pointe la source.' },
      { t: 'Produit au sol, vapeur sur le tissu', x: 'Nous appliquons un **insecticide réservé aux professionnels, enrichi d’un régulateur de croissance**, au plancher, en bas des murs et sur l’ameublement textile : les adultes meurent, la génération suivante reste bloquée en route. La **vapeur sèche** traite ensuite le canapé, les coussins et le couchage. Votre vétérinaire soigne l’animal, et nous plaçons notre passage à la même date que son rendez-vous.' },
      { t: 'Le suivi et la garantie', x: 'Une quinzaine de jours durant, quelques adultes sortent encore des cocons : passez l’aspirateur tous les jours ou un jour sur deux, sans lavage à grande eau, et videz-le à l’extérieur. Un mois écoulé et toujours des puces ? L’université du Kentucky envisage alors un nouveau traitement : nous repassons **si besoin**, couverts par la **garantie 1 an**, et laissons une attestation utile à votre bailleur ou votre syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Villejuif (94800) : cinq situations que nous traitons',
    cas: [
      { t: 'Le studio repris près de la ligne 14', x: 'Un logement remis en location, aucun animal chez le nouveau locataire, et des piqûres aux chevilles dès la première semaine. L’ancien occupant avait un chat ; ses cocons attendaient dans la moquette. Nous traitons sols et tissus et remettons une attestation, que le locataire transmet au propriétaire, tenu de louer un logement sans parasites.' },
      { t: 'Le rez-de-chaussée d’un grand ensemble', x: 'Pas d’animal, mais des piqûres qui reviennent au rez-de-chaussée. Dans les caves, des traces de rongeurs, ou un chat errant installé sous l’escalier. Nous traitons l’appartement, décrivons ce que nous avons constaté et vous aidons à alerter le bailleur, qui doit traiter la source dans les parties communes.' },
      { t: 'Le pavillon des coteaux et le chat du voisin', x: 'Votre chat sort au jardin, et un autre a pris ses habitudes sous la terrasse. Les œufs s’accumulent dans ce coin d’ombre et rentrent dans la maison avec votre animal. Après l’intérieur, nous vous montrons ce qu’il faut éclaircir autour de la maison, afin que le soleil, ennemi des jeunes puces, atteigne ces recoins.' },
      { t: 'L’appartement rouvert en septembre', x: 'Juillet et août sans personne, puis une rentrée sous les démangeaisons : enfermées au frais, les puces guettaient la reprise de la vie dans le logement. Notre traitement couvre chaque pièce que l’animal occupait avant les congés, chambre comprise mais pas seulement, et nous laissons un planning d’aspirateur pour la quinzaine suivante.' },
      { t: 'Le chien qui revient du parc en se grattant', x: 'Promenades quotidiennes au parc, puis un chien qui ne tient plus en place et des boutons sur les chevilles de toute la famille. Pendant que le vétérinaire s’occupe du chien, nous intervenons chez vous dans les vingt-quatre heures qui suivent sa visite, sur le panier, les tapis et le canapé, faute de quoi les puces du sol remonteraient sur lui.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Villejuif : qui paie le traitement, locataire, propriétaire ou bailleur ?',
    paras: [
      'Un bailleur villejuifois est tenu, comme tout bailleur, par l’obligation posée en 1989 (loi du 6 juillet, article 6) de livrer un logement sans **parasites** ni **espèces nuisibles** ; le site service-public.fr range de son côté l’absence d’animaux nuisibles dans la définition du logement décent. Des puces qui piquent dès l’emménagement, dans un logement repris ou resté vide, relèvent donc en principe du **propriétaire**. Prévenez-le par écrit, en joignant des photos datées.',
      'Si c’est votre animal qui a introduit les puces en cours de bail, la dépense vous revient en général. En revanche, quand l’origine est commune (rongeurs en cave, chats installés dans une cour ou un local), le **bailleur** ou le **syndic** doit faire traiter, et les frais de désinsectisation des parties communes peuvent ensuite être répercutés sur les locataires au titre des **charges récupérables**.',
      'Dans une résidence de logement social, adressez votre signalement au gardien et au bailleur, par écrit ; en copropriété, au syndic. Mettez aussi vos voisins de palier dans la boucle : un appartement traité isolément, avec une source intacte en cave, ne tient pas. L’attestation que nous laissons liste les pièces traitées et la source suspectée ; le partage des frais est expliqué dans [nuisibles en location ou en copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien coûte le traitement d’un appartement contre les puces à Villejuif ?', a: 'Pour un appartement, nos prix débutent à **120 € TTC**, avec un devis offert avant de venir. Pour un pavillon avec jardin, une infestation ancienne ou un local professionnel, nous établissons un devis ([tarifs anti-puces](/tarifs/puces)).' },
    { q: 'Venez-vous en urgence à Villejuif, même un soir de semaine ?', a: 'Oui, tous les jours, soirs et week-ends compris, depuis notre base de Saint-Maurice. Bébé piqué, emménagement imminent : signalez-le, l’horaire en tiendra compte.' },
    { q: 'J’ai emménagé près de la station Villejuif - Gustave Roussy et je me fais piquer sans avoir d’animal : pourquoi ?', a: 'Pensez d’abord à l’occupant précédent : dans un logement inoccupé, les puces peuvent attendre l’arrivée de quelqu’un pour sortir (université du Kentucky). Vos piqûres en photo, l’état des lieux d’entrée et un courrier au bailleur constituent votre dossier.' },
    { q: 'Je vis au rez-de-chaussée d’un grand ensemble et je suis piqué sans animal : à qui m’adresser ?', a: 'Au bailleur, par écrit, avec photos : rongeurs en cave ou chat errant sous l’escalier peuvent être la source. Votre logement se traite, mais la source commune doit être traitée par le bailleur, faute de quoi les puces reviennent.' },
    { q: 'J’ai une parcelle aux jardins familiaux des Hautes-Bruyères : peut-on y attraper des puces ?', a: 'Si un chat ou une souris a squatté votre cabane, des puces peuvent y attendre longtemps, d’autant plus qu’il y fait frais. Le risque vient des vieux coussins et tissus que l’on rapporte, et de l’animal qui vous accompagne. Aérez, sortez les textiles usés, laissez entrer le soleil.' },
    { q: 'Des chats du quartier traversent notre jardin du Bas-Villejuif : que faire ?', a: 'Repérez où ils dorment (dessous de terrasse, pied de haie, cabane) : c’est là que tombent les œufs. Dégagez ces endroits, fermez l’accès aux abris et faites protéger votre propre animal par le vétérinaire. Nous traitons la maison si les puces y sont déjà.' },
    { q: 'Mon chien joue chaque jour au parc Émile-Zola : risque-t-il des puces ?', a: 'Le contact avec d’autres animaux et les zones d’ombre humides sont les situations à risque ; une pelouse au soleil l’est peu, car le soleil dessèche les jeunes puces (NPIC). Le vétérinaire vous indiquera la protection adaptée.' },
    { q: 'Sans cours d’eau à Villejuif, des rongeurs peuvent-ils quand même apporter des puces ?', a: 'Pas besoin de cours d’eau : caves, locaux à déchets, jardins et abris suffisent aux souris et aux rats. Le NPIC cite les rongeurs parmi les porteurs de puces. Si vous en voyez des traces, notre page [dératisation à Villejuif](/deratisation/villejuif) vous oriente.' },
    { q: 'Notre maison des Sorrières a une cave : faut-il la traiter aussi ?', a: 'Si l’animal y descend, si des textiles y sont stockés ou si des rongeurs y passent, oui : nous l’inspectons et l’ajoutons au devis. Évitez d’y entreposer coussins et plaids de l’animal, les puces y attendraient votre retour.' },
    { q: 'Une coulée verte passe au pied de notre cité : les puces viennent-elles des espaces verts ?', a: 'Les espaces verts ensoleillés leur conviennent mal. Les haies épaisses et les coins d’ombre humides, en revanche, peuvent abriter des jeunes puces si des animaux y dorment. Cherchez d’abord la source dans le logement ou dans les caves.' },
    { q: 'Deux mois de vacances, et les puces nous accueillent au retour dans notre appartement villejuifois : comment est-ce possible ?', a: 'Selon l’université de Californie, au frais, une puce formée peut rester enfermée dans son cocon jusqu’à un an. Le jour du retour, aspirez tout le logement, sortez le sac et appelez-nous si les piqûres continuent.' },
    { q: 'Les puces passent-elles l’hiver dans un immeuble chauffé ?', a: 'Oui. Le développement dépend de la température et de l’humidité, et un immeuble chauffé garde des sols tièdes toute l’année. Une infestation découverte en février se traite comme en juillet.' },
    { q: 'Faut-il faire traiter le chat avant ou après le logement ?', a: 'Idéalement dans la même journée, sinon à quarante-huit heures près. Si seul le chat est soigné, le sol le recontamine ; si seul l’appartement l’est, le chat rapporte des puces vivantes. Le choix du produit pour l’animal appartient au vétérinaire.' },
    { q: 'Combien de temps sortir de chez soi après la pulvérisation ?', a: 'Jusqu’à ce que tout soit sec ; le technicien vous annonce une heure en fonction de la formule utilisée. En attendant, animal confié à un proche, aquarium bâché et pompe arrêtée, et pas de jeux d’enfants par terre avant que le sol soit sec.' },
    { q: 'Je vois encore des puces dix jours après votre passage : faut-il vous rappeler ?', a: 'Pas encore : pendant environ deux semaines, des adultes sortent de cocons formés avant le traitement (université de Californie). Gardez l’aspirateur à portée de main ; si rien ne change après un mois, téléphonez-nous, la garantie prévoit notre retour.' },
    { q: 'Les puces peuvent-elles transmettre des vers à mon animal ou à mon enfant ?', a: 'Un animal qui avale une puce peut héberger ensuite le ténia **Dipylidium caninum** ; l’enfant n’est touché qu’exceptionnellement. Votre vétérinaire prend en charge le chien ou le chat ; pour l’enfant, un médecin ou un pharmacien vous conseillera. Éliminer les puces coupe la transmission.' },
    { q: 'Puis-je utiliser un fumigène en attendant votre venue ?', a: 'Abstenez-vous-en : l’université du Kentucky ne conseille pas ces produits contre les puces. Larves et cocons vivent au ras du sol, c’est là qu’un traitement doit porter.' },
    { q: 'Comment savoir si mes piqûres sont des piqûres de puces ?', a: 'Plusieurs boutons rapprochés autour des chevilles sont un bon indice. Capturez l’insecte dans un morceau de ruban adhésif et envoyez-nous sa photo : l’identification est gratuite et notre **exterminateur** adapte le traitement. Notre questionnaire [identifier un nuisible](/identifier-nuisible) aide aussi à trancher.' },
    { q: 'Intervenez-vous dans les communes qui bordent Villejuif ?', a: 'Oui. Côté levant, nous couvrons [Vitry-sur-Seine](/puces/vitry-sur-seine) et [Ivry-sur-Seine](/puces/ivry-sur-seine) ; côté couchant, [Cachan](/puces/cachan) et [Arcueil](/puces/arcueil) ; vers le nord, [Le Kremlin-Bicêtre](/puces/le-kremlin-bicetre). Le reste du [Val-de-Marne](/puces/val-de-marne) est aussi desservi.' },
    { q: 'Que dois-je vous envoyer pour un devis ?', a: 'Envoyez par WhatsApp, ou décrivez au **07 68 07 72 19**, l’étage, la superficie, l’existence d’une cave, votre quartier, et joignez si possible des clichés de l’insecte, des boutons, du panier et du revêtement de sol. Le chiffrage est offert.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_V,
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
      titre: 'Se débarrasser des puces à Villejuif (94800) : sept points à retenir',
      points: [
        '**Prix de départ** : 120 € TTC pour traiter un appartement ; maison ou local, devis sur photo ([nos tarifs](/tarifs/puces)).',
        '**Priorité au logement** : un foyer infesté garde au sol et dans ses tissus 95 % de ses puces.',
        '**L’origine recherchée** : animal, ancien occupant, logement fermé, rongeurs des caves, chats des jardins.',
        '**Insecticide avec régulateur de croissance** sur sols et tissus, vapeur sèche sur canapé et couchage.',
        '**Le vétérinaire** traite l’animal à la même date.',
        '**Quinze jours d’aspirateur** après la visite ; si besoin, retour couvert par la garantie d’un an.',
        '**Urgence** : nous partons de Saint-Maurice tous les jours, en soirée et le week-end compris, en voiture banalisée si vous le préférez.',
      ],
    },
    barometre: 'Taille de l’insecte, portée du saut, rythme de ponte, part de chaque stade dans une infestation : nous n’avançons aucun chiffre sans la source publique correspondante, rappelée au bas de la page. Pour aller au fond du sujet, ouvrez [le cycle de vie de la puce](/blog/cycle-de-vie-puce) ou notre page [lutte contre les puces en Île-de-France](/services/puces).',
    interventionNote: 'Habitudes de l’insecte, erreurs à éviter, réponses aux questions courantes : [les puces, tout savoir](/blog/puces-tout-savoir) rassemble l’essentiel. Un insecte que vous n’arrivez pas à nommer ? Essayez [identifier un nuisible](/identifier-nuisible).',
    methodes: {
      titre: 'Produit, vapeur, aspirateur : comment se passe l’élimination des puces à Villejuif',
      intro: 'Sur le pelage, dans la moquette, contre la plinthe : la puce change de cachette à chaque stade de sa vie. Un seul outil ne peut pas tout atteindre, c’est pourquoi nous les combinons.',
      items: [
        { t: 'Un produit qui bloque la croissance', x: 'Notre technicien Certibiocide associe un insecticide professionnel à un régulateur de croissance, au sol, en bas des murs et sur l’ameublement textile : les adultes sont tués, les jeunes stades ne deviennent jamais adultes.' },
        { t: 'Une vapeur très sèche', x: 'Pour les surfaces que l’on préfère ne pas pulvériser, comme l’assise du canapé, les coussins ou le matelas de l’animal.' },
        { t: 'L’aspirateur, partenaire indispensable', x: 'Il capte l’essentiel des œufs d’une moquette mais une faible part des larves (15 à 27 %) : il accompagne le traitement sans pouvoir le remplacer.' },
        { t: 'Le linge à 60 °C', x: 'La veille, tambour à 60 °C pour la literie, les housses, les plaids et la couverture du panier ; canapé et coussins reçoivent la vapeur.' },
        { t: 'Aucun fumigène', x: 'Écartés sur la foi de l’université du Kentucky, qui ne les conseille pas contre les puces ; nous préférons un traitement localisé.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi appeler notre société de désinsectisation à Villejuif pour vos puces',
      items: [
        { t: 'Pas de mauvaise surprise', x: 'Un tarif dès 120 € TTC pour un appartement, un devis gratuit sur photo pour le reste, communiqué avant de venir.' },
        { t: 'Une origine identifiée', x: 'Bail récent, chat du voisin, cave à rongeurs, appartement fermé, fauteuil d’occasion : nous cherchons la cause, sinon l’infestation repartirait.' },
        { t: 'Un traitement complet', x: 'Toutes les pièces où l’animal circule, ses couchettes et les tissus, au lieu de la seule pièce où l’on se fait piquer.' },
        { t: 'Des techniciens certifiés', x: 'Le Certibiocide garantit l’usage encadré de produits professionnels ; vous recevez des consignes simples pour les enfants et les animaux.' },
        { t: 'De la discrétion', x: 'Un véhicule sans marquage si vous le souhaitez, pour que le hall de l’immeuble ne devine rien.' },
        { t: 'Des engagements écrits', x: 'Garantie d’un an, retour si besoin, attestation pour votre propriétaire, votre bailleur ou votre syndic.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Villejuif : les gestes qui préparent le traitement des puces',
      faire: [
        'Une **aspiration** soignée de chaque pièce, plinthes, canapé et dessous des lits compris, puis le **sac** porté au local poubelle.',
        'Un cycle de lavage à **60 °C** pour la literie, les plaids et la couverture du panier.',
        'Un rendez-vous chez le **vétérinaire** fixé à la date de notre passage.',
        'Des **sols libres** : jouets, chaussures, linge et cartons ramassés.',
        'Quelques **clichés** (insecte, boutons, panier) pour établir le devis.',
      ],
      eviter: [
        'Les **fumigènes** et aérosols de supermarché.',
        'Un lavage du sol **à grande eau** juste avant le passage.',
        'Le déplacement du panier vers une **autre pièce**, qui étend l’infestation.',
        'Un animal laissé **sans soins** en comptant sur le seul traitement du logement.',
        'Les tissus suspects descendus **à la cave** : les puces y patienteraient.',
      ],
      note: 'Personne n’a d’animal chez vous et pourtant vous êtes piqué ? Notre article [puces à la maison sans animal](/blog/puces-maison-sans-animal) vous aide à trouver la cause ; envoyez-nous ensuite une photo.',
    },
    tarifsIntro: 'À Villejuif, le prix du traitement anti-puces varie selon la surface, l’étage et les pièces où vit l’animal, le type de sol et, pour une maison, le jardin et la cave. Nous vous l’indiquons à distance avant de nous déplacer.',
    garantie: {
      titre: 'Puces toujours présentes après le traitement à Villejuif : que prévoit la garantie ?',
      paras: [
        'Pendant une quinzaine de jours, des adultes déjà formés quittent leurs cocons : en apercevoir quelques-uns fait partie du processus, et l’université du Kentucky indique que certains peuvent se montrer pendant plusieurs semaines.',
        'Au-delà de **quatre semaines** d’activité, un nouveau traitement peut devenir nécessaire. Nous revenons alors constater, cherchons ce qui a relancé l’infestation (animal non traité, rongeurs, chat errant, pièce oubliée) et traitons de nouveau si besoin, dans le cadre de la **garantie d’un an**.',
      ],
    },
    pros: {
      titre: 'Bailleurs sociaux, syndics et professionnels de Villejuif : les puces à l’échelle de la résidence',
      intro: 'Quand la source se trouve dans les communs, plusieurs foyers se grattent en même temps. Nous remettons après chaque visite un rapport et une attestation.',
      items: [
        { t: 'Bailleurs et gardiens', x: 'Recherche de la source dans les caves, locaux et cours, traitement des logements signalés et des parties communes, en coordination avec la dératisation.' },
        { t: 'Syndics de copropriété', x: 'Intervention sur les parties communes et chez les copropriétaires concernés, avec un compte rendu à présenter en assemblée.' },
        { t: 'Propriétaires bailleurs', x: 'Traitement d’un logement libre entre deux locataires, si le précédent avait un animal, attestation à l’appui.' },
        { t: 'Activités liées aux animaux', x: 'Toilettage, garde, refuge : suivi des sols et des tissus selon un calendrier défini ensemble, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Une fois les puces parties de votre logement de Villejuif : éviter leur retour',
      items: [
        { t: 'Une protection pour l’animal', x: 'Un antiparasitaire choisi par le vétérinaire, renouvelé à la fréquence qu’il indique.' },
        { t: 'Un aspirateur régulier', x: 'Sur les sols, les plinthes et le canapé, il emporte les œufs avant leur éclosion.' },
        { t: 'Un panier entretenu', x: 'Couverture et coussin de l’animal lavés à 60 °C à intervalles réguliers.' },
        { t: 'Des recoins dégagés', x: 'Sous la terrasse, au pied des haies, dans la cabane des jardins familiaux : là où dorment les chats, laissez entrer la lumière, le soleil dessèche les jeunes puces.' },
        { t: 'Des caves surveillées', x: 'Crottes de souris, traces de rat au sous-sol : prévenez le gardien ou le syndic sans tarder, les rongeurs peuvent ramener des puces vers les logements.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Villejuif (94800) : une société de désinsectisation qui répond tous les jours',
      paras: [
        'Nourrisson couvert de boutons, remise des clés compromise, aîné qui ne dort plus : voilà des **urgences**, et notre planning les fait passer devant, y compris en soirée et le week-end.',
        'Un message WhatsApp avec photo, ou un coup de fil au **07 68 07 72 19**, et vous savez combien et quand. Notre **exterminateur de puces** vient de Saint-Maurice avec le pulvérisateur et le générateur de vapeur, pour traiter tout le logement lors de la même visite.',
      ],
    },
    mairieNote: 'À Villejuif, des puces amenées par des souris, des rats ou des chats errants des communs relèvent d’abord du **bailleur** ou du **syndic**. Animaux errants sur la voie publique, salubrité d’un immeuble mise en cause : la mairie peut aussi être informée.',
  },
}

export default fiche
