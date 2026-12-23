import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Versailles, refonte du 23/12/2026. Fil de la page : l’îlot (rue, porche, cour, escalier, parquet), la chambre d’hôtel et le
// pied-à-terre. Faits : infos.py (Insee 78646), tableaux Insee RP 2023 (43 246 logements, 24,5 % d’avant 1919, 2 074 résidences
// secondaires ou logements occasionnels contre 1 214 en 2012, 3 436 vacants, 4 665 résidences principales d’une pièce, 17 hôtels et
// 872 chambres, statut d’occupation) et dossier derat-blocs (article Wikipédia : damier, carrés, huit quartiers, rues commerçantes,
// halles, secteur sauvegardé, cuvette, ru de Marivel couvert, plus de 50 % d’espaces verts, trois avenues, gares).
// Aucune commune limitrophe n’a de page souris : liens vers les Yvelines et les Hauts-de-Seine seulement.
// Écartés : « caves voûtées » (affirmées sur la page dératisation, sans source), logements du camp de Satory, nombre d’habitants de ce
// quartier, présence de rongeurs dans le parc, au Potager ou au marché, emplacement de la ruelle photographiée.
const GEO = geo('78646', 'Versailles')
const WIKI_VILLE = wiki('Versailles', 'plan en damier, quartiers, rues commerçantes, halles, secteur sauvegardé, relief, ru de Marivel, espaces verts, gares, communes limitrophes')
const INSEE_VER = { label: 'Insee, dossier complet, Versailles (78646) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78646' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Derrière une porte cochère de Versailles, il y a une cour, un escalier, un parquet et des voisins que l’on croise peu. Pour une souris, tout cela forme un seul territoire. Nous suivons sa piste depuis la rue jusqu’à votre cuisine, nous la capturons, puis nous fermons ses passages en respectant les matériaux anciens.',
  societe: {
    titre: 'Société de dératisation à Versailles (78000) : raisonner à l’échelle de l’îlot',
    paras: [
      'Les deux quartiers nés sous Louis XIV, Notre-Dame et Saint-Louis, ont été dessinés en **damier** (Wikipédia). Ce plan a une conséquence très terre à terre : des immeubles peuvent s’adosser les uns aux autres et partager un cœur d’îlot. Une souris vue au deuxième étage côté rue peut très bien nicher dans la réserve d’une boutique côté cour. Avant de poser le moindre piège, notre **société de dératisation** demande donc un croquis : où est le porche, où descend l’escalier, qui occupe le rez-de-chaussée.',
      'La ville rassemble **84 095 habitants** et **43 246 logements** (Insee, 2023). Près d’une résidence principale sur quatre, **24,5 %** exactement, date d’avant 1919. Dans ces murs, le plancher, les moulures et les cheminées ont été repris plusieurs fois. Le traitement doit y être précis : on ne perce pas un lambris pour chercher un nid, et l’on ne comble pas un jour de parquet avec la première mousse venue.',
      'L’équipe part de Saint-Maurice et chaque technicien possède le **Certibiocide**. Nous venons aussi le soir, le samedi et le dimanche. Si les traces sont grosses comme des haricots, il s’agit plutôt de rats, et la page [dératisation à Versailles](/deratisation/versailles) répondra mieux. Des petits trous dans un tapis ou des piqûres relèvent d’autres traitements, par exemple celui des [puces à Versailles](/puces/versailles) ou des [punaises de lit à Versailles](/punaises-de-lit/versailles).',
    ],
  },
  chiffres: [
    { valeur: '9 217', texte: 'résidences principales achevées avant 1919 à Versailles (Insee, 2023). Ce chiffre parle de l’âge des murs, pas de leur état, mais il dit pourquoi nous venons avec du mortier fin et du treillis de cuivre plutôt qu’avec une bombe de mousse.', source: INSEE_VER },
    { valeur: '2 074', texte: 'résidences secondaires et logements occasionnels en 2023, contre 1 214 en 2012 (Insee). Un pied-à-terre fermé plusieurs semaines n’a personne pour remarquer la première crotte.', source: INSEE_VER },
    { valeur: '9 mètres', texte: 'environ : la distance que la souris ne dépasse guère autour de son nid (université de Californie). Dans un immeuble sur cour, ce rayon englobe déjà l’appartement voisin et la cage d’escalier.', source: UC_IPM_SOURIS },
    { valeur: '25 cm', texte: 'c’est à peu près la hauteur de saut d’une souris (université du Nebraska). Une desserte de cuisine ou un plateau de petit déjeuner posé bas reste donc à sa portée.', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Souris à Versailles : cinq façons d’habiter la ville, cinq pistes à remonter',
    intro: 'Hors du domaine du château, la partie bâtie se divise en **huit quartiers** (Wikipédia). Plutôt que de les réciter, nous avons retenu cinq cadres de vie, du passage couvert à la résidence sur pelouse. Aucun n’est plus « à souris » qu’un autre : ce sont les points à contrôler qui changent.',
    zones: [
      {
        nom: 'Notre-Dame : passages, boutiques et logements au-dessus',
        texte: 'Rue de la Paroisse, rue Hoche, rue du Maréchal-Foch : les artères les plus commerçantes de Versailles sont ici, avec la place du Marché et ses halles (Wikipédia). Quand un commerce occupe le bas et des familles le haut, deux rythmes se croisent. La boutique ferme, la souris descend manger ; l’immeuble s’endort, elle remonte. Chez vous, regardez d’abord la pièce située à l’aplomb de l’arrière-boutique, puis le coffrage où montent les tuyaux.',
        photo: photoVille('versailles', 'passage-notre-dame.jpg', 'Un passage entre deux portes dans le quartier Notre-Dame à Versailles', 'Le **passage des Deux-Portes** : dans un ensemble fait de rues, de porches et de cours, nous dessinons le parcours avant de choisir l’emplacement des pièges.', 'Henry Salomé', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Versailles_Passage_2_portes1.jpg'),
      },
      {
        nom: 'Saint-Louis : façades basses et immeubles collés',
        texte: 'Au sud de l’axe du château, le quartier **Saint-Louis** occupe en partie l’emplacement du village qui précédait la ville royale (Wikipédia). Rue Royale, une maison d’un étage touche un immeuble de quatre, et les toitures se succèdent à des hauteurs différentes. À la rencontre de deux bâtiments, le mur peut comporter un vide rempli de gravats. Un grattement qui semble venir de chez vous se produit parfois à côté : nous collons l’oreille des deux côtés avant de conclure.',
        photo: photoVille('versailles', 'rue-royale.jpg', 'La rue Royale et ses immeubles anciens à Versailles', 'La **rue Royale** et ses gabarits inégaux : là où deux constructions se touchent, nous vérifions le joint, au pied comme sous la toiture.', 'Celette', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Royale,_Versailles.jpg'),
      },
      {
        nom: 'L’avenue de Paris et les Chantiers : bureaux le jour, silence la nuit',
        texte: 'L’avenue de Paris relie la place d’Armes à l’est de la commune ; plus au sud, le quartier des **Chantiers** s’est développé autour de sa gare. Administrations, bureaux et logements s’y mêlent. Dans un étage de bureaux, la souris vit de peu : un tiroir à biscuits, une machine à café, une corbeille vidée le lendemain seulement. Les plateaux avec faux plancher demandent une attention spéciale, car les câbles y ouvrent un couloir complet sous les pieds des salariés.',
        photo: photoVille('versailles', 'universite.jpg', 'Le bâtiment de la présidence de l’université, avenue de Paris à Versailles', 'Une façade de l’**avenue de Paris**, ses lucarnes et ses hautes fenêtres : dans des bureaux aménagés en étage, nous inspectons goulottes, faux planchers et coin repas.', 'Hobbycheck', 'CC0', 'https://commons.wikimedia.org/wiki/File:B%C3%A2timent_de_la_pr%C3%A9sidence_de_l%27Universit%C3%A9_de_Versailles-Saint-Quentin-en-Yvelines.jpg'),
      },
      {
        nom: 'Montreuil, Porchefontaine, Clagny-Glatigny : la maison et son jardin',
        texte: 'Porchefontaine et Clagny-Glatigny sont décrits par Wikipédia comme essentiellement résidentiels ; Montreuil a en plus sa rue commerçante. La commune compte **4 363 maisons** (Insee, 2023), un logement sur dix. Quand la maison possède un jardin, la souris a deux vies possibles : dehors tant qu’il fait bon, puis sous l’évier dès les premières gelées. Notre tour commence alors par l’extérieur, au ras du sol : soupiraux, marches disjointes, sortie de chaudière, trappe à charbon oubliée.',
        photo: photoVille('versailles', 'ruelle-lierre.jpg', 'Ruelle pavée en pente entre un muret grillagé et une haie de lierre devant des maisons en meulière, à Versailles', 'Une **ruelle pavée de Versailles**, entre muret et lierre : derrière une haie aussi dense, le pied de la maison se vérifie à la lampe, une grille après l’autre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Janicule_-_Versailles_(FR78)_-_2025-07-19_-_1.jpg'),
      },
      {
        nom: 'Les résidences sur pelouse : l’ascenseur, la gaine, le local à vélos',
        texte: 'Plus de la moitié des résidences principales, **53,8 %**, ont été achevées entre 1946 et 1990 (Insee, 2023). Dans une résidence à étages comme celle de la photo, pas de moulures à protéger, mais des gaines qui desservent chaque cuisine à l’identique : si une traversée a été mal scellée au troisième, ses sœurs du quatrième et du cinquième méritent un regard. Nous demandons au gardien l’accès aux placards techniques du palier et au local des vélos.',
        photo: photoVille('versailles', 'residences.jpg', 'Résidences de six étages en pierre claire, aux volets orangés, au milieu de pelouses arborées, à Versailles', 'Des **résidences de six étages**, avenue de la Tranquillité : dans un bâtiment répétitif, un défaut trouvé à un étage oriente la visite des autres.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Tranquillit%C3%A9_-_Versailles_(FR78)_-_2025-07-19_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Une souris sous le parquet à Versailles ? Quatre signes visibles sans rien démonter',
    intro: 'Dans un appartement ancien, on hésite à soulever une lame ou à déplacer un buffet de famille. Bonne nouvelle : l’essentiel se lit à la lampe de poche, accroupi, une heure après l’extinction des lumières. Voici ce qu’il faut chercher, et où.',
    items: [
      {
        nom: 'L’animal lui-même, à la dérobée',
        texte: 'Un trait gris qui longe la plinthe et disparaît sous la cheminée : la scène dure une seconde. La souris domestique mesure **13 à 18 cm** au total, queue de **7,5 à 10 cm** comprise, d’après l’université de Californie. Avec ses **11 à 30 g** (Wikipédia), elle ne fait pas craquer le parquet. Si vous avez entendu des pas francs, pensez à un animal plus lourd et lisez [rat ou souris, les différences](/blog/rat-ou-souris-comment-reconnaitre).',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique** vue d’en haut : oreilles bien visibles, queue fine presque aussi longue que le corps.' },
      },
      {
        nom: 'Les crottes, dans les angles que l’on balaie mal',
        texte: 'Elles ont la taille d’un grain de cumin, **3 à 6 mm**, et l’université du Nebraska en compte **50 à 75 par jour** et par animal. Explorez le socle du radiateur, l’intérieur de l’âtre condamné, le dessous de la baignoire à pieds, l’étagère haute de l’office. Une poignée dans un seul coin indique une halte ; un semis tout au long du mur dessine une route.',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** à côté de pièces : photographiez-les ainsi, avec un repère de taille, et nous pourrons répondre à distance.' },
      },
      {
        nom: 'Le placard de l’entrée ou de l’office',
        texte: 'Un appartement ancien peut avoir des placards creusés dans l’épaisseur du mur. Leur fond, parfois simple planche, s’appuie alors sur la cloison du voisin. Une **odeur musquée**, un paquet de sucre ouvert, des filaments de laine ou de papier : la souris s’y sent chez elle. Son nid est une boule de fibres déchirées, qu’elle peut tirer d’un plaid, d’un isolant ou d’une pile de vieux programmes.',
        photo: { ...PH_PLACARD, legende: 'Un **fond de placard** au ras de la cloison : dans un appartement ancien, cette jonction est l’une des premières que nous éclairons.' },
      },
      {
        nom: 'Le jour sous la plinthe, au bord du foyer ou de la porte',
        texte: 'Le bois travaille, la pierre non. Avec les années, un vide peut apparaître sous la plinthe, autour du marbre de cheminée ou au bas de la porte palière. À partir de **6 mm** environ, une souris peut s’y engager (université de Californie). Promenez un crayon le long du mur, notez chaque endroit où il s’enfonce sans forcer, et gardez cette liste pour le technicien.',
        photo: { ...PH_FENTE, legende: 'Une **souris au fond d’une fente** : entre un mur de pierre et un ouvrage rapporté, ce genre d’abri passe inaperçu pendant des mois.' },
      },
    ],
  },
  local: {
    titre: 'Versailles et la souris : ce que changent les absences, les commerces et les murs protégés',
    paras: [
      'Commençons par les volets clos. En plus des **2 074** résidences secondaires ou logements occasionnels, l’Insee dénombre **3 436 logements vacants** en 2023. Cela fait plus d’un logement sur huit où personne ne dort à l’année. Il ne faut pas en conclure qu’ils abritent des rongeurs. Simplement, si des bruits viennent de l’appartement d’à côté et que nul n’y répond, le syndic est le mieux placé pour joindre le propriétaire et lui demander un contrôle.',
      'Viennent ensuite les petites surfaces : **4 665** résidences principales n’ont qu’une pièce (Insee, 2023). Chambre sous les toits, studio d’étudiant, logement découpé dans plus grand. Lit, frigo et poubelle y tiennent dans quelques pas, et la souris n’a presque rien à parcourir. Dans un studio, notre traitement tient en peu de dispositifs, mais chacun doit être placé au centimètre près, loin du couchage.',
      'Une bonne part des quartiers Saint-Louis et Notre-Dame se trouve en **secteur sauvegardé** (Wikipédia). Boucher un trou derrière un meuble n’est pas concerné. Reprendre une façade, changer un soupirail ou une porte sur rue peut, en revanche, demander une autorisation : interrogez le service d’urbanisme avant les travaux. De notre côté, nous privilégions les fermetures intérieures, réversibles et discrètes.',
      'Et la verdure ? Plus de la moitié du territoire est couverte d’espaces verts ou boisés selon Wikipédia. L’argument sert à tout expliquer, un peu vite. Une souris de maison vit de ce que nous laissons, et un appartement loin de tout bois peut en héberger. À l’inverse, une maison de lisière peut voir passer un mulot. La ville n’a d’ailleurs aucun grand cours d’eau, et le ru de **Marivel** coule aujourd’hui dans un égout couvert : votre souris n’est pas venue de la rivière.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Versailles (78000) : de la porte cochère à la dernière plinthe',
    etapes: [
      { t: 'Le croquis et la photo', x: 'Appelez le **07 68 07 72 19** ou passez par WhatsApp. Une image des traces, l’étage, l’année approximative de l’immeuble, la présence d’un commerce en bas : cela suffit pour cadrer le devis, gratuit. Le traitement d’un appartement commence **dès 120 € TTC** ; hôtel, maison ou immeuble entier se chiffrent à part ([nos tarifs](/tarifs/deratisation)).' },
      { t: 'La visite, sans outil lourd', x: 'Une lampe, un miroir et du temps : mieux vaut éclairer dix bons endroits que retourner tout l’appartement. Office, cheminée, coffrage de baignoire, gaine, puis palier et cour si le syndic a donné son accord. Nous ne démontons rien sans vous demander.' },
      { t: 'La capture', x: 'Des plaques engluées sont plaquées contre le mur, sur le trajet même, et des pièges mécaniques complètent par paires, espacés de 3 mètres au plus. Un foyer installé en partie commune peut justifier un poste d’appâtage fermé à clé. Le raticide vous gêne ? Il existe une [solution qui s’en passe](/services/deratisation-ecologique).' },
      { t: 'La fermeture soignée', x: 'Quand les prises s’arrêtent, nous garnissons les jours : cuivre tassé puis mastic sous une plinthe, mortier autour d’un tuyau, grille fine derrière une ventilation. Un contrôle clôt le traitement, avec un second passage si besoin, une attestation et **un an de garantie**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Versailles (78000) : cinq cas types et leur solution',
    cas: [
      { t: 'Situation type n° 1 : le deux-pièces sur cour', x: 'Bruits sous le parquet, crottes au pied de l’évier, restaurant au rez-de-chaussée. Le logement reçoit des plaques le long du mur commun ; le restaurateur et le syndic sont prévenus le même jour. Sans leur concours, le traitement protégera votre cuisine mais laissera le foyer en place.' },
      { t: 'Situation type n° 2 : le pied-à-terre du week-end', x: 'On ouvre le vendredi soir, on trouve des miettes de carton et un coussin éventré. Personne n’a vu la souris. Des pièges connectés gardent un œil sur les lieux entre deux séjours, puis les accès sont fermés. À chaque départ : placards vidés, poubelle sortie, porte de cuisine tirée.' },
      { t: 'Situation type n° 3 : la chambre d’hôtel', x: 'Un client signale une ombre près du minibar. La chambre est isolée, ainsi que ses deux voisines et celle du dessous. Nous travaillons à l’heure où les couloirs sont vides, en véhicule banalisé si vous le demandez, et l’attestation rejoint votre dossier d’hygiène.' },
      { t: 'Situation type n° 4 : la maison de meulière', x: 'La souris circule entre la cave à provisions et la cuisine en suivant l’ancien conduit de charbon. Piégeage aux deux bouts du conduit, obturation par un grillage scellé, puis nouvelle visite des soupiraux. Le jardin, lui, n’a pas besoin d’appât : mieux vaut éloigner la réserve de bois.' },
      { t: 'Situation type n° 5 : l’étage de bureaux', x: 'Des emballages percés dans la salle de pause, rien ailleurs. Nous équipons la kitchenette, le local de reprographie et les trappes du faux plancher, un soir de semaine ou le samedi. Une consigne simple à toute l’équipe complète le traitement : plus aucun en-cas dans les tiroirs.' },
    ],
  },
  quiPaie: {
    titre: 'Souris à Versailles : bailleur, copropriétaire ou commerçant, comment se partage la dépense ?',
    paras: [
      'Un ménage versaillais sur deux est locataire, **50,8 %** précisément, dont **17,0 %** en HLM (Insee, 2023). L’article 6 de la loi du 6 juillet 1989 prévoit la remise d’un logement décent, exempt d’espèces nuisibles et de parasites. Prévenez donc le propriétaire ou l’agence par un message daté, photos jointes, en décrivant ce que vous avez vu plutôt que ce que vous supposez.',
      'Les **42,8 %** de propriétaires occupants commandent le traitement de leur lot. L’escalier, la cour et la cave dépendent de la copropriété ; la dératisation des parties communes entre dans la liste des charges récupérables auprès des locataires (service-public.fr). Dans un petit immeuble géré entre copropriétaires, désignez une personne qui réunira les clés et les dates, cela évite de multiplier les visites.',
      'Le cas le plus délicat est celui de la boutique et des logements qui la surplombent. Chacun soupçonne l’autre. Une inspection des deux côtés apporte des éléments concrets : sens des crottes, ancienneté, passages ouverts. Si le désaccord persiste, l’**ADIL** informe les particuliers et un conciliateur de justice peut être saisi. Notre article [qui paie en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie) donne d’autres exemples.',
    ],
  },
  faq: [
    { q: 'Combien prévoir pour un traitement contre les souris dans un appartement versaillais ?', a: '**À partir de 120 € TTC**. Le nombre de pièces, les accès à fermer et la présence d’un foyer en partie commune font varier le devis, toujours gratuit et communiqué avant l’intervention. Les maisons, hôtels et immeubles font l’objet d’une étude séparée : voir [les prix de la dératisation](/tarifs/deratisation).' },
    { q: 'Allez-vous abîmer mon parquet ancien ou mes boiseries ?', a: 'Non, le piégeage se fait en surface, le long des murs. Pour fermer un jour, nous choisissons une garniture qui se retire, comme du treillis de cuivre calé sous la plinthe. Si une lame devait être soulevée, vous en seriez averti et vous pourriez confier ce geste à votre menuisier.' },
    { q: 'J’habite au-dessus d’un commerce de bouche près des halles : que puis-je demander ?', a: 'Vous pouvez faire traiter votre logement et signaler les traces au syndic, qui se tournera vers l’exploitant. Celui-ci est tenu par le règlement (CE) 852/2004 de prévoir des procédures contre les nuisibles. Restez factuel : une date, une photo, un emplacement. Rien ne prouve d’avance que la boutique est en cause.' },
    { q: 'Une cheminée condamnée peut-elle servir de passage à une souris ?', a: 'Oui, si la plaque de fermeture laisse un vide ou si le conduit communique avec celui d’un autre étage. Éclairez l’intérieur et cherchez des crottes sur la sole. Une grille fine ou une plaque bien jointoyée règle la question ; gardez seulement une ventilation si votre fumiste l’a prévue.' },
    { q: 'Mon studio est sous les combles, d’où la souris peut-elle venir ?', a: 'De la toiture, d’une gaine ou du grenier mitoyen. Regardez la trappe, le coffrage de la ventilation et le bas des rampants, où l’isolant est accessible. Une chambre sous le toit se traite vite en surface, mais il faut obtenir l’accès aux combles pour éviter un retour.' },
    { q: 'Je viens à Versailles un mois sur deux : comment surveiller un logement vide ?', a: 'Un piège connecté prévient lorsqu’il se déclenche, ce qui évite de découvrir la prise à votre retour. Coupez l’alimentation possible : ni sucre, ni café, ni savon laissés à l’air. Confiez une clé à un voisin et demandez-lui un simple coup d’œil sous l’évier de temps en temps.' },
    { q: 'Je loue une chambre à des visiteurs du château : que faire si l’un d’eux voit une souris ?', a: 'Remerciez-le, proposez un autre couchage si vous le pouvez et suspendez les arrivées le temps du contrôle. Le calendrier se décale plus facilement qu’un mauvais commentaire ne s’efface. Notre récit sur [une souris dans une location de courte durée](/blog/souris-airbnb-saint-maur-des-fosses) détaille les bons réflexes.' },
    { q: 'Les arbres des avenues et les parcs attirent-ils les souris dans les immeubles ?', a: 'Indirectement au mieux. Une souris domestique suit la nourriture et la chaleur, pas les platanes. Les miettes d’un banc, un sac oublié au pied d’un immeuble ou une porte de cour calée ouverte comptent bien davantage. Fermez cette porte, c’est le geste le moins cher de toute cette page.' },
    { q: 'À Porchefontaine, j’ai vu un petit rongeur brun aux grands yeux : souris ou mulot ?', a: 'Un pelage roussâtre, un ventre très clair et de grands yeux orientent vers le mulot, qui vit dehors et n’entre que par occasion. Envoyez une image avant d’acheter quoi que ce soit. Le traitement d’une maison visitée par un mulot tient surtout à la fermeture des soupiraux et du garage.' },
    { q: 'Le syndic doit-il faire traiter la cour et l’escalier ?', a: 'Les parties communes sont de son ressort. Écrivez-lui en demandant une inspection de la cage, du local des bacs et des caves, et proposez à deux ou trois voisins de cosigner. Le jour de la visite, il faut une clé de chaque local : une porte restée close, et le traitement reste incomplet.' },
    { q: 'Pouvez-vous passer sans que tout l’immeuble le sache ?', a: 'Oui, un véhicule sans inscription est possible, il suffit de le préciser au téléphone. Nous évitons aussi d’étaler le matériel sur le palier. Une remarque tout de même : si vos voisins ont le même problème, un mot dans l’escalier fera gagner du temps à chacun.' },
    { q: 'Comment retrouver le trou quand on n’entend du bruit que la nuit ?', a: 'Saupoudrez un voile de talc de quelques centimètres le long de la plinthe avant de vous coucher, loin des aliments et des animaux. Au matin, les empreintes montrent le sens de circulation. Photographiez-les, nettoyez à l’humide, et gardez l’image pour le technicien.' },
    { q: 'Une souris peut-elle passer d’un appartement à l’autre par la plinthe ?', a: 'Oui, si le vide derrière la plinthe traverse la cloison. L’hypothèse se vérifie sans rien casser : une lampe rasante permet de voir si la poussière a été dérangée. L’article sur [les souris dans les cloisons](/blog/souris-dans-les-murs-cloisons) explique comment suivre ce trajet.' },
    { q: 'Combien de petits une souris peut-elle avoir en un an ?', a: 'L’université de Californie retient cinq à dix portées annuelles, de cinq ou six petits chacune. La gestation ne dure que trois semaines. Un logement fermé tout l’hiver peut donc réserver une surprise au printemps, d’où l’utilité d’un contrôle avant et après une longue absence.' },
    { q: 'Que faire si une souris se montre pendant un dîner ?', a: 'Restez assis, elle partira plus vite que vos invités. Notez simplement où elle s’est glissée. Une fois seuls, rangez les restes, passez une éponge humide et posez un piège contre ce mur. Si vous recevez encore le lendemain, appelez : nous sommes joignables soirs et week-ends.' },
    { q: 'Faut-il jeter la vaisselle et les denrées rangées dans le placard visité ?', a: 'La vaisselle se lave à l’eau chaude et au détergent. Les paquets entamés, rongés ou tachés partent à la poubelle ; bocaux et conserves se nettoient par l’extérieur. Pour l’étagère : une part de Javel pour neuf d’eau, cinq minutes d’attente, papier jetable et gants, dans une pièce aérée au préalable une demi-heure, selon les CDC américains.' },
    { q: 'La souris transmet-elle vraiment des maladies ?', a: 'Elle peut. Santé publique France la compte parmi les rongeurs réservoirs de la leptospirose, et l’université de Californie cite salmonellose et chorioméningite lymphocytaire. Cela justifie des gants et un nettoyage humide, pas la panique. Après une morsure ou en cas de fièvre, votre médecin est le bon interlocuteur.' },
    { q: 'Quand saura-t-on que l’élimination est terminée ?', a: 'Quand les pièges restent vides et qu’aucune crotte neuve n’apparaît sur une surface nettoyée. Dans un studio, la réponse peut venir en quelques nuits. Dans un îlot où plusieurs locaux communiquent, il faut plus de contrôles. Nous préférons vous l’expliquer sur place que d’annoncer une date au hasard.' },
    { q: 'Traitez-vous aussi les souris à Viroflay, au Chesnay ou à Ville-d’Avray ?', a: 'Oui. Le Chesnay-Rocquencourt, Viroflay, Vélizy-Villacoublay, Jouy-en-Josas, Buc, Guyancourt, Saint-Cyr-l’École et Bailly touchent Versailles : consultez [les souris dans les Yvelines](/souris/yvelines). Vaucresson, Marnes-la-Coquette et Ville-d’Avray sont de l’autre côté de la limite, sur la page [Hauts-de-Seine](/souris/hauts-de-seine).' },
    { q: 'Je loue ou je vends mon appartement après le traitement : que faire des documents ?', a: 'Remettez l’attestation et le devis au nouvel occupant, avec l’emplacement des trous refermés. La garantie dure **un an** sur les pièces traitées ; prévenez-nous du changement, nous vous dirons comment elle s’applique. En cas de nouvelles traces, ces documents nous diront d’où repartir.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_VER, WIKI_VILLE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Souris à Versailles (78000) : ce qu’un habitant pressé doit retenir',
      points: [
        '**Budget** : dès 120 € TTC en appartement, et un devis gratuit dans tous les autres cas.',
        '**Première piste** : la jonction entre votre logement et le reste de l’îlot, cour, commerce ou gaine.',
        '**Indice à chercher** : des grains sombres de 3 à 6 mm au pied des murs.',
        '**Erreur classique** : boucher le trou de la plinthe avant d’avoir capturé la souris.',
        '**Murs anciens** : fermetures réversibles à l’intérieur, avis de l’urbanisme pour la façade.',
        '**Logement peu occupé** : placards vides et piège connecté avant chaque départ.',
        '**Après le traitement** : une attestation et douze mois de garantie.',
      ],
    },
    barometre: 'Les données de logement et d’hôtellerie viennent de l’Insee, la description des quartiers de Wikipédia, la biologie de la souris des universités de Californie et du Nebraska. Elles ne mesurent pas le nombre de rongeurs à Versailles, qu’aucune de ces sources ne donne. Notre méthode complète figure sur la page [traitement des souris](/services/souris).',
    interventionNote: 'Pour voir à quoi ressemble une capture réelle, lisez [ce chantier parisien raconté en images](/blog/souris-plaque-engluee-paris-11). Vous louez un gîte ou une chambre ? [Cet autre cas](/blog/souris-piege-glu-gite-location) est plus proche du vôtre.',
    methodes: {
      titre: 'Contre les souris à Versailles, choisir un dispositif qui s’efface devant le décor',
      intro: 'Un piège efficace n’a pas besoin d’être visible. Dans un salon, une boutique ou un couloir d’hôtel, nous cherchons l’emplacement utile et discret à la fois. Cinq outils, cinq usages.',
      items: [
        { t: 'La plaque engluée, sous le socle', x: 'Fine, silencieuse, elle se loge derrière une plinthe de cuisine ou sous un buffet. On la réserve aux endroits secs, hors de portée des enfants et du chat.' },
        { t: 'Le piège mécanique, dans l’office ou la cave', x: 'Posé par deux, déclencheur côté mur. Il convient à la cave à vin comme au cellier, où une plaque prendrait la poussière.' },
        { t: 'Le piège connecté, pour les volets clos', x: 'Il envoie une alerte en cas de prise. Utile dans une résidence secondaire, un logement en travaux ou une salle fermée au public.' },
        { t: 'Le poste verrouillé, au sous-sol', x: 'Il contient un biocide réservé aux professionnels. Nous l’installons surtout en partie commune, lorsque plusieurs lots sont touchés, et nous en donnons l’emplacement au syndic.' },
        { t: 'L’Ekomille, côté cour ou jardin', x: 'Ce piège capture plusieurs rongeurs à la suite et fonctionne [sans raticide](/services/deratisation-ecologique). Il demande un peu de place et un sol stable.' },
      ],
    },
    pourquoi: {
      titre: 'Faire appel à notre société de dératisation à Versailles : six bonnes raisons',
      items: [
        { t: 'Nous regardons au-delà de votre porte', x: 'Cour, palier, commerce : la visite suit la souris, pas les limites du bail.' },
        { t: 'Nous respectons l’ancien', x: 'Aucune lame arrachée, aucun lambris percé sans votre accord.' },
        { t: 'Nous parlons aux bons interlocuteurs', x: 'Attestation utilisable auprès du bailleur, du syndic ou lors d’un contrôle d’hygiène.' },
        { t: 'Nous connaissons nos produits', x: 'Le Certibiocide est exigé pour les biocides professionnels, tous nos dératiseurs l’ont.' },
        { t: 'Nous savons rester invisibles', x: 'Voiture banalisée et horaires calmes, utiles pour un hôtel comme pour un cabinet.' },
        { t: 'Nous annonçons le coût avant de venir', x: 'Vos photos servent de base au devis, sans frais ni obligation.' },
      ],
    },
    attente: {
      titre: 'Souris aperçue à Versailles : tenir jusqu’au rendez-vous sans brouiller la piste',
      faire: [
        'Tirer la **porte de la cuisine** et rouler un linge au pied.',
        'Mettre **biscuits, céréales et croquettes** en bocal ou en boîte de fer.',
        'Demander aux **voisins de palier** s’ils ont remarqué quelque chose.',
        'Dégager le **dessous de l’évier** pour que l’on puisse éclairer le fond.',
        'Réunir les **clés** de la cave et du local technique.',
      ],
      eviter: [
        'Arracher une **plinthe** pour voir derrière.',
        'Laisser le **chat** seul face à une plaque engluée.',
        'Allumer un feu dans une **cheminée** où vous avez entendu gratter.',
        'Vaporiser un **insecticide**, sans effet sur un rongeur.',
        'Vider à sec le **sac de l’aspirateur** après avoir ramassé des crottes.',
      ],
      note: 'Un piège du commerce peut aider en attendant, à condition d’être perpendiculaire au mur et hors d’atteinte des enfants : [où le placer exactement](/blog/ou-poser-piege-a-souris).',
    },
    tarifsIntro: 'À Versailles, un appartement est traité dès 120 € TTC. Un hôtel, un immeuble ou une maison avec dépendances demande un devis, gratuit, car le nombre d’accès compte plus que la surface.',
    garantie: {
      titre: 'Versailles : une garantie d’un an, même quand l’immeuble continue de bouger',
      paras: [
        'Dans un îlot ancien, un voisin refait sa salle de bains, un plombier ouvre une gaine, une boutique change de main. Le passage fermé en mars peut avoir un nouveau concurrent en octobre. Pendant douze mois, vous nous signalez les traces et nous revenons sur les pièces traitées pour trouver ce qui a changé.',
        'Aidez-nous en conservant deux choses : l’attestation, et une photo de chaque trou refermé. La garantie porte sur les locaux qui figurent au devis. Si la souris vient d’une partie commune restée à l’écart du traitement, nous vous le disons clairement, éléments à l’appui, pour que la copropriété puisse décider.',
      ],
    },
    pros: {
      titre: 'Hôtels, tables et boutiques de Versailles : une souris ne doit pas croiser le visiteur',
      intro: 'La ville compte **17 hôtels** et **872 chambres** selon l’Insee, sans oublier les restaurants et les commerces qui vivent du passage. Dans ces métiers, l’**urgence** se joue au premier signalement : plus il est rapide, plus le traitement reste limité.',
      items: [
        { t: 'Hôtellerie', x: 'Une chambre signalée, ce sont aussi ses voisines et la réserve du petit déjeuner. Nous convenons d’un horaire entre départs et arrivées, et le personnel d’étage sait quoi regarder.' },
        { t: 'Restaurants et salons de thé', x: 'Réserve sèche, dessous de plonge, porte de livraison. L’attestation complète les procédures demandées par le règlement (CE) 852/2004.' },
        { t: 'Commerces et étals', x: 'Une réserve en sous-sol se traite rideau baissé. Rien au sol, cartons pliés le soir, et un contrôle du bas de rideau, dont l’usure laisse vite un jour.' },
        { t: 'Bureaux, foyers et Ehpad', x: 'Dispositifs fermés dans les lieux de vie, passages prévus avec la direction, information claire donnée aux équipes de ménage.' },
      ],
    },
    prevention: {
      titre: 'Éviter le retour des souris à Versailles : cinq habitudes pour un logement ancien ou peu occupé',
      items: [
        { t: 'Refermer la cour', x: 'Une porte cochère calée pour une livraison doit être libérée aussitôt. Vérifiez aussi le balai au bas du vantail.' },
        { t: 'Garnir les jours du parquet', x: 'Ficelle de chanvre pour le confort, treillis de cuivre là où la souris passait. La paille de fer rouille et tache le chêne.' },
        { t: 'Ranger pour une absence', x: 'Avant de partir plusieurs semaines : frigo vidé, porte entrouverte, aucune boîte entamée, poubelle descendue.' },
        { t: 'Surveiller les travaux', x: 'Demandez à chaque artisan de reboucher ce qu’il a percé, et vérifiez derrière lui avant que le meuble ne soit remis.' },
        { t: 'Regarder deux fois par an', x: 'Un tour de lampe sous l’évier, derrière le four et au fond de l’âtre, au printemps puis à la Toussaint.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Versailles (78000) : quand la soirée ou la réservation est en jeu',
      paras: [
        'Une souris sous le lit d’un enfant, un client qui attend sa chambre, une cuisine qui ouvre dans quelques heures, une gaine électrique mordue : voilà une vraie **urgence**. L’université de Californie rappelle que des fils rongés peuvent provoquer un incendie. S’il y a une odeur de brûlé, coupez le courant et faites venir un électricien.',
        'Pour une urgence liée au rongeur, composez le **07 68 07 72 19**, du lundi au dimanche. L’exterminateur vous demandera le code du porche, l’étage, la place de stationnement et la présence d’animaux. Ces quatre réponses font gagner de précieuses minutes dans les rues du centre, et le traitement peut commencer dès l’arrivée.',
      ],
    },
    mairieNote: 'Un local abandonné ou un immeuble mal entretenu de Versailles semble attirer les rongeurs ? Prévenez d’abord son propriétaire ou son syndic par écrit. Si rien ne bouge, adressez-vous à la mairie, compétente pour la salubrité publique, avec vos photos et vos dates. Elle ne remplace pas une entreprise pour traiter un logement privé.',
  },
}
export default fiche
