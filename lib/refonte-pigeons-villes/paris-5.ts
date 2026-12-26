// Dépigeonnage à Paris 5e (26/12/2026). Angle : rues en pente et vieux toits, combles et lucarnes.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/paris-5.txt ; faits sur les pigeons : lib/refonte-pigeons-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_BISET, PH_RAMIER, PH_NID, PH_FIENTES, PARIS_PIGEONS, SP_NOURRIR, SP_LOCATIF, INRS_ZOO, AGRI_ORNITHOSE, WIKI_BISET, WIKI_RAMIER, CODE_ENV, RSD_120 } from '@/lib/refonte-pigeons-commun'

const GEO = geo('75105', 'Paris 5e Arrondissement')
const INSEE = { label: 'Insee, dossier complet, 5e arrondissement de Paris (75105), période d’achèvement des résidences principales, recensement 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75105' }

const fiche: RefontePun = {
  maj: '2026-12-26',
  accroche: 'Le 5e monte, et ses toits montent avec lui. Une lucarne mal fermée, une tuile glissée, et les pigeons s’offrent une chambre sous les combles, juste au-dessus de la vôtre. Nous visitons avant de fermer, nous nettoyons à l’humide, puis nous rendons le grenier aux valises.',
  societe: {
    titre: 'Une société de dépigeonnage à Paris 5e (75005) qui commence par le grenier',
    paras: [
      'Des pas au plafond en plein jour, un roucoulement qui descend par le conduit, une auréole autour d’une poutre : sous un vieux toit, on entend le pigeon avant de le voir. Notre **société de dépigeonnage** part donc du dernier étage. Une trappe, une lampe, un regard sur le plancher, et l’on sait si l’oiseau traverse, s’il dort ou s’il élève ses petits. Trois situations, trois calendriers.',
      'L’arrondissement du **Panthéon** grimpe sur la montagne Sainte-Geneviève, et cette pente rend service. Depuis le haut d’une rue, on voit le toit des maisons du bas : faîtage, souches, lucarnes. Une photo prise dans la rue du dessus, ou depuis la fenêtre d’un voisin mieux placé, montre l’ouverture que l’on cherchait vainement depuis le trottoir. Demandez-la avant même de nous appeler.',
      'Nos techniciens partent de **Saint-Maurice** et passent la Seine sept jours sur sept, au même prix le samedi soir que le lundi matin. Un comble longtemps occupé garde des plumes, et les larves d’[anthrène à Paris 5e](/anthrenes/paris-5) s’en nourrissent. Si ce sont des grattements nocturnes qui vous inquiètent, passez d’abord par notre page [dératisation à Paris 5e](/deratisation/paris-5).',
    ],
  },
  chiffres: [
    { valeur: '18 101', texte: 'résidences principales du 5e ont été achevées avant 1919, sur 31 295. Plus d’une sur deux se trouve donc dans un immeuble plus que centenaire.', source: INSEE },
    { valeur: '55 252', texte: 'habitants sur 2,54 km². Sous un toit partagé, le premier dérangé est celui du dernier étage, mais il n’est pas le seul concerné.', source: GEO },
    { valeur: '12 kg', texte: 'de fientes par oiseau et par an, au maximum. Sur un trottoir, la pluie en emporte une part ; sur un plancher de comble, tout reste.', source: PARIS_PIGEONS },
    { valeur: '7 à 8 nichées', texte: 'annuelles possibles pour un même couple, qui peut reprendre son ancien nid. Une lucarne laissée ouverte ne sert donc pas qu’une fois.', source: WIKI_BISET },
  ],
  quartiers: {
    titre: 'Toits, lucarnes et serres : les abris à pigeons de Paris 5e',
    intro: 'Nous suivons la pente, de la rue commerçante jusqu’au Jardin des plantes. La hauteur change, la question reste : par où entre-t-on dans ce bâtiment quand on a des ailes ?',
    zones: [
      {
        nom: 'La rue Mouffetard',
        texte: 'Une rue étroite qui descend, des étals de fruits, des maisons hautes et minces. La **rue Mouffetard** nourrit son monde au rez-de-chaussée ; plus haut, un vieil immeuble peut garder des chambres sous les toits. Ses deux extrémités travaillent alors pour l’oiseau : en bas le repas, en haut la lucarne. Le dépigeonnage gagne à être mené avec le commerçant **et** le voisin du dernier étage, qui ne se croisent pas forcément dans l’escalier.',
        photo: photoVille('paris-5', 'rue-mouffetard.jpg', 'Les étals et les terrasses de la rue Mouffetard', 'La **rue Mouffetard** : des étals au niveau du pavé, des toits à surveiller tout en haut.', 'LPLT', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Rue_Mouffetard.JPG'),
      },
      {
        nom: 'La montagne Sainte-Geneviève',
        texte: 'Autour de la **mairie du 5e**, les toits d’ardoise et les hautes cheminées dessinent la ligne d’horizon. Les immeubles étagés par la pente se regardent de biais : la fenêtre de l’un donne sur la gouttière de l’autre. Cela facilite l’enquête, et complique la discussion, car le témoin n’est pas la victime. Un perchoir situé sur une souche se traite avec un **câble ou des pics**, une fois l’accès au toit étudié.',
        photo: photoVille('paris-5', 'mairie.jpg', 'Le portique à quatre colonnes, le fronton à horloge et les toits d’ardoise de la mairie du 5e arrondissement de Paris', 'La **mairie du 5e** : fronton, colonnes, souches de cheminée, trois hauteurs où un pigeon peut faire halte.', 'LPLT', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Mairie_du_5e_arrondissement_de_Paris.JPG'),
      },
      {
        nom: 'La Sorbonne et l’hôtel de Cluny',
        texte: 'Balustrade ajourée, lucarnes sculptées, tourelle : la cour de l’**hôtel de Cluny** montre jusqu’où peut aller un toit ancien. Les bâtiments d’enseignement et les résidences du quartier n’ont pas ce luxe, mais ils peuvent avoir des greniers, des locaux techniques et des étages fermés pendant les vacances. Pour un gestionnaire, la bonne date d’inspection se trouve **avant la coupure**, quand il reste quelqu’un pour ouvrir les portes.',
        photo: photoVille('paris-5', 'hotel-de-cluny.jpg', 'La cour pavée de l’hôtel de Cluny, sa balustrade ajourée, ses lucarnes sculptées et sa tourelle d’escalier', 'L’**hôtel de Cluny** : derrière chaque lucarne se devine un comble, donc un abri possible.', 'GFreihalter', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Paris_5e_H%C3%B4tel_de_Cluny_Cour_276.jpg'),
      },
      {
        nom: 'Les arènes de Lutèce et le square Capitan',
        texte: 'Un vestige gallo-romain, un square, des arbres, et juste derrière la clôture des immeubles à balcons. Près des **arènes de Lutèce**, l’oiseau en cause n’est pas forcément celui que l’on croit : une branche proche favorise le ramier. S’il s’intéresse à votre jardinière, la toiture n’y est pour rien. Commencez par le balcon du deuxième ou du troisième, au niveau des feuillages.',
        photo: photoVille('paris-5', 'square-capitan-allee.jpg', 'Allée en terre bordée de massifs paillés, d’une clôture en bois et d’un banc vert dans le square Capitan, devant des immeubles à balcons', 'Le **square Capitan** : des balcons à portée d’arbre, un voisinage qui peut plaire au ramier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Ar%C3%A8nes_Lut%C3%A8ce_Square_Capitan_-_Paris_V_(FR75)_-_2022-01-15_-_1.jpg'),
      },
      {
        nom: 'Le Jardin des plantes et ses abords',
        texte: 'Le **Jardin des plantes** offre de l’espace, des arbres et des massifs. Il a son propre gestionnaire. En bordure, rue Cuvier ou rue Geoffroy-Saint-Hilaire, les immeubles peuvent recevoir la visite d’oiseaux du jardin sans rien décider pour lui. Leur marge de manœuvre se trouve chez eux : lucarnes vérifiées, bacs garnis, ouvertures grillagées. Un bâtiment bien fermé peut vivre à côté d’un parc sans héberger personne.',
        photo: photoVille('paris-5', 'grandes-serres.jpg', 'Les verrières à armature métallique des grandes serres du Jardin des plantes, au-dessus d’une rampe et d’une pelouse', 'Les **grandes serres** du Jardin des plantes : le jardin a son gestionnaire, votre toit a le vôtre.', 'Celette', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Grandes_serres_du_Jardin_des_plantes,_Paris_5e.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Dans le comble ou sur le balcon : quel pigeon avez-vous à Paris 5e ?',
    intro: 'L’adresse de l’oiseau vous renseigne déjà. Sous un toit, pensez au premier de la liste ; devant un arbre, au deuxième.',
    items: [
      {
        nom: 'Sous le toit : le pigeon biset',
        texte: 'Un trou sombre dans une paroi, voilà son idée du confort depuis toujours. Une lucarne ouverte lui en fournit l’équivalent, avec un **plancher sec** en prime. Il est gris, et sa gorge miroite entre le vert et le mauve. Quand il sort au lever du jour par la même tuile, vous avez trouvé la porte. Il ne reste qu’à choisir le bon moment pour la fermer.',
        photo: { ...PH_BISET, legende: 'Des **bisets** au repos : sous un toit, c’est leur va-et-vient qui trahit l’ouverture.' },
      },
      {
        nom: 'Dans le feuillage : le pigeon ramier',
        texte: 'Ne le cherchez pas au grenier. Ce grand oiseau à la gorge **rosée** bâtit dans les branches, et s’aventure désormais dans les bacs fleuris. Le trait blanc de son cou se voit très bien en vol. Près d’un square, il peut choisir votre laurier en pot. Il a droit aux mêmes égards que l’autre dès que la ponte a commencé.',
        photo: { ...PH_RAMIER, legende: 'Le **ramier** nourrit deux jeunes : un arbuste en pot peut lui sembler aussi bon qu’un arbre.' },
      },
      {
        nom: 'Derrière la malle : le nid',
        texte: 'Dans un comble, le nid se confond avec la poussière. Quelques brins, des fientes en couronne, un peu de duvet : approchez la lampe, pas la main. Si des **œufs ou des jeunes** s’y trouvent, l’ouverture reste libre pour que les parents circulent. Les murer serait cruel, interdit, et vous laisserait une odeur dont on se débarrasse mal.',
        photo: { ...PH_NID, legende: 'Deux **œufs** : au balcon comme au grenier, leur présence suspend tous les travaux.' },
      },
      {
        nom: 'Sur le plancher : l’accumulation',
        texte: 'À l’abri de la pluie, les fientes ne partent jamais. Elles sèchent, se tassent et finissent en **poudre** sous les pas. C’est le cas le plus sérieux pour la santé, puisque l’ornithose se transmet par l’air que l’on respire. N’entrez pas en chaussons chercher un carton. Refermez la trappe et confiez la suite à quelqu’un d’équipé.',
        photo: { ...PH_FIENTES, legende: 'Des **fientes sèches** : dans un grenier, aucune averse ne viendra les emporter.' },
      },
    ],
  },
  local: {
    titre: 'Vieux toits du 5e : ce qu’une lucarne raconte de l’immeuble',
    paras: [
      'Une toiture ancienne vit. Le bois travaille, une ardoise glisse, un mastic sèche et tombe. Rien de grave pour l’étanchéité, au début. Pour un oiseau, un jour de la largeur d’une main est déjà une invitation. C’est pourquoi une affaire de pigeons est si proche d’une affaire d’**entretien** : l’ouverture existait avant eux, ils l’ont seulement trouvée les premiers.',
      'Le grenier possède un second défaut, l’oubli. On y monte pour une valise, on redescend, on tire la trappe. Entre deux visites, une saison entière peut passer. Dans un immeuble où les chambres du haut changent d’occupant, celui qui entend du bruit ne sait pas toujours **à qui le dire**. Une feuille affichée près de la trappe, avec le nom du syndic, raccourcit cette histoire de plusieurs mois.',
      'Nous fermons donc un comble en respectant un ordre strict. Visite, comptage, attente si nécessaire, nettoyage, puis fermeture. Dans un traitement de comble, inverser deux étapes coûte cher : grillager trop tôt enferme un animal, nettoyer trop tôt oblige à recommencer. L’**aération** est conservée, car une charpente privée d’air s’abîme plus sûrement qu’avec dix pigeons.',
      'Quant à la pente des rues, elle modifie la façon d’accéder. Un même bâtiment peut avoir trois étages d’un côté et quatre de l’autre, et une cour en contrebas où aucun engin n’entre. Nous préférons le savoir avant de fixer un prix. L’accès se prépare **au devis**, à partir de vos photos, du plan de l’escalier et de l’endroit où débouche la trappe.',
    ],
  },
  intervention: {
    titre: 'Dépigeonnage de comble, de toit ou de balcon à Paris 5e (75005) : la marche à suivre',
    etapes: [
      { t: 'Monter voir', x: 'Combles, palier haut, fenêtre d’en face : on cherche l’entrée et l’on compte les occupants. Si le problème se limite à un balcon ou à un rebord, vos photos suffisent et le prix démarre à **150 € TTC**, pose comprise. Un grenier ou un toit se chiffre sur devis, selon les critères de la page [prix pigeons](/tarifs/pigeons).' },
      { t: 'Laisser partir', x: 'Aucun oiseau ne doit rester derrière la grille. En présence d’une nichée, on attend les premiers vols, puis l’on s’assure pendant la journée que la place est **réellement vide**.' },
      { t: 'Vider et assainir', x: 'Le sol est humidifié par petites zones, raclé, mis en sacs. Les sacs sont fermés sur place, avant de descendre par l’escalier commun. La **désinfection** vient en dernier.' },
      { t: 'Clore et aérer', x: 'Maille rigide sur la lucarne, grille sur la bouche d’air, pics sur l’appui de départ. Puis on éteint la lampe : tout point de jour qui apparaît est un trou à revoir. Notre pose est **garantie une année entière**.' },
    ],
  },
  cas: {
    titre: 'Un exterminateur au grenier ? Mauvais métier : cinq cas de figure du 5e',
    cas: [
      { t: 'La chambre sous les toits', x: 'Imaginons une étudiante réveillée à l’aube par des pas. Elle pense à une souris ; ce sont des griffes sur le zinc et une tuile déplacée. Le propriétaire prévenu, on visite le vide au-dessus du plafond, on nettoie et l’on grillage. Le réveil reprend son travail.' },
      { t: 'La lucarne du troisième palier', x: 'Cas type d’un escalier dont la petite fenêtre ne ferme plus. Un couple a choisi le rebord intérieur. Il suffit d’un cadre à maille, posé après l’envol, pour garder l’air frais sans les plumes. Le menuisier réparera la crémone quand il voudra.' },
      { t: 'Le grenier de la résidence', x: 'Situation inventée : des matelas entreposés, un œil-de-bœuf cassé, trois ans sans visite. La couche est épaisse. Le chantier se découpe en journées, avec protections respiratoires et sacs fermés, et la literie touchée part avec le reste.' },
      { t: 'Le laurier du deuxième étage', x: 'Supposons un balcon devant un square et un ramier qui couve dans un pot. L’occupant arrose autour, patiemment, puis profite du départ pour rempoter. Un filet posé dans la semaine empêche la deuxième saison.' },
      { t: 'La souche de cheminée', x: 'Un conduit ancien, une mitre tombée, des brindilles dans l’âtre. On n’allume rien. Un conduit relève d’abord d’un ramoneur, qui le vérifie avant la prochaine flambée. Nous regardons de notre côté les perchoirs autour de la souche, sur devis.' },
    ],
  },
  quiPaie: {
    titre: 'Toiture, lucarne, chambre du haut : qui règle le dépigeonnage dans le 5e ?',
    paras: [
      '**Le toit** est en principe une partie commune, et le grenier aussi, sauf si l’acte de vente en attribue un morceau à un appartement. Vérifiez ce point avant tout. Si le comble est commun, le syndic mandate et chacun participe. S’il est privé, son propriétaire décide de l’intérieur, mais la lucarne visible dehors concerne encore l’immeuble.',
      '**Le locataire du dernier étage** subit le bruit sans être responsable de la tuile. Il prévient par écrit, joint un enregistrement ou une photo, et laisse le bailleur agir. Les réparations locatives lui demandent d’entretenir son balcon et de dégager ses gouttières, pas de refaire la couverture. Une résidence gérée par un organisme passe par le gestionnaire.',
      '**Le voisin généreux** qui émiette sa baguette à la fenêtre enfreint le règlement sanitaire de Paris, dont l’article 120 interdit d’attirer les pigeons par la nourriture. Montrez-lui la lucarne, cela convainc mieux qu’un reproche. Et pour savoir où s’arrête la charge de chacun, relisez [locataire ou propriétaire : le partage des frais](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Des pigeons entrent dans mes combles à Paris 5e : par quoi commencer ?', a: 'Par trouver leur porte, sans la fermer. Observez la toiture tôt le matin depuis une fenêtre ou une rue plus haute. Une fois l’ouverture repérée, une visite dira s’il y a un nid. Le traitement complet, nettoyage puis fermeture, vient ensuite.' },
    { q: 'Quel est le coût d’un dépigeonnage dans le 5e arrondissement ?', a: 'Un dépigeonnage débute à **150 € TTC** si la protection concerne un balcon ou un rebord, main-d’œuvre incluse. Un grenier dépend de l’épaisseur du dépôt, du nombre d’ouvertures et de l’escalier. Le devis est gratuit ([exemples de prix](/tarifs/pigeons)).' },
    { q: 'Comment savoir si les bruits du toit viennent d’un pigeon ?', a: 'L’heure aide. Le pigeon marche et roucoule de jour, surtout à l’aube. Un trottinement vif après minuit évoque plutôt un rongeur ou un autre mammifère. Des plumes ou des fientes sous une poutre lèvent le doute.' },
    { q: 'Peut-on grillager une lucarne sans assombrir la chambre ?', a: 'Oui. Une maille métallique fine laisse entrer l’air et le jour. Si la fenêtre s’ouvre vers l’intérieur, le cadre se place dehors et vous gardez l’usage du vantail. Il faut l’accord de l’immeuble si la lucarne se voit de la rue.' },
    { q: 'Mon immeuble du 5e est en pente : l’intervention est-elle plus compliquée ?', a: 'Le dépigeonnage y demande surtout une meilleure préparation. Une cour en contrebas ou une rue étroite limite les accès, mais une fenêtre haute peut offrir un passage inattendu. Décrivez les deux côtés du bâtiment dès la prise de contact.' },
    { q: 'J’habite rue Mouffetard sous les toits : les étals d’en bas sont-ils en cause ?', a: 'Ils expliquent que l’oiseau passe, pas qu’il reste chez vous. Il ne dormira au-dessus de votre plafond que s’il trouve une ouverture. Fermez celle-ci, et la rue pourra garder ses fruits sans que vous gardiez ses pigeons.' },
    { q: 'Notre résidence étudiante a un grenier souillé : qui doit nettoyer ?', a: 'Le gestionnaire du bâtiment, avec une entreprise équipée. Les résidents ne doivent pas y entreposer d’affaires ni y entrer. En attendant, condamnez la trappe et affichez une consigne courte. Le mobilier taché est trié pendant le chantier.' },
    { q: 'Les oiseaux du Jardin des plantes nichent-ils dans les immeubles voisins ?', a: 'Impossible de l’assurer. Un grand jardin fournit des arbres au ramier et de la nourriture à d’autres. Pour votre immeuble, une seule question compte : reste-t-il un trou, un bac vide ou un rebord abrité ? Si non, il aura peu d’attrait.' },
    { q: 'Le couvreur peut-il fermer le toit avant votre passage ?', a: 'Seulement s’il a vérifié que rien ne vit dessous. Un oiseau enfermé meurt, sent mauvais et peut tacher le plafond. L’ordre le plus sûr est visite, départ des jeunes, nettoyage, puis réparation. Mettez-nous en relation avec lui.' },
    { q: 'Y a-t-il un risque à dormir sous un comble plein de fientes ?', a: 'Tant que le plafond est étanche et que personne ne remue le dépôt, l’exposition est limitée. Elle augmente s’il y a des fissures, une trappe ouverte ou des travaux. Faites évaluer l’état du plancher, en particulier si un occupant a une santé fragile.' },
    { q: 'Quelles protections pour monter dans un grenier souillé ?', a: 'Combinaison, gants, bottes et protection respiratoire de type FFP2, sans oublier de quoi mouiller le sol. Une personne immunodéprimée ne doit pas y aller. Voyez les précautions réunies dans [nettoyer les fientes sans se mettre en danger](/blog/fientes-de-pigeon-dangers-nettoyage).' },
    { q: 'Après combien de temps les jeunes quittent-ils le nid ?', a: 'Ils essaient leurs ailes entre 35 et 37 jours après l’éclosion. Un premier vol n’est pas un départ définitif. Nous conseillons donc une vérification à deux moments différents avant de fermer. Notre page [nid de pigeon : que dit la loi](/blog/nid-de-pigeon-balcon-enlever) détaille les étapes.' },
    { q: 'Faut-il jeter les cartons rangés dans un comble occupé ?', a: 'Ceux qui sont imprégnés, oui. Les objets lavables s’essuient à l’humide avec un désinfectant adapté. Livres et textiles se trient un par un, car les plumes attirent des insectes. Ne descendez rien dans l’appartement avant ce tri.' },
    { q: 'Les pics tiennent-ils sur du zinc ou de l’ardoise ?', a: 'Sur le zinc, avec une colle adaptée et une surface propre. Sur l’ardoise, on évite de percer et l’on cherche un appui voisin, rive ou souche. Un câble peut être préférable. Le support est contrôlé avant tout choix.' },
    { q: 'Les pigeons reviendront-ils par une autre lucarne ?', a: 'Ils essaieront. Voilà pourquoi la visite porte sur toute la toiture accessible et pas uniquement sur l’ouverture utilisée. Si l’immeuble compte cinq lucarnes et que deux ferment mal, les deux doivent figurer au devis.' },
    { q: 'Peut-on poser des graines empoisonnées dans un grenier ?', a: 'Surtout pas. C’est à proscrire, dangereux pour les autres animaux, et cela laisserait des cadavres sous le toit. Nous ne tuons aucun pigeon. Une fermeture bien menée, au bon moment, les fait changer d’abri.' },
    { q: 'Une fenêtre de toit entrouverte suffit-elle à les laisser entrer ?', a: 'Oui, si l’espace dépasse la largeur de l’oiseau et si la pièce est calme. Pour aérer pendant une absence, prévoyez un cadre avec une maille. Une moustiquaire légère ne résiste pas à un pigeon décidé.' },
    { q: 'La mairie du 5e peut-elle faire nettoyer mon toit ?', a: 'Non, la toiture d’un immeuble privé dépend de ses propriétaires. Prévenez votre bailleur ou le syndic. La Ville reçoit en revanche les signalements de nourrissage sur le trottoir ou dans un square, qu’elle peut sanctionner.' },
    { q: 'Vous déplacez-vous aussi dans les arrondissements voisins du 5e ?', a: 'Oui, pour [le 6e](/depigeonnage/paris-6), [le 13e](/depigeonnage/paris-13), [le 14e](/depigeonnage/paris-14), et de l’autre côté de l’eau le 4e et le 12e. Toute la région est couverte : le service est présenté sur la page [pigeons, nos solutions](/services/pigeons).' },
    { q: 'Comment préparer une demande de devis pour un comble du 5e ?', a: 'Photographiez la trappe, le plancher sans y marcher et le toit vu d’en face. Indiquez l’étage, la présence d’un ascenseur et le nom du syndic. Envoyez le tout au **07 68 07 72 19** par WhatsApp : vous aurez un devis gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('5e arrondissement de Paris', 'quartiers, Quartier latin, rue Mouffetard, arènes, places'),
    wiki('Jardin des plantes de Paris', 'superficie'),
    PARIS_PIGEONS,
    WIKI_BISET,
    WIKI_RAMIER,
    CODE_ENV,
    RSD_120,
    SP_NOURRIR,
    SP_LOCATIF,
    INRS_ZOO,
    AGRI_ORNITHOSE,
  ],
  blocs: {
    essentiel: {
      titre: 'Pigeons au grenier ou au balcon à Paris 5e (75005) : les bons repères',
      points: [
        '**Bruit de jour** : plutôt un pigeon. **Bruit de nuit** : cherchez ailleurs.',
        '**La porte d’entrée** se repère à l’aube, depuis une rue plus haute.',
        '**On ne mure jamais** un comble sans l’avoir visité.',
        '**Une nichée** garde sa sortie jusqu’au départ des jeunes.',
        '**Le plancher souillé** se traite mouillé, avec un masque.',
        '**L’air doit circuler** : on pose une grille, pas une planche.',
        '**Budget** : dès 150 € TTC pour un balcon ou un rebord posé, garantie un an ; comble sur devis ([les prix](/tarifs/pigeons)).',
      ],
    },
    barometre: 'L’ancienneté des logements, la quantité de fientes et le nombre de nichées sont tirés de publications ouvertes à tous, rappelées en fin de page. Côté pratique, suivez [la remise en état d’un balcon, du seau au filet](/blog/depigeonnage-balcon-filet-nettoyage).',
    interventionNote: 'Sous les tuiles peuvent aussi vivre des martinets et des moineaux, dont le nid est protégé par la loi. Leur trou reste ouvert, sans exception. Avant de conclure au pigeon, faites le test avec [notre identificateur de nuisibles](/identifier-nuisible).',
    methodes: {
      titre: 'Quel traitement anti-pigeons pour un toit ancien du 5e ?',
      intro: 'Nous descendons du faîtage au garde-corps. Repérez l’étage de votre problème, la solution se trouve en face.',
      items: [
        { t: 'Tout en haut : câble ou pics sur la souche', x: 'Une souche ou une arête sert de tour de guet. On occupe la place sans charger le toit. Cette pose se regroupe avec d’autres, car l’accès compte plus que le matériel.' },
        { t: 'Au niveau des lucarnes : la maille en cadre', x: 'Un cadre rigide aux dimensions de l’ouverture, démontable pour laver la vitre. Il convient aussi aux œils-de-bœuf et aux fenêtres d’escalier.' },
        { t: 'Dans le comble : le grand nettoyage', x: 'Retrait des nids abandonnés, raclage humide, évacuation, désinfection. On en profite pour signaler les bois fragiles et les traces d’eau à l’occupant.' },
        { t: 'Le long de la gouttière : les pics de rive', x: 'Sur le bord où l’oiseau atterrit avant d’entrer. Ils se posent sans gêner l’écoulement, avec un retrait suffisant pour que les feuilles ne s’y prennent pas.' },
        { t: 'Au balcon : le filet', x: 'Pour les étages courants, en particulier face à un square. La maille monte du garde-corps au plafond du balcon, bien tendue sur ses quatre côtés.' },
      ],
    },
    pourquoi: {
      titre: 'Notre dépigeonnage dans le 5e : une méthode pour les bâtiments qui ont de l’âge',
      items: [
        { t: 'La visite avant la grille', x: 'Pas de fermeture à l’aveugle. Nous voulons voir le dessous du toit, ou une image nette de celui-ci.' },
        { t: 'Des sacs fermés là-haut', x: 'Les fientes sont mouillées puis enfermées sous le toit même, pour ne pas semer de poussière en descendant.' },
        { t: 'La charpente ventilée', x: 'Chaque ouverture fermée aux oiseaux reste ouverte à l’air. Le bois vous en saura gré.' },
        { t: 'Les autres métiers prévenus', x: 'Tuile, vitre ou conduit : nous vous disons quel artisan appeler, et dans quel ordre.' },
        { t: 'Des vies épargnées', x: 'Un comble se vide par la sortie, jamais par le poison. Les jeunes ont le temps de grandir.' },
        { t: 'Un prix sans surprise de calendrier', x: 'Le soir après les cours ou le dimanche entre voisins, le prix écrit au devis ne bouge pas.' },
      ],
    },
    attente: {
      titre: 'Des pigeons sous votre toit du 5e : que faire avant notre venue ?',
      faire: [
        'Garder la **trappe du comble** fermée et le dire aux voisins.',
        'Enregistrer le **bruit** avec un téléphone, en notant l’heure.',
        'Demander une **photo du toit** à quelqu’un qui habite plus haut.',
        'Mettre un seau sous une **auréole** qui goutte, puis avertir le syndic.',
        'Laisser l’**ouverture libre** jusqu’au contrôle du nid.',
      ],
      eviter: [
        'Monter sur le **zinc ou les tuiles**, même par beau temps.',
        'Clouer une planche devant une lucarne **en pleine journée**.',
        'Allumer une cheminée dont le **conduit** contient des brindilles.',
        'Secouer des **cartons couverts de plumes** dans l’escalier.',
        'Allumer une **fumée** ou un pétard pour les faire sortir.',
      ],
      note: 'Vous hésitez entre plumes et moustaches ? Horaires, sons, traces : tout est comparé dans [qui marche dans mon plafond](/blog/bruits-faux-plafond-quel-animal).',
    },
    tarifsIntro: 'Dans le 5e, un comble se paie d’abord en marches d’escalier et en sacs à descendre. Viennent ensuite le nombre de lucarnes, l’état du plancher et l’accès au toit. Un simple appui de fenêtre, lui, garde le tarif de départ.',
    garantie: {
      titre: 'Un comble refermé, une année de garantie : comment vérifier par vous-même',
      paras: [
        'Remontez au grenier un mois après, lampe éteinte. S’il fait noir et si rien de blanc n’a taché le sol, la fermeture tient. Répétez l’exercice au changement de saison. Tant que la **garantie d’un an** court, une maille desserrée ou un passage oublié nous ramène chez vous pour un ajustement.',
        'La garantie couvre notre pose, pas la tuile du voisin ni le vantail qu’un coup de vent a cassé. Si une nouvelle ouverture apparaît, envoyez l’image. Nous vous dirons franchement s’il s’agit d’un réglage ou d’un travail de couvreur.',
      ],
    },
    pros: {
      titre: 'Écoles, résidences, commerces, syndics du 5e : ouvrir la trappe avant l’été',
      intro: 'Dans le Quartier latin, certains bâtiments se vident pendant les congés. L’oiseau, lui, n’a pas de vacances, et un local fermé en juillet peut réserver une surprise en septembre.',
      items: [
        { t: 'Établissements d’enseignement', x: 'Inspection des greniers, locaux techniques et préaux avant la fermeture annuelle. Le chantier se fait sans élèves, le bâtiment rouvre propre.' },
        { t: 'Résidences étudiantes', x: 'Un seul interlocuteur, une consigne affichée, des chambres du haut contrôlées entre deux locataires. Les balcons identiques reçoivent la même protection.' },
        { t: 'Commerces de bouche', x: 'Étal, store, réserve à l’étage : la protection suit la verticale, et les restes sont enfermés dès la fin du marché. Le nettoyage a lieu hors des heures de vente.' },
        { t: 'Syndics d’immeubles anciens', x: 'La toiture se vérifie en même temps que les lucarnes, avec photos pour l’assemblée. Les autres prestations sont décrites côté [professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Cinq rendez-vous pour garder un toit du 5e fermé aux pigeons',
      items: [
        { t: 'Après une tempête', x: 'Un regard depuis la rue haute ou une fenêtre voisine : tuile déplacée, vantail ouvert, mitre penchée. Une réparation rapide peut éviter un dépigeonnage de grenier.' },
        { t: 'Au premier roucoulement', x: 'Un oiseau qui chante chaque matin au même endroit cherche un partenaire et une adresse. Agissez pendant qu’il hésite.' },
        { t: 'Avant les vacances', x: 'Fenêtres de toit fermées ou grillagées, bacs garnis, clé laissée à quelqu’un. Trois vérifications, une seule liste sur la porte.' },
        { t: 'Le soir du marché', x: 'Cageots rentrés, trottoir rincé. Ce qui reste au sol nourrit deux clientèles, celle qui vole et celle qui court : lisez [pourquoi nourrir les pigeons attire les rats](/blog/nourrir-oiseaux-pigeons-attire-rats).' },
        { t: 'Au changement d’occupant', x: 'Un état des lieux de la chambre du haut comprend la lucarne et le plafond. Une photo ce jour-là évite une dispute plus tard.' },
      ],
    },
    urgence: {
      titre: 'Urgence sous les toits à Paris 5e (75005) : appeler, et quoi faire d’ici là',
      paras: [
        'Un plafond qui se bombe sous le poids d’un dépôt mouillé, un conduit obstrué alors que l’on se chauffe, un oiseau tombé dans une pièce avec un nourrisson : dans ces trois cas, c’est une **urgence**. Quittez la pièce, coupez l’appareil de chauffage si le conduit est en cause, ouvrez une fenêtre. De simples pas au plafond ne sont pas une urgence : ils laissent le temps de prendre rendez-vous tranquillement.',
        'Composez le **07 68 07 72 19**, semaine ou week-end, sans majoration. Dites d’abord ce qui menace quelqu’un, ensuite ce qui salit. Si vous trouvez un jeune pigeon au sol, ne le remontez pas dans le comble : un centre de soins pour la faune vous dira s’il a besoin d’aide.',
      ],
    },
    mairieNote: 'La **mairie du 5e** oriente les habitants mais n’entretient pas les toits privés. Pour une lucarne ou un comble, l’interlocuteur est le **syndic**, ou le **bailleur** si vous louez. Un dépôt de pain dans un square se signale à la Ville.',
  },
}

export default fiche
