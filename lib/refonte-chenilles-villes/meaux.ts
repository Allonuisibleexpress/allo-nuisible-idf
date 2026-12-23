// Chenilles processionnaires à Meaux : refonte des pages chenilles par ville (23/12/2026).
// Angle de la page : une ville d’appartements, donc un nid vu d’en haut (fenêtre, balcon), et une ville d’eau où l’on se promène sous les arbres.
// Faits sur la ville : geo.api.gouv.fr (77284, 56 905 habitants, 15,37 km²), dossier maquettes/outils/derat-blocs/dossiers/meaux.txt
// (extrait Wikipédia : cuvette dans le plateau de Brie, boucle de la Marne, Brasset, canaux, plage, quartiers, parc du Pâtis, GR 1,
// occupation des sols 2017, rénovation urbaine), Insee RP 2023, espaces verts OpenStreetMap, IGN BD Forêt V2 (0 ha).
// Écartés : essences des arbres des berges et des parcs (non précisées), tableau des communes limitrophes (vide dans l’extrait),
// superlatifs sur la baignade, emplacement de la plage par rapport au parc du Pâtis.
import type { RefontePun } from '@/lib/refonte-punaises'
import type { Source } from '@/lib/refonte-deratisation'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('77284', 'Meaux')
const WIKI_MX = wiki('Meaux', 'relief, hydrographie, quartiers, occupation des sols, logement, transports')
const INSEE_MX: Source = { label: 'Insee, dossier complet, Meaux (77284) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77284' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'À Meaux, huit logements sur dix sont des appartements : le meilleur poste d’observation contre les chenilles processionnaires est donc une fenêtre d’étage, à hauteur de cime. De Beauval à la Grande-Île, du parc du Pâtis aux pavillons de Chantereine, nous vous aidons à lire ce que vous voyez d’en haut, puis nous retirons les nids d’en bas, à la perche.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Meaux (77100) : une ville où l’on voit les cimes de sa fenêtre',
    paras: [
      'Depuis un troisième étage, on découvre ce que le promeneur ne verra jamais : le sommet d’un pin, ses rameaux du côté du soleil et, l’hiver, la boule de soie qui y brille. Meaux compte **20 979 appartements** et **4 781 maisons** (Insee, 2023), pour **56 905 habitants**. Chaque résidence plantée dispose ainsi de dizaines de guetteurs qui s’ignorent. Encore faut-il savoir quoi chercher, et à qui le dire.',
      'La ville occupe une cuvette que la **Marne** a creusée dans le plateau de la Brie, raconte Wikipédia. La rivière y dessine une courte boucle, des canaux coupent ses méandres, et les rives servent de promenade. En 2017, les espaces ouverts artificialisés, catégorie où se rangent parcs et jardins urbains, couvraient **16,02 %** de la commune. L’IGN, lui, n’y recense aucune forêt de pins : ce sont des sujets isolés, au pied des immeubles ou dans les jardins, qui peuvent héberger la chenille.',
      'Notre **société de lutte contre les chenilles processionnaires** intervient à Meaux depuis Saint-Maurice (94), sept jours sur sept. Elle retire les nids, les détruit, pose des colliers sur les troncs et des pièges pour les papillons. Le tarif débute à **89 € TTC** pour un nid accessible. Pour une résidence entière, c’est un devis : la page [service chenilles](/services/chenilles-processionnaires) résume notre façon de travailler.',
    ],
  },
  chiffres: [
    { valeur: '80,0 %', texte: 'des logements meldois sont des appartements. Un nid dans l’arbre d’une cour y concerne plusieurs foyers à la fois, et une seule décision suffit à le faire retirer.', source: INSEE_MX },
    { valeur: '61,1 %', texte: 'des ménages sont locataires, soit 14 768 foyers. L’arbre au pied de l’immeuble ne leur appartient pas : leur rôle est d’alerter vite, avec une image exploitable.', source: INSEE_MX },
    { valeur: '4,3 %', texte: 'de la superficie de Meaux est couverte d’eau. Les rives attirent les promeneurs aux beaux jours, au moment où les chenilles du chêne portent leurs poils.', source: WIKI_MX },
    { valeur: '8 heures', texte: 'c’est le délai dans lequel la peau peut réagir après un contact. On ne fait donc pas toujours le lien avec la promenade du matin.', source: SANTE_FR },
  ],
  quartiers: {
    titre: 'Où chercher les chenilles processionnaires à Meaux : cinq points de vue sur la ville',
    intro: 'Un balcon, un chemin de halage, une plage, un jardin taillé, un quai : à chaque lieu sa manière d’observer. Ces exemples servent à exercer l’œil, ils ne signalent aucune infestation connue. Quand l’essence des arbres n’est pas documentée, nous l’écrivons.',
    zones: [
      {
        nom: 'Beauval et le halage : du balcon au bord de l’eau',
        texte: 'Beauval est le quartier le plus peuplé de la ville, et le canal de l’Ourcq passe à son sud. Aux étages, on surplombe les pelouses ; en bas, un chemin longe l’eau entre deux rangées de feuillus. Les deux vues se complètent. Du balcon, balayez les cimes des conifères en décembre. Sur le halage, regardez plutôt les troncs, et seulement ceux des chênes. La destruction de tours et les reconstructions changent le décor : pour les nouvelles plantations, mieux vaut éviter le pin près des jeux.',
        photo: photoVille('meaux', 'canal-beauval.jpg', 'Chemin longeant le canal de l’Ourcq entre deux rangées d’arbres, au sud de Beauval, à Meaux', 'Le **halage au sud de Beauval** : avant de craindre ces feuillus, identifiez-les. Seul le chêne nourrit l’espèce qui tisse sur les troncs.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Canal_de_l%27Ourcq_%C3%A0_Meaux_au_sud_du_quartier_de_Beauval.jpg'),
      },
      {
        nom: 'La plage et les pelouses de Marne : la serviette loin du tronc',
        texte: 'Meaux possède une plage au bord de la Marne, bordée d’une pelouse et de grands arbres. L’été, chacun cherche l’ombre, donc le pied d’un tronc. Avant d’étendre la serviette, un coup d’œil à l’écorce et aux grosses branches prend dix secondes. Une plaque de soie grisâtre, un feutrage collé au bois : on va s’installer nettement plus loin et on prévient la mairie. En maillot de bain, rien ne protège la peau des poils urticants.',
        photo: photoVille('meaux', 'plage-marne.jpg', 'Sable, pelouse et grands arbres au bord de la Marne, sur la plage de Meaux', 'La **plage de Meaux** : avant de choisir son coin d’ombre, on lève la tête et on regarde le tronc. Le sable, lui, n’attire pas les chenilles.', 'Ggaldrat', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Plage_de_Meaux.jpg'),
      },
      {
        nom: 'Le jardin Bossuet : un décor taillé, vu depuis les remparts',
        texte: 'Au pied du palais épiscopal, un jardin à la française aligne buis, ifs et arbres taillés autour d’un bassin. Ni le buis ni l’if ne figurent parmi les hôtes des processionnaires. Une toile sur un buis évoque un autre insecte, et le traitement n’a rien à voir. Dans les cours du centre ancien, ce sont les arbres cachés derrière un porche qui échappent aux regards : seuls les occupants des étages les aperçoivent.',
        photo: photoVille('meaux', 'jardin-eveche-2.jpg', 'Bassin rond, buis en bordure et arbres taillés sous la neige dans le jardin Bossuet, à Meaux', 'Le **jardin Bossuet** en hiver, saison où les nids du pin se distinguent le mieux. Les buis, eux, ne sont pas concernés.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jardin_Bossuet_-_Meaux_(FR77)_-_2024-01-20_-_2.jpg'),
      },
      {
        nom: 'Les Hauts de Chantereine : la partie pavillonnaire',
        texte: 'Sur la route de Varreddes, près du mémorial américain, ce quartier se compose entièrement de pavillons, indique Wikipédia. Le point de vue change : pas d’étage élevé, mais un jardin à soi. Un pin planté seul sur une pelouse dégagée est une cible facile pour le papillon femelle, attiré par les silhouettes qui se découpent sur un fond clair. Ici, le propriétaire décide seul : une photo le matin, un devis, et le traitement peut être calé hors des vacances.',
        photo: photoVille('meaux', 'monument-americain.jpg', 'Groupe sculpté du mémorial américain de Meaux et arbres isolés sous un ciel bleu', 'Près du **mémorial américain**, des arbres se détachent sur le ciel : c’est ce type de silhouette isolée que recherche le papillon du pin.', 'P.poschadel', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Meaux_%2877%29%2C_monument_de_la_Libert%C3%A9_%C3%A9plor%C3%A9_%28m%C3%A9morial_am%C3%A9ricain%29_2.jpg'),
      },
      {
        nom: 'La Grande-Île : quais, médiathèque et étudiants',
        texte: 'Entre les bras de la Marne, le quartier Grande-Île-Luxembourg réunit une médiathèque, un théâtre et un institut universitaire. Si vous y déjeunez dehors dès les premiers beaux jours, souvenez-vous que c’est aussi la saison où les chenilles du pin descendent. Depuis le quai, on voit l’autre rive et son coteau boisé. Un poil poussé par le vent traverse plus facilement une rivière qu’un promeneur : si une boule blanche pend dans le conifère le plus proche, choisissez un autre banc.',
        photo: photoVille('meaux', 'marne-grande-ile-quai.jpg', 'La Marne large et calme devant le quai de la Grande-Île à Meaux, coteau boisé au loin', 'La Marne depuis la **Grande-Île** : le regard porte loin, les poils urticants aussi. Un nid sur un quai public se signale à la mairie.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Marne_vue_depuis_quai_Grande_%C3%8Ele_Meaux_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Chenilles processionnaires à Meaux : quatre scènes à reconnaître depuis un balcon ou une berge',
    intro: 'De loin, on ne voit pas la chenille, on voit son ouvrage. Voici ce qui trahit chaque espèce, et ce qu’il faut noter pour que la photo soit utile. Pour toute autre bête, passez par notre page [identifier un nuisible](/identifier-nuisible).',
    items: [
      {
        nom: 'Au sol : le cordon de chenilles du pin',
        texte: 'Vu du deuxième étage, on dirait une cordelette brune posée sur le trottoir. De près, ce sont des chenilles velues, tête contre queue, qui cherchent une terre chaude et meuble pour s’y enfoncer de quelques centimètres. Le ministère de l’Agriculture place cette marche en mars et avril en général. C’est le moment où un enfant ou un chien les trouve à sa hauteur : prévenez l’immeuble avant de descendre voir.',
        photo: { ...PH_PROCESSION, legende: 'Un **cordon de chenilles du pin** : au pied d’un immeuble de Meaux, on bloque le passage et on alerte le gardien, sans écraser la file.' },
      },
      {
        nom: 'À hauteur de fenêtre : la boule du pin',
        texte: 'C’est la scène la plus parlante pour qui habite en étage. Un amas de soie blanche fixé à l’extrémité d’une branche, du côté le mieux ensoleillé. Il est tissé en novembre, d’après Wikipédia, et reste en place toute la saison froide. Pour la photo, posez le téléphone contre la vitre fermée et zoomez : inutile d’ouvrir. Comptez les nids visibles et précisez l’étage, cela renseigne la hauteur mieux qu’une estimation.',
        photo: { ...PH_NID_PIN, legende: 'Le **nid de soie du pin**, tel qu’on peut le voir d’une fenêtre : l’étage d’où la photo est prise nous aide à choisir perche ou nacelle.' },
      },
      {
        nom: 'Sous les branches : le feutre du chêne',
        texte: 'Le balcon ne sert plus à grand-chose, car le feuillage cache tout. Il faut descendre et regarder, à bonne distance, le tronc et les grosses branches. Le nid s’y colle comme un feutre gris. Il réunit des **centaines de chenilles**, qui y passent aussi leur métamorphose en juin, selon Wikipédia. Les papillons partent, le feutre reste, chargé de poils. Un nid gris en septembre mérite donc encore un signalement.',
        photo: { ...PH_CHENE_NID, legende: 'Un **nid de chenilles du chêne** : sur une berge ou dans une cour, il se découvre en regardant sous la première grosse branche.' },
      },
      {
        nom: 'Sur l’écorce : les rangs serrés du chêne',
        texte: 'Des chenilles serrées les unes contre les autres avancent en rangs sur le tronc. Elles vont jusqu’à **50 mm** de long, d’après l’ARS Île-de-France. Contrairement à celles du pin, elles restent sur l’arbre. Pour bien distinguer les deux calendriers, notre article sur la [chenille processionnaire du pin](/blog/chenille-processionnaire-du-pin) reprend le cycle complet de l’autre espèce.',
        photo: { ...PH_CHENE_TRONC, legende: 'Des **chenilles du chêne en rangs** sur un tronc : n’y adossez ni vélo, ni sac, ni canne à pêche.' },
      },
    ],
  },
  local: {
    titre: 'Fenêtres, berges et cours d’immeuble : la vie avec les chenilles processionnaires à Meaux',
    paras: [
      'Habiter en hauteur a son revers. Quand un pin colonisé monte jusqu’à votre étage, ses poils peuvent se déposer sur l’appui de fenêtre, le linge du balcon ou la table de la terrasse. Santé.fr rappelle que des effets sont possibles **sans contact direct**, les soies étant portées par le vent. Tant que le nid est là, séchez le linge à l’intérieur, essuyez l’appui avec un chiffon humide et des gants, puis jetez le chiffon.',
      'La promenade, elle, se choisit. Le sentier de grande randonnée **GR 1** traverse la commune et file vers Crégy-lès-Meaux ; des pistes cyclables passent près du parc du Pâtis, que Wikipédia appelle le poumon vert de la ville. Entre janvier et mai, contournez les pins. D’avril à juillet, ne vous asseyez pas contre un chêne. Manches longues, pantalon et chaussures fermées suffisent à réduire la surface de peau exposée.',
      'Un site Natura 2000 dédié aux oiseaux, les Boucles de la Marne, s’étend en partie sur la commune, signale Wikipédia. Une lutte mesurée y a donc tout son sens. L’ARS Île-de-France souligne que ces deux chenilles sont des espèces d’ici et que l’objectif est de réduire le risque pour la santé, pas de faire disparaître l’espèce. Notre traitement suit cette ligne : retirer les nids là où vivent des gens, sans rien pulvériser.',
      'Reste la conversation de palier. Un nid vu par dix fenêtres et signalé par personne passe l’hiver sans encombre. Désignez quelqu’un : le conseil syndical, l’amicale des locataires, le gardien. Une seule personne envoie la photo, une autre pose l’affichette dans le hall. Et si vous louez en centre ancien, avec un arbre au fond de la cour, dites au propriétaire de quel côté se trouve le portail : l’accès décide parfois de la méthode.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Meaux (77100) : quatre temps, du repérage à la garantie',
    etapes: [
      { t: 'Repérer d’en haut, chiffrer sans se déplacer', x: 'Une photo depuis l’étage, une autre depuis la cour : ensemble, elles donnent l’espèce, le nombre de nids et la hauteur. Vous connaissez le prix avant notre venue. Il part de **89 € TTC** et passe à **149 € TTC** quand la perche est nécessaire. Résidence, série d’arbres ou nacelle : devis gratuit.' },
      { t: 'Prévenir l’immeuble et baliser', x: 'Le gestionnaire informe les occupants : fenêtres fermées du côté de l’arbre, balcons débarrassés, voitures déplacées si elles sont dessous. Le technicien s’équipe entièrement, de la combinaison aux lunettes, puis tient le public à l’écart.' },
      { t: 'Décrocher, enfermer, détruire', x: 'Chaque nid est détaché avec le moins de secousses possible et détruit de façon sécurisée. Nous préférons l’hiver pour le pin, quand la colonie est encore réunie, et la période du printemps à l’été pour le chêne.' },
      { t: 'Équiper et garantir', x: 'Un écopiège sur le tronc rattrape les chenilles d’un nid hors d’atteinte. L’été, des pièges à phéromones visent les papillons. Le traitement est garanti **1 an** et une attestation peut être remise au syndic ou au bailleur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Meaux (77100) : cinq cas types, de la cuisine à la berge',
    cas: [
      { t: 'Cas type : l’arbre arrive au niveau du balcon', x: 'Une locataire voit trois nids depuis sa cuisine. Elle transmet la photo à l’agence, qui nous demande un devis. La perche atteint deux nids ; pour le troisième, tout en haut, on compare la nacelle et le collier posé sur le tronc. Le bailleur choisit en connaissant les deux prix.' },
      { t: 'Cas type : la copropriété découvre une procession devant le hall', x: 'Un samedi de mars, la file longe les boîtes aux lettres. On condamne la porte la plus proche, on passe par une autre entrée, on interdit le balai. Une fois les chenilles parties ou retirées, le pin d’où elles venaient est cherché, traité, puis noté pour l’hiver suivant.' },
      { t: 'Cas type : un pavillon des hauteurs et son pin d’ornement', x: 'Un seul arbre, un seul nid, une pelouse accessible : le cas simple. Retrait à la main ou à la perche, destruction, conseils pour la pose d’un nichoir. La famille en profite pour décider si le pin doit rester si près du portique des enfants.' },
      { t: 'Cas type : une cour ancienne sans accès pour véhicule', x: 'Porche bas, pavés, arbre au fond. Tout se fait à pied, avec un matériel que l’on porte. Les occupants du rez-de-chaussée ferment leurs fenêtres pendant le retrait des nids. Prévenez-nous de la largeur du porche : c’est l’information la plus précieuse.' },
      { t: 'Cas type : des démangeaisons après un pique-nique', x: 'Plaques rouges sur les bras le soir même. La piste d’un arbre à chenilles se vérifie avec un médecin, pas avec un exterminateur. De notre côté, nous n’intervenons pas sur la rive publique de notre propre chef : l’endroit est signalé à la mairie, photo à l’appui.' },
    ],
  },
  quiPaie: {
    titre: 'Locataire, bailleur, syndic ou ville : à qui revient l’arbre à chenilles processionnaires à Meaux ?',
    paras: [
      'Avec **14 768 ménages locataires**, dont 7 312 dans un logement HLM loué vide (Insee, 2023), la question se pose à Meaux dans plus d’un foyer sur deux. Le locataire d’un appartement ne commande pas lui-même le traitement d’un arbre de la résidence : il prévient, par écrit et avec une photo datée. Le propriétaire des lieux, bailleur ou copropriété, fait venir une entreprise spécialisée. L’ARS Île-de-France la recommande pour tout arbre privé.',
      'Un doute sur les charges, ou une demande restée sans réponse ? Gardez la trace de vos envois et prenez conseil auprès de l’**ADIL** ou d’un conciliateur de justice avant d’engager une dépense. Pour une maison louée avec jardin, relisez le bail : il précise parfois qui entretient les arbres. Mieux vaut poser la question en décembre, quand rien ne presse, qu’en mars devant une file de chenilles.',
      'Côté public, la commune s’occupe de ses rues, de ses squares et de ses parcs avec des agents formés. Le maire fait appliquer les règles sanitaires, dans le cadre que fixe le préfet : le **décret n° 2022-686** a inscrit les deux processionnaires sur la liste des espèces nuisibles à la santé humaine. Des lieux très touchés peuvent même être fermés un temps, indique le ministère de la Santé. La mairie de Meaux vous dira s’il existe un arrêté local.',
    ],
  },
  faq: [
    { q: 'Je vois une boule blanche dans un pin depuis mon étage, à Beauval : que faire ?', a: 'Prenez-la en photo fenêtre fermée, puis envoyez l’image au bailleur ou au gardien en indiquant le bâtiment et l’étage. Joignez-nous à la discussion si vous le souhaitez : nous confirmons l’espèce gratuitement. N’essayez pas d’attraper la branche depuis le balcon.' },
    { q: 'Puis-je continuer à utiliser mon balcon si un nid est juste en face ?', a: 'Limitez son usage jusqu’au retrait, surtout par temps venteux. Rentrez le linge, les coussins et la gamelle du chat. Des poils peuvent se déplacer dans l’air sans que personne n’ait touché le nid. Après l’intervention, nettoyez à l’humide et avec des gants plutôt qu’au balai.' },
    { q: 'Qui paie le traitement dans une résidence HLM de Meaux ?', a: 'L’arbre fait partie de la résidence : c’est au bailleur de faire intervenir une entreprise. Ne commandez pas vous-même le traitement : transmettez-lui la photo. Si une ligne apparaît ensuite dans vos charges et vous étonne, demandez le détail par écrit, puis l’avis de l’ADIL.' },
    { q: 'La plage de Meaux est-elle fermée à cause des chenilles ?', a: 'Nous n’avons connaissance d’aucune fermeture pour ce motif, et seule la mairie peut répondre pour la saison en cours. Des fermetures temporaires existent dans des lieux fortement infestés, selon le ministère de la Santé. Sur place, lisez les panneaux à l’entrée et observez les troncs avant de vous installer.' },
    { q: 'Quel est le tarif pour un pavillon des Hauts de Chantereine ?', a: 'Le retrait commence à **89 € TTC** pour un nid accessible et coûte **149 € TTC** s’il faut la perche télescopique. Le prix dépend du nombre de nids et de l’espèce, pas du quartier. Tout est expliqué dans nos [tarifs pour les chenilles processionnaires](/tarifs/chenilles-processionnaires).' },
    { q: 'Le parc du Pâtis est-il à éviter au printemps ?', a: 'Non, aucune de nos sources n’y signale de nids. Appliquez-y la règle valable partout : pas de halte sous un pin de janvier à mai ni sous un chêne d’avril à juillet sans avoir regardé l’arbre. Si vous repérez de la soie, notez l’allée et prévenez les services de la ville.' },
    { q: 'Les crues de la Marne détruisent-elles les chenilles enterrées ?', a: 'Aucune de nos sources ne permet de l’affirmer. Nous savons seulement que celles du pin s’enfouissent à quelques centimètres dans un sol chaud et meuble, et que certaines y restent une année de plus. Ne comptez donc pas sur l’eau pour régler le problème à la place du retrait des nids.' },
    { q: 'Des buis du jardin sont couverts de toiles : est-ce la même chenille ?', a: 'Non, les processionnaires du pin et du chêne ne vivent pas sur le buis. Il s’agit d’un autre insecte, qui n’appelle pas le même traitement. Une photo des feuilles et de la chenille permet de ne pas se tromper de solution.' },
    { q: 'Le chemin de halage est bordé de grands arbres : comment reconnaître un chêne ?', a: 'À sa feuille, longue et découpée en lobes arrondis, et à ses glands en automne. Une feuille large et pointue comme une main n’est pas celle d’un chêne. Si vous hésitez, photographiez la feuille et l’écorce : l’espèce de l’arbre permet déjà d’écarter ou de retenir la chenille du chêne.' },
    { q: 'Peut-on pêcher ou ramer quand un nid surplombe l’eau ?', a: 'Oui, à condition de choisir une autre place. Un nid au-dessus de vous peut perdre des poils au moindre coup de vent. Ne passez pas sous la branche, ne la heurtez pas avec une rame ou une canne, et signalez l’endroit au club ou à la mairie.' },
    { q: 'Près de la gare et du centre, une cour arborée peut-elle être touchée ?', a: 'Oui, si elle contient un pin, un cèdre ou un chêne. En ville, un arbre isolé attire aussi le papillon. À Paris, l’espèce du pin est présente dans tous les arrondissements, à des degrés variables. Regardez la cime depuis un étage, ou demandez à un voisin de le faire.' },
    { q: 'Faut-il évacuer l’immeuble pendant le retrait d’un nid ?', a: 'Non. Les occupants restent chez eux, fenêtres fermées du côté de l’arbre, et le pied du tronc est interdit pendant les gestes. On évite simplement les heures où la cour est pleine, comme la sortie des écoles. Les animaux restent à l’intérieur.' },
    { q: 'Mon enfant a touché une chenille dans la cour : que faire ?', a: 'Empêchez-le de se frotter les yeux, retirez ses vêtements, collez puis décollez du ruban adhésif sur la zone et donnez-lui une douche, cheveux compris. Appelez un médecin ou le centre antipoison, au **01 40 05 48 48**, en cas de réaction. S’il respire mal, c’est une **urgence** : le 15 ou le 112.' },
    { q: 'Comment réagir si mon chien a léché une chenille ?', a: 'Mettez des gants, ne lui frottez pas la langue et conduisez-le chez un vétérinaire. L’ARS Île-de-France décrit des atteintes graves de la langue pouvant aller jusqu’à la nécrose. Le centre antipoison vétérinaire est joignable au 02 40 68 77 40, de 8 h 30 à minuit.' },
    { q: 'Les nids reviennent-ils chaque année au même endroit ?', a: 'Pas forcément. Le ministère de l’Agriculture décrit des pics de un à trois ans, séparés de périodes calmes de cinq à huit ans. Un arbre peut donc rester tranquille longtemps, puis être touché. Le contrôle de décembre depuis les fenêtres ne coûte rien et répond à la question.' },
    { q: 'Peut-on attendre que les chenilles s’en aillent seules ?', a: 'C’est un mauvais calcul. Celles du pin partent en descendant au sol, justement là où passent enfants et animaux. Et le nid abandonné garde ses poils pendant des années. Le retirer avant la descente évite les deux problèmes.' },
    { q: 'Un collier autour du tronc suffit-il pour un pin d’immeuble ?', a: 'Il protège la cour contre la descente, pas les étages contre les poils transportés par le vent. Quand le nid est à hauteur de fenêtre, le retrait reste la bonne réponse. Le collier garde son intérêt pour un nid que ni la perche ni la nacelle ne peuvent atteindre.' },
    { q: 'Fournissez-vous un document pour le conseil syndical ?', a: 'Oui, un devis avant l’intervention et, sur demande, une attestation après. Ces deux pièces suffisent en principe à informer les copropriétaires. Ajoutez-y vos propres photos avant et après : elles aideront l’équipe suivante du conseil à savoir quel arbre surveiller.' },
    { q: 'Quelles villes proches de Meaux traitez-vous ?', a: 'Nous nous déplaçons aussi à Villenoy, Mareuil-lès-Meaux, Crégy-lès-Meaux et Nanteuil-lès-Meaux, autour de la ville. Plus à l’ouest, sans toucher Meaux, deux communes ont leur propre page : [Villeparisis](/chenilles-processionnaires/villeparisis), sur l’ancienne route nationale 3, et [Chelles](/chenilles-processionnaires/chelles), sur la ligne P.' },
    { q: 'Répondez-vous le soir quand une procession traverse la résidence ?', a: 'Oui, le **07 68 07 72 19** et WhatsApp sont ouverts 7j/7, soirs et week-ends compris. Donnez l’adresse, le code du portail, le nombre d’entrées concernées et une photo. En attendant l’intervention, faites barrage aux passants plutôt qu’aux chenilles.' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_MX, WIKI_MX, IGN_BDFORET, SANTE_FR, ARS_IDF, ARS_IDF_DEPLIANT, ARS_ARA, DSF_PIN, WIKI_PIN, WIKI_CHENE, PARIS_CHENILLES, SENAT_DECRET],
  blocs: {
    essentiel: {
      titre: 'Chenilles processionnaires à Meaux (77100) : sept repères pour les Meldois',
      points: [
        '**Regardez d’en haut** : les nids du pin se voient mieux d’une fenêtre que du trottoir, de novembre à la fin de l’hiver.',
        '**Regardez d’en bas** : ceux du chêne se cachent contre le tronc, d’avril à juillet.',
        '**Aucune pinède** recensée par l’IGN à Meaux : un pin isolé peut suffire.',
        '**Locataire** : vous signalez ; bailleur, syndic ou propriétaire commande le traitement.',
        '**Au bord de l’eau** : on inspecte le tronc avant de s’asseoir.',
        '**Tarifs** : 89 € TTC pour un nid accessible, 149 € TTC à la perche, devis gratuit pour une résidence.',
        '**Protection** : intervention en tenue complète, garantie 1 an, contact 7j/7.',
      ],
    },
    barometre: 'L’Insee décrit ici des logements et leurs occupants, jamais des arbres infestés : aucun recensement des nids de Meaux ne nous est connu. Les données de santé viennent de Santé.fr et des ARS. Le cycle des deux insectes est illustré dans [chenilles processionnaires, cycle et dangers](/blog/chenilles-processionnaires-cycle-dangers).',
    interventionNote: 'La perche en action se découvre dans notre vidéo de Versailles, où des nids sont retirés d’un pin puis de cèdres, depuis le sol. Pour un feuillu de cour ou de berge, le déroulé est différent : [retirer un nid de processionnaires du chêne](/blog/nid-processionnaire-du-chene-retrait-manuel).',
    methodes: {
      titre: 'Du balcon à la berge : les méthodes de traitement contre les chenilles processionnaires à Meaux',
      intro: 'La même chenille ne se combat pas pareil selon qu’elle menace une cour d’immeuble ou un jardin. Nous combinons les outils ci-dessous après avoir vu l’arbre.',
      items: [
        { t: 'Le retrait des nids à la perche', x: 'Le technicien reste au sol et détache le nid à distance. C’est la solution pour un pin de cour dont la cime arrive vers les premiers étages. L’élimination des nids suit, sans laisser les poils se disperser.' },
        { t: 'La nacelle, quand l’arbre dépasse la perche', x: 'Grands sujets, nids en série, chênes imposants : le devis précise l’engin et la place qu’il lui faut. Un parking à vider ou un portail à ouvrir se prévoit avec le gestionnaire.' },
        { t: 'Le collier écopiège', x: 'Fixé au tronc avant la descente, il conduit les chenilles du pin dans un sac. Il rend service au pied d’un immeuble où la cour ne peut pas être fermée au printemps.' },
        { t: 'Les phéromones contre les papillons', x: 'Entre fin juin et mi-août, les adultes volent. Le piège capture des mâles et freine la reproduction autour des arbres déjà touchés. On le garde comme complément.' },
        { t: 'Les mésanges et les chauves-souris', x: 'Les premières mangent des chenilles, les secondes chassent les papillons. Un nichoir sur une façade aveugle ou dans un arbre sain prolonge l’échenillage d’hiver.' },
      ],
    },
    pourquoi: {
      titre: 'Allo Nuisible IDF à Meaux : ce que vous gagnez à appeler notre équipe',
      items: [
        { t: 'Une lecture de vos photos', x: 'Même floue, même prise à travers une vitre, une image permet déjà d’écarter une fausse piste.' },
        { t: 'Un prix connu d’avance', x: 'Le montant figure sur le devis, avec la méthode et le nombre d’arbres.' },
        { t: 'Une habitude de l’habitat collectif', x: 'Accès, affichage dans le hall, stationnement : nous posons ces questions avant de venir.' },
        { t: 'Un traitement mécanique', x: 'Nous retirons, piégeons, équipons. Aucune pulvérisation d’insecticide dans les arbres de la cour.' },
        { t: 'Une seule équipe pour l’arbre', x: 'Un gros nid gris en papier au sommet ? C’est peut-être un [nid de frelons à Meaux](/destruction-nid-frelon/meaux), que nous détruisons aussi.' },
        { t: 'Un conseil pour l’année suivante', x: 'Quand regarder, d’où, et à partir de quel signe rappeler.' },
      ],
    },
    attente: {
      titre: 'Nid repéré à Meaux : que faire à l’étage et dans la cour avant l’intervention',
      faire: [
        'Garder **fermées** les fenêtres qui donnent sur l’arbre.',
        'Afficher un mot dans le **hall** avec l’emplacement exact.',
        'Demander au gardien de **suspendre la tonte** sous l’arbre.',
        'Sortir le **chien** par l’autre côté de l’immeuble.',
        'Noter l’**étage** d’où vous voyez le nid et le code d’accès.',
      ],
      eviter: [
        'Secouer un **tapis** ou une nappe au-dessus de l’arbre.',
        'Atteindre la branche avec un **manche à balai** depuis le balcon.',
        'Mettre le feu au nid ou l’asperger d’un **produit du commerce**.',
        'Laisser les enfants **jouer** autour du tronc, même après la descente.',
        'Balayer les **chenilles mortes** : leurs poils agissent encore.',
      ],
      note: 'Un voisin a déjà été en contact ? Vêtements au lave-linge à plus de 60 °C, douche, puis médecin si besoin. Les étapes à suivre toute l’année sont dans notre guide [traitement et prévention](/blog/chenilles-processionnaires-traitement-prevention).',
    },
    tarifsIntro: 'Pour un appartement, vous ne payez pas l’arbre de la résidence : le devis s’adresse au syndic ou au bailleur. Pour une maison de Meaux, c’est vous qui décidez. Dans les deux cas, trois informations font le prix : la hauteur du nid, le nombre de nids et la place au pied de l’arbre.',
    garantie: {
      titre: 'Garantie d’un an sur le traitement des chenilles processionnaires à Meaux',
      paras: [
        'Notre traitement est garanti un an. Dans un immeuble, confiez le devis et l’attestation au conseil syndical ou à l’agence : un changement de gardien ou de gestionnaire ne doit pas faire perdre la date de l’intervention.',
        'La garantie porte sur les arbres traités. Si un pin voisin, laissé de côté, montre un nid l’hiver suivant, il fera l’objet d’un nouveau devis. Pour éviter ce malentendu, nous conseillons de photographier tous les conifères de la parcelle avant de commander.',
      ],
    },
    pros: {
      titre: 'Résidences, hôtels, péniches, commerces : les chenilles processionnaires côté professionnels à Meaux',
      intro: 'La ville mêle grands ensembles, administrations, commerces piétons et bateaux. Leurs gestionnaires se posent la même question : comment agir sans fermer le site ?',
      items: [
        { t: 'Bailleurs et syndics', x: 'Établissez la liste des pins, cèdres et chênes de chaque résidence. Avec cette liste, un seul devis couvre plusieurs cours et le retrait des nids se programme en hiver.' },
        { t: 'Hôtels, restaurants et terrasses du centre', x: 'Une table sous un arbre touché se déplace tout de suite. Le traitement se cale en dehors du service, avec un accès convenu à l’avance.' },
        { t: 'Péniches habitées', x: 'Si l’arbre du quai surplombe le pont, fermez hublots et capots, puis signalez-le au responsable du quai. Nous intervenons une fois l’accord obtenu.' },
        { t: 'Bureaux, foyers et Ehpad', x: 'Un banc très utilisé, un fumoir extérieur, un jardin de résidents : montrez-nous d’abord ces endroits, ce sont eux qui guident l’ordre des arbres.' },
      ],
    },
    prevention: {
      titre: 'Éviter de nouvelles chenilles processionnaires à Meaux : le calendrier des fenêtres',
      items: [
        { t: 'À la première gelée', x: 'Ouvrez les rideaux et cherchez une tache blanche dans les conifères. Refaites l’exercice à Noël, avec des jumelles si vous en avez.' },
        { t: 'Avant les vacances d’hiver', x: 'Le conseil syndical ou le bailleur valide le devis. Un nid retiré à ce moment ne donnera pas de procession devant le hall.' },
        { t: 'Au retour des pique-niques', x: 'En mai, faites le tour des chênes de la cour ou de votre coin de berge préféré, sans vous en approcher.' },
        { t: 'Pendant les soirées d’été', x: 'Les papillons du pin volent. C’est l’heure des pièges à phéromones, là où un nid a été retiré.' },
        { t: 'Lors d’un projet de plantation', x: 'La Ville de Paris ne plante des pins que si le public y est peu exposé. Une résidence peut adopter la même prudence près des jeux et des entrées.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Meaux (77100) : les bons réflexes en immeuble',
      paras: [
        'Une file dans l’entrée, un enfant qui se gratte, un chien qui salive : séparez les problèmes. La santé d’abord, avec le **15** ou le **112** si la respiration est touchée, et le vétérinaire pour l’animal. Ensuite l’accès : une chaise en travers du passage et un papier scotché valent mieux qu’un seau d’eau.',
        'Puis appelez-nous au **07 68 07 72 19**, 7j/7. Un **exterminateur** examine vos photos, vous dit ce qui peut attendre et ce qui ne le peut pas, et organise l’intervention avec le gestionnaire. Une **urgence** dans une cour privée passe par nous, une urgence dans la rue passe par la mairie.',
      ],
    },
    mairieNote: 'Pour un quai, un square, le parc du Pâtis ou la plage de Meaux, le signalement va à la mairie : lieu précis, photo, date et, si possible, essence de l’arbre. L’ARS Île-de-France mentionne aussi un dispositif national de signalement.',
  },
}
export default fiche
