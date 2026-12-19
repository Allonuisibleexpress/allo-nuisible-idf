import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Sucy-en-Brie (refonte du 19/12/2026). Faits sur la ville : infos.py et extrait Wikipédia du dossier
// maquettes/outils/derat-blocs/dossiers/sucy-en-brie.txt (plateau, coteau, Morbras, anciens marais, bassin de rétention,
// forêt de Notre-Dame, parcs, quartiers, logement, PLU, gare et ligne 393, histoire jusqu’à l’enceinte de 1544).
// Voisines dites limitrophes : Saint-Maur-des-Fossés, La Queue-en-Brie, Santeny, Ormesson-sur-Marne et Noiseau (dossier sucy),
// Chennevières-sur-Marne (dossier chennevieres), Villecresnes (dossier villecresnes). Bonneuil et Boissy écartées (non confirmées).
// Écartés : chiffres de l’ancienne page dératisation (812 logements, 44 ha, 306 ha), « intérêt écologique » de la ZNIEFF
// (mot interdit), opérateurs de bus nommés, personnages historiques (charte de 811, enceinte de 1544), altitudes tronquées.
// Photos : 4 inédites (sentier de la Côte, sentier du Vieux-Val, parc omnisports, jardin des Senteurs) + résidence du
// Parc-de-la-Chênaie, déjà prise par les chenilles, seule photo d’immeubles collectifs encore libre (Fosse-Rouge prise deux fois).
const GEO = geo('94071', 'Sucy-en-Brie')
const WIKI = wiki('Sucy-en-Brie', 'relief, Morbras, anciens marais, forêt de Notre-Dame, parcs, quartiers, logement, transports, histoire')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Pavillons des Bruyères sous les arbres du bois Notre-Dame, caves des immeubles de la Fosse-Rouge et de la Cité-Verte, maisons du Grand-Val au creux du Morbras, vieilles bâtisses du bourg derrière leurs murs : à Sucy-en-Brie, la souris grise passe de la forêt aux sous-sols sans jamais manquer d’abri. Nous remontons sa piste jusqu’au nid, tendons nos pièges sur son trajet et fermons ensuite chaque brèche de 6 mm.',
  societe: {
    titre: 'Société de dératisation à Sucy-en-Brie (94370) : entre plateau boisé et vallée, une souris qui change de terrain à chaque rue',
    paras: [
      'Sucy-en-Brie compte **27 764 habitants** répartis sur **10,39 km²** (Insee). Posée sur le rebord du **plateau de Brie**, la commune regarde la vallée de la **Marne** du haut de son coteau ; le **Morbras** entaille le plateau au nord, et toute la partie orientale disparaît sous la **forêt de Notre-Dame**. Wikipédia évalue ses espaces verts à **35 %** du territoire, et ses logements se partagent presque à égalité entre **maisons individuelles** (51,5 %) et **appartements** (48,1 %). Pour la souris domestique, cette mosaïque dessine deux modes de vie : la colonie installée à demeure sous les résidences, et la souris de lisière qui gagne les garages quand l’hiver approche.',
      'Ce petit rongeur se contente de peu pour élire domicile. Une fente large d’environ **6 mm** lui ouvre un mur, quelques fibres arrachées à un carton ou à un isolant lui font un nid, et l’eau contenue dans ce qu’il grignote lui évite de boire, d’après l’université de Californie. Il vit en outre collé à son refuge, à moins de **9 mètres** en règle générale. Notre **société de dératisation** commence par localiser ce gîte : le traitement vient ensuite, posé au bon endroit plutôt qu’éparpillé.',
      'Nos techniciens, titulaires du **Certibiocide**, prennent la route depuis **Saint-Maurice** sept jours sur sept, soirées et week-ends compris. Les surmulots des berges, des jardins et des regards relèvent de la page [dératisation à Sucy-en-Brie](/deratisation/sucy-en-brie) ; si le chat de la maison rapporte des puces du jardin, voyez [puces à Sucy-en-Brie](/puces/sucy-en-brie). Et quand un logement déborde d’objets au point d’offrir aux rongeurs des cachettes sans fin, un [nettoyage Diogène à Sucy-en-Brie](/nettoyage-diogene/sucy-en-brie) passe avant le piégeage.',
    ],
  },
  chiffres: [
    { valeur: '2 672 hab/km²', texte: 'en moyenne (Insee), bois et parcs inclus : hors de ces espaces verts, maisons et immeubles se partagent murs mitoyens, caves et réseaux, chemins tout tracés pour les rongeurs.', source: GEO },
    { valeur: '35 %', texte: 'de Sucy en espaces verts selon Wikipédia : bois domanial, parcs d’anciens châteaux, coulée verte le long du Morbras. Chacun héberge une petite faune installée à quelques mètres des jardins et des sous-sols.', source: WIKI },
    { valeur: '5 à 10', texte: 'portées chaque année pour une femelle, à raison de cinq ou six petits, après une gestation de 18 à 21 jours (université de Californie) : laissée en paix dans un sous-sol chauffé, une famille devient colonie en un seul hiver.', source: UC_IPM_SOURIS },
    { valeur: '40 sorties', texte: 'quotidiennes au maximum pour une seule souris, concentrées dans les heures qui précèdent le jour et celles qui suivent le coucher du soleil, d’après l’université du Nebraska : d’où les grattements perçus au moment de s’endormir.', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Souris à Sucy-en-Brie : cinq décors, des résidences du Rond d’or aux lisières du bois',
    intro: 'Wikipédia décrit Sucy comme une ville de quartiers groupés autour de centres de vie : le **centre-ville**, le **centre gare**, le **Fort**, les **Bruyères**, le **Grand-Val** et les quartiers desservis par le **Rond d’or**. Pour suivre la souris, nous les regroupons en cinq décors, chacun avec ses cachettes, ses entrées et sa saison.',
    zones: [
      {
        nom: 'Résidences collectives : Fosse-Rouge, Cité-Verte, Monrois, Parc-de-la-Chênaie',
        texte: 'Le centre commercial et associatif du **Rond d’or** dessert trois quartiers prioritaires, la **Fosse-Rouge**, la **Cité-Verte** et les **Monrois**, composés surtout de logements locatifs, avec une large part de logement social (Wikipédia). D’autres ensembles, comme la **résidence du Parc-de-la-Chênaie**, existent ailleurs dans la commune. Habitat collectif rime avec caves en enfilade, vide-ordures, gaines où montent les colonnes d’eau et locaux à encombrants : un dédale que personne ne visite. La souris y élève ses petits au sous-sol puis grimpe vers les cuisines en longeant les canalisations. Pour durer, le traitement, décidé avec le bailleur, englobe la cage d’escalier entière, caves comprises.',
        photo: photoVille('sucy-en-brie', 'residence-du-parc-de-la-chenaie.jpg', 'Immeubles de brique et allée arborée, résidence du Parc-de-la-Chênaie, Sucy-en-Brie', 'Façades de brique au **Parc-de-la-Chênaie** : dans un bâtiment collectif, caves et gaines techniques composent les galeries par lesquelles un rongeur change d’étage.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:R%C3%A9sidence_Parc_Ch%C3%AAnaie_-_Sucy-en-Brie_(FR94)_-_2022-05-07_-_1.jpg'),
      },
      {
        nom: 'Coteau, haies et sentiers entre les jardins',
        texte: 'À l’ouest, le plateau s’achève par un **coteau** qui domine la vallée de la Marne ; en contrebas s’étend le quartier des **Berges**, que la rivière sépare de Saint-Maur-des-Fossés sur une centaine de mètres (Wikipédia). Sucy garde aussi des **sentiers** étroits, comme celui de la Côte, coincé entre une clôture de béton ajouré et une haie très haute (photo Wikimedia). Une haie épaisse forme un corridor couvert où la souris passe d’un terrain à l’autre sans se montrer. Au pied des façades, côté jardin, nous examinons soupiraux, grilles de vide sanitaire et seuils de garage avant de choisir le traitement.',
        photo: photoVille('sucy-en-brie', 'sentier-de-la-cote.jpg', 'Le sentier de la Côte entre une clôture en béton ajouré et une très haute haie à Sucy-en-Brie', 'Le **sentier de la Côte**, entre clôture ajourée et haie touffue : sous ce feuillage dense, les petits rongeurs circulent d’un jardin à l’autre sans être vus.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_C%C3%B4te_-_Sucy-en-Brie_(FR94)_-_2022-05-02_-_1.jpg'),
      },
      {
        nom: 'Venelles entre hauts murs et maisons anciennes',
        texte: 'Le centre-ville correspond au **bourg historique** : vieilles rues, commerces de proximité, équipements culturels (Wikipédia). Une charte de 811 cite déjà l’**église Saint-Martin** de Sucy, et le village obtient en 1544 le droit de s’entourer d’une enceinte. Sucy conserve aussi des passages étroits entre de hauts murs enduits, tel le **sentier du Vieux-Val** (photo Wikimedia). Dans ce bâti ancien, la souris profite d’un soubassement fissuré, d’un enduit décollé ou d’une porte de cave qui ne ferme plus, puis s’installe sous un plancher ou derrière un doublage. Le traitement d’une maison de ce genre exige une visite complète, du sol de la cave jusqu’au grenier.',
        photo: photoVille('sucy-en-brie', 'sentier-du-vieux-val.jpg', 'Le sentier du Vieux-Val, passage gravillonné entre deux hauts murs enduits à Sucy-en-Brie', 'Le **sentier du Vieux-Val**, entre deux murs enduits : au pied d’une maçonnerie ancienne, la moindre fissure du soubassement devient une entrée pour une souris.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Vieux_Val_-_Sucy-en-Brie_(FR94)_-_2022-05-07_-_1.jpg'),
      },
      {
        nom: 'Terrains de sport, parc de Sucy et lisière des Bruyères',
        texte: 'À l’est, le quartier des **Bruyères** se trouve dans le bois de Notre-Dame : habitat pavillonnaire, espace commercial, équipements sportifs. Le **Parc de Sucy**, aménagé en bordure du bois, réunit terrains de sport, pelouses, aires de jeux et promenades (Wikipédia). La forêt, inscrite en ZNIEFF de type 2, héberge une petite faune qui s’approche des maisons quand le froid arrive. Garage ouvert, abri de jardin, tas de bois contre la façade : la souris de lisière s’y arrête d’abord. Nous traitons ces annexes et doublons leurs grilles d’un grillage fin.',
        photo: photoVille('sucy-en-brie', 'parc-omnisports.jpg', 'Le terrain de sport et les arbres du parc omnisports de Sucy-en-Brie', 'Le **parc omnisports** de Sucy, son terrain et ses arbres : autour des équipements sportifs, un local de rangement où restent des goûters suffit à retenir une souris.', 'Mickael Denet', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Parc_omnisports_de_Sucy-en-Brie.jpg'),
      },
      {
        nom: 'Parcs d’anciens châteaux, coulée verte et pavillons du Grand-Val',
        texte: 'Autour du centre, plusieurs parcs publics occupent d’**anciens parcs de châteaux** : Chaumoncel, Halévy, Montaleau, le Petit-Val (fermé au public). Plus au nord, une liaison verte longe le ru de la Fontaine de Villiers puis le **Morbras** : parc de la Garennière, coulée verte, parc départemental du Morbras, **lac du Grand-Val** (Wikipédia). Le **Grand-Val**, logé dans la vallée du Morbras, est surtout fait de pavillons. À l’automne, les souris des talus et des massifs visitent sous-sols et vérandas des maisons riveraines.',
        photo: photoVille('sucy-en-brie', 'jardin-des-senteurs.jpg', 'Allée sablée, pelouse, haie taillée et grands arbres du jardin des Senteurs à Sucy-en-Brie', 'Le **jardin des Senteurs**, sa haie taillée et ses grands arbres : un espace vert bien tenu reste un refuge pour les rongeurs, qui en sortent vers les maisons voisines à la mauvaise saison.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jardin_Senteurs_-_Sucy-en-Brie_(FR94)_-_2022-05-07_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris à Sucy-en-Brie : identifier l’animal et ses indices en 4 photos',
    intro: 'La souris se montre peu : son activité culmine juste avant le lever du jour et une fois la nuit tombée, rappelle l’université du Nebraska. À Sucy, ce sont ses traces qui la dénoncent, au fond d’un placard des Monrois comme sur l’établi d’un garage du Grand-Val. Comparez avec ces images, ou soumettez-nous votre photo sur WhatsApp, sans frais.',
    items: [
      {
        nom: 'La souris domestique (Mus musculus)',
        texte: 'Un corps fin de **13 à 18 cm** queue incluse, celle-ci comptant pour **7,5 à 10 cm**, et une masse de **11 à 30 g** (université de Californie, Wikipédia). Elle franchit un interstice de **6 mm** et s’élève d’un bond à environ **25 cm** (université du Nebraska). Un mulot des bois ou un jeune rat peuvent semer le doute : notre article [rat ou souris, comment trancher](/blog/rat-ou-souris-comment-reconnaitre) aide à les départager.',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique** : celle qui file le long de la plinthe en fin de soirée, dans un appartement du Rond d’or comme dans un pavillon des Bruyères.' },
      },
      {
        nom: 'Ses crottes, un indice facile à lire',
        texte: 'Des grains sombres et pointus de **3 à 6 mm**, semés au rythme de **50 à 75** chaque jour par un seul animal (université du Nebraska), le long des murs, sur les étagères et dans les tiroirs. Ni balai ni aspirateur pour les ôter : Santé publique France range la souris parmi les rongeurs réservoirs de la **leptospirose** ; **salmonellose** et **chorioméningite lymphocytaire** complètent le tableau dressé en Californie. Repères de taille et de forme : [crottes de rat ou de souris](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** posées près de quelques centimes : à Sucy, nous en relevons derrière le congélateur du sous-sol, sous l’évier ou dans la corbeille à pain.' },
      },
      {
        nom: 'Les placards visités et le nid',
        texte: 'Paquet de riz percé, emballage grignoté en dentelle, confettis de carton, **odeur musquée** à l’ouverture d’une porte de placard : une réserve a été découverte. Le nid lui-même ressemble à une boule de fibres déchiquetées, papier, laine de verre, chiffon, glissée derrière un tiroir, dans le caisson d’un meuble bas, sous la baignoire ou dans un carton de cave.',
        photo: { ...PH_PLACARD, legende: 'Des **crottes tout au fond d’un placard**, au ras de la cloison : dans une cuisine sucycienne, c’est là que commence notre inspection, avant le dessous du réfrigérateur et du four.' },
      },
      {
        nom: 'Les fentes et les passages',
        texte: 'Chaque ouverture de **6 mm** ou davantage peut servir d’entrée : jour autour d’un tuyau sous l’évier, gaine électrique traversant un mur, grille de ventilation de vide sanitaire, bas de porte de garage, joint de pierre dégarni. Pour les fermer, l’université du Nebraska cite le **treillis de cuivre**, la **fibre d’acier inoxydable**, le **grillage à mailles de 6 mm** et le **mortier**. Le tour des accès habituels figure dans [par où entrent les souris](/blog/souris-par-ou-entrent-elles).',
        photo: { ...PH_FENTE, legende: 'Tapie entre un mur et un bloc de pierre, cette **souris** montre ce que le technicien cherche sur les façades du bourg et des villas du coteau.' },
      },
    ],
  },
  local: {
    titre: 'Sucy-en-Brie vue par une souris : forêt, hivers froids, sols d’anciens marais et habitat récent',
    paras: [
      'La forêt de Notre-Dame couvre neuf communes du Val-de-Marne et de la Seine-et-Marne ; le bois du Piple la prolonge le long du petit val (Wikipédia). Sucy relève, pour Météo-France, d’un climat océanique altéré aux hivers froids : chaque automne, une partie des rongeurs de lisière part en quête d’un abri bâti. Dehors, une souris ne passe guère une année ; sous un toit, elle peut tenir deux ou trois ans (Wikipédia).',
      'Le bas de la ville raconte une autre histoire. Au pied du coteau, bien plus bas que le plateau, s’étendaient d’anciennes zones marécageuses aujourd’hui asséchées ; les fortes pluies y ont provoqué des inondations, ce qui a conduit à bâtir un bassin de rétention à côté de la gare de Sucy - Bonneuil (Wikipédia). La souris se passe de cette humidité, puisqu’elle tire son eau de sa nourriture ; c’est le rat qui recherche caves mouillées et réseaux. Des crottes de plus d’un centimètre orientent vers la [dératisation à Sucy-en-Brie](/deratisation/sucy-en-brie).',
      'Côté habitat, l’analyse du plan local d’urbanisme indiquait, sur les données de 2006, que **85 %** des logements dataient d’après 1949 (Wikipédia). Avec **51,5 %** de maisons individuelles et **65,7 %** d’habitants propriétaires de leur logement, une bonne part des Sucyciens gère seule son bâti : sous-sol, garage, combles, abri au fond du jardin.',
      'Enfin, Sucy est une ville d’échanges. La gare de Sucy - Bonneuil, sur la ligne A du RER, sert de pôle aux bus ; sa gare routière, restructurée en 2010, a reçu une passerelle au-dessus des voies et un parking-relais, et accueille le terminus de la ligne 393 vers Thiais (Wikipédia). Entre 2018 et 2021, la restauration du bourg ancien a commencé par la reprise des parkings souterrains : ces volumes enterrés, comme les réserves des boutiques, gagnent à être surveillés.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Sucy-en-Brie (94370) : quatre étapes, de la photo au rebouchage',
    etapes: [
      { t: 'Un cliché, un chiffrage', x: 'Photographiez crottes ou sachet rongé et envoyez l’image par WhatsApp, ou composez le **07 68 07 72 19** : à partir de ce cliché, nous nommons le rongeur et fixons la somme avant de rouler vers Sucy. Appartement : **dès 120 € TTC**. Pavillon du Grand-Val, boutique du centre gare, copropriété : devis gratuit ([grille de tarifs](/tarifs/deratisation)).' },
      { t: 'L’enquête sur place', x: 'Frontale allumée, miroir télescopique en main, le technicien suit le chapelet de crottes vers le nid, du socle des meubles de cuisine jusqu’aux combles, et consigne chaque brèche de 6 mm.' },
      { t: 'La pose du dispositif', x: 'Sur chaque trajet repéré, les pièges, mécaniques ou connectés, travaillent en duo et se succèdent tous les **3 mètres** au maximum, distance recommandée par l’université de Californie. Plaques engluées au ras des plinthes et **postes d’appâtage sécurisés**, que seul notre technicien ouvre, complètent l’ensemble. Foyer avec chien au bord du bois ? Le [piège multicapture Ekomille](/services/deratisation-ecologique) évite tout raticide.' },
      { t: 'Le rebouchage et le suivi', x: 'Les prises terminées, chaque brèche reçoit son bouchon : cuivre tressé, laine d’inox, grillage serré ou mortier. Puis vient le contrôle, avec un second passage si besoin ou selon ce que prévoit le devis. À la clé : un document signé pour votre bailleur, votre syndic ou l’inspection, et **un an de garantie** sur les pièces que le traitement a couvertes.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Sucy-en-Brie (94370) : cinq scénarios typiques de la commune',
    cas: [
      { t: 'L’appartement de la Cité-Verte envahi par la cave', x: 'Crottes dans la boîte à pain, grignotages nocturnes sous l’évier : la souris monte du sous-sol par le coffrage des canalisations. Traitement du logement, jour bouché autour des tuyaux, constat écrit pour le bailleur : tant que la cave reste peuplée, une autre souris reprendra la même route.' },
      { t: 'Le pavillon des Bruyères à l’entrée de l’hiver', x: 'Nuits fraîches, bois tout proche : des crottes sur l’établi, puis au cellier. Pièges dans les deux pièces et à la cuisine, puis fermeture du passage (porte basculante, gaine du compteur, aération) au grillage de 6 mm.' },
      { t: 'La cave d’une maison dans le bas de la ville', x: 'Cartons, vieux vêtements, crottes sur les conserves. Nous écartons avec vous ce qui sert de nid et piégeons le long des murs, après avoir vérifié l’espèce : sur ces anciens marais, le rat rôde aussi, et son traitement n’a rien à voir.' },
      { t: 'La réserve d’un commerce près de la gare ou au Fort', x: 'Farine éventrée, cartons de livraison grignotés, crottes sous les palettes. Le règlement 852/2004 oblige toute entreprise alimentaire à organiser sa défense contre les nuisibles ; nous apportons le plan, les postes numérotés, le cahier de visites et l’attestation, et venons rideau baissé.' },
      { t: 'Les combles d’une maison ancienne du bourg', x: 'Trottinements au-dessus du plafond, isolant tassé, gaine entamée. Un câble dénudé peut provoquer un incendie (université de Californie) : nous montrons les dégâts, à faire vérifier par un électricien, piégeons sous la toiture et bouchons les passages de la charpente.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Sucy-en-Brie : bailleur, syndic ou occupant, qui prend le traitement en charge ?',
    paras: [
      'Locataire à Sucy, vous avez la loi de 1989 de votre côté : son article 6 interdit au propriétaire de louer un bien envahi de nuisibles ou de parasites, et service-public.fr cite l’absence de ces animaux parmi les critères d’un logement décent. Souris installées avant vous ou venues des parties communes : un courrier au bailleur, photos datées en pièce jointe, et c’est en principe à lui de financer le traitement.',
      'À la Fosse-Rouge, à la Cité-Verte, aux Monrois comme dans toute copropriété, caves, vide-ordures, locaux poubelles et gaines sont des parties communes. Les dératiser incombe au bailleur ou au syndic, et service-public.fr classe cette dépense parmi les charges récupérables sur les locataires. Piéger chez soi pendant que la colonie prospère au sous-sol revient à vider la mer à la cuillère : prévenez le gestionnaire et vos voisins.',
      'Propriétaire d’une maison, la facture est pour vous ; commerçant, il vous faut des preuves de vos mesures contre les nuisibles. Notre attestation nomme les accès trouvés, les pièces visitées et les dispositifs en place. Règles complètes : [nuisibles en location et en copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel tarif prévoir pour chasser les souris d’un appartement à Sucy-en-Brie ?', a: 'Comptez **120 € TTC** au minimum pour un appartement, du deux-pièces du Rond d’or au grand logement du centre-ville. Pour un pavillon, une boutique ou une copropriété, le chiffrage gratuit se fait sur photo ou sur place ([nos tarifs](/tarifs/deratisation)).' },
    { q: 'Une souris dans la chambre du bébé un dimanche soir : pouvez-vous venir en urgence à Sucy ?', a: 'Oui, nos équipes tournent 7j/7, soirées et week-ends inclus. Un message ou un appel, et l’horaire est calé avec le prix. D’ici là : porte de la chambre fermée, aliments rangés, crottes laissées en place et jamais touchées sans gants.' },
    { q: 'Notre pavillon des Bruyères voit arriver des souris chaque automne : pourquoi ?', a: 'Le quartier est logé dans le bois de Notre-Dame : la petite faune y vit toute l’année et cherche un abri tiède quand les nuits fraîchissent. Piéger dedans, puis fermer garage, aérations et bas de porte au grillage fin ou au mortier, règle durablement la question.' },
    { q: 'Des souris dans les caves de la Fosse-Rouge ou de la Cité-Verte : vers qui me tourner ?', a: 'Le bailleur, par lettre et photos : les caves relèvent des parties communes. Chez vous, débarrassez cartons et textiles propices au nid et conservez les denrées en bocaux. Faute d’un traitement couvrant tout le sous-sol, les souris remonteront encore par les colonnes.' },
    { q: 'Ma maison du Grand-Val est proche du Morbras : les souris viennent-elles du ruisseau ?', a: 'Pas vraiment. La souris domestique tire son eau de sa nourriture (université de Californie) ; ce qui l’attire, ce sont les talus, les haies et la tiédeur de votre sous-sol. Les rongeurs qui suivent les berges sont plutôt des surmulots, aux crottes bien plus grosses : voyez alors la [dératisation à Sucy-en-Brie](/deratisation/sucy-en-brie).' },
    { q: 'J’habite dans le bas de Sucy, sur les anciens marais : ma cave humide attire-t-elle les souris ?', a: 'L’humidité intéresse surtout le rat. La souris, elle, cherche des cachettes et de quoi manger : cartons, sacs de croquettes, conserves entamées. Une photo des crottes permet de trancher : 3 à 6 mm pour une souris, plus d’un centimètre pour un rat.' },
    { q: 'Ma maison ancienne du centre-ville a des murs épais : par où passent les souris ?', a: 'Par les faiblesses de la maçonnerie : joint creusé, enduit fendu au pied du mur, soupirail nu, porte de cave voilée, tuyau traversant. Six millimètres leur ouvrent le passage. Nous parcourons la maison de la cave aux combles avant de reboucher au mortier ou au treillis.' },
    { q: 'Je tiens un commerce de bouche au centre gare ou au Fort : que dois-je prévoir ?', a: 'Le règlement (CE) 852/2004 impose à tout exploitant alimentaire une lutte organisée contre les nuisibles : plan des dispositifs, postes numérotés, cahier de relevés, attestation à présenter en cas d’inspection. Nos visites ont lieu hors des heures d’ouverture.' },
    { q: 'Puis-je relâcher une souris prise vivante dans la forêt de Notre-Dame ?', a: 'Mauvaise idée : relâchée à quelque 800 mètres, une souris sait encore rentrer (université de Californie), et la forêt jouxte des rues habitées. Capturer vivant n’a de sens que si les brèches de la maison sont fermées aussitôt.' },
    { q: 'Mon jardin longe la coulée verte : comment éviter d’attirer les souris ?', a: 'Composteur loin de la façade et sans restes cuits, graines et croquettes en bidons fermés, bois de chauffage écarté des murs, abri de jardin surélevé sur plots.' },
    { q: 'Le parking souterrain de notre immeuble du centre-ville abrite-t-il des souris ?', a: 'Cela arrive : un sous-sol où les habitants ne font que passer, avec ses gaines et ses locaux techniques, offre calme et abri. Crottes près du local poubelles ou au bas des murs : prévenez le syndic, qui commandera un traitement par postes verrouillés et numérotés.' },
    { q: 'Notre club sportif a des souris dans son local de rangement : intervenez-vous ?', a: 'Oui : vestiaires et buvettes cumulent goûters oubliés et cartons. Traitement hors de portée des enfants, colmatage, attestation pour le gestionnaire.' },
    { q: 'Comment être sûr que ce sont des crottes de souris ?', a: 'Effilées, de 3 à 6 mm, regroupées au bas des murs ou dans les tiroirs, à raison de 50 à 75 par souris et par jour (université du Nebraska). Doute persistant ? Une photo avec une pièce de 1 euro pour l’échelle, et notre avis est gratuit.' },
    { q: 'J’entends des bruits dans le plafond la nuit : souris ou autre chose ?', a: 'Un trottinement léger et des grattements dans un doublage ou sous un plancher évoquent la souris, qui peut quitter son nid jusqu’à 40 fois en une journée (université du Nebraska). Le technicien trouve par où elle débouche et y installe ses pièges ([souris dans les murs et les cloisons](/blog/souris-dans-les-murs-cloisons)).' },
    { q: 'Comment nettoyer proprement les crottes trouvées dans un placard ?', a: 'Selon l’agence sanitaire fédérale américaine (CDC) : fenêtres ouvertes trente minutes, gants enfilés, crottes humectées d’un mélange d’une part de Javel pour neuf d’eau, pause de cinq minutes, ramassage au papier absorbant, sac fermé. Surtout pas de balai ([leptospirose : se protéger](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Vos postes d’appâtage présentent-ils un danger pour mes enfants ou mon chat ?', a: 'L’appât reste prisonnier d’un boîtier verrouillé, posé là où passent les souris et noté sur le plan que nous vous laissons. Pour un foyer qui refuse tout biocide, pièges mécaniques et multicapture Ekomille prennent le relais.' },
    { q: 'Un boîtier à ultrasons branché dans la cuisine peut-il suffire ?', a: 'Non : l’université de Californie leur prête une efficacité très réduite ([nos explications sur les ultrasons](/blog/ultrasons-anti-rongeurs-efficaces)). Ce qui marche : localiser le nid, placer juste, reboucher. Quant à la paille de fer, la rouille la ronge vite.' },
    { q: 'En combien de temps peut-on se débarrasser des souris ?', a: 'La durée varie avec le nombre de souris et de brèches. Les pièges prennent parfois dès la nuit suivante, quand les appâts demandent quelques jours (université de Californie) ; la visite de contrôle vérifie ensuite que plus rien ne bouge, et un second passage a lieu si besoin.' },
    { q: 'Intervenez-vous dans les communes limitrophes de Sucy-en-Brie ?', a: 'Oui : [Saint-Maur-des-Fossés](/souris/saint-maur-des-fosses), que la Marne sépare des Berges, [Chennevières-sur-Marne](/souris/chennevieres-sur-marne), [Ormesson-sur-Marne](/souris/ormesson-sur-marne) au-delà du Morbras, [Noiseau](/souris/noiseau) derrière le ru de la Fontaine de Villiers, [La Queue-en-Brie](/souris/la-queue-en-brie) et [Santeny](/souris/santeny) par les chemins du bois, ainsi que [Villecresnes](/souris/villecresnes). Toutes nos communes : [souris dans le Val-de-Marne](/souris/val-de-marne).' },
    { q: 'Comment fonctionne votre garantie et comment demander un devis ?', a: 'Pendant **un an**, si les souris reparaissent dans les lieux traités, nous revenons constater et agir. Pour le devis, toujours gratuit : le **07 68 07 72 19**, ou une photo par WhatsApp. Sur simple demande, le technicien vient dans un véhicule banalisé.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI,
    UC_IPM_SOURIS,
    NEBRASKA_G1105,
    CDC_NETTOYAGE,
    SPF_LEPTO,
    WIKI_HOUSE_MOUSE,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Souris à Sucy-en-Brie (94370) : sept repères avant d’agir',
      points: [
        '**120 € TTC** au minimum pour un appartement sucycien ; maison, commerce ou copropriété chiffrés sur devis gratuit ([nos tarifs](/tarifs/deratisation)).',
        '**Une brèche de 6 mm** suffit au passage : chaque accès repéré est rebouché après les captures.',
        '**Un nid tout proche** : la souris vit en général à moins de 9 mètres du coin où vous la croisez.',
        '**En lisière du bois** et le long des parcs, garages, abris et vides sanitaires servent de portes d’entrée.',
        '**En résidence**, le traitement des caves, vide-ordures et locaux poubelles incombe au bailleur ou au syndic.',
        '**Pièges, plaques, boîtiers sous clé**, ou multicapture Ekomille quand chien, chat ou poules partagent le jardin.',
        '**7j/7**, soirées et week-ends, équipe Certibiocide, garantie d’un an, attestation remise en fin de visite.',
      ],
    },
    barometre: 'Aucun chiffre de cette page ne sort de notre imagination : universités de Californie et du Nebraska, Santé publique France, Insee et Wikipédia pour Sucy. Toutes nos méthodes : [notre page souris](/services/souris).',
    interventionNote: 'Récit d’un vrai chantier parisien, photos à l’appui : [la plaque engluée dans un appartement du 11e](/blog/souris-plaque-engluee-paris-11). Et pour surveiller entre deux visites : [où poser un piège à souris](/blog/ou-poser-piege-a-souris).',
    methodes: {
      titre: 'Comment nous éliminons les souris à Sucy-en-Brie : cinq outils, un choix selon les lieux',
      intro: 'Sous-sol de la Fosse-Rouge, garage des Bruyères, fournil d’une boulangerie du centre gare : trois chantiers, trois équipements. Ce que notre dératiseur sort de sa camionnette pour l’élimination des souris :',
      items: [
        { t: 'Pièges mécaniques ou connectés', x: 'Par deux, à 3 mètres d’écart au plus ; la version connectée signale chaque prise à distance.' },
        { t: 'Plaques engluées', x: 'Au ras des murs, sur le chemin habituel de la souris, hors de portée des enfants et des animaux.' },
        { t: 'Boîtiers d’appât verrouillés', x: 'Garnis d’un biocide professionnel par un technicien **Certibiocide**, ils agissent en quelques jours : la parade aux grands sous-sols collectifs.' },
        { t: 'Multicapture Ekomille', x: 'Le [piège Ekomille](/services/deratisation-ecologique) capture sans aucun raticide : utile près d’un potager, d’un chien ou d’un poulailler en bordure de forêt.' },
        { t: 'Colmatage', x: 'La partie qui fait tenir le traitement dans le temps : cuivre tressé, inox, grillage de 6 mm ou mortier selon le support (université du Nebraska).' },
      ],
    },
    pourquoi: {
      titre: 'Sucy-en-Brie : pourquoi appeler notre société de dératisation pour vos souris',
      items: [
        { t: 'Le prix avant la visite', x: 'Une photo nous suffit pour annoncer le montant.' },
        { t: 'L’inspection d’abord', x: 'Le traitement épouse ce que le technicien a vu chez vous, jamais un protocole recopié.' },
        { t: 'Des produits maniés par des certifiés', x: 'Chacun de nos techniciens détient le Certibiocide, sésame des biocides professionnels.' },
        { t: 'Des trous bouchés', x: 'Refermer les accès après les captures évite qu’une nouvelle génération reprenne le terrain.' },
        { t: 'Un document qui sert', x: 'Accès, pièces, dispositifs : tout figure sur l’attestation.' },
        { t: 'Une équipe voisine pour les urgences', x: 'Saint-Maurice est à quelques kilomètres ; nous roulons 7j/7.' },
      ],
    },
    attente: {
      titre: 'En attendant notre technicien à Sucy-en-Brie : bons réflexes et faux pas',
      faire: [
        'Mettre à l’abri dans des **bocaux** tout ce qui se grignote : pâtes, farine, croquettes.',
        'Sortir la **poubelle** chaque soir.',
        'Prendre en photo les **crottes** à côté d’une pièce, pour le chiffrage.',
        'Noter **à quelle heure et dans quelle pièce** l’animal se fait entendre.',
        'Libérer l’accès au **sous-sol**, au garage, au dessous d’évier et au placard technique.',
      ],
      eviter: [
        'Retirer les crottes **au balai ou à l’aspirateur**.',
        'Boucher les trous **avant** notre venue : ils trahissent le trajet de la souris.',
        'Répandre des **granulés de supermarché** dans les placards ou au garage.',
        'Laisser la **gamelle** du chien ou du chat pleine jusqu’au matin.',
        'Croire qu’un **diffuseur à ultrasons** suffira.',
      ],
      note: 'Première souris dans la cuisine ? Notre guide [souris dans la cuisine : que faire](/blog/souris-dans-la-cuisine-que-faire) liste les gestes immédiats.',
    },
    tarifsIntro: 'Studio du Rond d’or, villa du coteau, épicerie du centre gare : le prix suit la surface touchée, la nature des lieux et le nombre de brèches. 120 € TTC au minimum pour un appartement, devis gratuit pour tout le reste.',
    garantie: {
      titre: 'Une souris réapparaît à Sucy-en-Brie ? Ce que couvre notre garantie',
      paras: [
        'Un retour trahit en général une brèche oubliée : trou masqué par un meuble encastré, gaine partagée, ventilation de vide sanitaire, ou cave mitoyenne restée sans traitement.',
        'Douze mois durant, nous revenons, cherchons la faille et reprenons sans frais le traitement des pièces inscrites au devis. Si tout part d’une cave commune, notre compte rendu donne du poids à votre réclamation.',
      ],
    },
    pros: {
      titre: 'Commerces, équipements et résidences de Sucy-en-Brie : un suivi contre les souris',
      intro: 'Côté entreprise, la souris coûte en marchandises jetées, en câblage abîmé, voire en remarques d’un inspecteur. Le calendrier des visites suit votre activité.',
      items: [
        { t: 'Boulangeries, restaurants, épiceries', x: 'Postes repérés par un numéro, cahier tenu à jour, attestation, passages en dehors du service : de quoi satisfaire au règlement 852/2004.' },
        { t: 'Bailleurs et syndics', x: 'Une campagne unique pour caves, vide-ordures, locaux poubelles et parkings, puis un rapport par bâtiment.' },
        { t: 'Équipements sportifs et associatifs', x: 'Vestiaires, buvettes et locaux de matériel : dispositifs verrouillés, pensés pour la présence d’enfants.' },
        { t: 'Bureaux et cabinets', x: 'Faux plafonds, goulottes et coins repas : visites programmées une fois les équipes parties.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder votre maison de Sucy-en-Brie fermée aux souris',
      items: [
        { t: 'Les accès', x: 'Chaque saison, passez la main au bas des murs et autour des tuyaux : une fente où entre un crayon se rebouche.' },
        { t: 'Le jardin', x: 'Composteur éloigné de la façade, tas de bois sur palette et à distance des murs, haie dégagée au pied des fondations.' },
        { t: 'Les réserves', x: 'Boîtes hermétiques au cellier comme à la cuisine, graines et croquettes dans des bidons fermés.' },
        { t: 'Le garage et le sous-sol', x: 'Porte close la nuit, cartons remplacés par des bacs à couvercle, étagères surélevées.' },
        { t: 'La veille', x: 'Un piège témoin contre le mur, derrière le congélateur ou au garage, signale tout retour dès la première nuit.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Sucy-en-Brie (94370) : un exterminateur joignable 7 jours sur 7',
      paras: [
        'Bébé qui dort à côté d’une souris, inspection sanitaire annoncée pour demain dans une cuisine du Fort, odeur de gaine brûlée près du compteur : à Sucy, ce genre d’**urgence** prend la tête de notre liste, le soir comme le dimanche.',
        'Le **07 68 07 72 19** répond aussi par WhatsApp : décrivez, photographiez, nous chiffrons et proposons un horaire. Notre exterminateur quitte Saint-Maurice avec de quoi piéger, appâter sous clé et colmater, pour amorcer l’élimination dès sa première venue, et vous laisse le plan des dispositifs installés.',
      ],
    },
    mairieNote: 'Une colonie dans un immeuble sucycien concerne d’abord le bailleur ou le syndic. Friche ou logement voisin à l’abandon qui entretient le problème, malgré vos relances ? La mairie peut intervenir au titre de l’hygiène et de la salubrité.',
  },
}
export default fiche
