import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Fontenay-sous-Bois (refonte du 18/12/2026). Faits sur la ville : dossier
// maquettes/outils/derat-blocs/dossiers/fontenay-sous-bois.txt et infos.py ; faits sur la souris : lib/refonte-souris-commun.ts.
const GEO = geo('94033', 'Fontenay-sous-Bois')
const WIKI = wiki('Fontenay-sous-Bois', 'relief, carrières, sources, quartiers, Val de Fontenay, logement, transports')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Sur la colline de Fontenay-sous-Bois, une souris peut loger dans la cave fraîche d’une maison du vieux village, au pied d’une tour des Larris, au-dessus du faux plafond d’un hôtel du Val ou dans le garage d’une villa tournée vers le bois de Vincennes. Nous cherchons d’abord où elle dort, plaçons ensuite pièges et boîtiers verrouillés, puis bouchons les fentes par où elle se glisse.',
  societe: {
    titre: 'Société de dératisation à Fontenay-sous-Bois (94120) : une colline de sources, de caves et de tours',
    paras: [
      '**53 757 habitants** vivent à Fontenay-sous-Bois sur **5,56 km²** (Insee). La ville occupe le bout du **plateau de Belleville** : une crête la partage, et la pente descend fort d’un côté jusqu’au **bois de Vincennes**, de l’autre jusqu’à l’**A86** (Wikipédia). Son nom lui vient des **sources** que l’**argile** du coteau faisait jaillir, et un dixième de son sous-sol a été creusé pour en tirer du gypse et du calcaire. Pour une souris : caves fraîches, maisons étagées sur la pente, immeubles serrés en contrebas.',
      'L’animal se contente de peu : un jour de **6 mm** autour d’un tuyau, quelques fibres de papier ou de laine de verre pour le nid, et pas même de point d’eau, puisque sa nourriture lui en apporte assez (université de Californie). Il s’éloigne rarement de plus de **9 mètres** de son gîte. Avant tout traitement, notre **société de dératisation** cherche donc deux choses : l’endroit où dort la souris aperçue, et le trou qui lui a servi de porte.',
      'Nos techniciens **Certibiocide** partent chaque jour de **Saint-Maurice**. Des crottes bien plus grosses désignent plutôt des rats : voyez la [dératisation à Fontenay-sous-Bois](/deratisation/fontenay-sous-bois). Un logement envahi de papiers et d’objets, où la souris niche à l’abri des piles, passe parfois par un [nettoyage Diogène à Fontenay-sous-Bois](/nettoyage-diogene/fontenay-sous-bois) avant le piégeage.',
    ],
  },
  chiffres: [
    { valeur: '10 %', texte: 'du sol fontenaysien recouvre d’anciennes galeries d’extraction de gypse, pour le plâtre, et de calcaire, dont l’exploitation a cessé en 1928 (Wikipédia) : au-dessus, des caves profondes où une souris hiverne sans bruit.', source: WIKI },
    { valeur: '75,7 %', texte: 'du parc de logements, en 2021, se composait d’appartements, contre 23,5 % de maisons (Wikipédia) : en immeuble, la souris circule par les gaines ; en pavillon, par le sous-sol et le garage.', source: WIKI },
    { valeur: '6 mm', texte: 'd’ouverture laissent passer une souris domestique, d’après l’université de Californie : la fente sous une porte de cave ou le jour d’une gaine électrique lui suffit.', source: UC_IPM_SOURIS },
    { valeur: '5 à 10', texte: 'portées annuelles possibles pour une femelle à l’abri, chacune de cinq ou six souriceaux environ (université de Californie) : deux souris entrées en octobre font une famille au printemps.', source: UC_IPM_SOURIS },
  ],
  quartiers: {
    titre: 'Souris à Fontenay-sous-Bois : cinq versants de la colline, cinq manières de les loger',
    intro: 'La colline découpe Fontenay en secteurs que l’on a du mal à unir, note Wikipédia : le **Plateau**, **Fontenay-Bois**, les **Rigollots**, le **Val** et le vieux **village**, sans oublier le grand ensemble des **Larris**. Pour une souris, chacun offre un abri et une porte d’entrée différents, de la cave ancienne au faux plafond de bureau.',
    zones: [
      {
        nom: 'Le vieux bourg autour de l’hôtel de ville',
        texte: 'Le cœur ancien s’est construit sur l’eau : la fontaine d’Emeris coulait là où se dressait le château seigneurial, remplacé depuis par la **mairie**, et celle des Pissarons, rue de l’Ancienne-Mairie, a cédé la place à une borne en 1862. Près du **marché Moreau-David** comme ailleurs dans le centre, une souris installée dans la cave d’un immeuble ancien monte le long d’une conduite ou d’une évacuation jusqu’aux cuisines. Dans une boutique alimentaire, nous traitons avant l’ouverture ou une fois le rideau baissé.',
        photo: photoVille('fontenay-sous-bois', 'parc-de-l-hotel-de-ville-allee.jpg', 'Allée de sable sous des arbres fleuris, dans le parc de l’Hôtel-de-Ville de Fontenay-sous-Bois', 'Le **parc de l’Hôtel-de-Ville** au printemps : tout près, les caves des immeubles anciens du centre servent de quartier d’hiver aux souris.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_H%C3%B4tel_Ville_-_Fontenay-sous-Bois_(FR94)_-_2021-04-24_-_1.jpg'),
      },
      {
        nom: 'Le Plateau, la ligne de crête et le souvenir des sources',
        texte: 'Sur la crête qui sépare les bassins de la Seine et de la Marne, l’argile affleure à flanc de coteau : c’est elle qui donnait les sources à l’origine du nom de la commune. Plus haut, la mare aux Marchais a laissé la place à la **place Michelet** au début du XXe siècle. Les sources ont disparu, le terrain reste frais. La souris n’y vient pas pour boire. Elle y cherche le calme d’un sous-sol à température stable, puis remonte par les traversées de tuyaux.',
        photo: photoVille('fontenay-sous-bois', 'fontaine-des-rosettes.jpg', 'La fontaine des Rosettes, l’une des fontaines historiques de Fontenay-sous-Bois', 'Souvenir des sources de la ville, la **fontaine des Rosettes** : sous les maisons du coteau, la fraîcheur du sol garde des caves où les souris passent l’hiver.', 'Bruno Barral', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Fontaine_des_Rosettes_Fontenay.jpg'),
      },
      {
        nom: 'Les Larris, une « ville verticale » sur les terres basses',
        texte: 'Partie nord du Val de Fontenay, le **grand ensemble des Larris** forme, selon Wikipédia, une « ville verticale ». Dans ce type d’immeuble, des dizaines de logements partagent les mêmes **caves**, les mêmes **colonnes techniques** et les mêmes **locaux à ordures**. Une souris logée au sous-sol dispose ainsi d’un réseau de couloirs vers chaque cuisine. Le traitement d’un appartement isolé reste fragile si la cave est occupée : nous intervenons dans le logement, refermons les passages de gaines, puis signalons par écrit au bailleur les parties communes à reprendre.',
        photo: photoVille('fontenay-sous-bois', 'quartier-des-larris.jpg', 'Panorama sur le quartier des Larris pris de l’avenue Victor-Hugo, à Fontenay-sous-Bois', 'Le **quartier des Larris** : dans une tour, les colonnes techniques relient la cave au dernier étage, et la souris les emprunte.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Vue_Quartier_Larris_depuis_Avenue_Victor_Hugo_Fontenay_Bois_4.jpg'),
      },
      {
        nom: 'Fontenay-Bois, la pente des villas vers le bois de Vincennes',
        texte: 'Au contact du **bois de Vincennes**, Wikipédia évoque des maisons « très bourgeoises » qui jouxtent le bois. Entre murs de pierre, jardins, garages et sous-sols, la souris va et vient entre la haie, l’abri de jardin et la maison. Elle passe par un soupirail sans grillage, une ventilation de vide sanitaire, le bas d’une porte de garage ou un joint de mur dégradé. Lampe en main, nous inspectons la maison entière, du sous-sol aux combles, puis fermons chaque accès au grillage fin, au métal tressé ou au mortier.',
        photo: photoVille('fontenay-sous-bois', 'parc-des-franciscains.jpg', 'Allée de sable, planches de bois et mur tapissé de grimpantes au parc des Franciscains, à Fontenay-sous-Bois', 'Un vieux mur couvert de grimpantes au **parc des Franciscains** : sur une maison, les joints creux d’un mur de clôture servent de passage aux souris.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Franciscains_-_Fontenay-sous-Bois_(FR94)_-_2021-02-08_-_1.jpg'),
      },
      {
        nom: 'Sur les terres basses : le Val, les Alouettes et le rail',
        texte: 'Le **Val** a poussé dans les années 1970 et 1980 sur des terres jusque-là cultivées, d’où venait la pomme de terre **Belle de Fontenay**. On y trouve aujourd’hui des immeubles serrés, des bureaux, un centre commercial régional et des hôtels en nombre, sur la route des touristes entre Paris et Marne-la-Vallée (Wikipédia). Au nord-est, les **Alouettes** occupent un ancien marais. Trois lignes ferrées traversent la ville, dont une branche du RER A qui passe sous le plateau en tunnel. Faux plafonds, réserves de restaurants, chambres d’hôtel, talus du rail : le traitement change avec chaque bâtiment.',
        photo: photoVille('fontenay-sous-bois', 'gare-fontenay-sous-bois.jpg', 'Quais et voies ferrées de la gare de Fontenay-sous-Bois', 'Le rail à la **gare de Fontenay-sous-Bois** : talus et locaux techniques offrent aux souris un couloir à l’écart des passants.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Fontenay_Bois_-_Fontenay-sous-Bois_(FR94)_-_2023-02-23_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris à Fontenay-sous-Bois : quatre images pour savoir si c’est bien elle',
    intro: 'On croise rarement la souris : ses sorties, jusqu’à 40 par jour, se concentrent juste avant l’aube et après la tombée du jour (université du Nebraska). À Fontenay, on la repère d’abord à ce qu’elle laisse, dans une cuisine des Larris comme dans le garage d’une villa près du bois. Comparez, puis envoyez-nous votre photo sur WhatsApp.',
    items: [
      {
        nom: 'La souris domestique (Mus musculus)',
        texte: 'Un petit rongeur gris-brun de **13 à 18 cm** queue comprise. La queue compte pour **7,5 à 10 cm** de ce total (université de Californie) et l’animal pèse entre **11 et 30 g** (Wikipédia). Il grimpe le long des tuyaux, saute à **environ 25 cm** et passe par une fente de **6 mm** (université du Nebraska). Un doute avec un jeune rat ? Une photo le lève ([rat ou souris, comment trancher](/blog/rat-ou-souris-comment-reconnaitre)).',
        photo: { ...PH_SOURIS, legende: 'À découvert, une **souris domestique** : à Fontenay, on la surprend plutôt le long d’un mur de cuisine ou sur une étagère de cave, à la tombée du jour.' },
      },
      {
        nom: 'Des crottes de 3 à 6 mm',
        texte: 'Fines, sombres, pointues aux deux bouts : chaque souris en dépose **50 à 75** en une journée (université du Nebraska), contre les plinthes, sur le dessus des placards, au fond du tiroir à couverts. Ni balai ni aspirateur dessus : Santé publique France compte la souris parmi les rongeurs réservoirs de la **leptospirose**, et l’université de Californie cite aussi la **salmonellose** ([crottes de rat ou de souris : les reconnaître](/blog/crottes-de-rat-ou-de-souris-reconnaitre)).',
        photo: { ...PH_CROTTES, legende: 'Pièces de monnaie et **crottes de souris** côte à côte : faites la même photo avant de nous écrire, derrière un four comme sur l’étagère d’une cave.' },
      },
      {
        nom: 'Le placard visité et l’odeur',
        texte: 'Paquet de riz entamé par le coin, miettes de carton, papier mâché, **odeur musquée** dans un meuble fermé : la souris a trouvé une réserve. Le nid, boule de fibres arrachées à du papier, du tissu ou de l’isolant, se cache derrière le tiroir du bas, sous la baignoire, dans un carton de cave ou dans le doublage d’une cloison ([souris dans les murs et les cloisons](/blog/souris-dans-les-murs-cloisons)).',
        photo: { ...PH_PLACARD, legende: 'Au fond d’un placard, au ras de la cloison, des **crottes** : dans un appartement de Fontenay, notre inspection démarre là, puis sous l’évier.' },
      },
      {
        nom: 'La fente par où elle entre',
        texte: 'Toute ouverture de **6 mm** ou plus fait l’affaire : jour autour d’une évacuation d’évier, gaine électrique mal jointée, soupirail sans grille, vide sous une porte de cave, joint creux d’un mur de meulière ou de pierre. Pour les condamner, l’université du Nebraska cite le **cuivre en treillis**, la **laine d’inox**, le **grillage à mailles de 6 mm** et le **mortier**, plutôt que la mousse seule.',
        photo: { ...PH_FENTE, legende: 'Glissée entre une pierre et la façade, une **souris** : sur les maisons anciennes du coteau, nous vérifions chaque joint dégradé.' },
      },
    ],
  },
  local: {
    titre: 'Fontenay-sous-Bois et ses souris : sous-sols frais, logements vides, bureaux et hôtels',
    paras: [
      'Le sous-sol de Fontenay a une histoire. Gypse et calcaire y ont été extraits jusqu’en 1928 sur un dixième du territoire, et l’argile du coteau a longtemps alimenté sources, rus et fontaines (Wikipédia). Il en reste des caves profondes et des vides sanitaires, frais l’été, tempérés l’hiver. Ce n’est pas l’humidité qui attire la souris, c’est la tranquillité de ces volumes peu visités, encombrés de cartons et de meubles oubliés qui font des nids tout prêts.',
      'Le climat de la commune, océanique altéré selon Météo-France, connaît des hivers froids (Wikipédia). Or une souris qui vit dehors ne dépasse guère un an, quand celle qui loge à l’abri tient deux à trois ans (Wikipédia). Là, rien ne freine sa reproduction : **18 à 21 jours** de gestation, des jeunes adultes vers **5 ou 6 semaines**, jusqu’à dix portées dans l’année (université de Californie). Une souris entrée en novembre peut avoir fondé une colonie avant les beaux jours.',
      'Wikipédia relève **7,6 %** de logements vacants à Fontenay en 2021. Un appartement resté vide quelques mois, sans bruit ni lumière, devient vite le relais d’une souris venue de la cave ou d’à côté, et le locataire suivant découvre des crottes dès l’emménagement. Écrivez alors au propriétaire, photos datées à l’appui, et attendez le traitement avant de remplir les placards.',
      'Fontenay accueille enfin le premier pôle tertiaire de l’Est parisien, avec bureaux, centre commercial régional et hôtels autour du Val (Wikipédia). Linge, cuisines, faux plafonds et tiroirs garnis d’en-cas : des gîtes stables et une nourriture renouvelée chaque jour. Le traitement d’un site professionnel se planifie hors des heures d’activité, plan des postes et registre à l’appui.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Fontenay-sous-Bois (94120) : quatre étapes, de la photo au contrôle',
    etapes: [
      { t: 'La photo et le prix', x: 'Envoyez par WhatsApp une image des crottes, d’un sachet grignoté ou de l’animal, ou téléphonez au **07 68 07 72 19**. Nous distinguons souris et rat, puis chiffrons le traitement avant tout déplacement : **dès 120 € TTC** en appartement, devis gratuit pour une villa, un commerce, un hôtel ou une copropriété ([le détail des tarifs](/tarifs/deratisation)).' },
      { t: 'La visite, du sol au plafond', x: 'Le technicien cherche crottes, traces de gras le long des murs, papier rongé et nid : dessous des meubles de cuisine, coffrages, plinthes, doublages, faux plafonds, cave. Il relève chaque ouverture de 6 mm ou plus, des gaines en immeuble au soupirail et à la porte de garage en maison.' },
      { t: 'Le dispositif de capture', x: 'Sur les trajets repérés, les pièges, mécaniques ou connectés, vont **par deux**, jamais à plus de **3 mètres** d’écart, comme le préconise l’université de Californie. S’y ajoutent des plaques engluées au pied des murs et des **postes d’appâtage** verrouillés, chargés d’un biocide à usage professionnel. Si vous refusez tout raticide, nous passons au [piège multicapture Ekomille](/services/deratisation-ecologique).' },
      { t: 'Le rebouchage, puis la vérification', x: 'Quand les captures cessent, on referme chaque accès : métal tressé, inox, grillage serré ou mortier selon le support. Une visite de contrôle suit, puis un second passage si besoin. Le traitement est garanti **un an**, et nous remettons une attestation destinée au bailleur, au syndic ou aux services d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Fontenay-sous-Bois (94120) : cinq situations typiques de la ville',
    cas: [
      { t: 'Un appartement des Larris où les crottes reviennent', x: 'Vous nettoyez le placard, les crottes réapparaissent deux jours plus tard. Elle vient de la cave ou d’à côté, par le jour autour d’une colonne d’eau. Pièges sur son trajet, traversées de tuyaux refermées, puis un courrier au bailleur décrivant nos constats, pour obtenir le traitement des caves.' },
      { t: 'La cave d’une maison ancienne du vieux village', x: 'Cartons, vieux tapis, bocaux, bois de chauffage : la cave d’une maison ancienne est à la fois garde-manger et literie. Postes fermés et pièges contre les murs, contrôle de la porte, du soupirail et des canalisations, puis fermeture au mortier ou au grillage des joints qui laissent passer l’animal.' },
      { t: 'Le faux plafond d’un bureau au Val de Fontenay', x: 'Bruits de course en fin de journée, crottes sur un bureau le matin, câble réseau entaillé. Or un fil rongé peut déclencher un incendie, prévient l’université de Californie. Nous travaillons hors des horaires, soulevons les dalles, posons pièges et postes au-dessus, puis fermons goulottes et passages de câbles entre les plateaux.' },
      { t: 'Une chambre d’hôtel ou un logement meublé', x: 'Chambre, office d’étage et réserve sont traités avec des pièges hors de vue et un compte rendu daté. Notre approche pour ces lieux est détaillée dans l’article sur [les souris dans un logement de location courte](/blog/souris-airbnb-saint-maur-des-fosses).' },
      { t: 'La villa avec jardin près du bois de Vincennes', x: 'Une souris au garage, puis dans la buanderie. En cause : une grille de vide sanitaire rouillée, un bas de porte usé, un sac de graines pour oiseaux resté ouvert. Visite du sous-sol aux combles, pièges au garage et à la cuisine, grilles renforcées par un treillis fin, conseils de rangement pour l’abri de jardin.' },
    ],
  },
  quiPaie: {
    titre: 'Qui prend en charge le traitement des souris à Fontenay-sous-Bois ?',
    paras: [
      'En location, la règle vient de la loi du 6 juillet 1989 : son article 6 oblige le bailleur à remettre un logement sans infestation de nuisibles ni de parasites, et service-public.fr range l’absence d’animaux nuisibles parmi les critères du logement décent. Souris présentes à votre arrivée ou dans les premières semaines : écrivez au propriétaire, photos et dates à l’appui, pour qu’il fasse venir un professionnel.',
      'Caves, locaux à ordures, parkings et gaines appartiennent aux parties communes. C’est donc au bailleur ou au syndic d’en organiser la dératisation, dont le coût peut être répercuté sur les locataires au titre des charges récupérables (service-public.fr). Une cave laissée de côté renvoie des souris vers les étages.',
      'Propriétaire d’une maison, vous décidez seul. Hôtel, restaurant, commerce de bouche ou entreprise : il vous faut justifier de vos actions contre les nuisibles, et notre attestation indique accès trouvés, zones traitées et dates. Toutes les règles entre bailleur, locataire et copropriété : [nuisibles en location et en copropriété, qui paie ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel prix pour chasser les souris d’un appartement à Fontenay-sous-Bois ?', a: 'En appartement, comptez **dès 120 € TTC**, studio du Val ou trois-pièces des Larris. Villa avec sous-sol, commerce, hôtel ou parties communes : devis gratuit, établi d’après photo ou visite et connu avant notre venue ([nos tarifs](/tarifs/deratisation)).' },
    { q: 'Une souris un samedi soir à Fontenay : pouvez-vous venir en urgence ?', a: 'Oui, 7j/7, y compris le soir et le week-end. Une chambre de bébé visitée, une réserve de restaurant à la veille d’un contrôle, un câble entaillé près du compteur : expliquez-nous la situation par téléphone ou WhatsApp, et nous fixons un horaire et un tarif depuis Saint-Maurice.' },
    { q: 'J’habite aux Larris et les souris passent d’un appartement à l’autre : comment est-ce possible ?', a: 'Dans un grand ensemble, les logements sont reliés par les colonnes d’eau, les gaines électriques et les coffrages. La souris circule dans ces vides sans traverser un palier. Nous refermons les passages chez vous et transmettons un constat au bailleur, car seul le traitement des parties communes coupe la circulation entre les étages.' },
    { q: 'Ma maison du coteau est bâtie au-dessus des anciennes carrières : est-ce pour cela que j’ai des souris ?', a: 'Pas directement : les carrières sont profondes et la souris vit près de la surface. Le lien tient plutôt à ce qui va avec, caves fraîches, murs de soutènement, vides sanitaires, des refuges calmes en hiver. Nous contrôlons soupiraux, joints de murs et traversées de canalisations, puis rebouchons au mortier ou au grillage fin.' },
    { q: 'Notre villa est en lisière du bois de Vincennes : est-ce le bois qui nous envoie ces souris ?', a: 'Elles peuvent passer de la lisière au jardin, puis du jardin à la maison, surtout à l’automne. Ce qui les retient, ce sont le garage, l’abri, les graines et le compost. Un gros terrier au pied d’un mur signale plutôt un rat : voyez la [dératisation à Fontenay-sous-Bois](/deratisation/fontenay-sous-bois).' },
    { q: 'Nous gérons un hôtel au Val de Fontenay : comment traitez-vous sans gêner les clients ?', a: 'En heures creuses, chambre par chambre et dans les offices d’étage, avec des pièges hors de vue et des postes verrouillés dans les réserves et locaux techniques. Chaque poste figure sur un plan, chaque relevé dans un registre, et vous recevez une attestation pour vos contrôles.' },
    { q: 'Des crottes sur les bureaux chaque matin, au Val : d’où viennent-elles ?', a: 'Le plus probable : un nid au-dessus des dalles du faux plafond ou dans une goulotte. La souris descend le soir, plateaux vides, visiter tiroirs et corbeilles. Nous intervenons après le départ des équipes.' },
    { q: 'Boucherie, boulangerie ou épicerie près du marché Moreau-David : quelles obligations face aux souris ?', a: 'Le règlement (CE) 852/2004 demande aux entreprises alimentaires des procédures contre les nuisibles. Pour vous : un plan des postes, des relevés datés, un registre et une attestation prête pour l’inspection. Nos passages ont lieu hors des heures de vente, réserve et local à déchets compris.' },
    { q: 'J’emménage dans un logement resté vide plusieurs mois et je trouve des crottes : que faire ?', a: 'Un logement inoccupé est un refuge parfait pour une souris venue de la cave ou d’à côté. Photographiez les crottes, datez les photos et écrivez au propriétaire : il doit louer un logement sans nuisibles (loi du 6 juillet 1989). Attendez le traitement avant de ranger vos provisions.' },
    { q: 'La cave de mon immeuble ancien du centre déborde de cartons : par où commencer ?', a: 'Par le tri : cartons, journaux et textiles posés au sol partent, le reste va dans des bacs fermés sur étagère, et les produits secs dans le métal ou le verre. Nous traitons votre cave et pouvons chiffrer le sous-sol entier pour la copropriété.' },
    { q: 'J’ai un abri de jardin en bois sur la pente vers le bois : comment éviter les souris ?', a: 'Graines, semences et croquettes dans des bidons hermétiques, le reste sur des étagères, et les jours de plus de 6 mm fermés par un grillage serré. La paille de fer ne tient pas : dehors, elle finit par rouiller.' },
    { q: 'Une souris relâchée au bois de Vincennes peut-elle retrouver ma maison ?', a: 'Oui si le bois est proche : d’après l’université de Californie, une souris lâchée à moins de 800 mètres environ sait retrouver son chemin. Fontenay touche le bois, la relâcher à sa lisière ne garantit donc rien. Capturer vivant n’a de sens qu’à condition de refermer aussitôt les entrées de la maison.' },
    { q: 'À quoi ressemblent des crottes de souris ?', a: 'À de petits grains sombres de 3 à 6 mm, pointus aux extrémités, groupés le long des murs, dans les tiroirs ou derrière les appareils. L’université du Nebraska compte 50 à 75 crottes quotidiennes par animal. Une photo avec une pièce de monnaie nous suffit pour trancher.' },
    { q: 'J’entends gratter dans le plafond le soir : est-ce une souris ?', a: 'C’est une hypothèse sérieuse : la souris s’active surtout après la tombée du jour et avant l’aube, et fait son nid dans les isolants. Le bruit peut venir d’un faux plafond, d’un doublage ou des combles. Nous repérons ses points de sortie, y installons les pièges, puis bouchons le passage.' },
    { q: 'Comment nettoyer un placard sali par les souris ?', a: 'Recommandation des centres américains de contrôle des maladies : ouvrir les fenêtres une demi-heure, enfiler des gants, imbiber les souillures d’eau de Javel diluée à un volume pour neuf volumes d’eau, patienter cinq minutes, puis ramasser au papier absorbant, à jeter dans un sac noué ([leptospirose : risques et prévention](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Des câbles rongés chez moi : faut-il s’inquiéter ?', a: 'Oui : en entaillant l’isolant des fils, la souris crée un risque d’incendie que mentionne l’université de Californie. Nous signalons pendant la visite les fils abîmés, à faire remplacer par un électricien.' },
    { q: 'Un boîtier à ultrasons peut-il suffire ?', a: 'Non. Pour l’université de Californie, ces appareils n’ont qu’une utilité très limitée, ce que nous détaillons dans [notre article sur les ultrasons](/blog/ultrasons-anti-rongeurs-efficaces). Le résultat vient de la recherche du nid, du piégeage sur les trajets et de la fermeture des passages.' },
    { q: 'En combien de temps peut-on se débarrasser des souris ?', a: 'Cela varie avec la taille de la colonie et le nombre d’accès. Les premières captures surviennent en quelques nuits ; l’appât des postes, lui, met plusieurs jours à agir (université de Californie). Le traitement s’achève quand plus rien n’est pris ni consommé, après un second passage si besoin, et les accès refermés évitent une nouvelle vague.' },
    { q: 'Couvrez-vous aussi les villes qui touchent Fontenay-sous-Bois ?', a: 'Oui : [Le Perreux-sur-Marne](/souris/le-perreux-sur-marne) et [Nogent-sur-Marne](/souris/nogent-sur-marne), limitrophes du Val de Fontenay ; [Vincennes](/souris/vincennes), qui a reçu d’anciens territoires de l’ouest de la commune ; [Paris](/souris/paris), que Fontenay borde par le bois ; et l’ensemble du [Val-de-Marne](/souris/val-de-marne).' },
    { q: 'Que couvre votre garantie et comment demander un devis ?', a: 'Pendant **un an**, tout retour de souris dans les pièces traitées nous fait revenir : constat, recherche de l’accès, nouveau traitement. Pour le devis, gratuit et sans engagement, appelez le **07 68 07 72 19** ou envoyez une photo par WhatsApp.' },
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
      titre: 'Souris à Fontenay-sous-Bois (94120) : sept repères avant d’appeler',
      points: [
        '**Appartement : dès 120 € TTC** ; villa, commerce, hôtel et parties communes sur devis gratuit ([nos tarifs](/tarifs/deratisation)).',
        '**6 mm d’ouverture** suffisent : chaque passage trouvé est refermé une fois les captures terminées.',
        '**Le nid est proche** : la souris s’écarte rarement de plus de 9 mètres de son gîte.',
        '**Aux Larris et dans les immeubles**, caves, gaines et locaux à ordures relèvent du bailleur ou du syndic.',
        '**Sur le coteau et près du bois**, soupiraux, vides sanitaires, garages et murs de clôture sont à vérifier.',
        '**Pièges, plaques engluées, postes verrouillés**, ou multicapture sans raticide pour les foyers avec enfants ou animaux.',
        '**Tous les jours (7j/7)**, soirs et week-ends compris, avec des techniciens Certibiocide, une attestation et un an de garantie.',
      ],
    },
    barometre: 'Chaque donnée chiffrée citée ici renvoie à une source publique : Insee, Wikipédia, Santé publique France, universités du Nebraska et de Californie. Pour aller plus loin sur nos méthodes : [souris en Île-de-France](/services/souris).',
    interventionNote: 'Un chantier réel, photos à l’appui : [une capture à la plaque engluée dans un appartement du 11e](/blog/souris-plaque-engluee-paris-11). Et pour placer vous-même un piège témoin : [où installer un piège à souris](/blog/ou-poser-piege-a-souris).',
    methodes: {
      titre: 'Nos outils contre les souris à Fontenay-sous-Bois, de la cave au faux plafond',
      intro: 'Une cave de maison ancienne, une tour des Larris, un plateau de bureaux et une chambre d’hôtel ne demandent pas le même matériel. Voici nos outils d’élimination, et l’usage de chacun.',
      items: [
        { t: 'Pièges mécaniques ou reliés à distance', x: 'Toujours en paire sur un trajet, à 3 mètres au plus d’écart. Les modèles connectés signalent une prise à distance, pratique dans une réserve d’hôtel ou un sous-sol peu visité.' },
        { t: 'Plaques engluées', x: 'Au sol le long des plinthes, sur le trajet habituel de l’animal, vérifiées à chaque passage, et jamais à portée d’un enfant ou d’un animal domestique.' },
        { t: 'Postes d’appâtage verrouillés', x: 'Des boîtes fermées à clé qu’un technicien **Certibiocide** garnit d’appât professionnel ; chacune porte un numéro reporté sur un plan. L’effet se fait sentir en plusieurs jours, dans les caves, parkings et locaux techniques.' },
        { t: 'Multicapture sans raticide', x: 'Avec le [piège Ekomille](/services/deratisation-ecologique), aucune substance n’est employée : une solution pour un jardin, une crèche ou une maison avec chien et chat.' },
        { t: 'Fermeture des accès', x: 'Cuivre, inox, grillage serré ou mortier, selon les recommandations de l’université du Nebraska : sans cette étape, une autre souris reprend le chemin.' },
      ],
    },
    pourquoi: {
      titre: 'Souris à Fontenay-sous-Bois : six atouts de notre société de dératisation',
      items: [
        { t: 'Un tarif annoncé d’avance', x: 'Vous savez ce que vous paierez avant notre venue : dès 120 € TTC en appartement, devis offert ailleurs.' },
        { t: 'Un dératiseur qui inspecte d’abord', x: 'Nid, trajets, nourriture : le dispositif va là où la souris passe vraiment.' },
        { t: 'La certification obligatoire', x: 'Des techniciens Certibiocide, habilités à employer les biocides professionnels.' },
        { t: 'Des entrées refermées', x: 'Une fois les souris prises, les trous qui leur servaient de porte sont fermés.' },
        { t: 'Un document utile', x: 'Attestation pour le bailleur, le syndic, l’hôtel ou le contrôle d’hygiène, accès trouvés et zones traitées compris.' },
        { t: 'Une équipe du Val-de-Marne', x: 'Basée à Saint-Maurice, joignable 7j/7, même en urgence, avec une voiture sans marquage sur simple demande.' },
      ],
    },
    attente: {
      titre: 'Fontenay-sous-Bois : préparer notre venue, et ce qu’il vaut mieux éviter',
      faire: [
        'Transvaser pâtes, farine, céréales et croquettes dans des **bocaux ou boîtes métalliques**.',
        'Vider la **poubelle** tous les soirs, couvercle bien fermé.',
        'Photographier quelques **crottes** avec une pièce pour l’échelle.',
        'Relever **où et quand** la souris se manifeste (bruits, passages).',
        'Libérer l’accès au dessous d’évier, au placard technique, au garage et à la **cave**.',
      ],
      eviter: [
        'Passer le balai ou l’aspirateur sur les **crottes**.',
        'Colmater les trous **avant** notre venue : ils nous montrent le chemin de la souris.',
        'Disperser des **granulés achetés en magasin** dans les placards.',
        'Laisser **pain et fruits** à l’air libre sur le plan de travail la nuit.',
        'Croire qu’un **boîtier à ultrasons** réglera la situation.',
      ],
      note: 'Une souris vient de traverser la cuisine ? Les premiers réflexes : [que faire quand une souris surgit dans la cuisine](/blog/souris-dans-la-cuisine-que-faire).',
    },
    tarifsIntro: 'Ce qui fait varier la facture à Fontenay-sous-Bois : la nature du lieu (appartement, villa avec sous-sol, commerce, hôtel, bureaux, parties communes), la surface touchée et le nombre d’accès à reboucher. En appartement, dès 120 € TTC ; ailleurs, un devis gratuit.',
    garantie: {
      titre: 'Souris revenue à Fontenay-sous-Bois : comment joue la garantie',
      paras: [
        'Le retour d’une souris s’explique en général par un accès resté ouvert : trou derrière un meuble encastré, gaine commune, soupirail, cave voisine jamais traitée.',
        'Durant **douze mois**, nous revenons sur les lieux prévus au devis pour constater, localiser le passage et refaire le traitement. Quand la source est une cave commune ou une gaine, notre compte rendu écrit vous sert auprès du gestionnaire.',
      ],
    },
    pros: {
      titre: 'Professionnels de Fontenay-sous-Bois : un plan contre les souris adapté à votre activité',
      intro: 'Pour une entreprise, une souris, ce sont des denrées jetées, des câbles à remplacer, un client mécontent ou une inspection difficile. Le suivi s’ajuste à votre activité.',
      items: [
        { t: 'Hôtels et résidences meublées', x: 'Chambres, offices d’étage, lingerie et réserves : pièges hors de vue, passages en heures creuses, compte rendu daté.' },
        { t: 'Bureaux et centres d’affaires', x: 'Dalles de plafond, chemins de câbles et coins café visités après le départ des équipes.' },
        { t: 'Restaurants et commerces de bouche', x: 'Registre, postes repérés et attestation pour répondre au règlement (CE) 852/2004.' },
        { t: 'Bailleurs, syndics et gestionnaires', x: 'Caves, colonnes et locaux à ordures traités bâtiment par bâtiment, avec un relevé zone par zone.' },
      ],
    },
    prevention: {
      titre: 'Après notre passage : tenir les souris à distance de votre logement à Fontenay',
      items: [
        { t: 'Les accès', x: 'À chaque changement de saison, inspectez le bas des murs, les passages de canalisations et les aérations ; bouchez toute fente de 6 mm.' },
        { t: 'Les provisions', x: 'Contenants fermés, pas de sac de graines ouvert au garage, gamelles rangées le soir.' },
        { t: 'Les ordures', x: 'Sacs fermés et conteneur couvert ; signalez au gestionnaire un local à ordures dégradé.' },
        { t: 'Les sous-sols', x: 'Moins de cartons au sol, plus d’étagères et de bacs fermés, à la cave comme au garage.' },
        { t: 'Le contrôle', x: 'Un piège témoin, au ras d’un mur derrière l’électroménager ou au sous-sol, révèle le moindre retour.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Fontenay-sous-Bois (94120) : notre exterminateur se déplace tous les jours',
      paras: [
        'Une souris qui court près d’un berceau, une cuisine d’hôtel salie avant l’arrivée des clients, des fils rongés près d’un tableau électrique : ces **urgences** passent en priorité, soirs et week-ends compris.',
        'Un appel au **07 68 07 72 19** ou une photo par WhatsApp suffit pour obtenir un tarif et un horaire. Notre technicien vient de Saint-Maurice équipé de pièges, de boîtiers verrouillés et de quoi reboucher, et l’élimination commence dès sa première visite.',
      ],
    },
    mairieNote: 'Dans un immeuble de Fontenay-sous-Bois, le premier interlocuteur reste le bailleur ou le syndic. Lorsqu’un logement voisin, une cour ou un terrain délaissé entretient les souris et que personne n’agit, la mairie peut être alertée pour un problème d’hygiène.',
  },
}
export default fiche
