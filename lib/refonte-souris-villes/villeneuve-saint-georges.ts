import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Villeneuve-Saint-Georges (refonte du 19/12/2026). Faits sur la ville : infos.py et dossier
// maquettes/outils/derat-blocs/dossiers/villeneuve-saint-georges.txt (extrait Wikipédia) ; faits sur la souris : lib/refonte-souris-commun.ts.
// Voisines : la rubrique « Communes limitrophes » de l’extrait est vide. Retenues car confirmées par un dossier : Valenton
// (Val Saint-Georges « limitrophe de Valenton », Tourelles « limitrophe avec Villeneuve-Saint-Georges »), Choisy-le-Roi
// (« Valenton et Villeneuve-Saint-Georges au sud-est »), Villeneuve-le-Roi (« La Seine la sépare de la commune de Villeneuve-le-Roi »),
// Vigneux-sur-Seine (« Le ru d’Oly marque la limite avec Villeneuve-Saint-Georges »). Limeil-Brévannes non confirmée ;
// Montgeron et Crosne sans page souris.
// Photos : 4 inédites (confluence, fort, rue de Bellevue, château de Bellevue) ; 1 reprise faute d’autre photo du quartier Nord
// (déjà sur la page cafards).
const GEO = geo('94078', 'Villeneuve-Saint-Georges')
const WIKI = wiki('Villeneuve-Saint-Georges', 'Seine et Yerres, plateau et plaine, sept quartiers, logement en 2023, HBM, crue de 1910, chemin de fer, RER D et Câble 1, parcs, climat')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Immeubles anciens du centre au bord de la Seine, tours du Bois Matar sur le plateau, grands ensembles du quartier Nord, logements de cheminots à Triage, maisons en meulière des quartiers pavillonnaires : Villeneuve-Saint-Georges offre à la souris domestique une palette d’abris rare. Notre réponse tient en trois gestes : trouver le nid, piéger sur son itinéraire, sceller les fentes de 6 mm qui lui servaient de porte.',
  societe: {
    titre: 'Société de dératisation à Villeneuve-Saint-Georges (94190) : entre Seine, Yerres et plateau de Brie, la souris s’adapte à tout',
    paras: [
      'Les chiffres de l’Insee posent le décor : **36 221 habitants**, **8,07 km²**. Wikipédia distingue la partie haute, celle du fort et de l’église Saint-Georges qui domine la ville, et la **plaine** que bordent la **Seine** et l’**Yerres**, rivière qui finit sa course ici. En contrebas, les ensembles anciens (HBM, quartier Nord, Foyer villeneuvois) ; en hauteur, grands ensembles et pavillons mêlés. Le parc de logements reflète ce partage : environ deux appartements et demi pour une maison.',
      'Une souris n’a besoin que de trois choses : une brèche d’environ **6 mm** pour entrer, de quoi fabriquer un nid (papier, isolant, textile déchiqueté) et un garde-manger à portée de pattes. L’université de Californie précise qu’elle se contente de l’humidité de ses aliments et qu’elle vit d’ordinaire dans un rayon de **9 mètres** autour de son nid. Pour notre **société de dératisation**, la conclusion est pratique : chercher d’abord l’endroit où elle dort, ensuite seulement décider où poser les pièges.',
      'Nos techniciens, tous titulaires du **Certibiocide**, rayonnent depuis **Saint-Maurice**, du lundi au dimanche, tard le soir s’il le faut. Grosses crottes, terriers au jardin, bruits lourds dans la cave : ce sont plutôt des rats, traités sur la page [dératisation à Villeneuve-Saint-Georges](/deratisation/villeneuve-saint-georges). Les petits insectes bruns des cuisines relèvent des [cafards à Villeneuve-Saint-Georges](/cafards/villeneuve-saint-georges).',
    ],
  },
  chiffres: [
    { valeur: '4 487 hab/km²', texte: 'à Villeneuve-Saint-Georges selon l’Insee : immeubles du centre, cités du plateau et maisons serrées offrent mille cloisons communes à une souris.', source: GEO },
    { valeur: '27,8 %', texte: 'du parc de logements correspond à des maisons, contre 68,5 % d’appartements en 2023 d’après Wikipédia : vides sanitaires et garages d’un côté, gaines et caves de l’autre.', source: WIKI },
    { valeur: '800 m', texte: 'environ : la distance depuis laquelle une souris relâchée peut retrouver sa maison, selon l’université de Californie. La déposer au bord de l’Yerres ne règle rien.', source: UC_IPM_SOURIS },
    { valeur: '2 à 3 ans', texte: 'd’espérance de vie sous un toit, quand la même souris dépasse rarement un an dehors (Wikipédia en anglais) : la cave tiède devient pour elle une assurance vie.', source: WIKI_HOUSE_MOUSE },
  ],
  quartiers: {
    titre: 'Souris à Villeneuve-Saint-Georges : de la confluence au plateau, cinq secteurs à lire différemment',
    intro: 'Wikipédia compte **sept quartiers** à Villeneuve-Saint-Georges. Pour un dératiseur, ils se regroupent en cinq terrains : le **centre ancien** près de la confluence, le **plateau** et ses hauts, le **quartier Nord**, les **secteurs pavillonnaires** du Val Saint-Georges et de Blandin-Belleplace, et le patrimoine des **demeures et des parcs**. Villeneuve-Triage, coincé entre fleuve et voies ferrées, est traité plus bas.',
    zones: [
      {
        nom: 'Le centre, le marché et la confluence',
        texte: 'Au sud de la ville, le **centre** longe la Seine : petits et moyens commerces, entreprises, accès à la gare, et le **marché principal** le mercredi et le samedi (Wikipédia). Ce centre fait l’objet d’un programme national visant les quartiers anciens dégradés, preuve d’un bâti fatigué. Murs épais, caves sous les boutiques, arrière-cours, réserves de commerces alimentaires : la souris y passe d’une adresse à l’autre par les sous-sols. Un jour de marché, cagettes et emballages lui fournissent provisions et cachettes.',
        photo: photoVille('villeneuve-saint-georges', 'confluence-seine-yerres.jpg', 'La confluence de l’Yerres et de la Seine à Villeneuve-Saint-Georges', 'L’**Yerres rejoint la Seine** au pied du centre : un paysage de berges où le rat est chez lui, tandis que la souris préfère les caves et les réserves des rues voisines.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Confluence_Seine_Yerres_-_Villeneuve-Saint-Georges_(FR94)_-_2022-05-12_-_1.jpg'),
      },
      {
        nom: 'Le Plateau et les Hauts de Villeneuve',
        texte: 'Côté est, sur les hauteurs, Wikipédia décrit un secteur très varié : tours et barres du **Bois Matar** et de la **Cité SNCF** (quartier prioritaire), maisons individuelles, le **château de Beauregard**, l’**église Saint-Georges**, un lycée et le **fort de Villeneuve**, construit à partir de 1876. Le Bois Matar a été réhabilité entre 2012 et 2015. Dans une tour, la souris suit les colonnes montantes ; dans une maison voisine, elle passe par le soupirail. Deux traitements différents à quelques rues d’écart.',
        photo: photoVille('villeneuve-saint-georges', 'fort.jpg', 'L’entrée du fort de Villeneuve à Villeneuve-Saint-Georges', 'L’**entrée du fort de Villeneuve**, sur le plateau : maçonneries épaisses, talus et végétation, un décor où la petite faune trouve refuge à deux pas des habitations.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fort_Villeneuve_Saint_Georges_-_Villeneuve-Saint-Georges_(FR94)_-_2022-06-04_-_1.jpg'),
      },
      {
        nom: 'Le quartier Nord, vers Pompadour',
        texte: 'Au nord, près de Pompadour et débordant sur Valenton, le **quartier Nord** est fait en grande partie de grands ensembles (Graviers, Sellier, La Passerelle, Guynemer, Thimmonier), classés en quartier prioritaire, avec quelques pavillons (Wikipédia). Locaux à conteneurs, caves en enfilade, vide-ordures parfois, gaines techniques sur toute la hauteur : une seule colonie du sous-sol peut rayonner vers plusieurs cuisines. Ici, le traitement utile couvre les parties communes, commandé par le bailleur.',
        photo: photoVille('villeneuve-saint-georges', 'quartier-nord.jpg', 'Immeubles bordant la rue Jean-Guyonnet, au nord de Villeneuve-Saint-Georges', 'Immeubles de la **rue Jean-Guyonnet** : derrière les façades, sous-sols et colonnes techniques relient les logements, et la souris en profite pour passer d’un étage à l’autre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Jean_Guyonnet_-_Villeneuve-Saint-Georges_(FR94)_-_2022-05-11_-_1.jpg'),
      },
      {
        nom: 'Val Saint-Georges et Blandin-Belleplace, côté pavillons',
        texte: 'Deux quartiers à dominante pavillonnaire : le **Val Saint-Georges**, à la limite de Valenton et du parc départemental de la **Saussaie-Pidoux**, et **Blandin-Belleplace**, en bordure de Montgeron et de Crosne, où se trouvent le centre hospitalier intercommunal et le château de Belleplace (Wikipédia). Garage, buanderie au sous-sol, abri de jardin, haie dense, compost : la souris vit dehors l’été et cherche le chaud en novembre. Une porte de garage qui baille sous le joint lui suffit : le traitement commence donc par le tour extérieur de la maison.',
        photo: photoVille('villeneuve-saint-georges', 'rue-de-bellevue.jpg', 'Maison en meulière et brique à pignon, plante grimpante et portail, rue de Bellevue à Villeneuve-Saint-Georges', 'Une **maison en meulière** de la rue de Bellevue, avec sa pierre poreuse, ses joints anciens et sa plante grimpante : de quoi offrir des prises à une souris qui longe la façade jusqu’au soupirail.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_29_Rue_Bellevue_-_Villeneuve-Saint-Georges_(FR94)_-_2022-05-12_-_1.jpg'),
      },
      {
        nom: 'Les demeures, les parcs et les bois',
        texte: 'Ville bourgeoise à l’époque moderne, Villeneuve a gardé de grandes maisons : les châteaux de **Beauregard** et de **Bellevue**, ce dernier avec le square Dupleix derrière lui. Wikipédia énumère aussi le parc de Beauregard (site inscrit), le parc de Chevrette, la Saussaie-Pidoux, les bois Cobert et des Carrières, et les bords de l’Yerres et de la Seine. Un vaste espace vert abrite sa petite faune ; pour les immeubles et maisons qui le bordent, la priorité consiste à ne laisser aucune brèche en pied de mur.',
        photo: photoVille('villeneuve-saint-georges', 'chateau-de-bellevue.jpg', 'Le château de Bellevue, façade blanche et toit d’ardoise, derrière un mur de pierre à Villeneuve-Saint-Georges', 'Le **château de Bellevue** derrière son mur de pierre : les vieilles clôtures maçonnées, creusées par le temps, offrent des interstices où une souris se glisse sans peine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Bellevue_-_Villeneuve-Saint-Georges_(FR94)_-_2022-05-12_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Identifier une souris à Villeneuve-Saint-Georges : l’animal et ses indices, photos à l’appui',
    intro: 'Discrète, la souris déploie l’essentiel de son activité à la nuit tombante et à l’aurore, rappelle l’université du Nebraska. On la démasque donc à ses traces : un tiroir sali dans une cuisine du centre, un sac de terreau éventré dans un garage du Val Saint-Georges. Voici les quatre signes à comparer avec ce que vous voyez chez vous.',
    items: [
      {
        nom: 'La souris domestique (Mus musculus)',
        texte: 'Queue fine incluse (**7,5 à 10 cm** à elle seule), l’animal totalise **13 à 18 cm** pour un poids plume de **11 à 30 g** (université de Californie ; Wikipédia en anglais). Ce gabarit explique tout : une brèche de **6 mm** lui ouvre un mur, et un bond d’**environ 25 cm** la met sur une marche (université du Nebraska). Doute avec un raton ? Comparez la tête et les pattes sur notre fiche [rat ou souris](/blog/rat-ou-souris-comment-reconnaitre).',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique** au pelage gris : la visiteuse nocturne des cuisines villeneuvoises, du centre ancien aux pavillons du plateau.' },
      },
      {
        nom: 'Les crottes, signature quotidienne',
        texte: 'Fines, noires, de **3 à 6 mm**, elles s’accumulent vite : **50 à 75** par souris et par jour selon l’université du Nebraska, alignées au pied des plinthes ou derrière l’électroménager. Prudence au ramassage, car le rongeur héberge la **leptospirose** (Santé publique France) et peut transmettre **salmonellose** et **chorioméningite lymphocytaire** (université de Californie). La méthode de nettoyage figure dans la FAQ ci-dessous.',
        photo: { ...PH_CROTTES, legende: 'Quelques **crottes de souris** près de deux petites pièces : glissez une pièce dans votre photo, la taille saute aux yeux et le diagnostic va plus vite.' },
      },
      {
        nom: 'Le placard pillé et le nid',
        texte: 'Sachet de biscuits troué, riz renversé, carton grignoté sur les bords, **odeur musquée** tenace : la souris a ses habitudes dans ce placard. Le nid, boule lâche de papier, de textile ou d’isolant, n’est jamais loin, derrière un tiroir, sous un bac de douche ou dans le doublage d’un mur. Dans une maison en meulière, le sous-sol fait toujours partie du traitement.',
        photo: { ...PH_PLACARD, legende: 'Un **fond de placard** parsemé de crottes au pied de la cloison : dans un logement de Villeneuve-Saint-Georges, c’est par là que commence notre inspection.' },
      },
      {
        nom: 'La brèche qui sert d’entrée',
        texte: 'Passage d’un tuyau mal rebouché, fourreau électrique, grille d’aération de cave cassée, porte de garage déformée, joint de meulière érodé : à partir de **6 mm**, tout peut servir. Pour fermer, l’université du Nebraska cite **mortier**, **treillis de cuivre**, **fibre d’inox** et grillage à mailles de **6 mm** ; la mousse expansive seule ne figure pas dans cette liste ([souris dans les murs et cloisons](/blog/souris-dans-les-murs-cloisons)).',
        photo: { ...PH_FENTE, legende: 'Une **souris réfugiée dans un interstice** de maçonnerie : sur les murs de pierre anciens de Villeneuve, chaque joint creusé se contrôle à la lampe.' },
      },
    ],
  },
  local: {
    titre: 'Villeneuve-Saint-Georges côté souris : rail, crues, bâti ancien et logements sociaux',
    paras: [
      'L’histoire de la ville tient au **chemin de fer**. Wikipédia rappelle qu’en 1847 la voie ferrée transforme le village agricole en cité ouvrière ; aujourd’hui encore, la commune est au centre d’un nœud ferroviaire (axe Paris-Lyon, Grande Ceinture), avec un dépôt de locomotives et de TGV et une gare de triage. À **Villeneuve-Triage**, quartier isolé entre la Seine à l’ouest et le triage à l’est, des HBM ont été bâtis avec boutiques, boxes et lavoir. Talus, locaux techniques et logements anciens collés aux voies composent un paysage favorable aux petits rongeurs.',
      'La ville vit aussi avec l’eau. En janvier 1910, la Seine a noyé la gare et sa place, puis les rues basses du centre, où l’on circulait en barque ; le niveau a culminé à **3,20 m** au carrefour de l’avenue Carnot (Wikipédia). Les caves des secteurs bas en gardent le souvenir : maçonneries anciennes, joints fatigués, soupiraux remaniés. Une souris n’a pas besoin de cette humidité, mais elle profite des fissures qu’elle a laissées. Notre traitement d’un immeuble du centre commence donc par un relevé minutieux des caves.',
      'Côté logement social, l’héritage est ancien : les **HBM Anatole-France**, dix-sept immeubles livrés entre 1929 et 1932, puis les grands ensembles d’après-guerre. Wikipédia précise que la commune respecte le seuil légal de 25 % de logements sociaux. Dans ces bâtiments, la souris circule par les vide-ordures, les caves et les gaines ; une action ponctuelle dans un seul logement ne tient pas si le sous-sol reste occupé. Le bailleur doit être averti dès les premières traces.',
      'Enfin, le climat (océanique altéré, hiver froid, d’après Wikipédia) rythme les arrivées. À l’automne, les souris des jardins, des talus et des bois cherchent un abri chauffé. Une fois dedans, elles se reproduisent vite : une femelle porte **18 à 21 jours**, donne naissance à 5 ou 6 petits environ, recommence **5 à 10 fois** dans l’année, et sa descendance est adulte en **5 ou 6 semaines** (université de Californie). Un traitement lancé dès la première crotte revient moins cher que la lutte contre une colonie au printemps.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Villeneuve-Saint-Georges (94190) : de la photo au scellement des brèches',
    etapes: [
      { t: 'Le premier contact, avec prix', x: 'Une photo des crottes sur WhatsApp, ou un appel au **07 68 07 72 19**, et l’espèce est confirmée. Le tarif tombe sans visite préalable : **dès 120 € TTC** pour un logement en étage ; maison, boutique ou copropriété passent par un devis sans frais ([grille des prix](/tarifs/deratisation)).' },
      { t: 'L’enquête sur place', x: 'Lampe frontale et miroir en main, le technicien piste les crottes vers l’abri de la souris, sous la cuisine, dans les coffrages, la cave, le garage ou le faux plafond. Il consigne chaque brèche d’au moins 6 mm, qu’il s’agisse d’une gaine d’immeuble, d’un soupirail de meulière ou d’un seuil de boutique.' },
      { t: 'Le dispositif de capture', x: 'Pièges mécaniques ou connectés disposés **à deux**, à intervalles de **3 mètres** au plus sur le trajet (université de Californie), plaques engluées collées au pied des murs, et si nécessaire **postes d’appâtage cadenassés** contenant un biocide professionnel. Vous préférez éviter tout raticide ? Le [piège multicapture Ekomille](/services/deratisation-ecologique) fonctionne sans produit.' },
      { t: 'Fermeture des accès et suivi', x: 'Les captures obtenues, nous scellons chaque brèche relevée (ciment, inox, treillis serré). Une visite de vérification suit ; un second passage s’ajoute si besoin. Le traitement est garanti **un an**, et le document remis vaut justificatif face au bailleur, au syndic ou à l’inspection sanitaire.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Villeneuve-Saint-Georges (94190) : cinq situations type',
    cas: [
      { t: 'Une cuisine dans un immeuble ancien du centre', x: 'Crottes derrière la gazinière, sachet de farine percé : la souris remonte de la cave par une canalisation ou un vieux conduit. Nous traitons la cuisine, scellons les traversées de tuyaux et indiquons au syndic les caves à traiter, faute de quoi la colonie du sous-sol renverra des éclaireuses.' },
      { t: 'Une tour du Bois Matar ou un immeuble du quartier Nord', x: 'Traces au même étage chez plusieurs voisins : le problème vient des parties communes. Nous proposons au bailleur un passage sur caves, locaux à conteneurs et gaines, avec des postes verrouillés et numérotés, puis un contrôle étage par étage.' },
      { t: 'Une maison en meulière du Val Saint-Georges', x: 'Grattements nocturnes au-dessus du plafond du sous-sol, isolant effiloché : la souris est entrée par une grille de cave ou sous la porte de garage. Inspection complète de la maison, pièges sous le plancher et près des placards, rejointoiement des pierres et grilles doublées d’un grillage fin.' },
      { t: 'Un logement près des voies à Villeneuve-Triage', x: 'Souris dans la cuisine d’un appartement collé au talus : l’animal passe des abords ferroviaires au bâtiment par les caves ou les boxes. Nous traitons le logement, fermons les accès côté cave et conseillons le gestionnaire sur les points d’entrée communs. Des terriers ou des crottes bien plus grosses orientent vers la [dératisation](/deratisation/villeneuve-saint-georges).' },
      { t: 'Un commerce alimentaire près du marché', x: 'Épicerie, boucherie ou restaurant : le texte européen 852/2004 impose un plan écrit de maîtrise des nuisibles. Dispositif numéroté, registre des visites et attestation, avec des passages calés sur vos horaires, rideau baissé.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Villeneuve-Saint-Georges : propriétaire, locataire, copropriété, qui règle le traitement ?',
    paras: [
      'Pour un bail, la référence est la loi du 6 juillet 1989 : son article 6 exige un logement libre de toute infestation par des nuisibles ou des parasites au moment de la remise des clés. Côté décence, service-public.fr exclut lui aussi la présence d’animaux nuisibles. Locataire, si les souris étaient là dès votre arrivée, adressez un courrier au propriétaire avec photos et dates : c’est à lui d’organiser l’intervention.',
      'Les caves, locaux poubelles, vide-ordures et gaines d’un immeuble sont des parties communes. Leur dératisation passe par le syndic ou le bailleur, et service-public.fr la range parmi les charges récupérables auprès des locataires. Signalez les traces au gestionnaire en même temps que vous nous appelez : traiter un logement isolé au-dessus d’une cave occupée, c’est repousser le problème de quelques semaines.',
      'Propriétaire occupant d’une maison, la décision vous appartient ; commerçant de l’alimentation, vous devez documenter votre lutte contre les nuisibles. Notre attestation récapitule brèches repérées, pièces visitées et produits employés. Pour aller plus loin : [qui paie en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'À Villeneuve-Saint-Georges, quel prix pour un traitement anti-souris en appartement ?', a: 'Un appartement se traite **dès 120 € TTC**, du deux-pièces du centre au logement familial du plateau. Maison sur cave, commerce, parties communes : devis offert, établi à partir de vos photos ou d’une visite, et chiffre arrêté avant que le technicien ne commence ([nos tarifs](/tarifs/deratisation)).' },
    { q: 'Une souris un samedi soir à Villeneuve-Saint-Georges : pouvez-vous venir en urgence ?', a: 'Oui, notre planning couvre les sept jours de la semaine, soirées comprises. Bébé dans la pièce, réserve de boutique souillée avant un contrôle, câbles mâchés derrière un congélateur : un appel ou un message, et vous recevez un horaire avec le prix.' },
    { q: 'J’habite un immeuble ancien du centre, près de la Seine : pourquoi les souris reviennent-elles chaque hiver ?', a: 'Parce que les caves anciennes, aux joints fatigués, communiquent entre elles et avec les étages. Chaque automne, de nouvelles souris y entrent. Tant que les passages des caves vers les logements restent ouverts, le cycle recommence : il faut traiter le sous-sol avec le syndic et sceller les traversées de tuyaux chez vous.' },
    { q: 'La crue de 1910 et les inondations ont-elles un lien avec les souris dans les caves ?', a: 'Pas directement : la souris n’a pas besoin d’eau. Mais les maçonneries des secteurs bas, abîmées par l’humidité au fil des décennies, présentent des fissures et des soupiraux remaniés qui lui servent de portes. C’est pourquoi nous inspectons particulièrement les caves du centre et des abords de la gare.' },
    { q: 'Le marché du mercredi et du samedi attire-t-il les souris dans les commerces du centre ?', a: 'Un marché laisse des cagettes, des cartons et des déchets alimentaires qui intéressent les rongeurs. Pour un commerçant voisin, l’essentiel est de ne rien stocker contre les murs, d’évacuer les emballages dès le déballage terminé et de faire vérifier la réserve. Nous posons des dispositifs numérotés et tenons un registre.' },
    { q: 'Je vis dans une tour du Bois Matar : à qui signaler des souris ?', a: 'Au bailleur, par écrit et photos à l’appui : caves, gaines et locaux à conteneurs sont communs. En attendant, rangez vos provisions dans des boîtes fermées, dégagez le dessous de l’évier et ne laissez pas de sacs d’ordures sur le palier. Un traitement limité à votre appartement ne suffira pas si la colonie loge au sous-sol.' },
    { q: 'Mon logement de Villeneuve-Triage longe les voies ferrées : les souris viennent-elles du triage ?', a: 'Les talus et abords ferroviaires abritent une petite faune, et la souris peut en faire partie. Ce qui compte, c’est le chemin vers votre logement : boxes, caves, grilles, bas de portes. Nous les inspectons, scellons les brèches de 6 mm et plus, et posons des pièges sur le parcours intérieur.' },
    { q: 'Ma maison en meulière du Val Saint-Georges a une cave : comment la protéger ?', a: 'La meulière est une pierre poreuse, et ses joints se creusent avec le temps. Vérifiez soupiraux, grilles d’aération et passages de canalisations, posez un grillage à mailles fines sur les ouvertures et rejointoyez au mortier les fissures : ce traitement des accès complète le piégeage. Évitez la paille de fer, qui rouille en cave humide.' },
    { q: 'Le parc de la Saussaie-Pidoux ou les bords de l’Yerres envoient-ils des souris dans les jardins voisins ?', a: 'Un grand parc et des berges abritent des rongeurs sauvages, c’est normal. Ce sont surtout les graines pour oiseaux, le compost ouvert et les gamelles laissées dehors qui les rapprochent des maisons. Sans nourriture facile ni brèche en pied de mur, une souris n’a aucune raison d’entrer.' },
    { q: 'J’ai entendu courir dans le faux plafond de mon bureau près de la gare : est-ce une souris ?', a: 'Probablement, si le bruit est léger et nocturne. Avec ses quelque 40 sorties quotidiennes au maximum (université du Nebraska), elle file le long des goulottes de câbles. Nous intervenons hors des heures de travail, soulevons les dalles, posons des pièges au-dessus et refermons les passages de gaines.' },
    { q: 'Une souris peut-elle mettre le feu à mon installation électrique ?', a: 'C’est possible : des gaines grignotées peuvent déclencher un incendie, prévient l’université de Californie. Tout câble dénudé repéré pendant notre visite (combles, faux plafond, arrière d’appareil) vous est signalé pour qu’un électricien le contrôle.' },
    { q: 'Comment nettoyer les crottes sans me contaminer ?', a: 'D’après les centres américains de contrôle des maladies : ouvrir 30 minutes, porter des gants, pulvériser une solution de Javel (1 volume pour 9 volumes d’eau) et patienter 5 minutes, puis récupérer le tout dans un essuie-tout jeté en sac clos. Ni aspirateur, ni balai à sec ([leptospirose en Île-de-France](/blog/leptospirose-ile-de-france-risques-prevention)).' },
    { q: 'Les appareils à ultrasons vendus en magasin font-ils fuir les souris ?', a: 'L’université de Californie leur attribue une utilité très limitée ([ultrasons anti-rongeurs : notre avis](/blog/ultrasons-anti-rongeurs-efficaces)). Le résultat vient du piégeage et du scellement des entrées, pas d’un boîtier branché sur une prise.' },
    { q: 'Dans ma cuisine, quel est le meilleur emplacement pour un piège ?', a: 'Contre la paroi, perpendiculaire au mur, sur le passage : derrière le réfrigérateur, sous l’évier, près du placard visité. Deux pièges valent mieux qu’un, et l’université de Californie conseille de ne pas dépasser 3 mètres entre eux. Le milieu d’une pièce ne sert à rien ([bien placer un piège](/blog/ou-poser-piege-a-souris)).' },
    { q: 'Relâcher au parc de Beauregard une souris attrapée vivante, bonne idée ?', a: 'Non : à 800 mètres environ, elle sait encore rentrer au bercail, d’après l’université de Californie. Le parc est bordé d’habitations, où elle s’installerait chez un voisin. La capture vivante n’a d’intérêt que si les accès sont scellés juste après.' },
    { q: 'Se débarrasser des souris à Villeneuve-Saint-Georges : quel délai prévoir ?', a: 'Pas de durée fixe : tout dépend de la population et du nombre d’entrées. Une capture peut survenir la nuit même de la pose, tandis qu’un appât en poste met quelques jours à faire effet (université de Californie). À la visite de contrôle, plus aucune prise ni consommation ne doit apparaître ; sinon, un second passage si besoin complète le traitement.' },
    { q: 'Ma fille a vu une souris dans sa chambre : faut-il dormir ailleurs ?', a: 'Non. Rangez la nourriture, fermez la porte de la chambre la nuit et appelez-nous : postes verrouillés et pièges sont placés hors de portée des enfants, et vous restez chez vous pendant tout le traitement.' },
    { q: 'Je loue un appartement meublé à des voyageurs : comment éviter les souris entre deux séjours ?', a: 'Aucune nourriture dans les placards entre deux locations, poubelles vidées au départ de chaque client, contrôle des passages de tuyaux sous l’évier. Si une souris apparaît, intervenez vite pour ne pas recevoir de mauvais commentaires ([souris dans une location courte durée](/blog/souris-airbnb-saint-maur-des-fosses)).' },
    { q: 'Votre équipe se déplace-t-elle autour de Villeneuve-Saint-Georges ?', a: 'Oui : à [Valenton](/souris/valenton), sur laquelle déborde le quartier Nord, à [Choisy-le-Roi](/souris/choisy-le-roi), au nord-ouest, à [Villeneuve-le-Roi](/souris/villeneuve-le-roi), sur la rive opposée du fleuve, et à [Vigneux-sur-Seine](/souris/vigneux-sur-seine), séparée par le ru d’Oly. Toutes les communes du département sont sur la page [souris dans le Val-de-Marne](/souris/val-de-marne).' },
    { q: 'La garantie s’applique comment, et le devis est-il payant ?', a: 'Aucun frais pour le devis, obtenu au **07 68 07 72 19** ou sur photo WhatsApp. Une fois le traitement fait, les pièces concernées restent garanties **douze mois** : si les souris reviennent, nous aussi. Pour la discrétion, la voiture peut être banalisée.' },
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
      titre: 'Souris à Villeneuve-Saint-Georges (94190) : sept repères',
      points: [
        '**Appartements dès 120 € TTC** ; maisons, commerces et copropriétés sur devis sans frais ([voir les tarifs](/tarifs/deratisation)).',
        '**Brèche de 6 mm** : la souris passe, d’où le scellement des accès après les captures.',
        '**Nid à moins de 9 m** en général du point où vous l’apercevez.',
        '**Immeubles anciens et grands ensembles** : caves et gaines relèvent du syndic ou du bailleur.',
        '**Maisons en meulière et pavillons** : soupiraux, grilles de cave et portes de garage d’abord.',
        '**Commerces du centre** : dispositif numéroté, registre et attestation (règlement 852/2004).',
        '**Semaine et week-end (7j/7)**, techniciens certifiés Certibiocide, un an de garantie.',
      ],
    },
    barometre: 'Mensurations, cycle de reproduction, crottes, rayon d’action : nous citons à chaque fois l’origine du chiffre (université de Californie, université du Nebraska, Santé publique France, Insee ou Wikipédia). Méthodes détaillées : [souris en Île-de-France](/services/souris).',
    interventionNote: 'Une intervention réelle, racontée photo par photo : [plaque engluée et souris dans un appartement du 11e](/blog/souris-plaque-engluee-paris-11). Pour un logement de vacances : [souris et piège à glu dans un gîte](/blog/souris-piege-glu-gite-location).',
    methodes: {
      titre: 'Nos moyens contre les souris à Villeneuve-Saint-Georges : capture, appâts sécurisés, scellement',
      intro: 'Une cave d’immeuble ancien, une tour du plateau et une maison en meulière ne réclament pas le même équipement. Voici comment nous menons l’élimination des souris selon les lieux.',
      items: [
        { t: 'Pièges mécaniques ou connectés', x: 'Toujours par deux sur le passage, avec 3 mètres d’écart au maximum. Le modèle connecté envoie une notification dès qu’il se déclenche, précieux dans une cave où personne ne descend.' },
        { t: 'Plaques engluées', x: 'Plaquées au pied des murs, sur le trajet de la souris, relevées à chaque passage et cantonnées aux recoins que ni enfants ni animaux n’atteignent.' },
        { t: 'Postes d’appâtage cadenassés', x: 'Biocide professionnel enfermé dans un boîtier verrouillé : seul un technicien **Certibiocide** l’installe. L’appât met quelques jours à agir, ce qui convient aux grands sous-sols.' },
        { t: 'Multicapture sans raticide', x: 'Zéro produit avec le [piège Ekomille](/services/deratisation-ecologique) : il convient à une crèche, à un potager ou à une maison avec chien et chat.' },
        { t: 'Scellement des brèches', x: 'Ciment, cuivre tressé, inox, maille de 6 mm (université du Nebraska) : faute de scellement, d’autres souris occuperaient la place libérée.' },
      ],
    },
    pourquoi: {
      titre: 'Villeneuve-Saint-Georges : pourquoi passer par notre société de dératisation',
      items: [
        { t: 'Le tarif dès le premier échange', x: 'Le prix se donne à distance, sur photo : dès 120 € TTC pour un appartement.' },
        { t: 'Un dératiseur enquêteur', x: 'Le nid et les chemins sont trouvés avant toute pose : le traitement vise juste.' },
        { t: 'Des techniciens certifiés', x: 'Certibiocide, obligatoire pour employer des biocides professionnels.' },
        { t: 'Des accès scellés', x: 'Chaque brèche repérée est fermée après les captures, pour un résultat qui dure.' },
        { t: 'Un compte rendu écrit', x: 'Un écrit qui liste brèches et pièces, utile face au propriétaire, au syndic ou à l’inspecteur.' },
        { t: 'Une équipe disponible', x: 'Basée à Saint-Maurice, joignable 7j/7, véhicule banalisé sur demande.' },
      ],
    },
    attente: {
      titre: 'Avant notre arrivée à Villeneuve-Saint-Georges : à faire, à proscrire',
      faire: [
        'Transvaser pâtes, farine et aliments pour animaux dans des **boîtes rigides à couvercle**.',
        'Vider la **poubelle** de cuisine tous les soirs.',
        'Photographier les **crottes** en posant une pièce juste à côté.',
        'Repérer **l’heure et la pièce** des bruits ou des apparitions.',
        'Rendre accessibles le dessous de l’évier, la chaudière, la **cave** et le garage.',
      ],
      eviter: [
        'Aspirer ou balayer les crottes **à sec**.',
        'Colmater les trous **avant** notre visite : nous devons les voir.',
        'Semer du **raticide de grande surface** dans les placards bas.',
        'Laisser **croquettes ou graines** à disposition toute la nuit.',
        'Miser sur un **boîtier à ultrasons**.',
      ],
      note: 'Vous venez d’en croiser une près de l’évier ? Lisez [souris dans la cuisine, que faire](/blog/souris-dans-la-cuisine-que-faire).',
    },
    tarifsIntro: 'Trois éléments font le prix : la nature du lieu, la surface traitée et le nombre de brèches à sceller. Dans un appartement villeneuvois, le traitement démarre dès 120 € TTC ; maison avec cave, commerce ou parties communes donnent lieu à un devis sans frais.',
    garantie: {
      titre: 'Retour des souris à Villeneuve-Saint-Georges : comment joue notre garantie',
      paras: [
        'Le retour d’une souris trahit une entrée oubliée : orifice derrière un élément encastré, gaine partagée, soupirail, appartement voisin jamais traité.',
        'Pendant **un an**, nous revenons sur place, identifions la brèche et traitons à nouveau les lieux prévus au devis. Lorsque tout part des caves communes, notre compte rendu donne du poids à votre réclamation.',
      ],
    },
    pros: {
      titre: 'Professionnels de Villeneuve-Saint-Georges : un plan anti-souris adapté à votre activité',
      intro: 'Pour un professionnel, quelques souris suffisent à gâcher un stock, abîmer un câblage ou compromettre un contrôle. Le suivi suit le rythme de votre établissement.',
      items: [
        { t: 'Commerces de bouche et restaurants', x: 'Postes numérotés, registre tenu, attestation pour l’hygiène (règlement 852/2004), visites hors service.' },
        { t: 'Bureaux et locaux d’activité', x: 'Faux plafonds, goulottes, kitchenettes : nous passons quand les bureaux sont vides.' },
        { t: 'Bailleurs et syndics', x: 'Caves, locaux à conteneurs et gaines : traitement global du sous-sol, bâtiment par bâtiment, avec rapport.' },
        { t: 'Établissements de santé et d’accueil', x: 'Cuisines, réserves et chambres traitées de façon coordonnée, sans laisser de refuge.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement à Villeneuve-Saint-Georges : les habitudes qui évitent une récidive',
      items: [
        { t: 'Les brèches', x: 'Chaque saison, un coup d’œil aux soubassements, aux tuyaux traversants et aux grilles de cave ; toute ouverture de 6 mm se scelle.' },
        { t: 'La nourriture', x: 'Boîtes closes, mangeoire à oiseaux loin des murs, écuelles vidées avant la nuit.' },
        { t: 'Les déchets', x: 'Sacs fermés, bacs propres ; signalez au gestionnaire un local à conteneurs abîmé.' },
        { t: 'La cave', x: 'Étagères plutôt que cartons au sol, caisses fermées pour le linge et les papiers.' },
        { t: 'La veille', x: 'Un piège témoin contre un mur, à la cave ou derrière le réfrigérateur, signale tout retour.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Villeneuve-Saint-Georges (94190) : un exterminateur disponible 7 jours sur 7',
      paras: [
        'Un rongeur près d’un lit d’enfant, une réserve de boucherie souillée juste avant un contrôle, une gaine électrique entamée : ces **urgences** passent devant le reste du planning, week-end compris.',
        'Un coup de fil au **07 68 07 72 19** ou un message WhatsApp avec photo, et nous fixons l’heure et le tarif. Notre technicien quitte Saint-Maurice équipé pour piéger, appâter en boîtier fermé et sceller, afin que l’élimination commence dès sa première venue.',
      ],
    },
    mairieNote: 'À Villeneuve-Saint-Georges, le gestionnaire de l’immeuble (syndic ou bailleur) reçoit en premier le signalement. Un foyer de souris entretenu par un logement voisin ou une parcelle laissée à l’abandon, sans réaction malgré vos courriers, peut ensuite être porté à la connaissance de la mairie.',
  },
}
export default fiche
