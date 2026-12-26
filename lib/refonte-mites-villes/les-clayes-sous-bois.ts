// Mites aux Clayes-sous-Bois (25/12/2026). Angle : le télégraphe. La Butte du Moulin porta de 1799 à 1852 un poste de télégraphe : un message y passait de relais en relais. Une infestation envoie aussi ses signaux (papillon, toile, trou, crotte) : les capter, les déchiffrer, les transmettre à la bonne personne.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/les-clayes-sous-bois.txt et Insee (RP 2023) ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('78165', 'Les Clayes-sous-Bois')
const INSEE = { label: 'Insee, comparateur de territoires, Les Clayes-sous-Bois (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-78165' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'En 1799, un poste de télégraphe se dressait sur la Butte du Moulin : il recevait un signe, le déchiffrait, le renvoyait plus loin. Une aile cuivrée au plafond, un fil dans la semoule, un trou au col d’un gilet : aux Clayes-sous-Bois, vos mites vous adressent aussi des signaux. Transmettez-les-nous, nous les traduisons et nous traitons l’endroit d’où ils partent.',
  societe: {
    titre: 'Société de désinsectisation aux Clayes-sous-Bois (78340) : capter le signal, trouver l’émetteur',
    paras: [
      'Une **allée du Télégraphe** garde ici la mémoire de la ligne qui reliait Paris à Brest. Le principe tenait en peu de mots : un signe mal lu, et tout le message était faux. Avec les mites, c’est pareil. Prendre un papillon de cuisine pour un mangeur de laine envoie tout le monde au mauvais étage. Notre **société de désinsectisation** lit d’abord le signe, puis remonte jusqu’au point qui l’émet.',
      'Deux codes existent. Dans le premier, celui de la **mite alimentaire**, on trouve une aile en deux teintes, une toile dans un sachet, une chenille au plafond ; l’émetteur est une denrée sèche. Dans le second, celui de la **mite des vêtements**, on relève un petit éclair doré, un fourreau de soie, un lainage percé ; l’émetteur est un textile oublié, un tapis, un nid. La ville réunit **16 804 habitants** en pavillons et en immeubles : les deux codes y circulent.',
      'Nos intervenants, certifiés **Certibiocide**, prennent la route depuis Saint-Maurice sept jours sur sept. Certains messages concernent d’autres animaux : des grignotages et des bruits nocturnes appellent la [dératisation aux Clayes-sous-Bois](/deratisation/les-clayes-sous-bois), des piqûres en ligne la page [punaises de lit aux Clayes-sous-Bois](/punaises-de-lit/les-clayes-sous-bois).',
    ],
  },
  chiffres: [
    { valeur: '57,1 %', texte: 'des ménages des Clayes-sous-Bois vivent au même endroit depuis dix ans ou plus : un signal ancien peut y être passé inaperçu.', source: INSEE },
    { valeur: '16 804', texte: 'habitants sur 6,11 km², au bord de la forêt de Bois-d’Arcy : des garages, des abris et des lisières où un signe peut échapper au regard.', source: GEO },
    { valeur: '2 à 14 jours', texte: 'séparent la ponte de l’éclosion chez la mite alimentaire : le silence qui suit un premier papillon ne dure pas.', source: WIKI_EN_PLODIA },
    { valeur: '1,3 cm', texte: 'au plus pour la larve de la mite des vêtements : un émetteur minuscule, trahi par ses fils et ses crottes.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites aux Clayes-sous-Bois : cinq postes d’observation, du vieux village à la forêt',
    intro: 'Le poste de la butte voyait loin. Nous procédons par relais, un secteur après l’autre, en notant ce que le bâti rend visible et ce qu’il dissimule.',
    zones: [
      {
        nom: 'La rue Henri-Prou et le vieux village',
        texte: 'Longtemps, toute la commune a tenu autour de cette rue. Dans une maison ancienne, un placard muré, une soupente ou une cave peut servir de fond de réserve. Le signal y arrive affaibli : un seul papillon, un pull abîmé par an. Nous le prenons au sérieux, car une source modeste peut durer. Recherche dans les épaisseurs du bâti, aspiration des joints, puis **traitement** des fentes.',
        photo: photoVille('les-clayes-sous-bois', 'rue-henri-prou.jpg', 'La rue Henri-Prou et ses maisons anciennes aux Clayes-sous-Bois', 'La **rue Henri-Prou** : dans une maison ancienne, un papillon isolé peut trahir une vieille réserve de laine.', 'Polymagou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Henri-Prou,_Les_Clayes-sous-Bois,_Yvelines_13.jpg'),
      },
      {
        nom: 'La place de la République et son kiosque',
        texte: 'Autour du **kiosque**, des commerces, et les logements qui les surplombent. Quand un papillon de cuisine se montre dans un appartement au-dessus d’une réserve, chacun soupçonne l’autre. Le code permet de trancher : des toiles dans vos propres paquets désignent votre placard ; des bocaux intacts et des arrivées répétées par la gaine orientent ailleurs. Dans le doute, nous proposons de contrôler les deux côtés avec l’accord de chacun.',
        photo: photoVille('les-clayes-sous-bois', 'place-republique.jpg', 'Le kiosque de la place de la République aux Clayes-sous-Bois', 'La **place de la République** : entre un logement et une réserve, on compare les indices avant d’accuser le voisin.', 'Polymagou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_de_la_R%C3%A9publique,_Les_Clayes-sous-Bois,_Yvelines_4.jpg'),
      },
      {
        nom: 'Le parc, les communs et l’ancien relais de chasse',
        texte: 'Il reste de l’ancien domaine des **communs**, une cour, une aile devenue bibliothèque. Du côté des habitations proches, si des oiseaux ont niché sous une tuile, les plumes laissées dans un **nid vide** deviennent un émetteur silencieux : les larves de mites y grandissent, puis des adultes gagnent l’étage. Un contrôle du grenier évite de laver la même armoire deux fois.',
        photo: photoVille('les-clayes-sous-bois', 'communs-chateau.jpg', 'Les communs de l’ancien château des Clayes-sous-Bois autour de leur cour', 'Les **communs de l’ancien château** : non loin, un nid vide sous une toiture peut entretenir des mites des vêtements.', 'Polymagou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Communs_du_ch%C3%A2teau_des_Clayes-sous-Bois_27-4.jpg'),
      },
      {
        nom: 'Les pavillons, du platane de Diane aux jardins',
        texte: 'La commune est surtout faite de **pavillons**, avec le garage pour seconde cuisine et l’abri pour second grenier. Les papillons s’y manifestent près de l’évier, alors que le sac de croquettes est à dix pas, derrière la voiture. Autrement dit, le relais n’est pas l’origine. Nous suivons le chemin inverse : porte de service, étagère du garage, bidon de graines, puis nous vérifions les angles hauts où les cocons s’accrochent.',
        photo: photoVille('les-clayes-sous-bois', 'arbre-diane.jpg', 'L’arbre de Diane, grand platane des Clayes-sous-Bois, en hiver', 'L’**arbre de Diane** : dans les pavillons de la ville, un sac de croquettes au garage peut émettre des papillons jusqu’à la cuisine.', 'Spedona', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Les_Clayes-sous-Bois_-_Arbre_de_Diane_en_hiver01.jpg'),
      },
      {
        nom: 'L’Avre, les tours et les abords de la gare',
        texte: 'Après-guerre, des tours ont poussé dans le quartier de **L’Avre**, qui porte le nom de l’aqueduc enterré traversant la commune. En immeuble, les signaux se propagent d’un logement à l’autre par une fenêtre, un palier, une gaine. Le plus utile est alors de les comparer : même papillon, même semaine, combien d’étages ? Avec le gardien ou le bailleur, nous établissons d’où part l’onde, et nous évitons de traiter dix cuisines pour une seule fautive.',
      },
    ],
  },
  especes: {
    titre: 'Mites aux Clayes-sous-Bois : le code en quatre images',
    intro: 'Voici la grille de lecture. Repérez la forme qui correspond à la vôtre, puis lisez ce qu’elle veut dire et où elle mène.',
    items: [
      {
        nom: 'Signe n° 1, l’aile bicolore : cherchez une denrée',
        texte: 'Une bande **gris pâle**, puis un ton de **cuivre** sur la moitié extérieure : c’est la mite alimentaire, dite **pyrale des fruits secs**. Vue au mur le soir, elle signifie qu’un aliment sec nourrit ou va nourrir des larves. Une femelle peut laisser **jusqu’à 300 œufs**. Ne perdez pas la soirée à la poursuivre, ouvrez le placard.',
        photo: { ...PH_PYRALE, legende: 'Premier signe, la **mite alimentaire** : une aile en deux tons qui renvoie à la farine, aux noix ou aux croquettes.' },
      },
      {
        nom: 'Signe n° 2, le corps sec : regardez autour',
        texte: 'Trouvée sur une étagère, une mite sans vie n’est pas un message de fin. Dans un rayon de quelques centimètres, cherchez la **toile**, les grains soudés, la larve **blanchâtre ou rosée** de 12 à 14 mm. S’il n’y a rien, l’insecte est venu d’ailleurs et le paquet fautif se trouve plus loin.',
        photo: { ...PH_PLODIA, legende: 'Deuxième signe, une **mite alimentaire morte** : utile pour l’identification, insuffisante pour conclure.' },
      },
      {
        nom: 'Signe n° 3, l’éclair doré : cherchez une laine',
        texte: 'Un insecte de **moins d’un centimètre**, couleur blé mûr, qui se faufile sous un ourlet quand vous ouvrez la penderie. Vous tenez la mite des vêtements. Elle ne mange plus une fois adulte : elle pond, **40 à 50 œufs**, sur ce que ses petits dévoreront. Pas de poursuite non plus, soulevez les vêtements.',
        photo: { ...PH_TINEOLA, legende: 'Troisième signe, la **mite des vêtements** : un reflet doré, une fuite vers l’ombre, un lainage à inspecter.' },
      },
      {
        nom: 'Signe n° 4, le tissu percé : lisez les bords',
        texte: 'Un trou net au milieu d’un tee-shirt en coton raconte un accroc. Des ouvertures irrégulières dans la laine, bordées de **soie** et de **petites crottes colorées**, racontent des larves. Si les bords portent des mues hérissées de poils, le message est signé de l’anthrène, un coléoptère, et le traitement s’adapte.',
        photo: { ...PH_DEGATS, legende: 'Quatrième signe, la **laine rongée** : la soie et les crottes autour du trou en donnent l’auteur.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi le message des mites se perd dans une maison clétienne',
    paras: [
      'Parce qu’il arrive en retard. Le papillon que vous voyez en mars provient d’un œuf pondu plusieurs semaines avant ; le trou découvert en octobre peut dater du printemps ou de l’hiver d’avant. L’université du Kentucky le dit pour les denrées : **plus on voit d’insectes, plus l’affaire est ancienne**. Le premier signe n’est jamais le début.',
      'Parce qu’il est brouillé. Presque **quatre résidences principales sur dix** datent ici des années 1971 à 1990, et un peu moins des vingt-cinq années précédentes (Insee, 2023). Une maison de cette époque a pu connaître une cuisine refaite, un garage aménagé, des meubles récupérés. Dans ces couches successives, un paquet de semoule ou une couverture de laine peut disparaître derrière un caisson sans que nul ne s’en souvienne.',
      'Parce qu’on répond à côté. Un aérosol dans l’entrée, une plaquette collante dans la salle à manger : le papillon disparaît, l’émetteur continue. Les **pièges à phéromones** retiennent des mâles, rien de plus. Ils servent d’antenne, à condition d’avoir ailleurs un traitement qui s’attaque à la source.',
      'Parce qu’il n’est pas transmis. Une personne a vu une chenille au plafond, une autre a trouvé un gant troué, et chacune pense à un hasard. Mettez les observations bout à bout, à table s’il le faut : une date, une pièce, un détail. Ces trois lignes nous font gagner plus de temps qu’un grand ménage fait dans l’urgence.',
    ],
  },
  intervention: {
    titre: 'Traitement anti-mites aux Clayes-sous-Bois (78340) : quatre relais, un message clair',
    etapes: [
      { t: 'Relais 1 : votre téléphone', x: 'Photo du papillon, de la larve ou du dégât, avec le nom de la pièce. Nous traduisons et nous annonçons le coût, **à partir de 120 € TTC** pour une cuisine ou une penderie ; pour toute une maison ou un commerce, un devis gratuit suit ([barème et exemples](/tarifs/mites)).' },
      { t: 'Relais 2 : la lampe du technicien', x: 'Sur place, il suit la piste des signes : du mur au paquet, du trou au tapis, de la maison au garage. L’inspection s’achève quand l’émetteur est désigné, ou quand la zone est assez réduite pour être traitée en entier.' },
      { t: 'Relais 3 : l’extinction de la source', x: 'La denrée ou l’objet perdu quitte les lieux dans un sac fermé. Viennent l’**aspiration**, la **vapeur sèche** sur les surfaces qui la tolèrent, le **froid** pour les étoffes fines, et, si besoin, un **insecticide** déposé dans les fentes. Les aliments, l’habillement et la literie restent à l’écart du produit.' },
      { t: 'Relais 4 : l’accusé de réception', x: 'Des pièges de contrôle, une date pour les lire, une attestation si vous en avez l’usage. Si un nouveau signal apparaît dans l’**année de garantie**, vous nous le transmettez et nous reprenons la recherche.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites aux Clayes-sous-Bois (78340) : cinq messages à déchiffrer',
    cas: [
      { t: '« Il y a des vers au plafond »', x: 'Traduction probable : des larves de mite alimentaire ont fini de manger et cherchent où tisser leur cocon. Dans ce cas type, nous ramassons celles du plafond, puis nous examinons les denrées juste en dessous. La source est trouvée parmi les paquets les plus anciens, le placard est vidé et traité.' },
      { t: '« Mon tapis perd ses poils au bord »', x: 'Imaginons un tapis de laine coincé sous un buffet. La bordure se dégarnit, des fils blancs relient les mèches. Nous soulevons le meuble, aspirons les deux faces, passons la vapeur si la teinture le permet, et nous traitons la plinthe qui longeait le bord.' },
      { t: '« Les papillons viennent du garage »', x: 'Ce message-là est presque complet. Reste à préciser : croquettes, graines du jardin, ou sac de noix ? Le technicien ouvre chaque contenant, écarte celui qui porte des toiles, aspire les étagères, puis revient à la cuisine pour les cocons déjà arrivés.' },
      { t: '« Tout l’immeuble en a »', x: 'La formule est vague, elle demande un relevé. Situation type : quatre logements signalent des papillons, un seul présente des toiles. Le traitement commence là, les autres reçoivent un contrôle et des conseils de rangement. Le bailleur dispose d’un compte rendu commun.' },
      { t: '« J’ai jeté tous mes pulls »', x: 'Un geste de découragement, compréhensible et rarement utile si le tapis ou le nid est resté. Avant d’en arriver là, montrez-nous les pièces. Le lavage, le sèche-linge ou le froid en sauvent une partie, et l’armoire vide nous donne l’occasion de tout traiter.' },
    ],
  },
  quiPaie: {
    titre: 'Mites aux Clayes-sous-Bois : à qui adresser le message, et la facture ?',
    paras: [
      'Près de deux ménages clétiens sur trois sont propriétaires de leur logement (Insee, 2023). Pour eux, pas d’intermédiaire. Un locataire dont les provisions ou les lainages ont amené l’insecte prend lui aussi, en règle générale, le **traitement** à son compte.',
      'Le destinataire change si les mites habitaient déjà les lieux. Écrivez alors au propriétaire : la loi du 6 juillet 1989, à son article 6, exclut du logement remis au locataire toute infestation par des espèces nuisibles ou parasites. Le logement décent répond à la même exigence. Un courrier daté, des photos, la mention de l’état des lieux : le message sera plus difficile à ignorer.',
      'Un grenier commun, une cave collective ou une toiture avec nid concerne le **syndic**, ou l’organisme bailleur. Les frais de désinsectisation de ces espaces peuvent être récupérés auprès des locataires au titre des charges. Pour préparer votre courrier, lisez [qui paie quoi en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Un seul papillon aux Clayes-sous-Bois : est-ce déjà un signal ?', a: 'Oui, mais de faible intensité. Il peut être entré par la fenêtre. Regardez son aile, puis ouvrez les denrées sèches si elle a deux couleurs. Aucun fil, aucune larve ? Attendez quelques jours en restant attentif. Un deuxième papillon transforme l’hypothèse en recherche sérieuse.' },
    { q: 'Quel budget prévoir pour un traitement contre les mites aux Clayes-sous-Bois ?', a: 'La base est de **120 € TTC** pour une seule pièce. Une maison avec garage et combles, un immeuble ou un commerce font l’objet d’un devis sans frais. Les explications se trouvent sur la page [tarifs contre les mites](/tarifs/mites).' },
    { q: 'Ma maison est en lisière de la forêt : les mites viennent-elles des arbres ?', a: 'Les deux espèces dont nous parlons vivent de nos provisions et de fibres animales, pas du feuillage. Les papillons du dehors attirés par la lampe sont d’autres insectes. Le seul lien plausible avec l’extérieur est un **nid d’oiseau abandonné** contre la maison, dont les plumes nourrissent la mite des vêtements.' },
    { q: 'Mon garage sert de réserve : quels contenants choisir ?', a: 'Des bidons rigides avec un joint, pour les croquettes comme pour les graines. Un sac roulé et pincé ne retient pas les larves. Laissez un espace entre le mur et les bidons pour y passer l’aspirateur, et videz le fond avant de verser un nouveau sac.' },
    { q: 'Je vis dans une tour de L’Avre : comment prévenir le bailleur ?', a: 'Par écrit, avec la photo de l’insecte, la date, l’étage et la liste de ce que vous avez déjà vérifié chez vous. Précisez si des voisins voient la même chose. Un message précis obtient plus vite un contrôle qu’une phrase générale sur des « bêtes dans l’immeuble ».' },
    { q: 'Comment savoir si mon voisin est la source ?', a: 'Vous ne pouvez pas le déduire d’un papillon. En revanche, si vos denrées sont saines, enfermées dans du verre, et que des adultes arrivent encore, proposez-lui une vérification le même jour que la vôtre. Une approche commune vaut mieux qu’une accusation.' },
    { q: 'Je restaure une vieille maison du village : les travaux peuvent-ils réveiller des mites ?', a: 'Ouvrir un doublage ou une soupente peut mettre au jour un nid, un chiffon de laine, un feutre. Avant d’évacuer, prenez une photo, puis emballez les gravats textiles dans un sac noué. Si des larves apparaissent, le bon moment pour traiter est celui où les cavités sont encore ouvertes.' },
    { q: 'La bibliothèque de prêt peut-elle me rapporter des mites ?', a: 'Rien ne permet de l’affirmer, et un livre n’est pas un repas pour elles. Les objets à surveiller sont ceux qui contiennent de la laine, de la plume, du cuir ou une denrée : vêtement de seconde main, coussin, panier garni.' },
    { q: 'Des fils ressemblant à une toile d’araignée dans la farine : qu’est-ce que c’est ?', a: 'Très probablement de la **soie de larve** de mite alimentaire. Mettez le sachet dans un autre sac, nouez, sortez-le, et contrôlez tout ce qui touchait l’emballage. Prenez une photo avant : c’est l’indice le plus parlant que vous puissiez nous envoyer.' },
    { q: 'Que veulent dire les petites boules colorées au fond de mon tiroir à pulls ?', a: 'Ce sont sans doute des crottes de larves. Elles prennent la teinte de la fibre mangée : bleues sous un gilet bleu, grises sous une écharpe grise. Leur couleur vous indique donc le vêtement attaqué, même si le trou reste caché dans un pli.' },
    { q: 'Quelle est la différence avec l’anthrène ?', a: 'Ses larves sont velues et abandonnent des peaux vides ; elles ne filent pas de soie. L’adulte est un petit coléoptère, sans rapport avec un papillon. Les dégâts se ressemblent, la recherche est voisine. Voyez notre article sur [l’anthrène](/blog/anthrenes-origine-traitement).' },
    { q: 'Peut-on manger un plat préparé avec une farine infestée sans le savoir ?', a: 'La mite alimentaire n’est pas connue pour transmettre une maladie. Le produit souillé se jette, le plat aussi si vous le découvrez à temps. En cas de malaise ou d’allergie, téléphonez à un médecin ; nous ne donnons pas d’avis médical.' },
    { q: 'Les larves peuvent-elles percer un sachet neuf ?', a: 'Un emballage de papier ou de plastique mince ne constitue pas une protection fiable. Un paquet neuf peut aussi être contaminé dès l’achat. Le bon réflexe est de transvaser le jour des courses, dans du verre ou une boîte rigide, et de dater le couvercle.' },
    { q: 'Combien de papillons encore après le traitement ?', a: 'Aucun nombre ne peut être promis. Des cocons tissés avant la visite donnent quelques adultes tardifs. Ce qui rassure, c’est une courbe qui descend. Ce qui doit vous faire appeler, c’est une larve fraîche, une toile nouvelle ou des captures en hausse.' },
    { q: 'Un sachet de lavande transmet-il un message répulsif efficace ?', a: 'N’y comptez pas. Même le bois de cèdre est jugé **rarement efficace** par l’université du Kentucky. Un parfum agréable dans une armoire infestée reste un parfum dans une armoire infestée. Le lavage du linge et une housse hermétique font bien davantage.' },
    { q: 'Combien de jours laisser une écharpe au congélateur ?', a: 'Au moins **quatorze jours**, entre **−18 et −20 °C**, dans un sac étanche : c’est la durée recommandée par English Heritage pour les textiles. Pour un petit sac de graines, l’université du Kentucky retient quatre jours à −18 °C. Ce ne sont pas les mêmes règles.' },
    { q: 'Mes enfants ont peur des « vers » de la cuisine : que leur dire ?', a: 'Que ce sont des chenilles de papillon, qu’elles ne mordent pas, ne piquent pas, et cherchent seulement un coin pour se transformer. Puis fermez le placard concerné, et gardez les biscuits du goûter dans une boîte à part jusqu’à la fin du traitement.' },
    { q: 'Répondez-vous en urgence le week-end pour des mites ?', a: 'Oui, tous les jours, sans prix majoré. L’**urgence** est réelle pour un commerce alimentaire, un tapis de valeur ou des larves tombant dans une cuisine. Pour un seul trou dans un pull, nous pouvons fixer ensemble un rendez-vous plus confortable.' },
    { q: 'Quelles villes voisines des Clayes-sous-Bois traitez-vous ?', a: 'Trois communes limitrophes ont leur page : [mites à Bois-d’Arcy](/mites/bois-d-arcy), [mites à Plaisir](/mites/plaisir) et [mites à Trappes](/mites/trappes). La page générale de notre [traitement des mites](/services/mites) présente la méthode pour toute l’Île-de-France.' },
    { q: 'Quelle photo envoyer si l’insecte s’est envolé ?', a: 'Ce qu’il a laissé : une toile, un trou, des grains collés, un cocon dans un angle. Ajoutez une vue large de la pièce. WhatsApp et téléphone partagent le même numéro, le **07 68 07 72 19**, et un **exterminateur** habitué à ces traces vous répond, devis gratuit compris.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Les Clayes-sous-Bois', 'rue Henri-Prou, poste de télégraphe de la Butte du Moulin, communs, pavillons, quartier de L’Avre, forêt'),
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
      titre: 'Se débarrasser des mites aux Clayes-sous-Bois (78340) : la dépêche en sept lignes',
      points: [
        '**Aile bicolore, denrée. Aile dorée, laine.** Tout part de là.',
        '**Le papillon signale**, il ne mange pas : cherchez ce qui l’a nourri.',
        '**Prix** : pièce seule dès 120 € TTC, devis gratuit pour davantage ([page tarifs](/tarifs/mites)).',
        '**Garage, combles, abri** : trois endroits à ouvrir avant de conclure.',
        '**Traitement** : aspirer, chauffer, refroidir, puis insecticide dans les fentes s’il le faut.',
        '**Une phéromone** renseigne sur les mâles, elle n’arrête pas une infestation.',
        '**Urgence** reçue tous les jours, garantie valable un an.',
      ],
    },
    barometre: 'Un message fiable cite sa source : c’est aussi notre règle pour les nombres de cette page, tous rattachés à une référence en bas. Pour approfondir un code, lisez [les mites alimentaires de A à Z](/blog/mites-alimentaires-cuisine) ou [les mites des vêtements, causes et remèdes](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Signal illisible ? Notre outil [identifier un nuisible](/identifier-nuisible) met côte à côte les insectes que l’on confond, et l’article [mite de cuisine ou mite de penderie](/blog/mites-alimentaires-ou-mites-des-vetements-difference) détaille les deux codes.',
    methodes: {
      titre: 'Élimination des mites : cinq façons de couper l’émission',
      intro: 'Un traitement utile vise la source et les relais, dans cet ordre. Nous retenons une, deux ou trois de ces techniques selon ce que l’inspection a montré.',
      items: [
        { t: 'Retirer l’émetteur', x: 'Le sachet, le tapis irrécupérable, le nid abandonné : tant qu’il est là, tout le reste est provisoire. Il part emballé, et sa place est aspirée.' },
        { t: 'Vider les relais à l’aspirateur', x: 'Cocons dans une charnière, œufs sous une étagère, larves au ras d’une plinthe. Un embout fin, une lampe frontale, et du temps.' },
        { t: 'Chauffer à la vapeur sèche', x: 'Sur l’étagère, la plinthe, le tapis solide ou le tissu d’assise qui la supporte. L’effet est immédiat au contact et s’arrête avec lui, d’où un passage lent et complet.' },
        { t: 'Laisser au froid', x: 'La plume, la soie, un béret de feutre : au moins deux semaines, sous emballage fermé. Nous vous expliquons comment préparer le sac.' },
        { t: 'Déposer un insecticide dans l’épaisseur', x: 'Réservé au professionnel certifié, à l’intérieur des fissures. Il touche les larves qui rampent d’un point à l’autre. Aucun usage sur table, linge ou couchage.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi nous transmettre vos mites aux Clayes-sous-Bois',
      items: [
        { t: 'Une traduction gratuite', x: 'Vous envoyez l’image, nous donnons le nom de l’insecte. Parfois la réponse est qu’il n’y a rien à traiter.' },
        { t: 'Vos observations prises au sérieux', x: 'Une date, une pièce, une photo : ce que vous avez relevé sert de point de départ à la visite, au lieu de rester sur le pas de la porte.' },
        { t: 'Un tarif connu d’avance', x: 'Dès 120 € TTC pour une pièce, au même niveau un samedi soir qu’un lundi.' },
        { t: 'L’inspection du pavillon entier', x: 'Garage, abri et combles sont regardés s’ils existent, puisque les signes voyagent d’un bout à l’autre d’une maison.' },
        { t: 'De la réserve', x: 'Un véhicule sans marquage peut être demandé. Rien, dans la rue, ne diffusera la nouvelle à votre place.' },
        { t: 'Une année de liaison', x: 'La garantie maintient la ligne ouverte pendant douze mois après le traitement.' },
      ],
    },
    attente: {
      titre: 'Avant le passage aux Clayes-sous-Bois : ce qu’il faut transmettre, ce qu’il faut taire',
      faire: [
        'Photographier **chaque indice** avec un repère de taille.',
        'Noter en une ligne **la pièce, le jour, l’heure**.',
        'Interroger **toute la maisonnée** : qui a vu quoi, et où ?',
        'Mettre la denrée ou le lainage suspect **sous sac noué**.',
        'Prévenir le **gardien ou le syndic** si vous vivez en immeuble.',
      ],
      eviter: [
        'Effacer les traces par un **grand ménage** avant d’avoir pris des photos.',
        'Saturer la cuisine d’**aérosol**, qui ne dit rien de la source.',
        'Poser des **plaquettes** dans toutes les pièces, elles brouillent la lecture.',
        'Donner à un proche un **vêtement troué** sans l’avoir traité.',
        'Réutiliser des **boules anciennes** : leur paradichlorobenzène est interdit comme biocide depuis 2008.',
      ],
      note: 'Aucun signe ne correspond ? Envoyez tout de même votre question. Un simple moucheron de fruit ou une punaise de jardin se reconnaît en un coup d’œil, et vous serez rassuré.',
    },
    tarifsIntro: 'Aux Clayes-sous-Bois, le prix dépend de la portée du signal : un placard, un étage, une maison avec garage. Trois photos et une phrase nous suffisent pour chiffrer le traitement des mites.',
    garantie: {
      titre: 'Un nouveau signal après le traitement aux Clayes-sous-Bois : que faire de la garantie ?',
      paras: [
        'D’abord, le lire. Un papillon isolé la semaine suivante provient d’un cocon antérieur à notre visite, il n’appelle pas de réponse. Une chenille vivante dans un bocal ouvert récemment, ou un piège qui se garnit de plus en plus vite, est un tout autre message.',
        'Ensuite, l’envoyer. Pendant **un an**, votre photo suffit pour rouvrir la recherche. Le technicien repart de la dernière position connue du foyer, élargit au garage ou aux combles, et réalise un nouveau passage si besoin.',
      ],
    },
    pros: {
      titre: 'Commerces, cantines et entreprises des Clayes-sous-Bois : un signalement, un protocole',
      intro: 'La ville a développé des zones commerciales à côté de ses quartiers d’habitation. Dans un lieu ouvert au public, un papillon vu par un client devient vite un sujet. Demandez un [devis professionnel](/professionnels).',
      items: [
        { t: 'Alimentation et restauration', x: 'Vérification des sacs entamés, des doseurs et du dessus des meubles, puis traitement hors service. Le règlement n° 852/2004 attend de vous une prévention des nuisibles, et notre document la justifie.' },
        { t: 'Textile, chaussure, maroquinerie', x: 'La laine, le feutre et le cuir exposés longtemps au même endroit se contrôlent par rotation. Réserve et cabines sont traitées avant l’ouverture.' },
        { t: 'Animalerie et jardinage', x: 'Graines, granulés, aliments secs : un seul carton oublié en haut d’un rayonnage peut disperser des papillons dans tout le magasin.' },
        { t: 'Cantines et salles communes', x: 'Un placard partagé entre plusieurs équipes n’appartient à personne. Nous dressons la liste des denrées, puis nous désignons avec vous un responsable de la surveillance.' },
      ],
    },
    prevention: {
      titre: 'Rester à l’écoute : cinq habitudes contre le retour des mites aux Clayes-sous-Bois',
      items: [
        { t: 'Une date sur chaque couvercle', x: 'Le bocal annonce son âge. Les plus anciens passent devant, et rien ne vieillit dans l’ombre.' },
        { t: 'Un tour du garage au changement d’heure', x: 'Deux fois par an, ouvrez les bidons, balayez les grains, regardez les coins hauts. C’est un rendez-vous facile à retenir.' },
        { t: 'Un lavage avant le long sommeil', x: 'Pulls, gants et couvertures se rangent propres et secs, dans une housse qui se ferme d’un bout à l’autre.' },
        { t: 'Un tapis que l’on retourne', x: 'La larve choisit le dessous des meubles. Déplacez, aspirez, reposez : elle perd son abri.' },
        { t: 'Une maison qui se parle', x: 'Un trou, une aile, un fil : on le dit aux autres. Trois petits signes réunis valent un avertissement.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites aux Clayes-sous-Bois (78340) : la ligne est ouverte 7j/7',
      paras: [
        'Des chenilles dans la réserve d’un traiteur, une collection de lainages tricotés main qui se troue, un emménagement dans une cuisine pleine de cocons : signalez-le comme une **urgence**, y compris le dimanche. Le tarif reste inchangé.',
        'Le **07 68 07 72 19** reçoit appels et photos WhatsApp. Vous obtenez une identification, une consigne d’isolement et un prix, puis le technicien fait route vers Les Clayes-sous-Bois.',
      ],
    },
    mairieNote: 'La **mairie** des Clayes-sous-Bois n’intervient pas pour des mites dans un logement privé. Transmettez votre signalement au **bailleur** ou au **syndic** ; le service d’hygiène ne se saisit que d’un habitat dégradé ou d’un local abandonné devenu source d’insectes.',
  },
}

export default fiche
