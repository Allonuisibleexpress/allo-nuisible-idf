import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Mantes-la-Jolie, refonte du 23/12/2026. Angle : ville d’appartements et de locataires, « qui a la clé ? » (cour, cave, gaine,
// portail, réserve), logement vide, voisins de palier.
// Faits : infos.py (Insee 78361), Insee RP 2023 (types, statut, vacance, périodes, emménagement), dossier
// derat-blocs/dossiers/mantes-la-jolie.txt (Wikipédia : quatre secteurs, reconstruction après 1944, bas-quartiers, Gassicourt, Val Fourré,
// Hautes Garennes, îles et lacs, limitrophes).
// Écartés : passages sur la sécurité, les difficultés sociales et les démolitions du Val Fourré, calendrier de l’écoquartier, hôpital,
// Domaine des Bords de Seine (état ancien), marché public de dératisation (rats, réseaux).
// Limitrophes sans page souris (Rosny-sur-Seine, Buchelay, Mantes-la-Ville, Limay, Guernes, Follainville-Dennemont) : renvoi aux Yvelines.
const GEO = geo('78361', 'Mantes-la-Jolie')
const WIKI_VILLE = wiki('Mantes-la-Jolie', 'quatre secteurs, reconstruction du centre après 1944, Gassicourt, Val Fourré, Hautes Garennes, Seine, îles et lacs, communes limitrophes')
const INSEE_MAN = { label: 'Insee, dossier complet, Mantes-la-Jolie (78361) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78361' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Vous avez la clé de votre appartement. Mais celle de la gaine, de la cave, du local à poubelles ? À Mantes-la-Jolie, plus de quatre logements sur cinq sont en immeuble, et une souris profite justement des portes que l’on n’ouvre jamais. Nous traitons votre logement, et nous vous aidons à faire ouvrir le reste.',
  societe: {
    titre: 'Société de dératisation à Mantes-la-Jolie (78200) : traiter chez vous et derrière les portes closes',
    paras: [
      'La ville compte **43 526 habitants** pour **9,43 km²** (Insee). Serrée entre la Seine au nord et les voies ferrées au sud, elle a grandi d’est en ouest, du centre historique au Val Fourré (Wikipédia). Son parc de logements a une particularité : **81,2 %** d’appartements en 2023, et **67,5 %** de ménages locataires. Une souris y rencontre donc plusieurs responsables, l’occupant, le bailleur, le syndic, qui ne se parlent pas toujours.',
      'L’animal profite de ce flou. Dans un immeuble, il peut manger dans une cuisine, dormir dans une gaine et circuler par un sous-sol, trois lieux qui dépendent de trois personnes. Notre **société de dératisation** commence par les situer : où sont les traces, quelle porte sépare la pièce touchée du passage, qui peut l’ouvrir. Un traitement limité à l’évier du troisième étage soulage, il ne règle pas une colonne entière.',
      'Tous nos techniciens ont le **Certibiocide**. Mantes se trouve à une petite soixantaine de kilomètres de notre base de Saint-Maurice : nous fixons le rendez-vous avec vous, en semaine, le soir ou le week-end, en vous disant franchement quand nous pouvons venir. Pour un rongeur de cave plus gros, voyez [dératisation à Mantes-la-Jolie](/deratisation/mantes-la-jolie) ; pour des insectes de cuisine, [cafards à Mantes-la-Jolie](/cafards/mantes-la-jolie).',
    ],
  },
  chiffres: [
    { valeur: '14 884', texte: 'appartements à Mantes-la-Jolie, contre 3 068 maisons (Insee, 2023). Ces nombres décrivent le parc de logements ; ils disent pourquoi nos questions portent d’abord sur l’étage et les gaines.', source: INSEE_MAN },
    { valeur: '1 157', texte: 'logements vacants (Insee, 2023). Un appartement vide n’a pas forcément de souris, mais personne n’y verrait les premières traces : le palier voisin gagne à le signaler.', source: INSEE_MAN },
    { valeur: '18 à 21 jours', texte: 'de gestation chez la souris domestique (université de Californie). Un courrier resté trois semaines sans réponse, c’est le temps d’une portée.', source: UC_IPM_SOURIS },
    { valeur: '6 mm', texte: 'suffisent pour passer : toute ouverture de cette largeur ou plus est à fermer, y compris autour d’un tuyau que l’on croyait bien serré (université du Nebraska).', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Souris à Mantes-la-Jolie : quelle porte faire ouvrir, de la collégiale au Val Fourré ?',
    intro: 'Wikipédia distingue quatre secteurs : le centre-ville, dense et commerçant, **Gassicourt** et ses pavillons, le **Val Fourré** et ses immeubles, les **Hautes Garennes** au bord du fleuve. Nous y ajoutons la gare. À chaque fois, la même question : de quelle clé avons-nous besoin pour suivre la souris jusqu’au bout ?',
    zones: [
      {
        nom: 'Le centre ancien : la clé de la cour',
        texte: 'Mantes fut une place forte et une ville d’échanges au Moyen Âge (Wikipédia). Il en reste des portails de pierre et des maisons anciennes. Quand l’une d’elles ouvre sur une cour, cette cour est un carrefour : porte de remise, soupirail, descente d’eaux pluviales, arrière-boutique. Nous demandons à y entrer, même lorsque la souris a été vue à l’étage. Le tour se fait au ras du sol, seuil après seuil, avant de monter dans le logement.',
        photo: photoVille('mantes-la-jolie', 'maisons-anciennes.jpg', 'Petite place bordée de maisons enduites à volets gris-vert et d’une grange à portail rouge, à Mantes-la-Jolie', 'Une petite place de la **rue Baudin**, ses volets et son portail rouge : sous une grande porte de bois, un simple jour au sol peut suffire à une souris.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mantes-la-Jolie_(78)_Rue_Baudin_494.jpg'),
      },
      {
        nom: 'Le centre reconstruit, près de la Seine : la clé de la cave',
        texte: 'Les bombardements de **1944** ont gravement endommagé une grande partie du centre historique, reconstruit ensuite selon un nouveau plan. Au début des années 1960, les « **bas-quartiers** » du bord de Seine ont laissé place à des barres et à des plots (Wikipédia). Dans un immeuble de cette période, nous voulons voir le sous-sol : caves individuelles, passage des canalisations, bas de la cage d’escalier. Si la vôtre est fermée depuis des années, retrouvez la clé avant notre visite, un vieux canapé peut cacher un nid.',
        photo: photoVille('mantes-la-jolie', 'quai-cordeliers.jpg', 'Le quai des Cordeliers à Mantes, bordé d’arbres au-dessus de la Seine', 'Le **quai des Cordeliers** et ses arbres au-dessus du fleuve : pour un immeuble proche de l’eau, l’inspection part du niveau le plus bas auquel on nous donne accès.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Quai_des_Cordeliers_%C3%A0_Mantes.jpg'),
      },
      {
        nom: 'Gassicourt : la clé du portail et celle du garage',
        texte: 'Ancien village rattaché à Mantes en **1930**, développé autour de l’église **Sainte-Anne**, Gassicourt est aujourd’hui un quartier de maisons bourgeoises et de pavillons, où quelques petits immeubles remplacent un bâti moins dense (Wikipédia). Dans un pavillon occupé par son propriétaire, une seule personne détient toutes les clés, et le traitement s’en trouve simplifié. Garage, remise, cave, combles : nous ouvrons tout dans la même visite, puis nous refermons les accès sans attendre l’accord d’une assemblée.',
        photo: photoVille('mantes-la-jolie', 'gassicourt.jpg', 'L’église Sainte-Anne de Gassicourt', 'L’église **Sainte-Anne de Gassicourt**, au cœur de l’ancien village : dans les pavillons du quartier, la porte de garage est le premier seuil que nous mesurons.', 'Spedona', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Mantes-la-Jolie_-_%C3%89glise_Sainte-Anne_de_Gassicourt01.jpg'),
      },
      {
        nom: 'Le Val Fourré : la clé de la gaine technique',
        texte: 'Bâti à partir des **années 1960** sur les terrains d’un ancien aéroclub, le **Val Fourré** est découpé en secteurs aux noms évocateurs, Peintres, Médecins, Aviateurs, Musiciens (Wikipédia). Pour un appartement en étage, la gaine est la première porte à demander : si les percements autour des colonnes sont mal fermés, un logement communique avec les autres. Nous traitons la cuisine et la salle d’eau, puis l’occupant transmet notre attestation au bailleur en demandant un contrôle de la colonne.',
        photo: photoVille('mantes-la-jolie', 'val-fourre.jpg', 'Des immeubles du quartier du Val Fourré à Mantes-la-Jolie', 'Des immeubles du **Val Fourré** : à cette échelle, un locataire seul peut protéger son logement, mais il faut le bailleur pour contrôler ce qui est commun.', 'Spedona', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Mantes-la-Jolie_Val_Fourre01.jpg'),
      },
      {
        nom: 'La gare et ses abords : la clé de la réserve',
        texte: 'Autour d’une **gare**, il y a des commerces, des logements au-dessus et des baux qui se succèdent. Dans une boutique alimentaire, la clé utile est celle de la réserve, du local à cartons et de la porte arrière. Au-dessus, c’est celle du studio que l’on vient de quitter. Un commerçant et son voisin du premier ont intérêt à se parler : le tuyau qui descend de l’un traverse parfois le plafond de l’autre. Nous pouvons voir les deux locaux lors du même passage si chacun est d’accord.',
        photo: photoVille('mantes-la-jolie', 'gare.jpg', 'Le bâtiment voyageurs de la gare de Mantes-la-Jolie', 'La **gare de Mantes-la-Jolie** : un carton rapporté d’un voyage ou d’un déménagement se vide à l’extérieur, puis se jette. C’est un nid tout prêt.', 'Tomtom24', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_sncf_mantes_la_jolie.JPG'),
      },
    ],
  },
  especes: {
    titre: 'Souris dans un appartement de Mantes-la-Jolie : les preuves à montrer au bailleur',
    intro: 'Un signalement avance plus vite quand il s’appuie sur des images. Voici quatre preuves faciles à réunir, avec ce qu’elles disent de l’animal. Prenez les photos avant de nettoyer, en gardant la date affichée par le téléphone.',
    items: [
      {
        nom: 'La photo de la souris, si elle se laisse prendre',
        texte: 'Elle est petite, **13 à 18 cm** du nez au bout de la queue, dont **7,5 à 10 cm** de queue (université de Californie), pour un poids de **11 à 30 g** (Wikipédia). Même floue, l’image compte, surtout avec un repère à côté : plinthe, prise, pied de chaise. Un corps long comme une main ouverte et une queue épaisse évoquent un rat, et la démarche change. Le comparatif est ici : [rat ou souris, comment trancher](/blog/rat-ou-souris-comment-reconnaitre).',
        photo: { ...PH_SOURIS, legende: 'Une **souris domestique** prise de haut : cadrez large, avec un objet connu dans l’image, pour que le bailleur juge de la taille.' },
      },
      {
        nom: 'Les crottes, avec une pièce de monnaie',
        texte: 'Posez une pièce près des grains sombres et photographiez. Entre **3 et 6 mm**, il s’agit bien d’une souris, et un seul animal en produit **50 à 75** par jour (université du Nebraska). Notez l’endroit : sous l’évier, derrière les toilettes, au pied de la gaine. Ne touchez à rien sans gants, car la souris est un réservoir possible de la **leptospirose** (Santé publique France). En cas d’hésitation : [reconnaître les crottes de rongeurs](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** et des pièces de 10 et 20 centimes : voilà exactement le type de cliché à joindre à un courrier.' },
      },
      {
        nom: 'Le placard vidé, vu du dessus',
        texte: 'Sortez les produits, éclairez le fond, photographiez chaque angle. Un trou derrière le siphon, un sachet déchiré, une **odeur musquée** : ces détails prouvent que la souris passe par le meuble. Son nid, fait de **papier, de tissu ou d’isolant** effilochés, peut se trouver dans le bas de l’armoire à linge aussi bien que dans la gaine. Jetez tout aliment entamé. Pour les premiers gestes : [souris dans la cuisine](/blog/souris-dans-la-cuisine-que-faire).',
        photo: { ...PH_PLACARD, legende: 'Un **placard touché**, crottes au pied de la cloison : cette vue montre le problème et suggère d’où il vient.' },
      },
      {
        nom: 'Le trou, mesuré au crayon',
        texte: 'Glissez un crayon dans l’ouverture et prenez la photo : on comprend tout de suite qu’une souris peut y passer. Autour des tuyaux, la rosace décorative cache le vide sans le fermer. Il faut du **mortier**, du **treillis de cuivre**, de la **fibre d’inox** ou un **grillage** à mailles de 6 mm (université du Nebraska). La paille de fer finit par rouiller, et la mousse se laisse ronger. Voyez aussi [les entrées à contrôler](/blog/souris-par-ou-entrent-elles).',
        photo: { ...PH_FENTE, legende: 'Une **souris dans une fente de mur** : en rez-de-chaussée, photographiez aussi la façade, côté rue et côté cour.' },
      },
    ],
  },
  local: {
    titre: 'Mantes-la-Jolie et les souris : immeubles, logements vides, déménagements et bords de Seine',
    paras: [
      'La période de construction éclaire une partie du sujet. **33,7 %** des résidences principales datent de 1946 à 1970 et **27,9 %** des deux décennies suivantes (Insee, 2023). Des réseaux ont pu être remplacés depuis, avec de nouveaux trous à chaque campagne. Dans un immeuble de cet âge, nous cherchons les percements élargis, les anciens passages abandonnés et les trappes qui ne ferment plus. Rien ne dit qu’une souris les utilise ; il suffit qu’elle le puisse.',
      'Les changements d’occupants comptent aussi : **11 %** des ménages ont emménagé depuis moins de deux ans (Insee, 2023). Un logement qui se libère montre enfin ses murs, sans meubles ni électroménager. C’est le moment de fermer les trous autour de l’évier et du chauffe-eau. Le nouvel arrivant, lui, devrait photographier le dessous des meubles bas le jour de l’état des lieux : s’il découvre des traces, il pourra les dater.',
      'Côté fleuve, la commune touche la Seine, une partie de l’île aux Dames, l’île l’Aumône et deux lacs, celui des Pêcheurs et celui de Gassicourt (Wikipédia). Ce décor convient au rat plus qu’à la souris, qui n’a **pas besoin de boire** : sa nourriture lui suffit (université de Californie). Si vous habitez près des berges et que vous trouvez de gros trous dans la terre, ne perdez pas de temps avec de petits pièges à souris : envoyez-nous une photo.',
      'À l’ouest, les **Hautes Garennes** sont décrites comme le dernier territoire non urbanisé de la ville, sur une ancienne zone d’extraction de sable (Wikipédia). À leur lisière, un petit rongeur trouvé dans une cave peut être un mulot de passage. La souris domestique, elle, s’attache aux bâtiments : elle vit **deux à trois ans** à l’abri, contre moins d’un an dehors (Wikipédia). Cet écart aide à comprendre pourquoi il ne faut pas compter sur un départ spontané au printemps.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Mantes-la-Jolie (78200) : quatre étapes et un trousseau de clés',
    etapes: [
      { t: 'Préparer la visite à distance', x: 'Envoyez vos photos sur WhatsApp ou téléphonez au **07 68 07 72 19**. Dites-nous l’étage, le statut (locataire, propriétaire, commerçant) et les locaux accessibles. Pour un appartement, le traitement est proposé **dès 120 € TTC**. Maison, copropriété ou commerce : devis gratuit ([voir les tarifs](/tarifs/deratisation)).' },
      { t: 'Suivre la souris de pièce en pièce', x: 'Cuisine, salle d’eau, toilettes, entrée : le technicien examine chaque arrivée de tuyau et chaque trappe. Comme l’animal s’éloigne peu de son nid, moins de **9 mètres** en général, l’emplacement des traces indique s’il loge chez vous, au-dessus, au-dessous ou dans la gaine.' },
      { t: 'Capturer sans gêner la famille', x: 'Les plaques engluées se placent contre les murs, derrière les meubles ; les pièges mécaniques ou connectés vont par deux, à **3 mètres** les uns des autres au plus. Les appâts pour professionnels, si l’on y recourt, restent dans des **postes verrouillés** et font effet en plusieurs jours.' },
      { t: 'Refermer et transmettre', x: 'Les ouvertures de votre logement sont bouchées avec un matériau que la souris ne perce pas. Un contrôle suit, et un second passage si besoin, comme le prévoit le devis. Vous repartez avec une attestation, utile auprès du bailleur, et une **garantie d’un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Mantes-la-Jolie (78200) : cinq situations types et la clé de chacune',
    cas: [
      { t: 'Une famille en étage, des traces sous l’évier', x: 'Situation type d’immeuble. Clé à obtenir : celle de la gaine palière. En attendant, nous traitons la cuisine, scellons le tour des canalisations et déplaçons les réserves d’aliments. Le bailleur reçoit de l’occupant les photos et l’attestation, avec une demande de contrôle de la colonne.' },
      { t: 'Un appartement que l’on rend à la fin du mois', x: 'Clé à garder : celle du logement vide, le temps du traitement. Sans meubles, les passages se voient et se ferment en une seule fois. Le propriétaire prépare ainsi l’entrée suivante, et le locataire sortant évite une discussion sur l’origine des crottes.' },
      { t: 'Un pavillon de Gassicourt avec remise au fond du jardin', x: 'Clé à retrouver : celle de la remise. Un sac de graines oublié y nourrit l’animal, qui rejoint ensuite le garage. Nous équipons les deux bâtiments, puis nous posons un seuil jointif et des grilles fines. Un traitement de la maison seule laisserait la réserve intacte.' },
      { t: 'Une boutique alimentaire sous des logements', x: 'Clé à prévoir : celle de la porte arrière. Le règlement (CE) 852/2004 exige des exploitants du secteur alimentaire qu’ils aient des procédures contre les nuisibles. Nous intervenons rideau baissé, fermons les passages vers le plafond et laissons une attestation à présenter en cas de contrôle.' },
      { t: 'Une cave encombrée que plus personne n’ouvre', x: 'Clé à demander : celle du voisin ou du syndic. Vieux matelas, journaux, vêtements, tout y sert de literie. Nous conseillons de vider avant de traiter, avec des gants et sans secouer les textiles. Les pièges se posent ensuite le long des murs dégagés.' },
    ],
  },
  quiPaie: {
    titre: 'Locataire, bailleur, syndic : qui paie contre les souris à Mantes-la-Jolie ?',
    paras: [
      'Dans une ville où **67,5 %** des ménages louent leur logement et où **36,6 %** de l’ensemble des ménages occupent un HLM loué vide (Insee, 2023), la question de la facture arrive vite. Le texte de référence est la loi du 6 juillet 1989, article 6 : le bailleur remet un logement **exempt de toute infestation** d’espèces nuisibles et parasites. Service-public.fr en fait un critère du logement décent, au même titre que d’autres exigences de santé et de sécurité.',
      'En pratique, commencez par un écrit daté, courrier ou message conservé, avec les photos des crottes et du trou. Demandez une intervention et proposez des créneaux d’accès. Le bailleur peut choisir son prestataire. Si la réponse tarde ou si vous n’êtes pas d’accord sur l’origine des souris, l’**ADIL** vous renseigne et le conciliateur de justice peut aider à trouver une solution. N’interrompez pas vos paiements de votre propre initiative.',
      'Les parties partagées suivent un autre chemin. Le syndic ou le bailleur commande le traitement des caves, gaines et locaux à poubelles, et cette dépense compte parmi les **charges récupérables** (Service-public.fr). Les propriétaires occupants, **30,7 %** des ménages, règlent ce qui se passe chez eux. Pour y voir clair avant d’écrire, parcourez [qui paie les nuisibles en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Je suis locataire à Mantes-la-Jolie : dois-je attendre l’accord du bailleur pour vous appeler ?', a: 'Vous pouvez nous appeler pour un avis et un devis sans son accord. Pour la prise en charge, écrivez-lui d’abord, photos à l’appui, car il peut vouloir mandater sa propre entreprise. Conservez une copie de tout. L’ADIL peut vous préciser vos droits si l’échange se bloque.' },
    { q: 'Au Val Fourré, une souris peut-elle monter jusqu’aux derniers étages ?', a: 'Oui, dans n’importe quel immeuble, si des tuyaux ou des câbles traversent les dalles avec du jeu. La hauteur ne protège donc pas à elle seule. Contrôlez le tour des canalisations dans la cuisine et les toilettes, puis demandez au bailleur de vérifier la gaine correspondante.' },
    { q: 'L’appartement d’à côté est vide : que puis-je demander ?', a: 'Vous pouvez signaler vos traces au bailleur ou au syndic et demander que le logement vacant soit visité. Restez factuel : vous constatez des souris chez vous, vous ne savez pas d’où elles viennent. De votre côté, faites fermer les percements du mur mitoyen.' },
    { q: 'J’habite une vieille maison près de la collégiale, avec une cour partagée : qui traite quoi ?', a: 'Votre logement relève de vous ou de votre bailleur ; la cour, de l’ensemble des propriétaires. L’idéal est une visite commune, avec toutes les portes ouvertes. Si ce n’est pas possible, nous traitons votre partie et fermons vos seuils, ce qui réduit déjà les entrées.' },
    { q: 'Un pavillon de Gassicourt demande-t-il plus de travail qu’un appartement ?', a: 'Il y a davantage de niveaux et d’ouvertures, mais une seule personne décide, ce qui simplifie tout. Le devis dépend du garage, de la cave, des combles et des annexes. Préparez une photo de chaque façade au ras du sol : c’est la vue la plus utile.' },
    { q: 'Près du lac de Gassicourt, est-ce plutôt des souris ou des rats ?', a: 'Au bord de l’eau, un terrier dans la terre fait penser au rat. Dans la maison, de petites crottes de 3 à 6 mm désignent la souris. Les deux peuvent exister sans lien entre eux. Si c’est un rat, suivez la page [dératisation à Mantes-la-Jolie](/deratisation/mantes-la-jolie).' },
    { q: 'La trappe de ma gaine est fermée à clé : le traitement sert-il à quelque chose ?', a: 'Oui. Nous pouvons capturer les souris qui entrent chez vous et boucher les passages côté logement. Il restera à faire contrôler la gaine par le bailleur ou le syndic. Demandez l’ouverture par écrit avant notre venue : si elle est accordée, nous regarderons les deux côtés.' },
    { q: 'Je tiens un commerce près de la gare : peut-on traiter après la fermeture ?', a: 'Oui, nous travaillons aussi le soir et le week-end, avec un créneau fixé ensemble. Rangez les denrées, dégagez les murs de la réserve et prévoyez l’accès au local à déchets. L’attestation que nous remettons se conserve avec vos documents d’hygiène.' },
    { q: 'J’emménage à Mantes et je découvre des crottes sous l’évier : que faire le premier jour ?', a: 'Photographiez avant de nettoyer et prévenez le bailleur par écrit, sans attendre. Vérifiez si l’état des lieux peut encore être complété. Laissez les cartons fermés loin de la cuisine et rangez la nourriture dans des boîtes dures jusqu’au traitement.' },
    { q: 'Combien faut-il prévoir pour un appartement mantais ?', a: 'Le traitement d’un appartement commence à **120 € TTC**. Le montant exact dépend de la surface, du nombre de pièces touchées et des trous à fermer. Le devis est gratuit et peut être adressé au bailleur s’il accepte de prendre la dépense en charge.' },
    { q: 'Mes voisins ne veulent rien savoir : puis-je me débarrasser des souris tout seul ?', a: 'Vous pouvez rendre votre logement bien moins accessible : passages bouchés, nourriture enfermée, captures sur les trajets. Si la gaine reste ouverte ailleurs, de nouvelles souris peuvent se présenter. Voilà pourquoi un signalement écrit au gestionnaire garde son utilité, même après un traitement réussi chez vous.' },
    { q: 'Les souris de mon immeuble peuvent-elles rendre mes enfants malades ?', a: 'Il existe un risque lié à l’urine et aux crottes, c’est pourquoi on nettoie humide et avec des gants. L’université de Californie cite la **salmonellose** et la **chorioméningite lymphocytaire**. Lavez jouets et plans de travail, jetez les aliments entamés et, en cas de symptôme, consultez un médecin en signalant la présence de rongeurs.' },
    { q: 'Comment nettoyer un placard avant d’y remettre la vaisselle ?', a: 'Laissez la pièce ouverte **30 minutes**. Avec des gants, imbibez les crottes d’eau de Javel diluée, une part pour neuf parts d’eau, attendez **5 minutes** et essuyez au papier jetable. Lavez ensuite la vaisselle. Les CDC américains demandent de ne jamais balayer ni aspirer des crottes sèches.' },
    { q: 'Le gardien a posé des boîtes noires au sous-sol : dois-je encore traiter chez moi ?', a: 'Si vous avez des traces à l’étage, oui. Ces postes agissent sur les rongeurs du sous-sol, pas sur ceux qui dorment derrière votre cuisine. N’ouvrez pas les boîtes et ne les déplacez pas. Dites-nous où elles se trouvent, le technicien en tiendra compte.' },
    { q: 'J’attrape une souris tous les trois jours : cela va-t-il finir par s’arrêter ?', a: 'Pas tant que le passage reste ouvert ou qu’une femelle se reproduit à proximité. Une portée compte cinq ou six petits, adultes à **5 ou 6 semaines** (université de Californie). Des prises régulières sont un signal : il faut chercher l’entrée et le nid, pas seulement réarmer le piège.' },
    { q: 'Un locataire saisonnier a vu une souris dans mon meublé : comment réagir ?', a: 'Répondez vite, proposez une solution et faites contrôler le logement avant l’arrivée suivante. Videz les placards de courtoisie, où traînent sucre et biscuits. Notre article sur [une souris dans une location de courte durée](/blog/souris-airbnb-saint-maur-des-fosses) donne la marche à suivre.' },
    { q: 'Faut-il jeter le canapé dans lequel la souris a fait son nid ?', a: 'Pas toujours. Si le nid est récent et le tissu peu souillé, un nettoyage humide peut suffire après la capture. Si la mousse est creusée et imprégnée d’urine, mieux vaut s’en séparer. Ne le descendez pas dans les parties partagées avant d’avoir vérifié qu’il est vide.' },
    { q: 'Le trajet jusqu’à Mantes-la-Jolie change-t-il quelque chose au rendez-vous ?', a: 'Il demande un peu d’organisation. Nous choisissons un créneau avec vous, du lundi au dimanche, et préparons le matériel d’après vos photos pour venir avec ce qu’il faut. En cas d’urgence, appelez au lieu d’écrire : nous vous dirons sans détour ce qui est possible.' },
    { q: 'Traitez-vous aussi les souris à Limay, Buchelay ou Rosny-sur-Seine ?', a: 'Oui, ces communes touchent Mantes-la-Jolie, comme **Mantes-la-Ville**, au sud-est, et **Follainville-Dennemont** ou **Guernes** sur l’autre rive. Elles dépendent toutes de notre page [souris dans les Yvelines](/souris/yvelines). Un appel suffit pour savoir quand nous pouvons nous y rendre.' },
    { q: 'Si je déménage pendant l’année de garantie, que devient-elle ?', a: 'La garantie d’**un an** porte sur les pièces traitées, à l’adresse indiquée sur le devis : elle ne vous suit pas dans un autre logement. Remettez l’attestation au bailleur ou à la personne qui vous succède, et signalez-nous le changement d’interlocuteur en cas de question.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_MAN, WIKI_VILLE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852],
  blocs: {
    essentiel: {
      titre: 'Souris à Mantes-la-Jolie (78200) : la marche à suivre en sept points',
      points: [
        '**Photographier** les crottes, le trou et l’emballage mordu, avant tout nettoyage.',
        '**Écrire** au bailleur ou au syndic, date et photos comprises, si vous êtes en immeuble.',
        '**Demander** l’ouverture de la gaine, de la cave et du local à poubelles.',
        '**Enfermer** la nourriture, y compris les croquettes et le pain.',
        '**Traiter** : dès 120 € TTC pour un appartement, sur devis gratuit ailleurs ([nos prix](/tarifs/deratisation)).',
        '**Boucher** chaque ouverture de 6 mm ou plus, avec un matériau dur.',
        '**Garder** l’attestation : elle accompagne la garantie d’un an.',
      ],
    },
    barometre: 'Pour cette page, nous avons retenu les chiffres de l’Insee et la description de la ville par Wikipédia. Les données sur l’animal sont celles d’organismes publics et d’universités, cités un par un plus bas. Vous cherchez la présentation générale de notre travail ? Elle est sur [la page souris](/services/souris).',
    interventionNote: 'Un immeuble, une cuisine, une capture : [notre intervention à Paris 11e](/blog/souris-plaque-engluee-paris-11) ressemble à ce que vit un locataire en étage. Si les bruits viennent de la paroi mitoyenne, lisez aussi [souris dans une cloison](/blog/souris-dans-les-murs-cloisons).',
    methodes: {
      titre: 'Quels moyens contre les souris à Mantes-la-Jolie, du studio à la cave ?',
      intro: 'Le bon traitement dépend de qui vit là et de qui passe. Dans un studio, on cherche la discrétion ; dans un sous-sol partagé, on cherche un matériel que personne ne peut ouvrir.',
      items: [
        { t: 'Studio ou petit appartement', x: 'Des plaques engluées sous les meubles bas, contre la paroi, et un piège derrière le réfrigérateur. Tout reste invisible depuis la pièce.' },
        { t: 'Logement avec de jeunes enfants', x: 'Des dispositifs placés derrière des socles vissés ou dans la gaine, et une préférence pour les pièges plutôt que pour les appâts.' },
        { t: 'Cave et local partagé', x: 'Le poste d’appâtage verrouillé convient aux lieux où l’on circule. Le technicien Certibiocide choisit le produit réservé aux professionnels et l’emplacement.' },
        { t: 'Logement vide ou résidence peu occupée', x: 'Le piège connecté signale une prise à distance, sans que quelqu’un ait à passer tous les jours.' },
        { t: 'Refus de tout raticide', x: 'Le piégeage seul ou l’[Ekomille](/services/deratisation-ecologique), qui capture plusieurs rongeurs à la suite, à installer dans un endroit fermé au public.' },
      ],
    },
    pourquoi: {
      titre: 'Souris à Mantes-la-Jolie : pourquoi passer par une société de dératisation',
      items: [
        { t: 'Un dossier qui tient debout', x: 'Devis, attestation, vos photos : trois pièces claires pour discuter avec un bailleur ou un syndic.' },
        { t: 'Un regard sur l’immeuble', x: 'Nous vous disons si la souris semble venir de chez vous ou d’ailleurs, et ce qui nous le fait penser.' },
        { t: 'Des produits maîtrisés', x: 'Le Certibiocide atteste la formation de nos techniciens aux biocides professionnels.' },
        { t: 'Un rebouchage soigné', x: 'Derrière l’évier comme au bas d’une porte, le matériau est choisi pour résister aux dents et à l’humidité.' },
        { t: 'Des horaires de locataire', x: 'Vous travaillez en journée ? Le rendez-vous peut se prendre en soirée ou le week-end.' },
        { t: 'Rien d’écrit sur la porte', x: 'Sur demande, nous venons avec un véhicule sans marquage, et les voisins n’ont pas à savoir pourquoi.' },
      ],
    },
    attente: {
      titre: 'Avant le rendez-vous à Mantes-la-Jolie : préparer les lieux, éviter les faux pas',
      faire: [
        '**Réunir les clés** : cave, gaine, local à vélos, garage.',
        '**Vider le meuble sous l’évier** pour dégager le siphon et le mur.',
        '**Sortir la poubelle** chaque soir, sac bien fermé.',
        '**Protéger** le pain et les fruits, que l’on oublie sur le plan de travail.',
        '**Avertir** le gardien ou le voisin du passage d’un technicien.',
      ],
      eviter: [
        '**Descendre** un meuble suspect dans la cave sans le contrôler.',
        '**Ouvrir** de force une gaine verrouillée.',
        '**Acheter** du poison à disperser derrière les plinthes.',
        '**Accuser** le voisin : personne ne sait encore d’où vient l’animal.',
        '**Nettoyer à sec** les endroits souillés.',
      ],
      note: 'Même une étagère n’est pas une protection, car une souris saute à environ 25 cm. Seul un contenant dur et fermé met vos aliments hors d’atteinte jusqu’au traitement.',
    },
    tarifsIntro: 'À Mantes-la-Jolie, où le parc est fait surtout d’appartements, le tarif d’entrée est de 120 € TTC. Un pavillon, une cave partagée ou un commerce fait l’objet d’un devis gratuit. Précisez si le document doit être établi au nom du bailleur, du syndic ou au vôtre.',
    garantie: {
      titre: 'Un an de garantie contre les souris à Mantes-la-Jolie, même en immeuble',
      paras: [
        'La garantie couvre les pièces traitées pendant un an. Si des souris y réapparaissent, vous nous le signalez et nous cherchons l’explication : un rebouchage à reprendre, un plombier passé entre-temps, une gaine toujours ouverte de l’autre côté du mur. Le traitement reprend chez vous à partir de ce constat.',
        'Elle ne remplace pas l’entretien de l’immeuble. Quand la source se trouve dans un local partagé, seul le gestionnaire peut l’ouvrir à un professionnel. Joignez l’attestation à votre demande : elle montre que votre logement, lui, a été traité et fermé.',
      ],
    },
    pros: {
      titre: 'Hôtels, foyers, syndics et commerces de Mantes-la-Jolie : une souris vue, dix questions',
      intro: 'Dans un lieu qui reçoit du public, chacun détient un bout de l’information : l’équipe de ménage a vu une crotte, le cuisinier un sac percé, le gardien une porte bloquée. Rassemblez ces observations avant notre visite, elles valent un premier diagnostic.',
      items: [
        { t: 'Hôtels', x: 'Chambre signalée, chambres contiguës et gaine qui les relie : nous proposons de les voir ensemble, à une heure où le couloir est calme.' },
        { t: 'Foyers et résidences', x: 'Cuisine partagée, buanderie, casiers à provisions : l’enjeu est d’équiper sans que les résidents puissent toucher au matériel.' },
        { t: 'Bailleurs et syndics', x: 'Un devis pour les logements touchés, un autre pour les caves, les gaines et le local à poubelles, afin de distinguer clairement les charges.' },
        { t: 'Commerces de bouche', x: 'La réserve et ses cartons, le dessous des vitrines, le faux plafond : trois zones à dégager avant la pose, puis une attestation pour vos contrôles d’hygiène.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les souris dans un immeuble de Mantes-la-Jolie : chacun sa part',
      items: [
        { t: 'L’occupant', x: 'Il garde la cuisine nette, ferme ses paquets et regarde sous l’évier une fois par mois, lampe en main.' },
        { t: 'Le voisinage', x: 'Il prévient dès la première trace, sans gêne. Une information partagée vaut mieux que trois traitements séparés.' },
        { t: 'Le propriétaire', x: 'Entre deux locations, il fait fermer les percements et vérifie les bas de porte tant que les pièces sont vides.' },
        { t: 'Le gestionnaire', x: 'Il veille à la fermeture des gaines, à la propreté du local à déchets et au débarras des caves abandonnées.' },
        { t: 'L’artisan', x: 'Après chaque passage de tuyau ou de câble, il rebouche sur toute l’épaisseur, pas seulement derrière une rosace.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Mantes-la-Jolie (78200) : que dire quand vous appelez ?',
      paras: [
        'Quatre informations suffisent : votre étage, la pièce, ce que vous avez vu et les personnes fragiles du foyer. Si un fil est dénudé, coupez d’abord l’alimentation du circuit, car l’université de Californie associe les câbles rongés à des départs de feu. Un électricien doit ensuite contrôler la ligne, même si la lumière fonctionne.',
        'Nous sommes joignables chaque jour au **07 68 07 72 19**, le soir et le week-end également. L’exterminateur que vous aurez en ligne vous dira si l’**urgence** est réelle ou si quelques gestes suffisent jusqu’au rendez-vous, et il préparera le traitement d’après vos réponses.',
      ],
    },
    mairieNote: 'Votre logement est infesté et vos courriers au bailleur restent sans réponse ? Renseignez-vous auprès de la mairie de Mantes-la-Jolie sur les démarches possibles en matière d’hygiène de l’habitat. Pour une rue, une berge ou un jardin public, signalez l’endroit exact, photo à l’appui.',
  },
}
export default fiche
