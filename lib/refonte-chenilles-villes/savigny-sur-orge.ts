// Chenilles processionnaires à Savigny-sur-Orge : refonte des pages chenilles par ville (23/12/2026).
// Angle : une ville de maisons, où l’arbre d’un jardin concerne les parcelles autour. Faits sur la ville : geo.api.gouv.fr (91600 :
// 37 601 habitants, 6,97 km², 5 394 hab/km²), Insee RP 2023 (8 833 maisons, 50,0 % ; 62,4 % de propriétaires, 20,2 ans d’ancienneté
// moyenne ; 5 211 résidences de 5 pièces ou plus), dossier maquettes/outils/derat-blocs/dossiers/savigny-sur-orge.txt (Wikipédia :
// quartiers, relief, Orge 3,3 km, Yvette 900 m à Grand-Vaux, canaux et douves du parc du lycée, bassins de retenue, limites),
// OpenStreetMap via infos.py (parcs, squares), IGN BD Forêt V2 (0 ha). Aucune essence d’arbre connue dans un lieu nommé.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, PREF78_RAMBOUILLET, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('91589', 'Savigny-sur-Orge')
const WIKI_SAVIGNY = wiki('Savigny-sur-Orge', 'situation, relief, hydrographie, quartiers')
const INSEE = { label: 'Insee, dossier complet, Savigny-sur-Orge (91589) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91589' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'À Savigny-sur-Orge, un logement sur deux est une maison. Entre deux clôtures, un seul pin suffit : le nid est chez l’un, la terrasse exposée chez l’autre, et la file de chenilles passe sous le portail du troisième. Nous reconnaissons l’espèce sur vos photos, enlevons les nids avant qu’ils ne se vident, posons un collier sur le tronc si nécessaire et vous indiquons quoi surveiller l’année suivante.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Savigny-sur-Orge (91600), ville de jardins mitoyens',
    paras: [
      'Avec **37 601 habitants** pour 6,97 km² (Insee), Savigny-sur-Orge s’est bâtie en remontant : le vieux centre près de l’Orge, puis le lotissement des coteaux à l’arrivée du chemin de fer, enfin le plateau. Wikipédia rappelle que ces pentes portaient des vignes et des vergers. Les Saviniens y ont construit des maisons, planté des haies, des fruitiers, parfois un conifère d’ornement offert un jour de Noël et devenu plus haut que le toit.',
      'C’est ce dernier arbre qui nous intéresse. L’IGN ne recense pas de forêt de pins dans la commune, et l’on pourrait croire l’affaire réglée. Or le papillon femelle de la processionnaire du pin se dirige vers les silhouettes d’arbres qui se découpent sur un fond clair, selon le ministère de l’Agriculture. Un pin noir au milieu d’un quartier pavillonnaire correspond à cette description mieux qu’un arbre perdu dans un bois. Les chênes, eux, accueillent une autre espèce, plus discrète, collée à leur écorce.',
      'Allo Nuisible IDF est une **société de lutte contre les chenilles processionnaires** basée à Saint-Maurice, dans le Val-de-Marne, et intervient à Savigny sept jours sur sept. Un nid accessible est retiré et détruit **dès 89 € TTC** : voyez [notre service chenilles processionnaires](/services/chenilles-processionnaires). Un doute sur ce qui bourdonne dans la haie ou sous le toit de l’abri ? La page [nids de guêpes à Savigny-sur-Orge](/destruction-nid-guepes/savigny-sur-orge) vous aidera à faire la différence.',
    ],
  },
  chiffres: [
    { valeur: '50,0 %', texte: 'des logements de Savigny-sur-Orge sont des maisons (8 833 sur 17 656). Ce relevé porte sur l’habitat et non sur les arbres, mais il explique pourquoi la question se règle ici, d’abord, entre voisins.', source: INSEE },
    { valeur: '20,2 ans', texte: 'd’ancienneté moyenne pour les ménages propriétaires de leur logement. Bien assez pour qu’un petit conifère planté à l’arrivée devienne un arbre que l’on ne traite plus depuis un escabeau.', source: INSEE },
    { valeur: '3,3 km', texte: 'd’Orge en limite sud et sud-est de la commune, auxquels s’ajoute une boucle de l’Yvette à Grand-Vaux : des berges à regarder au printemps.', source: WIKI_SAVIGNY },
    { valeur: '8 heures', texte: 'au plus pour voir apparaître une réaction de la peau après un contact avec les poils. L’œil réagit plus vite, en une à quatre heures.', source: SANTE_FR },
  ],
  quartiers: {
    titre: 'Chenilles processionnaires à Savigny-sur-Orge : cinq promenades pour lever les yeux',
    intro: 'Plutôt qu’une liste de rues, voici cinq décors saviniens et la bonne façon d’y observer les arbres. Nous ne disposons d’aucun relevé public qui dirait où poussent les pins et les chênes de la ville : ces repères servent à vérifier, pas à désigner un endroit.',
    zones: [
      {
        nom: 'La voie verte de l’Orge et ses prairies',
        texte: 'Chemin en courbe, herbes hautes, tramway T12 au loin : la **voie verte** invite à marcher ou à rouler le nez au vent. De janvier à mai, passez vite sous les pins ; d’avril à juillet, faites de même sous les chênes. Une halte se fait en plein soleil, sur l’herbe dégagée, plutôt que contre un tronc. Si une colonne de chenilles coupe le chemin, descendez de vélo et faites demi-tour : rouler dessus disperse leurs poils.',
        photo: photoVille('savigny-sur-orge', 'voie-verte.jpg', 'La voie verte de l’Orge à Savigny-sur-Orge, chemin en courbe entre les prairies', 'La **voie verte de l’Orge** à Savigny : au printemps, choisissez une pause au milieu de la prairie plutôt qu’au pied d’un arbre.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Voie_verte_de_l%27Orge_%C3%A0_Savigny._Tramway_T_12_en_arri%C3%A8re-plan.jpg'),
      },
      {
        nom: 'Le centre ancien, le château et ses douves',
        texte: 'Au point bas de la ville, l’ancien **château** abrite un lycée ; son parc garde deux canaux et des douves. Un établissement scolaire a son propre gestionnaire : un élève ou un riverain qui aperçoit un nid prévient l’accueil, sans entrer dans la partie arborée. Autour, regardez aussi les jardins : sur une petite parcelle, un arbre d’une dizaine de mètres surplombe vite trois propriétés à la fois.',
        photo: photoVille('savigny-sur-orge', 'chateau.jpg', 'Le château de Savigny-sur-Orge, sa tour ronde et ses douves au soleil couchant', 'Le **château et ses douves**, aujourd’hui un lycée : un nid aperçu dans un établissement se signale à son accueil.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Savigny_-_Savigny-sur-Orge_%28FR91%29_-_2024-04-17_-_1.jpg'),
      },
      {
        nom: 'Le square du Capitaine-Jean-d’Hers et les squares de quartier',
        texte: 'Une pelouse, un sentier, un grand arbre et des jeux au fond : le **square du Capitaine-Jean-d’Hers** ressemble à ces lieux où l’on s’assoit sans regarder en l’air. Prenez l’habitude inverse. Avant d’étaler la couverture, un regard vers les branches, un autre sur l’écorce. OpenStreetMap recense aussi le square Albert-Ier et le parc de Champagne. Pour un espace public, la mairie est le bon contact.',
        photo: photoVille('savigny-sur-orge', 'square-pelouse.jpg', 'Pelouse, sentier de terre et grand arbre du square du Capitaine-Jean-d’Hers à Savigny-sur-Orge, aire de jeux au fond', 'Le **square du Capitaine-Jean-d’Hers**, sa pelouse et ses jeux : le bon réflexe au printemps est de regarder le tronc avant de s’asseoir.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_Capitaine_Jean_Hers_-_Savigny-sur-Orge_%28FR91%29_-_2024-04-20_-_2.jpg'),
      },
      {
        nom: 'Les coteaux, le Plateau et les Cherchefeuilles',
        texte: 'Meulière, grille, jardin planté : les coteaux ont été lotis avant le reste, puis sont venus le **Plateau** et les **Cherchefeuilles**. D’une parcelle à l’autre, les cimes se touchent parfois sans tenir compte des limites. Nous conseillons d’y raisonner à trois ou quatre maisons. Le **traitement** d’un pin à côté d’un pin oublié n’apporte qu’un demi-résultat.',
        photo: photoVille('savigny-sur-orge', 'maison-meuliere.jpg', 'Une maison de meulière derrière une grille et un jardin arboré à Savigny-sur-Orge', 'Une **maison de meulière et son jardin arboré** : depuis le trottoir, un voisin voit parfois un nid que le propriétaire n’a pas remarqué.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Savigny-sur-Orge_027.jpg'),
      },
      {
        nom: 'Grand-Vaux, dans la boucle de l’Yvette',
        texte: 'Au sud-ouest, l’**Yvette** dessine une boucle de neuf cents mètres autour de **Grand-Vaux**, grand ensemble de barres et de tours. Ici, la question change d’échelle : au pied d’un immeuble, un nid concerne des dizaines de fenêtres. Un locataire n’a rien à décrocher. Il photographie l’arbre depuis chez lui, note le nom du bâtiment et transmet le tout au bailleur ou au syndic, qui commande le traitement.',
        photo: photoVille('savigny-sur-orge', 'grand-vaux.jpg', 'Immeubles et tour du quartier de Grand-Vaux à Savigny-sur-Orge', '**Grand-Vaux** et ses immeubles : une photo prise d’un étage aide le gestionnaire à situer le nid dans l’arbre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Paul_Gauguin_-_Savigny-sur-Orge_(FR91)_-_2024-04-17_-_2.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître une chenille processionnaire dans un jardin de Savigny-sur-Orge',
    intro: 'Une chenille poilue n’est pas forcément processionnaire. Trois questions trient déjà bien : sur quel arbre ? en quel mois ? seule ou en file ? Comparez ensuite avec ces quatre photos, puis, si l’insecte ne ressemble à rien de tout cela, passez par [notre aide à l’identification](/identifier-nuisible).',
    items: [
      {
        nom: 'Elles se suivent à la queue leu leu dans l’herbe',
        texte: 'C’est la fin du séjour dans le pin. Les chenilles, brunes avec des taches rougeâtres, jusqu’à 40 mm, cherchent un sol où se transformer en chrysalides. En mars ou en avril, d’après Wikipédia, elles descendent toutes ensemble. Dans un jardin savinien, la file longe un muret, une bordure, le bas d’un portail. Elle peut donc finir sa route chez quelqu’un qui n’a aucun pin.',
        photo: { ...PH_PROCESSION, legende: 'Des **chenilles du pin en file** : à Savigny, elles peuvent passer d’un jardin à l’autre sous une clôture.' },
      },
      {
        nom: 'Une boule blanche, haute et lumineuse',
        texte: 'On la prend parfois pour un paquet de coton accroché là par le vent. Le nid du pin est serré, blanc, installé au bout d’un rameau, du côté du soleil. Les chenilles l’occupent durant les mois froids. Un cèdre peut aussi en porter. Comptez toutes les boules avant de nous écrire : le nombre de nids entre dans le calcul du devis, au même titre que la hauteur.',
        photo: { ...PH_NID_PIN, legende: 'Un **nid de soie sur une branche de pin** : en janvier, il se repère depuis le trottoir d’en face.' },
      },
      {
        nom: 'Un paquet de chenilles contre l’écorce',
        texte: 'Sur le chêne, le nid épouse le tronc ou une grosse branche. Il change de teinte avec le temps et finit par se confondre avec le bois. Les occupantes, gris argenté d’après Wikipédia, mesurent de 25 à 35 mm au dernier stade. Elles se changent en chrysalides dans leur abri, en juin, avant l’envol du mois suivant, et laissent derrière elles une enveloppe qui pique encore longtemps.',
        photo: { ...PH_CHENE_NID, legende: 'Un **nid de processionnaires du chêne** : dans un jardin, il peut se trouver à hauteur de visage, juste derrière un salon d’été.' },
      },
      {
        nom: 'Une bande mouvante sur le tronc du chêne',
        texte: 'Entre mai et la mi-juillet, on peut surprendre les chenilles du chêne en déplacement, serrées les unes contre les autres. Le spectacle attire les enfants et les téléphones ; gardez vos distances, car leurs touffes urticantes partent avec l’air. Le retrait de ces nids demande un savoir-faire particulier, que nous décrivons dans [le retrait manuel d’un nid sur un chêne](/blog/nid-processionnaire-du-chene-retrait-manuel).',
        photo: { ...PH_CHENE_TRONC, legende: 'Des **processionnaires du chêne en marche** sur un tronc : on photographie avec le zoom, sans avancer.' },
      },
    ],
  },
  local: {
    titre: 'Un arbre, trois jardins : les chenilles processionnaires et la vie de quartier à Savigny-sur-Orge',
    paras: [
      'Commençons par la clôture, puisque tout s’y joue. Les poils des chenilles ne s’arrêtent pas au grillage. Le voisin qui a un potager sous le vent doit laver soigneusement ses légumes, celui qui étend son linge dehors le rentre, celui qui a un chien bouche le passage sous le portail. Aucun de ces gestes ne remplace le **traitement**, mais ils laissent le temps au propriétaire de l’arbre de faire venir quelqu’un. Mieux vaut une discussion en décembre qu’une dispute en mars.',
      'Le relief savinien aide à voir. Le terrain descend d’environ quatre-vingt-dix-neuf mètres près de la ferme de Champagne à trente-trois mètres au confluent de l’Yvette et de l’Orge, avec une forte pente à l’approche du centre. Depuis une rue du haut, on regarde les jardins du bas à hauteur de cime. Un facteur, un couvreur ou un promeneur peut ainsi remarquer un nid ignoré de tous. Si l’on vous en signale un, prenez-le au sérieux et demandez une photo.',
      'Il y a ensuite le calendrier de l’insecte, qui ne suit pas le nôtre. Les papillons du pin volent de fin juin à la mi-août, en pleines vacances, et personne ne les remarque. Les œufs éclosent cinq à six semaines plus tard ; les jeunes chenilles passent l’automne à grignoter les aiguilles. À la rentrée, l’arbre paraît sain. Il faut attendre les premiers froids pour que la boule blanche trahisse la colonie, et il reste alors peu de mois avant la descente.',
      'Enfin, pensons aux habitués du jardin. L’Insee dénombre 7 133 Saviniens de moins de quinze ans et 5 881 de soixante-cinq ans ou plus. Les premiers touchent à tout ; parmi les seconds, certains taillent encore leurs arbres eux-mêmes. À tous, même conseil : pas de râteau, pas de sécateur, pas d’échelle tant que l’arbre porte un nid. Quant au chien, l’ARS décrit des atteintes de la langue assez graves pour justifier un départ immédiat chez le vétérinaire.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Savigny-sur-Orge (91600) : comment nous procédons dans un jardin',
    etapes: [
      { t: 'Vous comptez, nous chiffrons', x: 'Envoyez une photo de l’arbre, une du nid agrandi au zoom, et dites-nous combien de boules ou de plaques vous voyez. Précisez la largeur du passage vers le jardin. Le prix part de **89 € TTC** pour un nid accessible ; il est de **149 € TTC** en hauteur, à la perche télescopique. Au-delà, le devis est gratuit.' },
      { t: 'Les voisins sont prévenus', x: 'Quand les branches dépassent la limite, un mot dans la boîte aux lettres évite les surprises : on y donne le jour prévu, et l’on demande de rentrer le linge et les animaux. Si l’accès passe par leur terrain, leur accord se demande avant le rendez-vous.' },
      { t: 'Les nids sont retirés, puis détruits', x: 'Le technicien travaille en combinaison, avec gants, masque et lunettes. Il détache les nids un à un et les détruit de façon sécurisée, sans rien laisser au sol. C’est le cœur du **traitement** : en hiver sur les pins, au printemps et en été sur les chênes.' },
      { t: 'L’arbre est préparé pour la suite', x: 'Un écopiège ceinture le tronc du pin s’il reste un doute sur un nid trop haut. Vous repartez avec un calendrier de surveillance et des conseils sur les nichoirs à mésanges et les pièges à phéromones de l’été. La garantie court pendant un an.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Savigny-sur-Orge (91600) : les cas types d’un quartier de maisons',
    cas: [
      { t: 'Cas type : le nid est à vous, la terrasse est au voisin', x: 'Le voisin a des démangeaisons, vous n’avez rien vu. Demandez-lui une photo prise de chez lui. S’il s’agit bien d’un nid, le **retrait des nids** se fait à votre demande, sur votre arbre. Votre voisin libère sa terrasse le temps du **traitement**.' },
      { t: 'Cas type : la maison vient d’être achetée, l’hiver commence', x: 'Les nouveaux propriétaires découvrent leur jardin sans ses feuilles. Deux boules blanches pendent dans le pin. C’est le bon moment : les chenilles sont dans l’arbre et les enfants jouent dedans. Le **traitement** peut être planifié avant les premières processions.' },
      { t: 'Cas type : l’arbre d’une maison louée', x: 'Le locataire voit la file, le propriétaire habite ailleurs. Un message daté, une photo, l’adresse : le bailleur peut nous joindre directement. Nous nous accordons ensuite avec l’occupant pour l’accès, et l’attestation est adressée à celui qui a commandé.' },
      { t: 'Cas type : quatre jardins, deux pins, un même souci', x: 'Les voisins s’entendent pour faire contrôler leurs arbres le même jour. Chacun reçoit un prix pour son propre arbre. L’intérêt est surtout pratique : on évite de nettoyer un pin à deux pas d’un autre encore occupé.' },
      { t: 'Cas type : une chenille dans le bac à sable', x: 'Fermez le bac, éloignez les enfants, regardez au-dessus : pin, chêne, rien ? Une photo de l’insecte permet de savoir s’il s’agit d’une processionnaire. Si oui, ne réutilisez pas le bac sans avis ; des poils invisibles à l’œil nu ont pu y tomber.' },
    ],
  },
  quiPaie: {
    titre: 'Nid chez soi, chez le voisin ou dans la rue : qui agit à Savigny-sur-Orge ?',
    paras: [
      '**62,4 % des ménages** de la commune sont propriétaires de leur logement (Insee, 2023). Pour une maison, la réponse tient donc en une ligne : l’arbre qui pousse dans votre jardin est à votre charge, et l’ARS Île-de-France recommande de s’adresser à une entreprise spécialisée ou à un professionnel qualifié. Pour un appartement, l’arbre des parties communes se traite par l’intermédiaire du syndic, sur devis.',
      'L’arbre du voisin est le cas le plus délicat. Vous ne pouvez ni entrer chez lui ni couper ce qui dépasse à sa place. Parlez-lui, montrez la photo, laissez une trace écrite datée. S’il refuse d’agir, demandez à la mairie quelles règles s’appliquent, et sollicitez un **conciliateur de justice** pour chercher un accord. Si vous êtes locataire, écrivez à votre bailleur ; l’ADIL vous informera sur le partage des frais.',
      'La loi n’ignore pas le sujet. Un décret du 25 avril 2022 range les deux processionnaires parmi les espèces nuisibles à la santé humaine, le préfet peut prendre un arrêté, le maire en assure l’application locale. Les mesures vont parfois loin : au printemps 2026, dans les Yvelines, une partie de la **forêt de Rambouillet** a été fermée au public jusqu’au 1er juin à cause d’une prolifération de chenilles du chêne. Cet exemple ne concerne pas Savigny ; pour la règle locale, adressez-vous à la mairie.',
    ],
  },
  faq: [
    { q: 'Mon voisin a un nid de chenilles dans son pin : puis-je l’obliger à le retirer ?', a: 'Pas directement. Commencez par un échange, puis un courrier daté avec photo. Demandez à la mairie si un arrêté s’applique, car le maire fait respecter la réglementation sanitaire sur sa commune. Le conciliateur de justice peut ensuite vous aider à trouver un accord.' },
    { q: 'Une branche infestée dépasse au-dessus de mon jardin : puis-je la couper ?', a: 'Non, ne la coupez pas vous-même. L’arbre appartient à votre voisin, et une branche qui tombe avec son nid répand des poils chez vous. Reculez la table et les jeux, prévenez-le par écrit et proposez que le technicien accède aussi par votre côté.' },
    { q: 'Les chenilles peuvent-elles passer du jardin d’à côté au mien ?', a: 'Oui. Au moment de la procession, les chenilles du pin marchent jusqu’à un sol meuble et chaud. Une clôture grillagée ou un portail ne les retient pas. Si vous voyez la file entrer, ne l’écrasez pas : isolez la zone et cherchez avec votre voisin l’arbre de départ.' },
    { q: 'Quel est le prix d’un traitement dans le jardin d’un pavillon à Savigny-sur-Orge ?', a: '**Dès 89 € TTC** quand le nid est accessible, **149 € TTC** quand il faut la perche télescopique. Le devis gratuit prend en compte le nombre de nids, la hauteur et l’espèce. Vous trouverez [les tarifs chenilles](/tarifs/chenilles-processionnaires) sur la page dédiée.' },
    { q: 'La voie verte de l’Orge est-elle à éviter au printemps ?', a: 'Non, il suffit d’adapter la halte. Restez sur le chemin, tenez le chien en laisse et évitez de stationner sous un pin de janvier à mai ou sous un chêne d’avril à juillet. À vélo, contournez toute file plutôt que de rouler dessus.' },
    { q: 'Que faire si je vois un nid près de l’Yvette, à Grand-Vaux ?', a: 'Repérez d’abord si l’arbre se trouve au pied d’un immeuble ou sur la berge publique. Dans le premier cas, contactez le bailleur ou le syndic ; dans le second, la mairie. Joignez une photo et le nom du bâtiment le plus proche.' },
    { q: 'Notre jardin a un bassin : les chenilles y viennent-elles boire ?', a: 'Non, l’eau n’explique pas leur présence. Elles restent dans leur arbre, qui les nourrit, et n’en descendent que pour s’enterrer dans le cas du pin. En revanche, des poils peuvent retomber sur la surface ; évitez d’y plonger les mains tant qu’un nid est au-dessus.' },
    { q: 'Existe-t-il une forêt de pins à Savigny-sur-Orge ?', a: 'La BD Forêt de l’IGN n’en recense pas. Les pins éventuels sont donc des arbres de jardin, de résidence ou d’alignement. Cela ne vous met pas à l’abri, puisque les pontes se concentrent sur les lisières et les arbres isolés.' },
    { q: 'Les anciens vergers des coteaux risquent-ils d’être attaqués ?', a: 'Non pour les deux processionnaires traitées ici : celle du pin vit sur les pins et parfois les cèdres, celle du chêne uniquement sur les chênes. Une toile dans un pommier ou un cerisier appartient à une autre espèce. Envoyez-nous une photo si vous hésitez.' },
    { q: 'Mon pin mesure plus haut que ma maison : est-ce encore possible à la perche ?', a: 'Cela dépend de la hauteur du nid et de la place au sol. La perche télescopique permet de travailler depuis la pelouse, comme sur notre chantier filmé à Versailles. Si elle ne suffit pas, nous proposons un devis avec nacelle, à condition que l’accès le permette.' },
    { q: 'Le passage vers mon jardin est étroit : est-ce un obstacle ?', a: 'Rarement pour un travail à la main ou à la perche, qui se transporte à pied. Pour une nacelle, la largeur du portail devient décisive. Mesurez-la et indiquez-la dans votre message : nous vous dirons tout de suite quelle solution est réaliste.' },
    { q: 'Peut-on tailler une haie si le pin voisin est occupé ?', a: 'Reportez la taille. Les poils tombés sur le feuillage s’envolent quand on le secoue. Après le **traitement**, portez tout de même des gants, des manches longues et des lunettes pour la première coupe, puis lavez vos vêtements à part.' },
    { q: 'Les légumes du potager sont-ils perdus ?', a: 'Pas nécessairement. L’ARS Île-de-France recommande de bien laver les fruits et légumes du jardin quand des arbres proches sont infestés. Rincez longuement, portez des gants pour la cueillette et laissez de côté ce qui se trouve juste sous le nid.' },
    { q: 'Comment laver des vêtements qui ont touché des chenilles ?', a: 'Au-dessus de 60 °C, indique l’ARS d’Auvergne-Rhône-Alpes, et sans les mélanger au reste. Retirez-les sans les secouer, puis prenez une douche en rinçant les cheveux. Un ruban adhésif aide à enlever les poils restés sur la peau.' },
    { q: 'Mon œil pique depuis une heure après avoir jardiné : qui appeler ?', a: 'Un médecin, sans attendre que cela passe, ou le centre antipoison au **01 40 05 48 48**. Un poil logé dans l’œil peut provoquer des lésions sérieuses, prévient l’ARS Île-de-France. Ne frottez pas. En cas de gêne respiratoire, composez le **15** ou le **112**.' },
    { q: 'À quel âge les chenilles commencent-elles à piquer ?', a: 'À partir du troisième de leurs cinq stades. Pour le pin, Wikipédia situe cette étape environ un mois et demi après l’éclosion. Avant, elles ne portent pas encore ces poils ; mais comme on les découvre en général plus tard, considérez toute chenille en groupe comme urticante.' },
    { q: 'Les mésanges peuvent-elles protéger mon jardin ?', a: 'Elles y contribuent. La mésange charbonnière mange même des chenilles âgées, d’après Wikipédia. Un nichoir posé à l’automne sur un mur calme est une bonne idée, à condition de ne pas compter sur lui seul quand un nid est déjà visible.' },
    { q: 'Pourquoi avons-nous des chenilles cette année et pas la précédente ?', a: 'Parce que leurs populations varient. Pour le pin, le ministère de l’Agriculture décrit des pics d’un à trois ans, suivis de cinq à huit années plus calmes. De plus, des chrysalides peuvent rester au repos une année supplémentaire dans le sol.' },
    { q: 'Quelles communes proches de Savigny-sur-Orge couvrez-vous ?', a: 'Toutes celles qui l’entourent. Nos pages détaillent la situation à [Viry-Châtillon](/chenilles-processionnaires/viry-chatillon), au sud-est de l’autre côté de l’Orge, et à [Athis-Mons](/chenilles-processionnaires/athis-mons), au nord-est. Juvisy, Morsang, Villemoisson, Épinay-sur-Orge, Longjumeau, Morangis et Paray-Vieille-Poste complètent le tour.' },
    { q: 'Une file de chenilles est devant ma porte un dimanche : que faire ?', a: 'Sortez par une autre issue si possible, fermez les fenêtres et gardez les animaux dedans. C’est une **urgence** que vous pouvez nous signaler sept jours sur sept, au 07 68 07 72 19 ou sur WhatsApp. Ne versez rien dessus et ne balayez pas.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE, WIKI_SAVIGNY, IGN_BDFORET, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, WIKI_PIN, WIKI_CHENE, PARIS_CHENILLES, SENAT_DECRET, PREF78_RAMBOUILLET],
  blocs: {
    essentiel: {
      titre: 'Chenilles processionnaires à Savigny-sur-Orge (91600) : ce qu’un propriétaire doit savoir',
      points: [
        '**Votre arbre, votre décision** : le nid d’un jardin privé se traite à la demande du propriétaire.',
        '**Un pin isolé** attire davantage la ponte qu’un arbre au milieu d’un bois.',
        '**Décembre et janvier** : le bon moment pour compter les nids du pin.',
        '**Avril à juillet** : la période à surveiller sur les chênes.',
        '**89 € TTC** pour un nid accessible, **149 € TTC** en hauteur à la perche, devis gratuit pour le reste.',
        '**Prévenez vos voisins** : les poils franchissent les clôtures.',
        '**Garantie d’un an**, déplacement 7j/7, aucun insecticide employé.',
      ],
    },
    barometre: 'Nous citons nos sources une par une, au bas de cette page : agences régionales de santé, ministère de l’Agriculture, Ville de Paris, Insee, IGN, Wikipédia. Quand une donnée n’existe pas pour Savigny, comme le nombre de pins, nous le disons. Pour prolonger la lecture : [la processionnaire du pin, son nid et son cycle](/blog/chenille-processionnaire-du-pin).',
    interventionNote: 'Vous voulez voir le geste avant de décider ? Nous avons filmé un chantier à **Versailles**, dans un pin puis dans des cèdres : le technicien reste au sol et décroche les nids à la perche télescopique. C’est un vrai chantier, contrairement aux cas types de cette page, écrits pour vous aider à vous situer.',
    methodes: {
      titre: 'Du nid au papillon : cinq façons d’agir contre les chenilles processionnaires à Savigny-sur-Orge',
      intro: 'Chaque outil vise un moment de la vie de l’insecte. Dans un jardin, un **traitement** complet en combine deux ou trois sur une année.',
      items: [
        { t: 'L’hiver : l’échenillage du pin', x: 'C’est le geste principal. Les chenilles sont dans leur nid, on enlève le tout. Wikipédia conseille d’agir après une nuit fraîche, quand la colonie est au complet à l’intérieur.' },
        { t: 'Avant la descente : le collier', x: 'L’**écopiège** entoure le tronc et détourne les chenilles vers un sac. Il protège la pelouse quand un nid a échappé au retrait. Il se pose avant les processions, qui peuvent débuter en février.' },
        { t: 'Au printemps et en été : le chêne', x: 'Les plaques de soie sont détachées de l’écorce avec précaution, puis détruites. L’**élimination des nids** compte ici doublement, car la colonie y reste jusqu’à l’envol des papillons.' },
        { t: 'En été : le piège à phéromones', x: 'Il attire les mâles du pin pendant leur vol. L’ARS d’Auvergne-Rhône-Alpes conseille de l’installer autour des arbres en août. C’est un outil de prévention.' },
        { t: 'À l’automne : les nichoirs', x: 'Mésanges pour les chenilles, gîtes à chauves-souris pour les papillons. Ils complètent le **traitement**, sans s’y substituer. D’autres idées dans [traiter et prévenir les processionnaires](/blog/chenilles-processionnaires-traitement-prevention).' },
      ],
    },
    pourquoi: {
      titre: 'Ce que notre équipe apporte aux jardins de Savigny-sur-Orge',
      items: [
        { t: 'Un avis franc sur photo', x: 'Si la chenille n’est pas une processionnaire, nous vous le disons, et vous n’avez rien à payer.' },
        { t: 'Un prix par arbre', x: 'Il est annoncé avant le rendez-vous, ce qui permet à chaque voisin de décider pour lui.' },
        { t: 'Une tenue complète', x: 'Combinaison, gants, masque, lunettes : la même exigence pour un nid bas que pour un nid haut.' },
        { t: 'Un travail sans pulvérisation', x: 'Notre **traitement** est mécanique : vos massifs et votre potager ne reçoivent aucun insecticide.' },
        { t: 'Des conseils qui servent après', x: 'Dates à retenir, emplacement du nichoir, choix d’une essence : vous gardez la main sur votre jardin.' },
        { t: 'Un an de garantie', x: 'Elle vaut pour nos interventions contre les chenilles processionnaires.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Savigny-sur-Orge : protéger sa famille et ses voisins',
      faire: [
        'Rentrer le **linge** et fermer les fenêtres côté arbre.',
        'Condamner le **bac à sable** et déplacer les jeux.',
        'Boucher le passage du **chien** sous le portail.',
        'Laisser un **mot aux voisins** les plus proches.',
        'Noter où la **file** s’est enfoncée dans la terre.',
      ],
      eviter: [
        'Sortir le **souffleur** ou le râteau.',
        'Poser une **échelle** contre le tronc.',
        'Tirer sur le nid avec un **outil de jardin**.',
        'Écraser les chenilles avec la **semelle**.',
        'Composter les **aiguilles** ramassées sous le nid.',
      ],
      note: 'Un chien ou un chat a mordu une chenille ? Mettez des gants, ne frottez pas, partez chez le vétérinaire. Les centres antipoison vétérinaires répondent aussi, au 04 78 87 10 40 ou au 02 40 68 77 40, chaque jour de 8 h 30 à minuit.',
    },
    tarifsIntro: 'Le prix dépend de votre arbre, pas de la surface de votre jardin : hauteur du nid, nombre de nids, pin ou chêne. À Savigny-sur-Orge, un message avec deux photos suffit pour obtenir un premier montant. Si plusieurs voisins sont concernés, envoyez une photo par arbre.',
    garantie: {
      titre: 'Chenilles à Savigny-sur-Orge : notre intervention est garantie un an',
      paras: [
        'La garantie accompagne le **traitement** réalisé sur votre arbre pendant **un an**. Un nid réapparaît ? Une photo, la date de notre passage, et nous reprenons le dossier ensemble. Demandez au moment du devis ce qui est couvert, arbre par arbre : tout est plus simple quand c’est écrit.',
        'Elle ne peut pas s’étendre au pin d’à côté. C’est l’une des raisons pour lesquelles les voisins tiennent une si grande place sur cette page : un papillon peut parcourir quelques kilomètres, et l’arbre non traité de la parcelle voisine reste une source possible l’année suivante.',
      ],
    },
    pros: {
      titre: 'Résidences, commerces et établissements de Savigny-sur-Orge : gérer plusieurs arbres à la fois',
      intro: 'Toute la ville n’est pas pavillonnaire : l’Insee y compte 8 632 appartements. Un gestionnaire n’a pas la même vue d’ensemble qu’un propriétaire de maison, et nous adaptons la méthode.',
      items: [
        { t: 'Copropriétés', x: 'Un gardien ou un conseiller syndical photographie les arbres en décembre. Nous établissons le devis du **traitement** à partir de ces images, complétées sur place si besoin.' },
        { t: 'Bailleurs et maisons louées', x: 'L’accès se règle avec l’occupant, la facture et l’attestation avec le bailleur. Chacun sait ce qu’il a à faire.' },
        { t: 'Restaurants et commerces avec terrasse', x: 'Pour un arbre au-dessus des tables, mieux vaut un **traitement** en dehors des heures de service : la terrasse reste fermée pendant le retrait.' },
        { t: 'Gestionnaires d’écoles, de crèches et d’Ehpad', x: 'Le ministère de la Santé cite la cour d’école parmi les lieux où la destruction peut être imposée si l’impact sanitaire est manifeste. Un contrôle annuel des arbres évite d’en arriver là.' },
      ],
    },
    prevention: {
      titre: 'Une année sans surprise : prévenir les chenilles processionnaires à Savigny-sur-Orge',
      items: [
        { t: 'Janvier : le tour des pins', x: 'Regardez aussi celui du voisin depuis chez vous, et dites-lui ce que vous voyez.' },
        { t: 'Avril : le tour des chênes', x: 'Inspectez l’écorce à distance, surtout sous les grosses branches.' },
        { t: 'Août : le piège à papillons', x: 'Demandez-nous s’il est utile chez vous et où le placer.' },
        { t: 'Octobre : le nichoir', x: 'Un emplacement calme, à l’abri des chats, avant que les mésanges ne cherchent un logement.' },
        { t: 'Avant toute plantation', x: 'Un pin planté petit finit par dominer un jardin : pensez à la chambre d’enfant et à la terrasse du voisin avant de choisir.' },
      ],
    },
    urgence: {
      titre: 'Chenilles processionnaires à Savigny-sur-Orge (91600) : que faire en urgence ?',
      paras: [
        'Une personne respire mal, gonfle ou se sent partir : appelez le **15** ou le **112**. Une peau qui brûle ou un œil rouge demandent un avis médical rapide. Un animal qui salive et se frotte la gueule est une **urgence** vétérinaire, à toute heure.',
        'Une fois tout le monde à l’abri, occupons-nous de l’arbre. Au **07 68 07 72 19** ou sur WhatsApp, décrivez la scène : nid tombé, file en mouvement, branche cassée. Notre **exterminateur de chenilles processionnaires** peut se déplacer rapidement, y compris le soir et le week-end, après vous avoir donné un prix.',
      ],
    },
    mairieNote: 'Pour un arbre de rue, de square ou de berge publique, contactez la mairie de Savigny-sur-Orge en indiquant l’adresse la plus proche. Elle peut aussi vous renseigner sur les règles applicables entre voisins. L’ARS Île-de-France rappelle qu’un dispositif national de signalement existe.',
  },
}
export default fiche
