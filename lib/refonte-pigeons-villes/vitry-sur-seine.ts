// Dépigeonnage à Vitry-sur-Seine (26/12/2026). Angle : ce qui reste ouvert. Portes de quai, halls d’entrepôt, passages d’immeuble, garages de cité-jardin : la ville qui travaille et qui loge, vue par ses ouvertures.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/vitry-sur-seine.txt ; faits sur les pigeons : lib/refonte-pigeons-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_BISET, PH_RAMIER, PH_NID, PH_FIENTES, PARIS_PIGEONS, SP_NOURRIR, SP_LOCATIF, INRS_ZOO, AGRI_ORNITHOSE, WIKI_BISET, WIKI_RAMIER, CODE_ENV } from '@/lib/refonte-pigeons-commun'

const GEO = geo('94081', 'Vitry-sur-Seine')
const INSEE = { label: 'Insee, dossier complet, Vitry-sur-Seine (94081), RP 2023 : types de logements et statut d’occupation', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94081' }

const fiche: RefontePun = {
  maj: '2026-12-26',
  accroche: 'Le rideau métallique se lève à six heures, le camion recule, et un pigeon entre avant la première palette. À Vitry-sur-Seine, l’oiseau profite de tout ce qui reste ouvert : hall d’entrepôt, passage sous immeuble, garage de pavillon, loggia. Nous nettoyons ses dégâts, nous protégeons les poutres et les rebords, et nous refermons ce qui peut l’être.',
  societe: {
    titre: 'Une société de dépigeonnage à Vitry-sur-Seine (94400) pour les logements et les entrepôts',
    paras: [
      'Un bâtiment d’activité vit portes ouvertes. On charge, on décharge, on aère, et l’on ne pense au plafond que le jour où un carton neuf porte une tache blanche. Dans la zone des **Ardoines**, au sud de la ville, ce scénario concerne des ateliers et des quais de livraison. À quelques rues de là, il se répète en plus petit avec un porche d’immeuble ou un garage. Notre **société de dépigeonnage** traite les deux échelles.',
      'La commune mélange les genres comme peu d’autres : grandes résidences, immeubles récents le long du tram, maisons de meulière, cité-jardin, quais de Seine. L’Insee y compte 33 032 appartements et 7 672 maisons. Un dépigeonnage peut donc porter sur un balcon, une fenêtre ou une cour, mais les **toitures et les façades** entrent aussi dans notre travail, après étude et sur devis.',
      'Nous venons de Saint-Maurice, de l’autre côté de la Seine, week-ends et soirées compris, sans tarif spécial. Un local où des oiseaux mangent peut aussi recevoir des rongeurs, attirés par les mêmes miettes : dans ce cas, consultez notre page [dératisation à Vitry-sur-Seine](/deratisation/vitry-sur-seine). Et si des insectes sortent d’un nid sec, regardez du côté des [acariens à Vitry-sur-Seine](/acariens/vitry-sur-seine).',
    ],
  },
  chiffres: [
    { valeur: '35 %', texte: 'des ménages de Vitry louent un logement HLM vide : pour eux, une demande de protection durable passe par le bailleur.', source: INSEE },
    { valeur: '7 672', texte: 'maisons, soit 18,4 % des logements : chacune a ses avancées de toit, ses lucarnes et parfois un garage à surveiller.', source: INSEE },
    { valeur: '16 à 19 jours', texte: 'de couvaison chez le biset. Un week-end prolongé ne suffit pas à faire un nid actif, mais trois semaines de fermeture d’un atelier peuvent couvrir toute la couvaison.', source: WIKI_BISET },
    { valeur: '12 kg', texte: 'de fientes, c’est ce qu’un seul pigeon peut produire en une année d’après la Ville de Paris. Sur une marchandise, quelques grammes suffisent à faire un litige.', source: PARIS_PIGEONS },
  ],
  quartiers: {
    titre: 'Où entrent les pigeons à Vitry-sur-Seine ? Cinq seuils à surveiller',
    intro: 'Du quai de livraison au garage en bois, nous suivons les ouvertures. À chacune sa réponse : fermer, tendre, hérisser ou laisser faire.',
    zones: [
      {
        nom: 'Les Ardoines et les quais de Seine',
        texte: 'La Seine longe Vitry sur 3,8 kilomètres. Au sud, autour de la gare des Ardoines, s’étendent ateliers, dépôts et voies ferrées. Un **grand hall** possède tout ce qu’un pigeon apprécie : une charpente en hauteur, de la chaleur, une porte levée pendant des heures. On ne ferme pas une entreprise pour autant. Nous étudions un filet sous les poutres au-dessus des zones sensibles, et la protection des auvents où les oiseaux attendent leur tour.',
        photo: photoVille('vitry-sur-seine', 'pont-port-a-l-anglais.jpg', 'Le pont suspendu du Port-à-l’Anglais au-dessus de la Seine à Vitry-sur-Seine', 'La **Seine à Vitry**, au pont du Port-à-l’Anglais : le même fleuve borde, plus au sud, les entrepôts des Ardoines.', 'Pline', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Suspension_bridge_near_Paris_P1050243.JPG'),
      },
      {
        nom: 'Les grandes résidences',
        texte: 'Près de six logements sur dix ont été construits entre 1949 et 1974, d’après Wikipédia. Au rez-de-chaussée, ces immeubles alignent **casquettes d’entrée**, porches et soupiraux. Au-dessus, les loggias et le toit plat. Un pigeon posé sur l’auvent salit exactement l’endroit où chacun cherche ses clés. Le traitement tient en une bande de pics sur la casquette : une petite opération, qui change le trajet quotidien de tout un escalier.',
        photo: photoVille('vitry-sur-seine', 'square-pelvoux.jpg', 'Un passage le long d’un immeuble à casquettes de béton et soubassements de pierre, près du square Pelvoux à Vitry-sur-Seine', 'Près du **square Pelvoux** : une casquette au-dessus de chaque entrée, donc un perchoir au-dessus de chaque passage.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Pelvoux_-_Vitry-sur-Seine_(FR94)_-_2021-03-19_-_1.jpg'),
      },
      {
        nom: 'Le centre-ville et l’axe du tram',
        texte: 'La mairie, le musée d’art contemporain et les commerces se succèdent le long du **tramway T9**. Les constructions récentes y jouent avec de grands porte-à-faux : le volume supérieur avance, le vide dessous reste à l’ombre et au sec. Pour un commerçant, le sujet se résume à une ligne, celle de son enseigne ou de son store. Pour une résidence neuve, il s’agit plutôt des balcons encaissés côté rue.',
        photo: photoVille('vitry-sur-seine', 'mac-val.jpg', 'Le bâtiment blanc en porte-à-faux du musée d’art contemporain au centre de Vitry-sur-Seine', 'Au **centre de Vitry**, l’architecture contemporaine aime les volumes qui avancent : leur dessous reste sec.', 'Didier B (Sam67fr)', 'CC BY 2.5', 'https://commons.wikimedia.org/wiki/File:Vitry_-_Musee_d%27art_contemporain_00.jpg'),
      },
      {
        nom: 'Le Port-à-l’Anglais et ses meulières',
        texte: 'Pierre brune, linteaux décorés, petits balcons, toits à forte pente : les pavillons du **Port-à-l’Anglais** ont du relief. Un appui de fenêtre sculpté garde les fientes dans ses creux, et la meulière, poreuse, retient la salissure. Nous évitons le jet puissant et préférons l’eau douce, la brosse et la patience. Une ligne de pics étroite s’accorde bien à ces petites façades, où un filet dépasserait.',
        photo: photoVille('vitry-sur-seine', 'maison-meuliere-port-a-l-anglais.jpg', 'Une maison en pierre meulière aux fenêtres cintrées derrière une grille de jardin, au Port-à-l’Anglais à Vitry-sur-Seine', 'Une **meulière du Port-à-l’Anglais** : linteaux et appuis en relief, une pierre à nettoyer sans brutalité.', 'ArbennGallica', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_en_meuli%C3%A8re_au_5,_rue_Pierre_S%C3%A9mard_au_Port-%C3%A0-l%27Anglais_(Vitry-sur-Seine).jpg'),
      },
      {
        nom: 'La cité-jardin du Moulin-Vert et le plateau',
        texte: 'Maisons jumelles, toits de tuiles, haies et garages : à l’ouest, Vitry prend des airs de village. Le **parc des Lilas** déploie ses prairies sur le même plateau. Les ramiers y trouvent des arbres, les bisets y cherchent plutôt une tuile soulevée ou une porte de garage qui ferme mal. Quand deux maisons partagent un toit, l’oiseau ignore la limite ; mieux vaut donc regarder les deux versants avant de commander quoi que ce soit.',
        photo: photoVille('vitry-sur-seine', 'cite-jardin-moulin-vert.jpg', 'Des maisons jumelles à toits de tuiles dans la cité-jardin du Moulin-Vert à Vitry-sur-Seine', 'La **cité-jardin du Moulin-Vert** : deux foyers sous un même toit, donc une inspection commune.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maisons_Rue_Jardins_Cit%C3%A9_Moulin_Vert_-_Vitry-sur-Seine_(FR94)_-_2021-03-12_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Entrepôt, porche ou jardin de Vitry : à quel pigeon avez-vous affaire ?',
    intro: 'L’endroit donne déjà un indice. Sous une charpente, pariez sur le biset. Dans une haie, sur le ramier. Vérifiez ensuite avec ces photos.',
    items: [
      {
        nom: 'Le biset, à l’aise sous une charpente',
        texte: 'Il marche entre les palettes sans s’inquiéter des chariots. Taille moyenne, plumes grises, **reflets métalliques au cou**, aucune marque blanche. Descendant d’oiseaux de falaise, il cherche une saillie en hauteur, et une poutre en fait une excellente. S’il a pris l’habitude d’un hall, ouvrir grand les portes ne le fera pas sortir pour de bon.',
        photo: { ...PH_BISET, legende: 'Le **biset** se reconnaît à son cou changeant. Un duo au sol annonce parfois un nid en hauteur.' },
      },
      {
        nom: 'Le ramier, côté haies et vergers',
        texte: 'Plus massif, poitrail tirant sur le rose, il s’envole avec un claquement d’ailes. Chez l’adulte, **un trait blanc souligne chaque côté du cou**. Les haies du Moulin-Vert ou les arbres du Coteau lui conviennent mieux qu’un hangar. Il s’aventure pourtant jusqu’aux bacs des balcons bas, et ce nid-là bénéficie de la même interdiction de destruction.',
        photo: { ...PH_RAMIER, legende: 'Le **ramier au nid** : les deux jeunes, encore sans blanc, trompent facilement l’observateur.' },
      },
      {
        nom: 'Le nid, dans le recoin le moins visité',
        texte: 'Dessus d’armoire électrique, angle d’auvent, étagère oubliée, jardinière : le nid tient sur la surface d’une assiette. **Deux œufs** le plus couramment. À partir de la ponte, chacun doit s’abstenir d’y toucher, employeur comme particulier. Balisez le dessous, prévenez l’équipe ou la famille, puis transmettez-nous une photo prise de loin.',
        photo: { ...PH_NID, legende: 'Un **nid avec ponte** : même dans un atelier, il reste en place jusqu’au départ des jeunes.' },
      },
      {
        nom: 'La salissure, sur le sol ou sur le stock',
        texte: 'En intérieur, rien ne la lave. Elle sèche, s’effrite, et le passage des engins remet les particules en suspension. Or l’**ornithose** se transmet en respirant cette poussière. Humidifiez avant tout ramassage, équipez la personne d’un masque FFP2, de gants et d’une combinaison. Une trace isolée et récente demande moins de précautions.',
        photo: { ...PH_FIENTES, legende: 'Un **amas de fientes** à l’abri de la pluie : seule une méthode humide évite le nuage.' },
      },
    ],
  },
  local: {
    titre: 'À Vitry, un pigeon ne force pas la porte : il attend qu’on l’ouvre',
    paras: [
      'Prenez un hall de stockage. Fermer la grande porte entre deux camions gênerait tout le monde, et personne ne le fera longtemps. Le raisonnement utile porte sur la suite : une fois dedans, **où l’oiseau peut-il se poser ?** Si les poutres au-dessus du stock sont inaccessibles, sa visite devient brève et sans conséquence. On protège donc la marchandise et les postes de travail d’abord, le reste ensuite, selon le budget.',
      'Dans une résidence, l’ouverture a un autre visage. C’est un **logement entre deux locataires**, dont la loggia n’est plus regardée. C’est un local de vélos dont l’imposte est cassée, un toit plat dont l’accès n’intéresse que l’ascensoriste. L’Insee dénombre 2 095 logements vacants à Vitry. Un simple tour des loggias inoccupées, au début du printemps, donnerait au gestionnaire une longueur d’avance.',
      'Chez un propriétaire de maison, l’entrée se cache en haut. Une tuile a glissé, une grille d’aération a rouillé, la porte du garage reste entrebâillée pour le chat. Ce n’est pas spectaculaire. L’oiseau, lui, teste chaque trou et garde celui qui mène au sec. Notre visite d’un toit de pavillon commence depuis le trottoir d’en face, avec la question suivante : **par où passerais-je ?**',
      'Vitry a longtemps été une terre de pépinières, réputée pour ses lilas, et un grand parc en porte encore le nom. Il reste des jardins, donc des ramiers, et c’est une bonne chose. Le but n’est pas de vider la ville de ses oiseaux. Il est de leur rendre les arbres et de reprendre les poutres, les porches et les balcons où leur présence coûte cher.',
    ],
  },
  intervention: {
    titre: 'Dépigeonnage à Vitry-sur-Seine (94400) : de la porte ouverte à la pose finie',
    etapes: [
      { t: 'Vous décrivez l’ouverture', x: 'Porte de quai, loggia, lucarne, auvent : dites-nous comment l’endroit s’utilise, et à quels horaires. Deux ou trois clichés complètent le message. Un rebord ou un balcon se règle **dès 150 € TTC, fourniture et pose réunies** ; hall, cour et toiture sont étudiés à part ([barème pigeons](/tarifs/pigeons)).' },
      { t: 'Nous vérifions qui est là', x: 'Un oiseau de passage, un couple installé, une nichée ? La réponse change la date des travaux. Nous contrôlons les poutres, les recoins et les dessus de machine avant de sortir le matériel.' },
      { t: 'Nous nettoyons à l’eau', x: 'La zone est dégagée, les salissures sont mouillées, ramassées puis évacuées en sacs clos. Suit une désinfection des surfaces touchées. En présence de marchandises, celles-ci sont éloignées par vos soins avant notre arrivée.' },
      { t: 'Nous fermons ou nous hérissons', x: 'Filet sous charpente, fil sur rambarde, pics sur auvent, grillage devant un grenier. Le chantier se conclut par un contrôle depuis le sol. La **garantie de pose court un an**, réglage compris si un passage nous avait échappé.' },
    ],
  },
  cas: {
    titre: 'Cinq portes ouvertes à Vitry, et pas un seul exterminateur derrière',
    cas: [
      { t: 'Le quai où l’on charge des cartons', x: 'Imaginons un dépôt des Ardoines : deux pigeons dorment sur la poutre qui surplombe la zone de départ. Nous proposerions un filet horizontal sous cette travée, laissant libre la hauteur des engins. Le reste du hall ne serait équipé que si les oiseaux s’y déplacent.' },
      { t: 'Le hall d’immeuble toujours taché', x: 'Situation type d’une résidence : la gardienne lave la dalle, la tache revient. Elle provient de l’auvent, pas du sol. Une fois la casquette nettoyée et bordée de pics, le lavage sert enfin à quelque chose.' },
      { t: 'Le garage en bois au fond du jardin', x: 'Une planche manque sous le toit, un couple s’est installé sur les étagères. S’il y a des petits, on patiente. Après leur départ, nous sortons le vieux nid, désinfectons l’étagère et grillageons l’ouverture. La planche peut ensuite être remplacée par votre menuisier.' },
      { t: 'Le balcon encaissé d’un immeuble neuf', x: 'Cas imaginé le long du tram : la façade est récente, le balcon profond, la garantie du constructeur encore en cours. Nous cherchons d’abord un mode de fixation que le syndic accepte. Le filet ne vient qu’après, à la teinte du garde-corps.' },
      { t: 'L’atelier fermé en août', x: 'Trois semaines sans bruit, une imposte ouverte pour aérer. À la reprise, une femelle couve sur le dessus d’un compresseur. Dans cette hypothèse, le poste est condamné provisoirement, l’équipe avertie, et la protection programmée pour l’après-envol.' },
    ],
  },
  quiPaie: {
    titre: 'Bail d’habitation ou bail commercial à Vitry : qui supporte le dépigeonnage ?',
    paras: [
      '**En logement social ou privé loué**, l’occupant assure l’entretien courant : nettoyer le balcon, garder l’auvent propre, dégager une gouttière accessible. Service-public.fr range ces gestes parmi les réparations locatives. Poser un équipement durable relève d’une autre discussion, à mener avec le bailleur, courrier et photo à l’appui.',
      '**En local professionnel**, tout se lit dans le bail. Selon sa rédaction, la charpente, la toiture ou les abords incombent au propriétaire des murs ou à l’exploitant. Relisez la clause d’entretien avant de signer un devis. Le nôtre décrit la zone, le matériel et l’accès : vous pouvez le transmettre tel quel à la partie concernée.',
      '**En maison**, le propriétaire décide et règle seul. Exception notable, le toit partagé d’une maison jumelle : prévenez l’autre foyer, puisqu’une protection arrêtée à la limite envoie l’oiseau de l’autre côté. D’autres configurations sont expliquées dans [propriétaire, locataire ou syndic : qui règle](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Comment empêcher les pigeons d’entrer dans un entrepôt des Ardoines ?', a: 'On ne peut pas garder toutes les portes closes. On agit donc sur l’intérieur : poutres rendues inutilisables ou séparées par un filet au-dessus des stocks. Les auvents extérieurs, où les oiseaux patientent, reçoivent des pics. Chaque hall demande un devis.' },
    { q: 'Travaillez-vous pendant l’activité de l’entreprise ?', a: 'Cela se discute zone par zone. Il est plus simple d’intervenir quand les engins sont à l’arrêt, en soirée ou le week-end, et notre tarif reste identique. Vous nous indiquez les heures creuses et les consignes de sécurité du site.' },
    { q: 'Quel budget prévoir pour un dépigeonnage à Vitry-sur-Seine ?', a: 'Le premier prix est de **150 € TTC** pour protéger un rebord ou un balcon, main-d’œuvre comprise. Les halls, toits et façades n’ont pas de prix standard : hauteur, accès et longueur les font varier. Consultez [ce que comprend chaque tarif](/tarifs/pigeons).' },
    { q: 'L’entrée de mon immeuble est toujours souillée : à qui le dire ?', a: 'Au bailleur ou au syndic, car la casquette d’entrée appartient aux parties communes. Prenez du recul et photographiez l’auvent, pas seulement le sol. C’est l’image qui permet de comprendre d’où vient la salissure.' },
    { q: 'Ma maison de meulière est tachée, le nettoyage peut-il l’abîmer ?', a: 'Un jet trop fort, oui : il creuse les joints et projette des particules. Nous mouillons doucement et brossons. Il peut rester une auréole sur une pierre poreuse, et nous préférons vous le dire avant plutôt que de promettre un mur neuf.' },
    { q: 'Les maisons jumelles du Moulin-Vert doivent-elles être protégées ensemble ?', a: 'C’est préférable quand le toit est commun. Un oiseau écarté d’un versant peut glisser vers l’autre. Rien ne vous oblige à payer pour le voisin, mais une inspection à deux évite de recommencer six mois plus tard.' },
    { q: 'Le tram T9 et les chantiers de métro font-ils bouger les pigeons ?', a: 'Nous n’avons pas de donnée qui le prouve. Un bâtiment démoli emporte ses abris, c’est tout ce que l’on peut dire. Si des oiseaux arrivent chez vous, seule compte la qualité de l’abri que votre façade leur propose.' },
    { q: 'Je suis en HLM à Vitry, puis-je commander moi-même un filet ?', a: 'Demandez une autorisation écrite d’abord. Le bailleur peut souhaiter une solution commune à tous les balcons ou choisir la couleur. Notre devis gratuit, joint à votre lettre, lui donne les dimensions et le mode de fixation.' },
    { q: 'Un pigeon est entré dans mon garage, comment le faire sortir ?', a: 'Éteignez la lumière, ouvrez en grand la porte vers le jour et quittez les lieux. Il devrait trouver seul la sortie. S’il revient, cherchez un nid sur les étagères ou la charpente avant de fermer, faute de quoi des jeunes pourraient être enfermés.' },
    { q: 'Que risque-t-on à détruire un nid occupé dans un local professionnel ?', a: 'Le code de l’environnement s’applique aussi en entreprise : la destruction intentionnelle de nids et d’œufs est interdite. Isolez l’endroit, avertissez les salariés et adaptez le poste. Le nid du biset, une fois vide et délaissé, peut être enlevé.' },
    { q: 'Faut-il arrêter une chaîne de travail si des fientes tombent dessus ?', a: 'La décision revient à votre responsable sécurité. De notre côté, nous conseillons d’écarter le produit exposé, de mouiller le dépôt et de le retirer avec masque et gants. Un balayage à sec est le geste à proscrire.' },
    { q: 'Les pics résistent-ils sur une casquette de béton ancienne ?', a: 'S’ils sont fixés sur un support sain, oui. Un béton qui s’effrite doit être purgé avant, sinon la colle emporte la surface avec elle. Nous examinons ce point sur vos photos, puis au moment du nettoyage.' },
    { q: 'Peut-on tendre un filet à l’intérieur d’un bâtiment ?', a: 'Oui, sous une charpente ou entre deux poteaux, tant qu’il ne gêne ni l’éclairage, ni les équipements de sécurité, ni le passage des charges. Son emplacement doit être validé avec l’exploitant. C’est un travail sur mesure, donc sur devis.' },
    { q: 'Posez-vous des répulsifs en gel ou en spray ?', a: 'Ce n’est pas la voie que nous retenons. Un produit s’encrasse, s’efface à la pluie et peut coller aux plumes. Nous nous en tenons à des barrières mécaniques, que chacun peut voir et contrôler.' },
    { q: 'Le parc des Lilas explique-t-il la présence de pigeons au Plateau ?', a: 'Un grand espace vert nourrit et abrite des ramiers, c’est sa vocation. Ces oiseaux nichent dans les arbres. Si vous trouvez des fientes sous votre avant-toit, il s’agit plus probablement de bisets, et la réponse se trouve sur la maison.' },
    { q: 'Les fientes tombées sur ma voiture relèvent-elles de vos services ?', a: 'Le lavage du véhicule, non. Mais si elle stationne sous un auvent, un porche ou une poutre de parking, nous pouvons équiper le perchoir. Sous un arbre public, il n’y a rien à poser : changez de place.' },
    { q: 'Quelqu’un nourrit les pigeons devant notre local, quel recours ?', a: 'L’article 120 du règlement sanitaire départemental l’interdit dès lors que ces dépôts attirent les pigeons. Affichez la règle, parlez à la personne, puis avertissez la mairie si la distribution a lieu sur l’espace public.' },
    { q: 'La ville de Vitry traite-t-elle les pigeons chez les particuliers ?', a: 'Un logement ou un entrepôt privé dépend de son propriétaire. Pour un parc, une école ou une place, adressez-vous à la mairie. Nous intervenons chez les particuliers, les bailleurs et les entreprises qui nous mandatent.' },
    { q: 'Vous déplacez-vous à Ivry, Villejuif ou Choisy-le-Roi ?', a: 'Oui, ainsi qu’à Alfortville, Thiais et Chevilly-Larue. Deux pages voisines détaillent leur bâti : [pigeons à Ivry-sur-Seine](/depigeonnage/ivry-sur-seine) et [pigeons à Villejuif](/depigeonnage/villejuif). Pour les méthodes en général, voyez la [page service pigeons](/services/pigeons).' },
    { q: 'Comment préparer un devis pour un grand bâtiment ?', a: 'Envoyez au **07 68 07 72 19** une vue extérieure, une vue du plafond et une vue de la zone salie. Ajoutez la hauteur approximative, les heures d’ouverture et le nom de la personne à contacter. L’étude est gratuite.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Vitry-sur-Seine', 'Seine, quartiers, âge des logements, tramway T9, gare des Ardoines'),
    PARIS_PIGEONS,
    WIKI_BISET,
    WIKI_RAMIER,
    CODE_ENV,
    SP_NOURRIR,
    SP_LOCATIF,
    INRS_ZOO,
    AGRI_ORNITHOSE,
  ],
  blocs: {
    essentiel: {
      titre: 'Dépigeonnage à Vitry-sur-Seine (94400) : sept réponses courtes',
      points: [
        '**Hall ou atelier** : protéger les poutres, pas condamner les portes.',
        '**Entrée d’immeuble salie** : regarder l’auvent au-dessus.',
        '**Maison jumelle** : inspecter les deux versants du toit.',
        '**Couvée en cours** : baliser, attendre, programmer.',
        '**Poussière de fientes** : mouiller, porter un FFP2, ne jamais balayer.',
        '**Location** : l’accord du bailleur précède toute fixation.',
        '**Petite pose** : dès 150 € TTC pour un rebord ou un balcon, le reste sur devis ([prix détaillés](/tarifs/pigeons)).',
      ],
    },
    barometre: 'Aucun de ces nombres n’est une estimation maison : logement selon l’Insee, oiseaux selon la Ville de Paris et les encyclopédies citées en fin de page. Notre récit d’un [balcon débarrassé de ses pigeons](/blog/depigeonnage-balcon-filet-nettoyage) montre à quoi ressemble une pose terminée.',
    interventionNote: 'Un nid collé sous l’avant-toit d’un garage peut être celui d’une hirondelle ; un trou de mur peut loger des moineaux. Ces espèces et leurs nids sont protégés, nous n’y touchons pas. Faites la différence grâce à [notre aide à la reconnaissance](/identifier-nuisible).',
    methodes: {
      titre: 'Se débarrasser des pigeons à Vitry : le bon traitement pour chaque ouverture',
      intro: 'Une porte de camion, une loggia et une grille d’aération ne se ferment pas de la même façon. Voici nos cinq outils, rangés de la plus grande ouverture à la plus petite.',
      items: [
        { t: 'Filet sous charpente ou sur cour', x: 'Pour les grands volumes : une nappe tendue sur câble isole la partie haute. Elle se conçoit autour des lampes, des tuyaux et des chemins de câbles. Étude obligatoire, et accès par nacelle si besoin.' },
        { t: 'Filet de loggia', x: 'Pour un balcon, le cadre suit les quatre côtés de l’ouverture. L’occupant conserve l’usage de l’espace. La tension s’ajuste à la pose, puis se vérifie dans l’année si l’oiseau insiste.' },
        { t: 'Pics sur auvent et enseigne', x: 'Pour une saillie sans profondeur. Les barrettes en inox se posent bord à bord, sans oublier les retours. Un auvent large réclame plusieurs lignes, faute de quoi le pigeon s’installe derrière la première.' },
        { t: 'Fil tendu sur rambarde', x: 'Pour les garde-corps métalliques des immeubles et des escaliers extérieurs. Il se remarque à peine et ne gêne pas la main, puisqu’il court du côté du vide.' },
        { t: 'Grillage de petite ouverture', x: 'Pour une aération de comble, une imposte cassée ou un trou sous rive. Le métal remplace la grille perdue. Ce traitement suppose un lieu vide de tout animal et un nettoyage préalable.' },
      ],
    },
    pourquoi: {
      titre: 'Une équipe anti-pigeons pour Vitry : ce que nous faisons, ce que nous refusons',
      items: [
        { t: 'Du balcon au hangar', x: 'Le même numéro sert au locataire du troisième et au responsable d’un dépôt. Les techniques diffèrent, le sérieux du nettoyage reste le même.' },
        { t: 'Des toits traités par nous', x: 'Couverture de pavillon, terrasse technique, façade d’immeuble : notre équipe s’en charge elle-même, sur devis, avec un accès étudié au cas par cas.' },
        { t: 'Un oui conditionnel aux gros volumes', x: 'Si protéger une seule travée règle le problème, nous ne chiffrerons pas les six autres. Vous pourrez toujours étendre le dispositif.' },
        { t: 'Un non aux méthodes cruelles', x: 'Cages, poison, glu et tir sont exclus. Nous supprimons un perchoir ou une entrée, jamais l’animal.' },
        { t: 'Des horaires qui vous arrangent', x: 'Soir, samedi, dimanche : le prix ne change pas. Pour une entreprise, cela veut dire une pose hors production.' },
        { t: 'Un suivi d’un an', x: 'Une hésitation de l’oiseau, une attache qui bouge : écrivez-nous. La garantie de dépigeonnage existe pour ces ajustements.' },
      ],
    },
    attente: {
      titre: 'Un pigeon est entré : les bons gestes à Vitry avant notre passage',
      faire: [
        'Repérer la **poutre ou l’auvent** où il revient dormir.',
        'Couvrir ou éloigner les **produits stockés** dessous.',
        'Fermer la porte du **garage** dès que le lieu est vide.',
        'Noter les **heures creuses** du bâtiment pour fixer la visite.',
        'Prévenir l’**autre foyer** si le toit est partagé.',
      ],
      eviter: [
        'Poursuivre l’oiseau **sous une charpente** avec une perche.',
        'Passer la **balayeuse mécanique** sur un dépôt sec.',
        'Reboucher un trou sans vérifier la présence de **jeunes**.',
        'Laisser un **sac de graines** ou de croquettes entamé.',
        'Grimper sur un **toit de tôle ou de tuiles** sans équipement.',
      ],
      note: 'L’intrus gratte derrière un plafond suspendu ? Un pigeon n’est pas le seul suspect : comparez avec [les animaux qui vivent dans les faux plafonds](/blog/bruits-faux-plafond-quel-animal).',
    },
    tarifsIntro: 'Trois questions déterminent un devis à Vitry : combien de mètres faut-il protéger, à quelle hauteur, et peut-on travailler sans interrompre l’activité ? Les petits rebords échappent à ce calcul et gardent leur prix de départ.',
    garantie: {
      titre: 'Dépigeonnage garanti un an, portes toujours ouvertes',
      paras: [
        'Une protection de hall est mise à l’épreuve chaque matin, quand le rideau remonte. Un pigeon peut encore traverser le bâtiment. Ce qu’il ne doit plus faire, c’est s’y percher au-dessus des zones protégées. S’il découvre une poutre oubliée ou un interstice, montrez-nous l’endroit et nous **reprenons le réglage**, dans les douze mois.',
        'Un choc de chariot, un rayonnage déplacé ou un nouvel éclairage peuvent détendre une nappe : signalez ces changements. Dans un logement, contrôlez plutôt les attaches après l’hiver. Un filet bien tenu ne flotte pas. S’il se met à onduler, n’attendez pas qu’un oiseau s’y emmêle.',
      ],
    },
    pros: {
      titre: 'Dépôts, commerces et bailleurs de Vitry : un dépigeonnage calé sur vos contraintes',
      intro: 'Un colis refusé, une allée glissante, une plainte de locataire : le coût d’un pigeon se mesure rarement à la facture de nettoyage. Voici quatre situations professionnelles.',
      items: [
        { t: 'Logistique et ateliers', x: 'Priorité aux travées qui dominent les expéditions et les postes fixes. Le plan de pose se décide avec votre responsable, en tenant compte des engins et des secours.' },
        { t: 'Commerces du centre', x: 'Une enseigne, un store, un rebord d’étage : trois lignes de perchage à équiper. La sortie des poubelles mérite un regard, car un sac ouvert annule une partie du bénéfice.' },
        { t: 'Bailleurs et gardiens', x: 'Auvents d’entrée, loggias inoccupées, toits plats : un relevé par bâtiment permet de classer les urgences. Les locataires sont prévenus par vos soins.' },
        { t: 'Garages et artisans', x: 'Véhicules, bois, tissus ou peintures supportent mal les fientes. Un simple filet au-dessus de l’espace de finition peut suffire. Nos autres prestations figurent sur la page [entreprises et collectivités](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Refermer derrière soi : cinq réflexes contre les pigeons à Vitry',
      items: [
        { t: 'Regarder le plafond une fois par saison', x: 'Dans un local, on inspecte les stocks et l’on oublie les poutres. Une lampe, deux minutes, et vous saurez si quelqu’un s’installe.' },
        { t: 'Réparer les petites ouvertures', x: 'Imposte fêlée, grille tordue, tuile glissée : faites-les remplacer avant le printemps, après vous être assuré que rien ne vit derrière.' },
        { t: 'Déjeuner loin du quai', x: 'Un casse-croûte pris sur une palette laisse des miettes au pire endroit. Une table, une poubelle fermée, et la visite perd de son attrait.' },
        { t: 'Visiter les logements vides', x: 'La loggia compte dans la tournée au même titre que le compteur d’eau. Un nid débutant se découvre en ouvrant une porte-fenêtre.' },
        { t: 'Garder les gouttières libres', x: 'Sur une maison, plumes et feuilles forment un bouchon. Faites-les vider par une personne équipée, avant l’hiver, et demandez-lui de noter les brindilles suspectes.' },
      ],
    },
    urgence: {
      titre: 'Urgence pigeons à Vitry-sur-Seine (94400) : ce qui bloque, ce qui menace',
      paras: [
        'Produit alimentaire souillé, allée de circulation glissante, gouttière bouchée qui inonde un mur, oiseau prisonnier d’un filet détendu : voilà de vraies **urgences**. Coupez l’accès, déplacez ce qui est exposé, et gardez les salariés ou les enfants à distance. Un pigeon qui traverse le hall sans s’arrêter peut attendre un rendez-vous ordinaire.',
        'Joignez-nous au **07 68 07 72 19**, y compris un dimanche, sans supplément. Dites s’il y a un nid, une marchandise exposée ou une hauteur particulière. Si l’animal est blessé, un centre de sauvegarde de la faune saura quoi faire ; nous ne soignons pas les oiseaux.',
      ],
    },
    mairieNote: 'La **mairie de Vitry-sur-Seine** s’occupe de ses bâtiments et de l’espace public. Un hall d’activité, un porche de résidence ou un toit de pavillon relèvent du **propriétaire**, du **bailleur** ou de l’**exploitant**. Une photo datée facilite chaque démarche.',
  },
}

export default fiche
