// Mites à Vauréal (25/12/2026). Angle : l’état des lieux. Avant de s’appeler Vauréal, le village s’appelait Lieux. La page dresse l’état des lieux d’un logement où l’on a vu des mites : pièce par pièce, ce que l’on constate, ce que l’on note, ce que l’on remet en état, à l’entrée comme à la sortie.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/vaureal.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('95637', 'Vauréal')
const INSEE = { label: 'Insee, comparateur de territoires, Vauréal (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-95637' }
const WIKI = wiki('Vauréal', 'ancien nom, neuf quartiers, village et plateau, Cœur de ville')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Vauréal s’est longtemps appelé « Lieux ». Le nom convient bien à notre méthode : contre les mites, on dresse un état des lieux. Placards, penderie, tapis, garage, chaque pièce reçoit son constat. La ligne où apparaissent des larves désigne le foyer, et c’est cette ligne-là que nous traitons.',
  societe: {
    titre: 'Société de désinsectisation à Vauréal (95490) : dresser l’état des lieux des mites',
    paras: [
      'Un état des lieux ne raconte pas d’histoires. Il dit : cuisine, placard haut, troisième étagère, trois larves, un paquet percé. C’est exactement le document qui manque à un occupant envahi par les **mites**. On se souvient d’avoir vu un papillon, on ne sait plus où ; on a jeté un sachet, on ne sait plus lequel. Notre **société de désinsectisation** remplit ces cases avec vous avant de proposer un traitement.',
      'Deux rubriques suffisent pour commencer. **Rubrique cuisine** : la mite alimentaire, qui se développe dans les farines, les graines, les fruits secs, le chocolat ou les croquettes. **Rubrique textiles** : la mite des vêtements, dont les larves entament laine, soie, fourrure, feutre, plume et cuir. Une seule coche dans la bonne colonne évite de remettre en état une pièce qui n’avait rien.',
      'Le document est tenu par un technicien **Certibiocide** venu de **Saint-Maurice**, en semaine comme le week-end. Il peut révéler un autre occupant : si des traces brunes apparaissent sur le matelas, la suite se lit sur [punaises de lit à Vauréal](/punaises-de-lit/vaureal) ; si ce sont des crottes au garage, sur [dératisation à Vauréal](/deratisation/vaureal).',
    ],
  },
  chiffres: [
    { valeur: '385', texte: 'logements à Vauréal en 1982, 6 493 en 2023. Presque toute la ville a connu son premier état des lieux en une quarantaine d’années.', source: INSEE },
    { valeur: '32,6 %', texte: 'des ménages vauréaliens sont locataires. Pour eux, une photo prise le jour des clés peut décider de qui paiera le traitement.', source: INSEE },
    { valeur: '100 à 300 œufs', texte: 'par femelle chez la mite alimentaire : une ligne vide du constat peut se remplir vite.', source: WIKI_EN_PLODIA },
    { valeur: '2008', texte: 'année depuis laquelle le paradichlorobenzène des vieilles boules antimites n’est plus permis comme biocide dans l’Union européenne. Si vous en trouvez dans un placard, notez-le, ne vous en servez pas.', source: WIKI_PDB },
  ],
  quartiers: {
    titre: 'Mites à Vauréal : l’état des lieux du Village au plateau',
    intro: 'Wikipédia compte **neuf quartiers** : huit sur le plateau, et le Village en contrebas, séparé par des coteaux boisés. Le formulaire est le même partout, les lignes à surveiller changent.',
    zones: [
      {
        nom: 'Le Village, au pied du coteau',
        texte: 'Maisons mitoyennes, murs de pierre, petites cours. Dans la colonne « sols et murs », nous notons ce qu’une construction ancienne ajoute : plancher disjoint, plinthe décollée, placard pris dans l’épaisseur. Dans la colonne « mitoyenneté », la question du voisin : une mite de cuisine vole et une cave peut communiquer. Un constat honnête distingue ce qui vient de chez vous et ce qui arrive d’à côté.',
        photo: photoVille('vaureal', 'rue-marais.jpg', 'La rue des Marais à Vauréal et ses maisons anciennes serrées au pied du coteau boisé', 'La **rue des Marais** : dans une maison mitoyenne, le constat s’intéresse aussi au mur partagé.', 'P.poschadel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Vaur%C3%A9al_(95),_rue_des_Marais.jpg'),
      },
      {
        nom: 'Les toits de la rue Nationale',
        texte: 'Tuiles, lucarnes, cheminées : une ligne « combles » s’impose. Un oiseau a pu y laisser son nid, un ancien occupant ses couvertures. Le premier contient des plumes, les secondes de la laine, et les larves de la mite des vêtements acceptent les deux. Quand la trappe est praticable, nous la faisons ouvrir. Si elle ne l’est pas, nous l’écrivons : une case non visitée n’est pas une case saine.',
        photo: photoVille('vaureal', 'toits-village.jpg', 'Toits de tuiles, lucarnes et cheminées de maisons anciennes mitoyennes, dans le village de Vauréal', 'Les **toits du Village** : sans visite des combles, l’état des lieux garde une case blanche.', 'P.poschadel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Vaur%C3%A9al_(95),_cit%C3%A9_des_Dames_Gilles,_rue_Nationale_(RD_55).jpg'),
      },
      {
        nom: 'Le Cœur de ville',
        texte: 'Lancé en 2005, livré par tranches jusqu’en 2009, il a donné à la commune des logements et des commerces autour de la mairie. Un appartement de cet âge a déjà pu voir passer trois ou quatre occupants. Chacun a rendu les clés après un coup d’éponge ; les perçages des étagères, eux, n’ont peut-être jamais été aspirés. Rubrique cuisine, ligne « taquets et charnières » : c’est là que des cocons traversent un changement de locataire.',
        photo: photoVille('vaureal', 'mairie.jpg', 'L’hôtel de ville de Vauréal, façade claire à fronton triangulaire, balcon pavoisé et lucarnes', 'L’**hôtel de ville** au Cœur de ville : dans un appartement déjà loué plusieurs fois, on inspecte jusqu’aux perçages des étagères.', 'P.poschadel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Vaur%C3%A9al_(95),_h%C3%B4tel_de_ville,_fa%C3%A7ade_sud_sur_l%27avenue_Gandhi.jpg'),
      },
      {
        nom: 'Les quartiers du plateau',
        texte: 'Toupets, Siaule, Groues, Boulingrin, Sablons : des quartiers sortis des champs à partir de 1984, faits de pavillons et de petits collectifs. Le constat y gagne une ligne « annexes ». Garage, cellier, abri de jardin accueillent les achats en grand format, la gamelle de réserve, le tapis que l’on n’a pas remplacé. Une rubrique vite bâclée à l’entrée dans les lieux, et la première que nous relisons quand la cuisine semble irréprochable.',
        photo: photoVille('vaureal', 'voie-verte.jpg', 'Une large allée sablée bordée de pins et de jeunes arbres, la voie verte de Vauréal', 'La **voie verte** de Vauréal : dans un pavillon du plateau, garage et cellier méritent leur propre ligne.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Voie_verte_%C3%A0_Vaur%C3%A9al.jpg'),
      },
      {
        nom: 'Les bords de l’Oise',
        texte: 'Le **méandre** borde la commune à l’est. Une maison proche de l’eau peut avoir une remise pour les cannes à pêche, un gilet de laine pendu à un clou, un sac de graines. Ces lieux ne figurent sur aucun plan d’agent immobilier. Nous les ajoutons à la main, au bas de la page, avec leur contenu : textile animal d’un côté, denrée sèche de l’autre.',
        photo: photoVille('vaureal', 'bord-oise.jpg', 'Une pelouse en pente, un arbre isolé et l’Oise à Vauréal, face à une rive boisée', 'Le **bord de l’Oise** à Vauréal : une remise au fond du jardin fait partie des lieux à décrire.', 'Alvar Lavague', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Bord_de_l%27Oise,_Vaur%C3%A9al.png'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Vauréal : quatre constats en images à joindre à votre état des lieux',
    intro: 'Une photo vaut mieux que l’adjectif « abîmé ». Voici ce que chaque image permet d’écrire, et ce qu’elle ne permet pas d’affirmer.',
    items: [
      {
        nom: 'Constat n° 1 : papillon bicolore en cuisine',
        texte: 'À écrire : « ailes **claires à la base, cuivrées au bout** ». Le nom suit de lui-même, c’est la pyrale des fruits secs, autrement dit la mite alimentaire. À ne pas écrire : « vient de la farine ». Elle peut sortir du thé, du cacao, des épices, d’une légumineuse. Seul le paquet qui contient des larves tranche.',
        photo: { ...PH_PYRALE, legende: '**Constat n° 1** : la mite alimentaire au repos. L’image prouve l’espèce, pas le paquet d’origine.' },
      },
      {
        nom: 'Constat n° 2 : papillon mort, date inconnue',
        texte: 'À écrire : l’emplacement précis, la présence ou non de fils de soie autour. Ce corps sec dans un placard intéresse un nouvel arrivant, car il suggère une occupation antérieure des lieux. Il ne la démontre pas seul. Complétez avec les angles du plafond, où les larves s’installent pour tisser leur cocon.',
        photo: { ...PH_PLODIA, legende: '**Constat n° 2** : une mite alimentaire morte. Notez où, quand vous l’avez trouvée, et cherchez les cocons.' },
      },
      {
        nom: 'Constat n° 3 : petit papillon doré côté penderie',
        texte: 'À écrire : « moins d’un centimètre, **doré uni**, s’est caché dès l’ouverture ». La mite des vêtements fuit la lumière et ne se nourrit plus une fois adulte. Sa taille, 7 à 10 mm, la fait passer pour une poussière. Mentionnez le vêtement le plus proche et sa matière : coton, l’indice est faible ; laine, il est solide.',
        photo: { ...PH_TINEOLA, legende: '**Constat n° 3** : la mite des vêtements. La matière du cintre voisin compte autant que l’insecte.' },
      },
      {
        nom: 'Constat n° 4 : lainage dégradé',
        texte: 'À écrire : trous ou zones rasées, présence de **soie**, crottes de la teinte de l’étoffe, position près d’un col ou d’une couture. À vérifier avant de signer : s’il y a des peaux velues et aucune soie, la dégradation est celle d’un anthrène, un petit coléoptère au même appétit.',
        photo: { ...PH_DEGATS, legende: '**Constat n° 4** : une laine rongée. La soie et les crottes départagent mite, anthrène et simple usure.' },
      },
    ],
  },
  local: {
    titre: 'Entrée, séjour, sortie : trois moments où les mites profitent d’un logement vauréalien',
    paras: [
      '**À l’entrée.** Le logement est vide, propre en apparence. C’est l’instant idéal pour chercher ce que l’on ne verra plus une fois les meubles posés : un fil au-dessus du placard, un cocon dans une rainure, un reste de semoule sous le tiroir du bas. D’après l’Insee, **28,7 %** des ménages de Vauréal ont emménagé depuis moins de cinq ans. Chacun d’eux a eu ce moment à sa disposition, une seule fois.',
      '**Pendant le séjour.** Les lieux vivent, les constats s’arrêtent. Les achats entrent chaque semaine et la mite alimentaire peut arriver dans l’un d’eux, sachet neuf ou vrac. Les textiles, eux, ralentissent : le manteau attend l’hiver, le tapis roulé attend une autre pièce. Refaire un petit état des lieux deux fois par an, au changement de garde-robe, suffit à voir ce qui a bougé.',
      '**À la sortie.** On décroche, on vide, on découvre. Un nid de soie sous la moquette du placard, des larves derrière la hotte. Le réflexe est d’essuyer et de se taire. Mauvais calcul : les cocons restants deviendront papillons chez le suivant, et l’emballage emporte les autres vers la nouvelle adresse. Un traitement avant le départ, attestation à l’appui, ferme proprement le dossier.',
      '**Entre deux occupants.** Un logement chauffé et vide n’arrête pas la mite alimentaire si un aliment est resté. Autour de 20 °C, elle atteint l’âge adulte même en plein hiver. Pour un bailleur, la vacance est pourtant la meilleure période : rien à déplacer, toutes les fentes accessibles, aucune denrée à protéger.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Vauréal (95490) : du constat à la remise en état',
    etapes: [
      { t: 'Le pré-constat', x: 'Par WhatsApp ou au téléphone, vous décrivez les lieux et joignez vos images. Nous remplissons l’essentiel : espèce, pièce, étendue probable. Le prix du traitement s’ensuit, **120 € TTC au minimum** pour une pièce, sur devis si l’on compte plusieurs niveaux ou un local de travail ([grille des prix mites](/tarifs/mites)).' },
      { t: 'La visite contradictoire', x: 'Contradictoire, parce que nous la faisons avec vous. Chaque placard, chaque dessous de tapis, chaque annexe est ouvert en votre présence. Vous connaissez les lieux, nous connaissons l’insecte. Le foyer est inscrit quand des larves ou de la soie récente l’attestent, pas avant.' },
      { t: 'La remise en état', x: 'On retire ce qui nourrit les larves, on **aspire** les creux, on passe la **vapeur sèche** sur ce qui la tolère. Les étoffes délicates sont mises au **froid**. Si le constat montre des larves dispersées, un **insecticide ciblé** est appliqué dans les fentes. La nourriture, le linge et le couchage restent hors de sa portée.' },
      { t: 'Le constat de sortie', x: 'Des **pièges à phéromones** sont posés, avec une date de lecture. Vous recevez les consignes et, si besoin, une attestation où figurent l’espèce et les pièces traitées. Pendant **un an**, la garantie permet de rouvrir le dossier et de repasser si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Vauréal (95490) : cinq fiches types, avec constat et réponse',
    cas: [
      { t: 'Fiche « studio rendu, studio repris »', x: 'Constat : le nouvel arrivant voit deux papillons bicolores avant d’avoir acheté quoi que ce soit. Réponse type : photos envoyées au bailleur, placards laissés vides, aspiration des perçages et traitement de la kitchenette. L’emménagement des provisions vient après, en boîtes closes.' },
      { t: 'Fiche « pavillon, cuisine nette »', x: 'Constat : aucun paquet touché, des insectes pourtant chaque soir. Réponse type : nous passons aux annexes. Imaginons un sac de graines pour oiseaux dans le cellier ; sa toile de soie suffit à remplir la bonne ligne. Le sac part, le mur et le plafond du cellier sont traités.' },
      { t: 'Fiche « penderie à double fond »', x: 'Constat : trois vestes trouées, toutes au même bout de la tringle. Réponse type : derrière elles, une housse ouverte contient une étole de fourrure. Nous isolons l’étole, l’envoyons au froid et nettoyons le fond du meuble, où les larves avaient tissé leurs plaques.' },
      { t: 'Fiche « moquette du placard »', x: 'Constat : le vêtement est sain, le sol ne l’est pas. Un reste de moquette en laine posé au fond du dressing nourrit une petite colonie. Réponse type : dépose du morceau, aspiration de la feuillure, traitement de la plinthe. Aucun vêtement à jeter.' },
      { t: 'Fiche « atelier d’artisan »', x: 'Constat : feutre, cuir et laine rangés avec les outils. À Vauréal, la **Cour des arts** réunit des ateliers de métiers d’art, et des matières animales se travaillent dans ce genre de lieu. Réponse type, sur devis : tri des chutes, froid pour les pièces fines, produit réservé aux joints des murs.' },
    ],
  },
  quiPaie: {
    titre: 'Mites et état des lieux à Vauréal : ce que le document change à la facture',
    paras: [
      'Le constat d’entrée a une vraie force. La **loi du 6 juillet 1989**, à l’article 6, oblige le bailleur à fournir un logement qui ne soit pas infesté par des nuisibles ou des parasites. Si des cocons ou des papillons sont signalés à la remise des clés, ou très peu de temps après par écrit, le traitement est l’affaire du propriétaire. La notion de logement décent, telle que la présente service-public.fr, conduit au même résultat.',
      'Sans mention à l’entrée, la discussion porte sur l’origine. Un paquet acheté par l’occupant, un tapis qu’il a apporté : la dépense lui incombe selon l’usage. Un nid sous la toiture, un ancien coffrage plein de soie : c’est au propriétaire d’agir. Notre attestation décrit le foyer et son emplacement, sans prendre parti.',
      'En immeuble, l’état des lieux s’arrête à votre porte, celui de la copropriété commence derrière. Local commun, gaine, sous-sol : le **syndic** décide et paie, puis la désinsectisation des parties communes peut être récupérée dans les charges. Pour aller au bout du sujet, voyez [nuisibles : qui paie, locataire, bailleur ou copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'J’emménage à Vauréal : comment vérifier qu’il n’y a pas de mites avant de signer l’état des lieux ?', a: 'Prenez une lampe. Regardez l’angle entre mur et plafond de la cuisine, les trous des étagères, le dessous des tiroirs, puis le fond des penderies et le bord des moquettes. Un fil de soie, un cocon ou un papillon mort mérite une ligne et une photo.' },
    { q: 'Des mites sont apparues une semaine après mon arrivée, est-ce trop tard pour le signaler ?', a: 'Non, écrivez sans tarder. Les cocons étaient peut-être là, invisibles, à la remise des clés. Joignez les images avec leur date et précisez que vos propres provisions venaient d’être achetées. Plus le message part tôt, plus il pèse.' },
    { q: 'Quel tarif pour un traitement contre les mites à Vauréal ?', a: 'À compter de **120 € TTC** pour une cuisine ou une penderie. Pour un pavillon du plateau avec garage et cellier, ou pour un atelier, nous rédigeons un devis gratuit. Tout figure sur la page [tarifs mites](/tarifs/mites).' },
    { q: 'Mon dressing a un sol en moquette : est-ce un problème ?', a: 'Si elle contient de la laine, c’est une nourriture possible, surtout sur les bords, là où l’on ne marche pas. Vérifiez la composition, passez l’aspirateur le long des plinthes et cherchez des plaques de soie. Une moquette entièrement synthétique ne les nourrit pas.' },
    { q: 'Je loue un pavillon à Vauréal, dois-je le traiter entre deux locataires ?', a: 'Si le dernier occupant a vu des mites, oui, et c’est le bon moment. Le logement vide se visite entièrement, les fentes sont dégagées et aucun aliment ne gêne. L’attestation remise ensuite peut accompagner le nouvel état des lieux.' },
    { q: 'Dans le Village, ma maison touche les deux voisines : faut-il traiter les trois ?', a: 'Pas d’office. Nous cherchons d’abord le foyer chez vous. S’il s’y trouve, un seul traitement suffit. Si rien n’explique les papillons, une visite des réserves voisines devient utile, avec l’accord de chacun bien sûr.' },
    { q: 'Mes couvertures sont stockées dans l’abri de jardin : que noter ?', a: 'La matière, l’emballage et la date du dernier nettoyage. Laine non lavée dans un carton : trois mauvais points. Lavez à chaud si l’étiquette l’autorise, séchez, puis enfermez dans une housse qui ne laisse pas de jour. Un lainage déjà troué reste dehors, emballé.' },
    { q: 'Je travaille la laine ou le feutre chez moi : comment éviter les mites ?', a: 'Gardez chaque matière en boîte fermée, éliminez les chutes au fur et à mesure et mettez toute toison reçue en quarantaine. En cas de doute, deux semaines au moins entre −18 et −20 °C, dans un sac étanche. L’atelier doit ensuite être aspiré jusque sous l’établi.' },
    { q: 'Les mites peuvent-elles suivre mes cartons de déménagement ?', a: 'Oui, à l’état d’œufs, de larves ou de cocons. Videz et triez avant d’emballer, pas après. Les cartons ayant contenu des denrées infestées ne servent pas pour le linge, et un tapis douteux voyage enfermé.' },
    { q: 'Qu’est-ce qui attire la mite alimentaire en dehors de la farine ?', a: 'Une liste longue : noix, chocolat, cacao, café, thé, épices, pâtes, légumes secs, lait en poudre, croquettes. Elle a une préférence pour les moutures grossières. Certaines décorations comptent aussi, épis et fleurs séchées en tête.' },
    { q: 'Comment être sûr que le dégât vient d’une mite et pas de l’usure ?', a: 'L’usure se place là où ça frotte, coudes et poignets. La larve travaille à l’abri, sous un col, dans un pli, près d’une couture, et laisse soie et crottes. L’accroc, lui, a des bords nets. Avec une photo rapprochée, le doute dure rarement.' },
    { q: 'Mes tee-shirts en coton ont des trous, est-ce la mite ?', a: 'Peu probable. Ses larves vivent de matières animales. Un coton troué à la taille ou en bas évoque plutôt un frottement. Si l’étiquette mentionne une part de laine, envoyez-nous une photo rapprochée.' },
    { q: 'Quels sont les risques pour ma famille ?', a: 'Ces insectes ne piquent pas et l’on ne leur connaît aucune maladie à transmettre. La mite des vêtements peut provoquer des réactions allergiques chez certaines personnes. Écartez les aliments souillés et consultez si quelqu’un présente des symptômes.' },
    { q: 'Une cuisine traitée peut-elle servir le soir ?', a: 'Cela dépend de ce que le constat a imposé. Après aspiration et vapeur, la pièce se réutilise dès qu’elle est sèche. Après une application dans les fentes, le technicien fixe un délai et le note. Les aliments sains patientent en attendant dans une autre pièce.' },
    { q: 'Le froid du garage en hiver tue-t-il les larves ?', a: 'Ne comptez pas dessus. Il faut une température basse et stable : quatre jours à −18 °C pour un petit sac de graines, deux semaines au minimum entre −18 et −20 °C pour un textile. Un garage francilien n’offre ni l’une ni l’autre garantie.' },
    { q: 'Des sachets de lavande ou une planche de cèdre suffiraient-ils ?', a: 'Non, et l’université du Kentucky est claire sur le cèdre, rarement efficace. Une odeur ne vide pas un foyer. Dans un état des lieux, un placard parfumé reste un placard à contrôler.' },
    { q: 'Traitez-vous les vêtements avec un insecticide ?', a: 'Jamais. Lavage à chaud, sèche-linge, nettoyage à sec, vapeur ou froid : les textiles ont leurs propres solutions. Le produit va dans les murs et les meubles, en petite quantité, là où les larves se réfugient.' },
    { q: 'Après votre passage, à quoi voit-on que les lieux sont assainis ?', a: 'Aux pièges qui restent vides, aux paquets neufs qui demeurent intacts, à l’absence de soie fraîche. Un dernier papillon peut naître d’un vieux cocon. Relisez vos photos de départ et comparez les mêmes endroits, quelques semaines plus tard.' },
    { q: 'Intervenez-vous à Cergy et à Jouy-le-Moutier ?', a: 'Oui. Les deux communes bordent Vauréal, et chacune a sa page : [mites à Cergy](/mites/cergy) et [mites à Jouy-le-Moutier](/mites/jouy-le-moutier). Pour une autre adresse, partez de notre page [désinsectisation des mites](/services/mites).' },
    { q: 'Pouvez-vous me fournir un document pour mon propriétaire ?', a: 'Oui, une attestation qui nomme l’espèce, les pièces traitées et la date. Elle ne remplace pas votre courrier, elle l’appuie. Demandez-la dès la prise de rendez-vous, au **07 68 07 72 19** ou par message WhatsApp.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI,
    UKY_609,
    UKY_612,
    WIKI_TINEOLA,
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    EH_FROID,
    WIKI_PDB,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Vauréal (95490) : le constat résumé en sept lignes',
      points: [
        '**Ligne 1, l’espèce** : aile bicolore en cuisine, ou papillon doré près des lainages.',
        '**Ligne 2, la preuve** : larve, soie ou cocon. Un papillon seul ne localise rien.',
        '**Ligne 3, les annexes** : garage, cellier et abri comptent comme des pièces.',
        '**Ligne 4, le prix** : 120 € TTC au départ, devis sans frais pour un ensemble ([page tarifs](/tarifs/mites)).',
        '**Ligne 5, la méthode** : retirer, aspirer, chauffer ou refroidir, puis traiter les fentes si nécessaire.',
        '**Ligne 6, le délai** : une **urgence** se signale tous les jours, le tarif du dimanche est celui de la semaine.',
        '**Ligne 7, la suite** : attestation sur demande et un an de garantie.',
      ],
    },
    barometre: 'Un état des lieux cite ses sources, cette page aussi : logements et ménages d’après l’Insee, histoire du nom d’après Wikipédia, biologie d’après des universités et des encyclopédies. Deux annexes utiles : [d’où viennent les mites des vêtements](/blog/mites-vetements-origine-traitement-prevention) et [les mites dans les placards de cuisine](/blog/mites-alimentaires-cuisine).',
    interventionNote: 'Constat impossible à nommer ? Passez par [l’outil d’identification des nuisibles](/identifier-nuisible), qui compare les petits insectes de la maison, puis envoyez-nous ce que vous avez trouvé.',
    methodes: {
      titre: 'Remettre un logement en état après des mites à Vauréal : cinq méthodes, cinq colonnes',
      intro: 'Dans un constat, à chaque dégradation correspond une réparation. Pour les mites, la colonne de droite se remplit avec l’une de ces cinq réponses, ou plusieurs.',
      items: [
        { t: 'Denrée ou textile perdu : évacuer', x: 'Le sac est fermé dans la pièce même, puis il quitte le logement. On n’entrepose pas un paquet infesté sur le palier ni dans le coffre de la voiture en attendant la semaine suivante.' },
        { t: 'Fente encrassée : aspirer', x: 'Entre deux lames, autour d’un tourillon, sous une cornière. La poussière y retient des œufs et des cocons que l’éponge ne touche pas. Nous démontons les tablettes qui se démontent.' },
        { t: 'Support solide : vapeur sèche', x: 'Un carrelage, un chant de mélaminé, une assise ferme reçoivent une chaleur intense sans détremper. La colonne « effet durable » reste vide : la vapeur agit sur ce qui est présent, pas sur ce qui viendra.' },
        { t: 'Étoffe précieuse : froid', x: 'Tapis fin, manteau de fourrure, châle de soie. L’emballage doit être étanche et la durée respectée. C’est une remise en état lente, sans contrainte pour les fibres.' },
        { t: 'Larves dispersées : insecticide, puis contrôle', x: 'Une application étroite, au fond des joints, décidée par le technicien Certibiocide. Les pièges à phéromones viennent dans la colonne « suivi » : ils comptent des mâles et n’ont jamais assaini un logement à eux seuls.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi confier votre état des lieux « mites » à notre équipe, à Vauréal',
      items: [
        { t: 'Un constat, puis un prix', x: 'Le prix du traitement découle de ce que l’on voit sur vos images, et il vous est donné avant la visite.' },
        { t: 'Une visite faite ensemble', x: 'Vous voyez les larves, la soie, le trou. Rien ne vous est affirmé de loin.' },
        { t: 'Des écrits utiles', x: 'Attestation claire, à remettre à un bailleur, à un syndic ou lors d’un contrôle d’hygiène.' },
        { t: 'Toutes les réparations possibles', x: 'Chaleur, froid, aspiration, produit : nous disposons de chaque méthode et nous justifions celle que nous retenons.' },
        { t: 'Des horaires de locataire', x: 'Un samedi de déménagement ou une fin de journée ne coûtent pas plus cher.' },
        { t: 'De la réserve', x: 'Aucun commentaire sur votre ménage, un véhicule banalisé si vous le souhaitez : les mites entrent aussi dans les logements bien tenus.' },
      ],
    },
    attente: {
      titre: 'En attendant l’état des lieux du technicien à Vauréal : à faire, à ne pas faire',
      faire: [
        'Dresser une **liste par pièce** : ce que vous avez vu, où, quel jour.',
        'Prendre une photo **large**, puis une photo **proche** du même endroit.',
        'Garder un **exemplaire** de l’insecte dans une petite boîte.',
        'Regrouper les **lainages intacts** dans une housse propre et fermée.',
        'Retrouver votre **état des lieux d’entrée** si vous êtes locataire.',
      ],
      eviter: [
        'Repeindre ou **reboucher** un trou d’étagère avant l’inspection.',
        'Porter un carton atteint chez un **voisin** ou au sous-sol.',
        'Vider un **aérosol** dans la penderie, vêtements compris.',
        'Remplir le **placard** suspect avec les courses du samedi.',
        'Jeter la **preuve** : un paquet tissé de soie vaut une page d’explications.',
      ],
      note: 'Constat ambigu, sans fil ni cocon ? Notre article consacré à [l’anthrène des tapis et des vêtements](/blog/anthrenes-origine-traitement) vous aidera à compléter la ligne.',
    },
    tarifsIntro: 'À Vauréal, le devis suit l’ordre du constat : combien de pièces touchées, quelles matières, quelles annexes à ouvrir. Une seule rubrique remplie, et le prix du traitement reste au plus bas.',
    garantie: {
      titre: 'Garantie mites à Vauréal : un an pour rouvrir le constat',
      paras: [
        'Nous ne considérons pas le dossier clos à la fin du passage. Durant **douze mois** après le traitement, si une larve, un cocon frais ou des captures répétées réapparaissent, vous nous le signalez et le technicien revient si besoin. Il repart du premier constat, ce qui lui évite de tout reprendre à zéro.',
        'Un détail à savoir : les jours suivant le traitement, un adulte peut encore éclore d’un cocon caché. Inscrivez-le sur votre liste, avec la pièce. Un point isolé n’est pas une rechute. Trois points au même endroit, en revanche, nous disent précisément où regarder.',
      ],
    },
    pros: {
      titre: 'Professionnels de Vauréal : l’état des lieux des réserves, ateliers et salles',
      intro: 'La commune a des commerces au Cœur de ville, un cinéma, une salle de concerts, des ateliers d’art. Nous adaptons la feuille de constat au métier et intervenons à une heure où le public est absent.',
      items: [
        { t: 'Commerces alimentaires et restaurants', x: 'Une ligne par lot : date d’arrivée, emballage, présence de fils. Le règlement (CE) n° 852/2004 impose une hygiène des denrées qui passe par la lutte contre les nuisibles ; notre attestation se joint à vos relevés.' },
        { t: 'Bailleurs et agences', x: 'Un appartement libéré avec des papillons se traite avant la visite suivante. Nous remettons un écrit qui rassure le futur occupant.' },
        { t: 'Ateliers de métiers d’art', x: 'Feutre, cuir, laine, plume : les matières sont triées par sensibilité, et le produit reste loin des pièces en cours.' },
        { t: 'Salles de spectacle', x: 'Rideaux de laine, costumes, tapis de scène : contrôle des réserves et traitement hors représentation, sur devis. Nos autres prestations sont sur la page [professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Garder les lieux en bon état : cinq lignes de prévention contre les mites à Vauréal',
      items: [
        { t: 'Ligne « provisions »', x: 'Boîte rigide avec joint pour tout ce qui est sec, étiquette avec la date d’ouverture. Ce que l’on n’a pas fini au bout de quelques mois se regarde de près.' },
        { t: 'Ligne « garde-robe »', x: 'Un vêtement de laine se range propre ou ne se range pas. Le nettoyage retire à la fois les œufs éventuels et la sueur qui attire.' },
        { t: 'Ligne « sols »', x: 'L’aspirateur longe les bords, pas seulement le milieu. Dans un dressing, il descend jusqu’à la barre de seuil.' },
        { t: 'Ligne « annexes »', x: 'Croquettes et graines en bac étanche, tapis roulé seulement après nettoyage. Un contrôle au printemps, un autre à l’automne.' },
        { t: 'Ligne « entrées »', x: 'Avant d’admettre un fauteuil d’occasion, un kilim ou un carton prêté, on l’examine dehors. Un objet refusé à temps ne figure jamais au constat.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Vauréal (95490) : un état des lieux demain, des larves aujourd’hui',
      paras: [
        'Remise des clés imminente, inspection sanitaire annoncée, chambre d’enfant touchée : dites-le d’emblée, cela change l’ordre des rendez-vous. Notre société prend en charge l’**urgence** sept jours sur sept, au même prix, et prépare l’attestation dans la foulée.',
        'Pour joindre un **exterminateur de mites** : **07 68 07 72 19**, ou WhatsApp avec deux photos, l’une large, l’autre proche. Vous saurez quoi isoler, combien coûte le traitement et quand le technicien peut être à Vauréal.',
      ],
    },
    mairieNote: 'La **mairie** de Vauréal n’établit pas de constat pour des mites chez un particulier. Le courrier part au **propriétaire**, à l’agence ou au **syndic** selon l’origine du foyer. Si le logement présente d’autres défauts sérieux et que le bailleur ne répond pas, la commune peut vous indiquer la marche à suivre en matière d’habitat dégradé.',
  },
}

export default fiche
