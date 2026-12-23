// Cafards à Athis-Mons (91200) : page écrite pour la ville le 23/12/2026.
// Faits : geo.api.gouv.fr, Insee RP 2023, Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/athis-mons.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('91027', 'Athis-Mons')
const INSEE = { label: 'Insee, dossier complet, Athis-Mons (91027) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91027' }
const WIKI_ATHIS = wiki('Athis-Mons', 'relief, Seine et Orge, quartiers, transports')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Brun et rapide dans une cuisine du Noyer-Renard, noir et lent au pied d’un escalier de cave près de l’Orge : deux cafards, deux histoires. À Athis-Mons, ville de coteau posée entre un plateau et un fleuve, nous commençons par la couleur de l’insecte. Elle nous dit s’il faut regarder derrière le four ou sous la maison.',
  societe: {
    titre: 'Société de désinsectisation à Athis-Mons (91200) : cafard brun ou cafard noir, deux pistes à suivre',
    paras: [
      'Le territoire d’Athis-Mons descend de **92 mètres**, à l’ouest, jusqu’à **32 mètres** au bord de la Seine. Deux villages perchés sur les coteaux, Athis et Mons, ont fusionné en 1817 ; le chemin de fer, les pavillons, les grands ensembles puis l’aéroport ont fait le reste. La commune réunit aujourd’hui **36 613 habitants** sur **8,61 km²**.',
      'Face à une telle diversité, nous n’arrivons pas avec une réponse toute prête. La **blatte germanique**, brun clair, mène à la cuisine, à la gaine, au logement voisin. La **blatte orientale**, presque noire, mène à la cave, au siphon, à l’évacuation. Une **société de désinsectisation** qui confond les deux pose le bon produit au mauvais endroit, et tout le monde perd un mois.',
      'Nos techniciens partent de **Saint-Maurice** et se déplacent à Athis-Mons en semaine, le soir, le samedi et le dimanche, sans majoration. Pour un autre visiteur, ouvrez plutôt [dératisation à Athis-Mons](/deratisation/athis-mons), [punaises de lit à Athis-Mons](/punaises-de-lit/athis-mons), [acariens à Athis-Mons](/acariens/athis-mons) ou [nid de guêpes à Athis-Mons](/destruction-nid-guepes/athis-mons).',
    ],
  },
  chiffres: [
    { valeur: '10 960', texte: 'appartements à Athis-Mons, soit 68,4 % des logements, et 4 737 maisons (29,6 %). La piste de la gaine concerne les premiers, celle du sous-sol les secondes, sans que ce soit une règle absolue.', source: INSEE },
    { valeur: '5 109', texte: 'résidences principales achevées entre 1946 et 1970 (35,3 % de celles construites avant 2021). C’est la période la mieux représentée ; dans un collectif, nous y demandons le plan des colonnes avant d’ouvrir quoi que ce soit.', source: INSEE },
    { valeur: '29 mm', texte: 'au maximum pour une blatte orientale, contre 16 mm pour une germanique. Une pièce de monnaie posée à côté de l’insecte, et la photo donne déjà une piste.', source: WIKI_ORIENTALE },
    { valeur: '30 jours', texte: 'd’incubation environ pour une oothèque de blatte germanique. Une cuisine redevenue calme au bout de quinze jours doit encore être surveillée.', source: WIKI_GERMANIQUE },
  ],
  quartiers: {
    titre: 'Athis, Mons, Val d’Athis, Plateau : la piste des cafards entre la Seine et l’ancienne nationale 7',
    intro: 'Entre les berges et l’ancienne route nationale, le dénivelé organise la ville. Il organise aussi nos visites : en bas, nous pensons d’abord à l’humidité ; en haut, aux logements empilés. Puis nous vérifions, car une blatte ne lit pas les cartes.',
    zones: [
      {
        nom: 'Le vieil Athis, autour de Saint-Denis',
        texte: 'Le clocher de pierre de **Saint-Denis** pointe entre les maisons. Quand un logement a été agrandi ou divisé, les tuyaux font des détours que personne ne sait plus expliquer. Nous les suivons à la lampe, de l’évier jusqu’à l’endroit où ils disparaissent. Un insecte brun nous garde dans la cuisine ; un insecte noir nous fait descendre, s’il existe une cave, jusqu’à son point le plus frais.',
        photo: photoVille('athis-mons', 'eglise-saint-denis.jpg', 'Le clocher de pierre de l’église Saint-Denis entre les maisons d’Athis-Mons', '**Saint-Denis** et les maisons d’Athis : on suit le tuyau jusqu’à l’endroit où il disparaît.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint_Denis_-_Athis-Mons_(FR91)_-_2024-04-14_-_1.jpg'),
      },
      {
        nom: 'Mons et la Plaine basse, vers Ablon',
        texte: 'Un lavoir couvert, une rue pavée, le souvenir des vignes du coteau : **Mons** fut un village avant de devenir un quartier. Dans une maison à flanc de pente, le même niveau peut être enterré d’un côté et ouvert de l’autre. Nous vérifions le mur côté terre, la bonde de la buanderie et le seuil de la porte du bas. La pièce où l’on va le moins a parfois le plus à nous apprendre.',
        photo: photoVille('athis-mons', 'lavoir-mons.jpg', 'Le lavoir couvert de Mons et sa rue pavée à Athis-Mons', 'Le **lavoir de Mons** : dans une maison en pente, la buanderie se visite avant la cuisine si l’insecte est noir.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Lavoir_Mons_-_Athis-Mons_(FR91)_-_2024-04-14_-_1.jpg'),
      },
      {
        nom: 'Le Val d’Athis, entre l’Orge et la gare',
        texte: 'Au pied du coteau, l’**Orge** rejoint la Seine et le RER C dessert la gare d’Athis-Mons. Une règle graduée, sur la rive, sert de repère de crue. Après une montée d’eau dans un sous-sol, laissez sécher, faites contrôler l’installation électrique, puis appelez-nous si de gros insectes sombres apparaissent. Traiter un mur encore trempé ne donnerait rien de bon : l’assèchement fait partie du travail.',
        photo: photoVille('athis-mons', 'repere-crue.jpg', 'Une règle graduée de repère de crue et des vannes sur la rive de l’Orge à Athis-Mons', 'Le **repère de crue** de l’Orge : un sous-sol se sèche d’abord, il se traite ensuite.', 'Akiry', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Athis-mons_-_mars_2015_-_rivi%C3%A8re_orge_-_rep%C3%A8re_de_crue.jpg'),
      },
      {
        nom: 'Le Plateau et la Pyramide, le long de l’ancienne N7',
        texte: 'L’**avenue François-Mitterrand** file tout droit à l’ouest de la commune, et le tramway T7 s’arrête à la Porte de l’Essonne. De part et d’autre se côtoient des adresses très diverses. Si vous vivez au-dessus d’un local commercial, dites-le-nous sans accuser personne : nous comparons les pièges posés chez vous à la position des tuyaux. La piste brune domine dans ce cas, mais elle peut très bien partir de votre propre micro-ondes.',
        photo: photoVille('athis-mons', 'vue-aerienne.jpg', 'Vue aérienne du plateau d’Athis-Mons et de la vallée de la Seine', 'Le **plateau** et la vallée vus du ciel : le relief oriente la recherche, les pièges la confirment.', 'Clicsouris', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Athis-Mons_-_Vue_aerienne_01.jpg'),
      },
      {
        nom: 'Noyer-Renard et Ozonville, les grands ensembles',
        texte: 'Au **Noyer-Renard** comme à **Ozonville**, un logement peut avoir des voisins sur plusieurs côtés à la fois. Une blatte brune y pose une question collective : qui d’autre partage cette gaine ? Le bailleur peut organiser une visite des appartements reliés, de haut en bas, avec le même appât et la même date. Un traitement isolé soulage un foyer ; un traitement coordonné évite que l’insecte change simplement d’étage.',
        photo: photoVille('athis-mons', 'chateau-eau.jpg', 'L’ancien château d’eau d’Athis-Mons, tour de meulière surmontée d’une cuve circulaire', 'L’ancien **château d’eau** d’Athis-Mons : dans un grand ensemble, l’eau descend par colonnes et les blattes peuvent les suivre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ancien_Ch%C3%A2teau_Eau_-_Athis-Mons_%28FR91%29_-_2026-01-11_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Identifier un cafard à Athis-Mons : couleur, vitesse, étage',
    intro: 'Trois observations et un téléphone suffisent. Si l’animal a disparu, décrivez sa course : une fusée brune ou un promeneur noir, cela nous parle déjà.',
    items: [
      {
        nom: 'Piste brune : la blatte germanique',
        texte: 'Brun clair, **13 à 16 mm**, deux bandes foncées juste derrière la tête, une course nerveuse. Son monde est celui des pièces chauffées : plaques, réfrigérateur, cafetière, salle de bains. Elle ne dépend pas du jardin et ne remonte pas de la rivière. Chez une famille avec enfants, nous regardons aussi le chauffe-biberon et la chaise haute, dont les fentes retiennent des miettes.',
        photo: { ...PH_GERMANIQUE, legende: 'La **piste brune** : une blatte germanique conduit à la cuisine, puis à la gaine.' },
      },
      {
        nom: 'Piste noire : la blatte orientale',
        texte: 'Entre **18 et 29 mm**, une carapace luisante, des pattes sans hâte et aucun vol. Caves, canalisations et égouts lui conviennent. En trouver une dans un appartement du cinquième étage serait surprenant ; dans une buanderie semi-enterrée, bien moins. Relevez l’heure, l’endroit et l’état du sol, sec ou humide : ces détails valent un long discours.',
        photo: { ...PH_ORIENTALE, legende: 'La **piste noire** : une blatte orientale conduit au siphon, à la cave, à l’évacuation.' },
      },
      {
        nom: 'L’étui d’œufs : deux pontes, deux comportements',
        texte: 'La germanique garde son oothèque de **6 mm** accrochée à elle presque jusqu’à l’éclosion ; l’orientale dépose la sienne, qui renferme 12 à 18 œufs, à portée de nourriture. Un étui collé derrière un sac de croquettes dans une cave n’a donc pas le même sens qu’un étui transporté par une femelle dans un tiroir. Photographiez-le là où il se trouve, avant de le ramasser.',
        photo: { ...PH_OOTHEQUE, legende: 'Une femelle germanique avec son **oothèque** : chez elle, l’étui voyage avec la mère.' },
      },
      {
        nom: 'Les nymphes : la preuve que la piste est bonne',
        texte: 'Une jeune blatte germanique ne dépasse guère **3 mm** en naissant. Sombre, dépourvue d’ailes, elle s’éloigne peu de son abri. Là où vous voyez plusieurs petits, l’abri est donc proche. C’est l’indice que notre technicien préfère, car il remplace toutes les hypothèses. Une page entière leur est consacrée : [reconnaître un bébé cafard](/blog/bebe-cafard-reconnaitre).',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes** groupées : l’abri n’est pas loin, inutile de chercher à l’autre bout du logement.' },
      },
    ],
  },
  local: {
    titre: 'Quatre scénarios de cafards à Athis-Mons, du haut du plateau aux berges',
    paras: [
      '**Scénario brun, un seul logement.** Des captures dans la cuisine, rien chez les voisins, aucun indice dans la gaine. L’insecte est sans doute venu avec un objet. Le traitement reste chez vous : gel dans les charnières et derrière les appareils, vapeur dans les rainures, pièges pendant quelques semaines. La commune compte **1 686 ménages** installés depuis moins de deux ans (Insee) ; après un déménagement, l’électroménager est le premier suspect.',
      '**Scénario brun, plusieurs étages.** Deux ou trois familles d’une même cage voient la même blatte. Cette fois, la colonne technique devient le centre de l’enquête. Nous proposons au bailleur ou au syndic un relevé de pièges par logement, sur un tableau d’une page. Les cases remplies dessinent un trajet, vertical ou horizontal, et le traitement suit ce trajet au lieu de couvrir tout le bâtiment à l’aveugle.',
      '**Scénario noir, au niveau bas.** Un gros insecte sombre près d’une bonde, un second une semaine après, toujours en bas. La cuisine n’est sans doute pas en cause. Nous inspectons siphons, regards, fissures, cartons posés sur le sol, et nous cherchons d’où vient l’humidité. Les **4 737 maisons** de la commune n’ont évidemment pas toutes un sous-sol ; le vide sanitaire ou le garage prend alors le relais.',
      '**Scénario mixte, ou fausse piste.** Il arrive que le brun de la cuisine et le noir du sous-sol soient deux problèmes sans rapport. Il arrive aussi que ni l’un ni l’autre ne soit une blatte. Nous préférons consacrer dix minutes à l’identification plutôt que de vendre un traitement double. Une réponse « ce n’est pas un cafard » fait partie de celles que nous donnons avec plaisir.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Athis-Mons (91200) : identifier, remonter la piste, traiter, vérifier',
    etapes: [
      { t: 'Identifier', x: 'Une photo avec un repère de taille, l’étage, la pièce. En retour, vous savez s’il s’agit d’une blatte et de laquelle. Le premier prix est connu : **dès 120 € TTC** pour un T1 ou un T2. Au-delà, le devis reste gratuit ([tarifs anti-cafards](/tarifs/cafards)).' },
      { t: 'Remonter la piste', x: 'Le technicien part du lieu d’observation et avance vers l’abri. Piste brune : meubles, moteurs, gaine. Piste noire : bonde, regard, pied de mur. Il s’arrête lorsqu’il trouve mues, déjections ou jeunes insectes, et vous montre ce qu’il a vu.' },
      { t: 'Traiter au bon endroit', x: 'Le **gel appât** est posé près des refuges. La **vapeur sèche** convient aux joints et aux recoins des meubles. Un technicien **Certibiocide** pulvérise au besoin un insecticide professionnel, de façon ciblée, dans les fissures et les pieds de mur.' },
      { t: 'Vérifier, puis refermer', x: 'Les pièges restent en place jusqu’au contrôle prévu au devis. Nous colmatons ensuite les passages repérés. L’**attestation** précise l’espèce et les pièces traitées ; la **garantie** couvre douze mois.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Athis-Mons (91200) : cinq situations types et leur dénouement',
    cas: [
      { t: 'Situation type : le brun du troisième étage', x: 'Une mère de deux enfants trouve une blatte dans le tiroir des gourdes. Le piège du palier reste vide, celui du lave-vaisselle se remplit. La piste s’arrêterait donc dans l’appartement, et le traitement aussi. Nous placerions l’appât derrière l’appareil et sous son socle, hors d’atteinte des petites mains, et l’école du lendemain se préparerait comme d’habitude.' },
      { t: 'Situation type : le noir de la buanderie', x: 'Dans une maison en contrebas, un insecte lent traverse le carrelage chaque soir de pluie. La bonde est sèche, sa grille cassée. Remise en eau, grille neuve, appât adapté le long du mur : l’intervention se jouerait sur deux mètres carrés, loin de la cuisine que le propriétaire voulait faire traiter.' },
      { t: 'Situation type : trois paliers, une même gaine', x: 'Les familles des deuxième, troisième et quatrième étages comparent leurs photos au pied de l’immeuble. Même insecte, même mur. Le bailleur valide une matinée commune. Trois logements seraient traités à la suite, la trappe technique contrôlée, et le tableau de captures transmis à tous.' },
      { t: 'Situation type : le jardin mis en cause à tort', x: 'Un retraité rapporte six insectes bruns trouvés sous un pot. Aucun n’a de bandes derrière la tête, aucun ne vit dans la maison. Après examen des photos, la visite deviendrait inutile. Il garderait son pot, ses fleurs et son argent, avec un simple conseil : nous rappeler si l’un d’eux apparaît dans la cuisine.' },
      { t: 'Situation type : une chambre d’hôtel sur le plateau', x: 'La femme de chambre signale une blatte dans une salle d’eau. La direction bloque la chambre et celle qui se trouve juste dessous. Deux contrôles, un point d’appât derrière la trappe, une fiche datée. La remise en vente attendrait un relevé vide, décision laissée à l’exploitant.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Athis-Mons : suivre la piste aide aussi à savoir qui doit agir',
    paras: [
      '**Le logement loué.** Athis-Mons compte **8 009 ménages locataires** (54,0 %), dont **4 437** en HLM loué vide (Insee). Dans tous les cas, le bailleur doit un logement **exempt de toute infestation d’espèces nuisibles et parasites** : c’est l’article 6 de la loi du 6 juillet 1989. Écrivez-lui dès la première photo. Indiquez l’espèce si nous l’avons identifiée, l’emplacement et les jours où l’on peut entrer.',
      '**La gaine, la cave commune, le local à poubelles.** Lorsque la piste sort de l’appartement, le **syndic** ou le bailleur social prend la main. La désinsectisation des parties communes fait partie des **charges récupérables** (service-public.fr), que les locataires peuvent donc retrouver dans leur décompte. Votre rôle est de laisser l’accès libre le jour prévu et de ne pas laver les zones traitées.',
      '**La maison dont on est propriétaire.** Vous décidez et vous réglez, y compris pour l’évacuation qui traverse le jardin. S’il s’agit d’un mur mitoyen, parlez au voisin avant de percer ou de reboucher. Si la discussion se tend, l’**ADIL** vous renseigne et un **conciliateur de justice** peut proposer un terrain d’entente. Aucun des deux ne rend de jugement, mais bien des courriers inutiles s’arrêtent là.',
    ],
  },
  faq: [
    { q: 'Le cafard que j’ai vu à Athis-Mons est noir : est-ce plus grave qu’un brun ?', a: 'Non, c’est différent. Le noir oriente vers une cave ou une évacuation, le brun vers une cuisine et sa gaine. Une blatte germanique brune qui se reproduit chez vous demande une réaction rapide, car elle accomplit toute sa vie dans le bâtiment. Comparez avec [notre article sur le cafard noir](/blog/cafard-noir-maison).' },
    { q: 'Quel est le prix d’un traitement contre les cafards à Athis-Mons ?', a: 'Il commence à **120 € TTC** pour un T1 ou un T2. L’Insee dénombre 4 559 résidences principales de trois pièces dans la commune : pour cette taille et au-dessus, nous établissons un devis gratuit selon les pièces réellement touchées ([voir la page tarifs](/tarifs/cafards)).' },
    { q: 'La Seine ou l’Orge font-elles venir des blattes dans les maisons ?', a: 'Pas directement. Une blatte ne sort pas du fleuve pour gagner votre cuisine. Un sous-sol resté humide peut en revanche convenir à la blatte orientale. Asséchez, ventilez, contrôlez la bonde et la grille. Si le doute persiste, deux pièges près du mur le plus frais répondront en quelques jours.' },
    { q: 'Mon sous-sol a été inondé puis des insectes noirs sont apparus : que faire ?', a: 'Commencez par la sécurité électrique et l’assèchement, avec les professionnels concernés. Sortez les cartons mouillés, puis photographiez les insectes. Nous venons ensuite contrôler évacuations et fissures. Un traitement posé sur un support détrempé tiendrait mal, d’où l’intérêt de respecter cet ordre.' },
    { q: 'J’habite au Noyer-Renard : dois-je appeler moi-même ou prévenir le bailleur ?', a: 'Prévenez d’abord le bailleur, par écrit et avec une photo. Il peut vérifier si d’autres logements de la même colonne sont concernés et organiser l’accès. Vous pouvez nous envoyer l’image en parallèle pour identifier l’insecte : cette réponse est gratuite et donne du poids à votre message.' },
    { q: 'Les travaux dans le quartier peuvent-ils déplacer des cafards vers mon immeuble ?', a: 'C’est possible quand un local infesté est vidé ou démoli, mais rien ne permet de l’affirmer sans indice. Notez la date de début du chantier et celle de votre première capture. Vérifiez les ouvertures au pied des murs. Si l’insecte est brun, commencez malgré tout par votre cuisine et votre gaine.' },
    { q: 'Travailler à l’aéroport m’expose-t-il à rapporter des blattes chez moi ?', a: 'Aucune donnée ne nous permet de le dire pour Orly ni pour un autre lieu de travail. Un sac posé près d’une cuisine collective peut, en théorie, transporter un insecte. Videz-le sur une surface claire en rentrant et rangez-le loin du garde-manger. Au premier doute, un piège suffit.' },
    { q: 'Nous habitons sur le coteau et la cuisine est au niveau du jardin : où placer les pièges ?', a: 'Un contre le mur enterré, un sous l’évier, un près de la porte. Ces trois positions distinguent la piste du sol, celle des tuyaux et celle de l’extérieur. Inscrivez la date sur chacun. Après cinq nuits, envoyez-nous une photo des trois côte à côte, même s’ils sont vides.' },
    { q: 'Peut-on traiter les cafards avec un bébé et de jeunes enfants à la maison ?', a: 'Oui, à condition de nous le dire avant. L’appât se dépose dans des fentes, derrière des appareils ou en hauteur, là où les enfants n’ont pas accès. Si une pulvérisation s’impose, la pièce est évacuée puis aérée selon les consignes. Biberons, tétines et vaisselle se rangent dans une boîte fermée la veille.' },
    { q: 'Mon chat a mangé un cafard : est-ce préoccupant ?', a: 'Surveillez-le et appelez votre vétérinaire en cas de vomissements ou d’abattement, surtout si un insecticide a été utilisé récemment. Donnez-lui le nom du produit. Avant notre visite, signalez vos animaux : gamelles retirées, appâts inaccessibles, porte fermée le temps nécessaire, tout s’organise à l’avance.' },
    { q: 'Comment savoir si les cafards viennent de chez moi ou du voisin ?', a: 'Avec des pièges, pas avec des suppositions. Placez-en un près de la gaine, un sous l’évier et un derrière le réfrigérateur. De jeunes insectes près d’un appareil indiquent un abri chez vous. Des adultes isolés près du tuyau commun suggèrent un passage, à confirmer chez les logements reliés.' },
    { q: 'Pourquoi mon gel du commerce n’a-t-il rien donné ?', a: 'Il a pu être placé trop loin de l’abri, concurrencé par des miettes ou recouvert par un aérosol. Parfois l’insecte visé n’était pas le bon. Avant d’en racheter, lisez [pourquoi un gel anti-cafard échoue](/blog/gel-anti-cafard-ne-marche-pas) et envoyez-nous la photo de vos points de pose.' },
    { q: 'Faut-il faire traiter tout l’immeuble pour un seul cafard ?', a: 'Non. Une observation unique appelle des pièges, puis un contrôle des logements en contact direct. Le périmètre du traitement s’agrandit seulement si les captures le justifient. Cette progression limite les produits employés et rend la décision plus facile à expliquer en assemblée ou au bailleur.' },
    { q: 'Que contient l’attestation remise après le passage ?', a: 'La date, l’adresse, l’espèce identifiée, les pièces traitées et la méthode. Le bailleur ou le syndic peut la classer avec le dossier du logement. Elle constate un traitement ; elle ne certifie pas qu’aucun insecte n’entrera jamais, ce que personne ne peut honnêtement promettre.' },
    { q: 'Intervenez-vous dans les hôtels d’Athis-Mons ?', a: 'Oui. L’Insee en recense deux dans la commune, pour 150 chambres. Nous traitons la chambre signalée, contrôlons celles qui partagent ses tuyaux et passons en revue l’office du petit-déjeuner. L’équipe reçoit une consigne simple : photographier, isoler, prévenir, ne rien pulvériser.' },
    { q: 'Quels aliments faut-il protéger en priorité ?', a: 'Ceux qui restent ouverts : céréales, farine, sucre, pain, croquettes. Une boîte rigide avec joint vaut mieux qu’un sachet pincé. Jetez ce qui porte des traces. Pensez aux cartables et aux boîtes à goûter, dont les miettes passent facilement inaperçues dans une entrée.' },
    { q: 'Un cafard peut-il remonter par les toilettes ou la baignoire ?', a: 'Un siphon plein d’eau lui barre normalement la route. Le risque se situe plutôt autour du tuyau, là où le carrelage a été percé, ou dans une évacuation à sec. Faites couler l’eau une minute dans chaque appareil peu utilisé et regardez l’état du joint au sol.' },
    { q: 'Répondez-vous aux appels en urgence le dimanche à Athis-Mons ?', a: 'Oui, sept jours sur sept, sans supplément. Dites **urgence** si des blattes circulent en plein jour, si un nourrisson dort près de la cuisine ou si un établissement reçoit du public. Nous vous annonçons le premier créneau réel et ce qu’il faut préparer d’ici là.' },
    { q: 'Quelles communes voisines d’Athis-Mons couvrez-vous ?', a: 'Au nord, [Ablon-sur-Seine](/cafards/ablon-sur-seine) et [Villeneuve-le-Roi](/cafards/villeneuve-le-roi) ; au sud-ouest, [Savigny-sur-Orge](/cafards/savigny-sur-orge) ; de l’autre côté de la Seine, [Vigneux-sur-Seine](/cafards/vigneux-sur-seine). Pour Juvisy-sur-Orge, Draveil ou Paray-Vieille-Poste, consultez [les cafards dans l’Essonne](/cafards/essonne).' },
    { q: 'Pourquoi choisir une société de désinsectisation plutôt qu’un produit de supermarché ?', a: 'Parce que le produit n’identifie rien. Un technicien certifié détermine l’espèce, retrouve l’abri, choisit la méthode et revient selon le devis. Vous pouvez commencer sans dépenser un centime : une photo au **07 68 07 72 19** suffit pour savoir si une visite se justifie.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_ATHIS,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Brun ou noir ? Les cafards d’Athis-Mons (91200) en sept réponses',
      points: [
        '**Il est brun et file** : blatte germanique, cherchez côté cuisine.',
        '**Il est noir et traîne** : blatte orientale, descendez à la cave ou à la buanderie.',
        '**Il est dehors** : photo avant tout, ce n’est peut-être pas un cafard.',
        '**Le voisin en a aussi** : bailleur ou syndic, le même jour, par écrit.',
        '**Le budget** : dès 120 € TTC pour un T1 ou un T2, devis gratuit pour le reste ([tarifs](/tarifs/cafards)).',
        '**Le délai** : une semaine ou plus avant que l’appât ne fasse nettement baisser la colonie.',
        '**La suite** : pièges relevés, passages refermés, un an de garantie.',
      ],
    },
    barometre: 'Altitudes et cours d’eau viennent de Wikipédia, logements et ménages de l’Insee, biologie des blattes d’une université et d’articles encyclopédiques. Le croisement entre relief et recherche de l’insecte est notre méthode de visite, non une statistique : aucune carte publique des cafards n’existe pour Athis-Mons à notre connaissance.',
    interventionNote: 'Ci-dessous, des photos prises lors de nos interventions en Île-de-France, piste brune et piste noire confondues. Pour savoir ce que nous faisons dans chaque cas, parcourez aussi la page [traitement professionnel des cafards](/services/cafards-blattes).',
    methodes: {
      titre: 'Cuisine sur le plateau, buanderie sur le coteau : adapter le traitement anti-cafards',
      intro: 'Le matériel tient dans le même véhicule, mais nous n’en sortons pas toujours la même chose. Tout dépend de la piste confirmée par les pièges.',
      items: [
        { t: 'Le gel, première réponse à la piste brune', x: 'La blatte germanique le consomme près de son abri. Selon l’université de Californie, ce type d’appât surpasse les pulvérisations. Nous le renouvelons s’il a été mangé, signe encourageant et non mauvaise nouvelle.' },
        { t: 'Le traitement du bas de mur, pour la piste noire', x: 'Dans une cave ou une buanderie, un titulaire du **Certibiocide** peut appliquer un insecticide au pied des murs et dans les fissures. Le sol doit être dégagé et sec, les enfants et les animaux éloignés.' },
        { t: 'La vapeur sèche, dans les deux cas', x: 'Elle atteint les étuis cachés dans un joint ou une rainure sans déposer d’insecticide. Nous la réservons aux surfaces solides : carrelage, métal, maçonnerie saine.' },
        { t: 'Le colmatage, avec un matériau différent', x: 'Mousse, mastic ou mortier : un percement de cuisine n’est pas une fissure de cave. Et une grille neuve sur une bonde rend plus de services qu’un bouchon définitif.' },
        { t: 'Ce que nous écartons', x: 'La bombe vidée au hasard. Elle chasse les blattes brunes vers la gaine et atteint mal les noires dans leurs évacuations. Les recettes de placard ne font guère mieux : voir [remèdes maison contre les cafards](/blog/cafards-remedes-maison-acide-borique-bicarbonate).' },
      ],
    },
    pourquoi: {
      titre: 'Faire appel à nous contre les cafards d’Athis-Mons : six engagements vérifiables',
      items: [
        { t: 'Nommer l’insecte', x: 'L’espèce figure sur le devis et sur l’attestation. Vous pouvez contrôler vous-même avec une photo.' },
        { t: 'Montrer la piste', x: 'Mues, déjections, jeunes insectes : le technicien vous fait voir les indices au lieu de les résumer.' },
        { t: 'Ne pas traiter pour rien', x: 'Une fausse alerte reste une fausse alerte. Nous vous le disons au téléphone quand l’image est claire.' },
        { t: 'Parler au bon interlocuteur', x: 'Famille, bailleur, conseil syndical : le même constat, avec les mots qui conviennent à chacun.' },
        { t: 'Employer des produits encadrés', x: 'Les insecticides professionnels sont appliqués par des techniciens titulaires du **Certibiocide**, dans les zones nécessaires.' },
        { t: 'Tenir le prix écrit', x: 'Pas de majoration du soir, pas de ligne surprise. Toute zone ajoutée passe par votre accord préalable.' },
      ],
    },
    attente: {
      titre: 'Avant le technicien à Athis-Mons : protéger les indices, protéger les enfants',
      faire: [
        'Photographier l’insecte **avec une pièce de monnaie**.',
        'Noter l’**étage et la pièce** de chaque observation.',
        'Demander aux **voisins du dessus et du dessous** s’ils ont vu la même chose.',
        'Mettre **biberons et goûters** dans une boîte fermée.',
        'Libérer l’accès à la **bonde**, à la trappe ou à la gaine.',
      ],
      eviter: [
        'Laver la **cave à grande eau** la veille du rendez-vous.',
        'Poser un appât **à hauteur d’enfant**.',
        'Boucher une **évacuation** pour empêcher les insectes de monter.',
        'Accuser un **commerce** ou un étage sans capture.',
        'Mélanger dans un même sachet **insectes bruns et noirs** : leur lieu de découverte compte.',
      ],
      note: 'Vous vivez en appartement et vous ignorez d’où ils sortent ? Ce dossier passe les explications en revue : [cafards en appartement, causes et solutions](/blog/cafards-appartement-causes-solutions).',
    },
    tarifsIntro: 'Une cuisine de troisième étage et une buanderie semi-enterrée ne demandent ni le même temps ni le même produit. Nous chiffrons donc la piste, pas la réputation du quartier. Votre devis gratuit mentionne l’espèce, les pièces, la méthode retenue et les contrôles prévus.',
    garantie: {
      titre: 'Un an de garantie sur le traitement des cafards à Athis-Mons, avec une question en cas de retour',
      paras: [
        'Si un insecte réapparaît, nous vous demanderons sa couleur avant toute chose. Même espèce, même endroit : la **garantie** s’applique, nous contrôlons la zone et reprenons l’appât si nécessaire. Cette couverture d’un an est inscrite sur vos documents, avec la date de départ.',
        'Autre espèce ou autre pièce : il s’agit peut-être d’une histoire nouvelle. Une blatte noire à la cave, huit mois après des blattes brunes en cuisine, n’indique pas un échec du premier **traitement**. Nous l’expliquons, photo à l’appui, et vous décidez de la suite avec un devis séparé.',
      ],
    },
    pros: {
      titre: 'Commerces, hôtels, bureaux et Ehpad d’Athis-Mons : des cafards sur deux niveaux',
      intro: 'Un établissement possède presque deux bâtiments en un : la salle que le public voit et le sous-sol ou la réserve que personne ne visite. Nous inspectons les deux, puis nous remettons un seul rapport.',
      items: [
        { t: 'Restaurants et boulangeries', x: 'Four, comptoir et plonge pour la piste brune ; siphons et réserve basse pour la noire. Le règlement (CE) 852/2004 demande des procédures documentées, notre registre y contribue.' },
        { t: 'Hôtels', x: 'Une chambre et ses voisines de colonne, l’office, la lingerie. Une fiche par étage évite les oublis lors des changements d’équipe.' },
        { t: 'Bureaux et locaux d’activité', x: 'La cuisine du personnel concentre l’attention, mais nous ouvrons aussi le local d’entretien, où une évacuation peut sécher sans bruit.' },
        { t: 'Ehpad et foyers', x: 'Date fixée avec la direction, chambres occupées traitées à l’appât autant que possible, cuisine en dehors des repas. Voir également [le plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles), utile à toute cuisine collective.' },
      ],
    },
    prevention: {
      titre: 'Du garage à la cuisine, cinq précautions contre les cafards dans un foyer d’Athis-Mons',
      items: [
        { t: 'Contre la piste brune : la chaleur', x: 'Passez un chiffon sous le grille-pain et la cafetière chaque dimanche. Un appareil propre reste tiède, mais il ne nourrit plus personne.' },
        { t: 'Contre la piste brune : les achats', x: 'Meuble de cuisine ou console de jeux d’occasion : une lampe dans les aérations avant l’entrée au salon.' },
        { t: 'Contre la piste noire : l’humidité', x: 'Aérez le niveau bas, posez les cartons sur une étagère, faites réparer la bonde. Un sol visible se surveille d’un regard.' },
        { t: 'Contre la piste noire : l’eau des siphons', x: 'Un verre d’eau de temps en temps dans l’évacuation oubliée maintient le bouchon qui bloque le passage.' },
        { t: 'Contre les deux : la mémoire', x: 'Conservez une note avec les dates, les photos et les produits employés. Au prochain doute, vous ne repartirez pas de zéro.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Athis-Mons (91200) : dites-nous la couleur, nous préparons le matériel',
      paras: [
        'Un biberon visité pendant la nuit, des insectes en plein jour sur la table, une cuisine professionnelle à rouvrir : appelez sans chercher à tout nettoyer. En situation d’**urgence**, deux informations suffisent pour préparer la sacoche : la couleur de l’insecte et la pièce où il se trouve.',
        'Au **07 68 07 72 19**, par téléphone ou sur WhatsApp, un **exterminateur** formé vous indique les gestes à faire tout de suite et le créneau disponible. Pour une adresse en pente, sur le coteau, signalez si l’entrée se trouve en haut ou en bas : le matériel arrivera du bon côté.',
      ],
    },
    mairieNote: 'Pour un logement privé, la mairie d’Athis-Mons n’est pas votre premier contact : prévenez le **bailleur**, le **syndic** ou, si vous êtes propriétaire, l’entreprise de votre choix. Des insectes qui sortent d’une bouche sur la voie publique se signalent en revanche à la commune, avec l’adresse précise et une photo.',
  },
}

export default fiche
