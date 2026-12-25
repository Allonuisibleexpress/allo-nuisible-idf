// Mites à Vaujours (25/12/2026). Angle : l’aiguille dans la meule. Dans l’ancien village de « pailleux » (négociants en paille), comment réduire la botte jusqu’au tout petit foyer d’où sortent les mites d’une maison entière.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/vaujours.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'
const GEO = geo('93074', 'Vaujours')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Une maison pleine d’affaires, un foyer grand comme une boîte à chaussures : trouver l’origine des mites, c’est chercher une aiguille dans une botte de paille. À Vaujours, ancien village de marchands de paille, nous savons comment réduire la botte, poignée après poignée, puis traiter le bon endroit.',
  societe: {
    titre: 'Société de désinsectisation à Vaujours (93410) : trouver l’aiguille avant de traiter les mites',
    paras: [
      'Vaujours fut, d’après Wikipédia, un village de **pailleux** : on y faisait commerce de paille, de fourrage et de litière. L’expression de l’aiguille dans la botte y prend du relief. Dans une infestation, la botte est votre logement, avec ses placards, ses armoires, ses cartons. L’aiguille est un sachet, une écharpe, un coin de tapis. Tout retourner au hasard fatigue toute la famille et ne mène à rien.',
      'Il existe une façon plus rapide de s’y prendre : **écarter la paille**. Une mite dorée dans la chambre rend inutile l’examen de la farine. Des ailes cuivrées au-dessus de l’évier rendent inutile celui des pulls. En deux ou trois constats, la plus grande partie de la maison sort de l’enquête. Notre **société de désinsectisation** travaille ainsi, et le traitement qui suit porte sur un périmètre réduit.',
      'La commune compte **8 007 habitants** pour **3,71 km²**. Nos techniciens **Certibiocide** y viennent de Saint-Maurice tous les jours, sans supplément le week-end. Si la botte cache des bêtes à quatre pattes plutôt qu’un papillon, tournez-vous vers la page [rats et souris à Vaujours](/deratisation/vaujours).',
    ],
  },
  chiffres: [
    { valeur: '8 007', texte: 'habitants à Vaujours sur 3,71 km², entre la plaine, le coteau et le parc de la Poudrerie.', source: GEO },
    { valeur: '38 %', texte: 'des logements vaujouriens sont des maisons individuelles : la botte à fouiller comprend alors un garage, un comble ou un abri.', source: wiki('Vaujours', 'habitat et logement') },
    { valeur: '1 seule femelle', texte: 'de mite alimentaire peut laisser de 100 à 300 œufs : le foyer est minuscule au départ, pas pour longtemps.', source: WIKI_EN_PLODIA },
    { valeur: '25 jours', texte: 'le cycle le plus court relevé pour les mites du garde-manger ; plus on cherche tard, plus la paille est mêlée.', source: UKY_612 },
  ],
  quartiers: {
    titre: 'Mites à Vaujours : la botte à fouiller n’a pas la même taille partout',
    intro: 'Centre et Poudrerie, Vert-Galant, Marlières, secteur du château : la ville s’organise en quatre quartiers, sur un flanc de coteau. Le volume à inspecter dépend moins de l’adresse que de ce que le logement permet d’entreposer.',
    zones: [
      {
        nom: 'Le bourg, autour de la mairie',
        texte: 'Les maisons de village du centre ont des murs anciens et des pièces qui se commandent. La botte y est haute : un grenier au-dessus, une cave au-dessous. Nous la coupons en deux dès l’entrée avec une question, « lainages ou provisions ? ». Dans le premier cas, nous montons voir les malles et l’éventuel **nid abandonné** sous la charpente. Dans le second, nous restons au rez-de-chaussée et nous ouvrons la réserve.',
        photo: photoVille('vaujours', 'hotel-de-ville-2.jpg', 'L’hôtel de ville de Vaujours, sa façade blanche, son toit d’ardoise à lucarnes et son horloge', 'L’**hôtel de ville de Vaujours** : dans une maison du bourg, une seule question suffit à écarter la moitié des cachettes à mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_ville_Vaujours_3.jpg'),
      },
      {
        nom: 'Les rues du coteau',
        texte: 'Des pavillons s’étagent sur la pente, entre 61 et 127 mètres d’altitude. Si votre maison a le garage en bas, le séjour au milieu et les chambres en haut, cette disposition facilite la fouille. On note l’étage où vole le plus de papillons, puis on inspecte celui-là et la pièce qui communique avec lui. Un sac de **croquettes** au garage, sous une cuisine, forme un couple que nous vérifions toujours ensemble.',
        photo: photoVille('vaujours', 'chemin-tour.jpg', 'Chemin de la Tour à Vaujours, rue en pente bordée de pavillons à toits de tuiles, murets à grilles et arbres du coteau', 'Le **chemin de la Tour**, en pente entre ses pavillons : niveau par niveau, on resserre la recherche des mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chemin_Tour_-_Vaujours_(FR93)_-_2023-04-07_-_1.jpg'),
      },
      {
        nom: 'Le Vert-Galant et la gare',
        texte: 'Ce quartier vit près de la gare du **RER B**. Dans un appartement, la botte tient en peu de mètres carrés : une cuisine, une penderie, parfois une cave. L’aiguille est donc plus vite trouvée, mais les papillons d’à côté brouillent la fouille. Pour le savoir, mettez vos denrées en bocaux et regardez si le nombre d’insectes diminue. S’il reste stable, la source n’est peut-être pas chez vous.',
        photo: photoVille('vaujours', 'halte-vert-galant.jpg', 'Carte postale ancienne : la halte du Vert-Galant, une locomotive à vapeur, une maisonnette et des poteaux télégraphiques', 'La **halte du Vert-Galant** au temps de la vapeur : dans les logements proches de la gare, la recherche des mites se limite à quelques placards bien choisis.', 'Claude_villetaneuse (scan)', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:INCONNU_-_VAUJOURS_-_Halte_du_Vert-Galant.JPG'),
      },
      {
        nom: 'La lisière de la Poudrerie',
        texte: 'Le **parc de la Poudrerie** étend ses 116 hectares en bordure de la ville. Des hangars bas s’y dressent encore entre les arbres. Une maison proche d’un tel boisement peut voir entrer toutes sortes de petits papillons, qui n’ont rien à faire dans vos placards. Avant de fouiller quoi que ce soit, il faut donc vérifier que l’insecte est bien une mite. Une photo des ailes, et la botte disparaît peut-être d’elle-même.',
        photo: photoVille('vaujours', 'poudrerie-hangar.jpg', 'Un long hangar bas au toit sombre, une pelouse et des arbres au parc de la Poudrerie', 'Un **hangar du parc de la Poudrerie** : près des bois, on commence par s’assurer que le papillon est une vraie mite domestique.', 'Clio', 'CC BY 2.5', 'https://commons.wikimedia.org/wiki/File:Poudrerie_nationale_de_Sevran-Livry_-_Hangar.jpg'),
      },
      {
        nom: 'L’ancienne nationale et ses commerces',
        texte: 'Une borne indique encore la direction de Meaux au bord de l’ex-**nationale 3**. Pour un commerce de passage, la botte est faite de cartons, de sacs et de lots. Chercher à l’aveugle immobiliserait la réserve une journée. Nous partons donc du dernier lot reçu et du plus ancien encore en rayon : le bon sens veut que l’on commence par ces deux extrémités. Le reste est contrôlé par sondage.',
        photo: photoVille('vaujours', 'borne-rn3.jpg', 'Une borne kilométrique de l’ancienne route nationale 3 à Vaujours', 'La **borne de l’ancienne nationale 3** : dans une réserve de commerce, on examine d’abord le lot le plus récent et le plus ancien.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Borne_Kilom%C3%A9trique_Route_N3_Rue_Meaux_-_Vaujours_(FR93)_-_2023-04-07_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quelle aiguille cherche-t-on ? Les mites de Vaujours en photos',
    intro: 'Savoir ce que l’on cherche divise l’effort par deux. Une aiguille à deux tons conduit à la cuisine, une aiguille dorée mène aux étoffes.',
    items: [
      {
        nom: 'L’aiguille grise et cuivre',
        texte: 'C’est la **pyrale des fruits secs**, ou mite alimentaire. Ses ailes changent de couleur à mi-longueur. Elle vous indique la pièce, pas le paquet : une fois adulte, elle circule. Cherchez plutôt ce que ses larves consomment, à commencer par les **farines grossières**, puis les noix, le chocolat, les graines et les croquettes. Un seul sachet suffit à fournir tous les papillons d’un appartement.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : sa présence réduit la recherche aux aliments secs, et à eux seuls.' },
      },
      {
        nom: 'L’aiguille tombée sur la planche',
        texte: 'Un insecte mort est un repère. Il désigne une pièce à contrôler, ce qui restreint déjà la fouille. Examinez l’étagère du dessous, puis celle du dessus. Un **filet de soie** tendu entre deux emballages, une larve **pâle teintée de rose**, des grains collés en paquet : la distance qui vous sépare du foyer se compte alors en centimètres.',
        photo: { ...PH_PLODIA, legende: 'Une **pyrale morte** au milieu d’un placard : le bon point de départ pour chercher tout autour.' },
      },
      {
        nom: 'L’aiguille dorée',
        texte: 'La **mite des vêtements** ne dépasse pas un centimètre. Elle se sauve quand la lumière arrive, et l’adulte ne mange rien. Écartez de la fouille le linge de coton, les vêtements de tous les jours, les chaussures de toile. Gardez la **laine**, la **soie**, la **fourrure**, la **plume**, le **feutre** et le **cuir** que l’on ne sort plus. La pile à examiner vient de fondre.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un point d’or dans un pli, qui limite l’enquête aux matières animales.' },
      },
      {
        nom: 'La trace qui brûle',
        texte: 'Vous souvenez-vous du jeu où l’on crie « tu brûles » ? Un tissu **rasé par endroits**, des **étuis soyeux**, des **grains colorés** fraîchement tombés : vous y êtes. Les larves préfèrent les cols et les coutures. S’il n’y a que des **peaux velues**, vous brûlez aussi, mais pour un autre insecte, l’anthrène, dont la recherche se conduit différemment.',
        photo: { ...PH_DEGATS, legende: 'Des **fibres rongées** et des grains sombres : à cet endroit, les larves ne sont plus loin.' },
      },
    ],
  },
  local: {
    titre: 'Réduire la botte : quatre façons d’approcher le foyer de mites à Vaujours',
    paras: [
      '**Par l’espèce.** C’est la coupe la plus franche. Les deux mites n’ont aucun aliment en commun : l’une ignore vos écharpes, l’autre votre semoule. Une photo correcte vous évite de vider la moitié du logement. Faites-la avant de sortir le moindre sac, car un placard bouleversé mélange l’aiguille et la paille.',
      '**Par le lieu.** Les papillons se dispersent, les larves bien moins. Celle de la mite alimentaire ne s’éloigne que pour tisser son cocon, en hauteur, à la jonction du mur et du plafond. Le foyer se trouve donc dans la pièce où vous voyez ramper des chenilles. Pour les lainages, c’est plus simple encore : la larve vit sur ce qu’elle mange, ou juste à côté.',
      '**Par le temps.** Depuis quand voyez-vous des insectes ? Si l’affaire date d’un mois, songez à un achat récent. Si elle dure depuis un an, pensez à une réserve que personne n’a ouverte pendant cette période : malle, carton, tapis roulé. L’université du Kentucky rappelle que l’abondance des insectes trahit l’**ancienneté** de l’infestation.',
      '**Par l’abandon.** Une étoffe que l’on porte régulièrement est rarement touchée, un paquet que l’on finit vite n’a pas le temps de se peupler. Retirez donc de la botte tout ce qui sert. Restent les choses en sommeil : l’écharpe derrière le portemanteau, le reste de pois cassés, les graines de la mangeoire. C’est là que nous cherchons l’aiguille, et elle peut tenir dans la main.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Vaujours (93410) : de la botte entière à la poignée utile',
    etapes: [
      { t: 'Écarter à distance', x: 'Quelques photos et un échange suffisent pour éliminer des pièces entières. Nous vous disons ce qui reste à inspecter et à quel prix : **dès 120 € TTC** pour une pièce, devis au-delà ([tarifs](/tarifs/mites)).' },
      { t: 'Fouiller avec méthode', x: 'Sur place, le technicien suit un sens unique, d’un bord du meuble à l’autre, sans revenir en arrière. Ce qui est contrôlé et sain passe d’un côté. Ce qui est douteux reste de l’autre. La source finit isolée.' },
      { t: 'Traiter la poignée', x: 'L’objet ou l’aliment atteint est évacué, ou soigné s’il en vaut la peine. Autour, nous **aspirons**, nous passons la **vapeur sèche** et, dans une fente profonde, nous déposons au besoin un **insecticide**. Les étoffes délicates vont au **froid**. Vos aliments, vos vêtements et vos draps ne sont jamais pulvérisés.' },
      { t: 'S’assurer qu’il n’y avait qu’une aiguille', x: 'Deux foyers peuvent coexister. Un **piège à phéromones** le révèle dans les semaines qui suivent. La **garantie 1 an** vous couvre, et une attestation vous est remise.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Vaujours (93410) : cinq aiguilles types, et la paille qui les cachait',
    cas: [
      { t: 'La couronne de fleurs séchées', x: 'Cuisine vidée, bocaux partout, papillons quand même. Dans ce scénario, personne ne regarde la couronne accrochée à la porte. Une décoration de fleurs ou d’épis peut nourrir la mite alimentaire. Elle part dans un sac, le mur et l’encadrement sont aspirés, puis la cuisine reçoit un traitement léger, limité aux fentes.' },
      { t: 'Le béret derrière le radiateur', x: 'Imaginons une entrée où un béret de laine a glissé il y a plusieurs hivers. Tiède, sombre, immobile : rien ne manque. Les manteaux voisins se trouent, on les accuse. Le béret retiré, nous traitons le bas du mur et contrôlons le vestiaire.' },
      { t: 'Le carton marqué « divers »', x: 'Situation type d’un garage de pavillon : trente cartons identiques, un seul avec une couverture. Nous n’en ouvrons pas trente. Les étuis de soie sur le rabat ou le sol désignent le bon. Il est sorti fermé, et le traitement se limite à la zone.' },
      { t: 'Le reste de thé en vrac', x: 'On pense à la farine, au riz, au chocolat. On oublie le thé et les épices, que cette mite accepte aussi. Un placard où tout paraît sain cache parfois une boîte en fer mal emboîtée. L’inspection reprend alors boîte par boîte.' },
      { t: 'La plume du vieil édredon', x: 'Aucun trou visible, des papillons dorés dans la chambre d’amis. L’édredon est intact au-dehors, mais une couture ouverte laisse voir des fourreaux. Nous l’isolons, nous évaluons avec vous s’il mérite un nettoyage, puis vient le traitement du coffre qui l’abritait.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Vaujours : la facture dépend de l’endroit où l’on trouve l’aiguille',
    paras: [
      'Dans vos provisions, vos meubles ou vos vêtements : le traitement est à votre charge. Propriétaire ou locataire, la règle d’usage est la même, puisque le foyer vous appartient. Un prix qui commence à 120 € TTC reste modeste en regard d’un tapis perdu.',
      'Sous l’étagère d’une cuisine équipée, avant votre premier carton : c’est au **bailleur** d’agir. Il doit, au titre de la loi du 6 juillet 1989 et de son article 6, livrer un logement que n’infestent ni nuisibles ni parasites. La fiche de service-public.fr sur le logement décent le confirme. Envoyez votre constat sans attendre, avec la date et les clichés.',
      'Dans une cave commune, un comble collectif, un local partagé : l’affaire regarde la **copropriété**. La désinsectisation y est une charge que le bailleur peut récupérer sur les locataires. Comme tout dépend du lieu, notre attestation le décrit avec précision. Pour les cas intermédiaires, lisez [notre article sur le partage des frais](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Par où commencer quand on voit des mites partout ?', a: 'Par l’insecte. Une photo des ailes dit s’il faut chercher dans la cuisine ou dans les étoffes. Ensuite, repérez la pièce où vous voyez des **larves**, pas des papillons. Ces deux informations évitent de fouiller les autres pièces.' },
    { q: 'Quel est le prix d’un traitement des mites à Vaujours ?', a: 'À partir de **120 € TTC** pour une pièce. Si la recherche doit couvrir une maison entière ou un commerce, nous établissons un devis gratuit sur photos. En cas d’urgence, précisez-le dès l’appel. Le détail est présenté sur la page [tarifs anti-mites](/tarifs/mites).' },
    { q: 'Ma maison est sur le coteau, avec un garage dessous : les papillons montent-ils ?', a: 'Oui, un papillon passe par une porte ou une trémie d’escalier. Si vous nourrissez un animal, contrôlez le sac de croquettes au même titre que la farine. Une cuisine saine et un garage négligé forment un duo classique.' },
    { q: 'Le parc de la Poudrerie envoie-t-il des mites dans les maisons ?', a: 'Des papillons de nuit peuvent entrer par une fenêtre éclairée, sans être des mites domestiques. Une aile à deux tons, grise puis cuivrée, ou un petit corps uniformément doré vous diront si l’insecte vient de l’intérieur.' },
    { q: 'La paille ou le foin d’un clapier attirent-ils les mites des vêtements ?', a: 'Leurs larves vivent de matières animales, donc pas de paille. Regardez en revanche la nourriture stockée à côté : des graines ou des granulés oubliés peuvent convenir à la mite alimentaire. Un bac à couvercle règle la question.' },
    { q: 'Je loue un logement au Vert-Galant et des papillons volaient à mon arrivée : que faire ?', a: 'Écrivez au propriétaire sans laisser passer la semaine : date, pièce, photos, demande d’intervention. Attendez le traitement avant de remplir les placards, votre cuisine sera plus simple à inspecter.' },
    { q: 'Un horaire tardif est-il possible en semaine ?', a: 'Oui, comme le samedi et le dimanche, au même prix. Prévenez-nous si le stationnement est difficile dans votre rue, et si des combles ou une cave doivent être ouverts : la fouille n’en sera que plus courte.' },
    { q: 'Combien de foyers peut-il y avoir dans une maison ?', a: 'Un seul suffit au départ. Avec le temps, d’autres peuvent apparaître : un second paquet, un tapis après une écharpe. Voilà pourquoi nous finissons l’inspection même quand la première source est trouvée.' },
    { q: 'Et si l’on ne trouve pas le foyer ?', a: 'Nous délimitons alors la zone, nous traitons les cachettes accessibles et nous laissons des pièges pour suivre l’activité. Leur lecture désigne la pièce la plus active, et la recherche reprend de là, avec un second traitement si besoin.' },
    { q: 'Pourquoi ne pas traiter toute la maison par précaution ?', a: 'Parce que ce serait employer du produit là où il ne sert à rien, sans toucher la source. Détruire l’aliment infesté ou soigner l’étoffe est ce qui arrête le cycle. Le reste de la maison ne demande qu’une surveillance.' },
    { q: 'Comment inspecter un placard de cuisine sans rien oublier ?', a: 'De haut en bas, un rayon à la fois, chaque sachet regardé à la lumière. Finissez par les angles, les trous de taquets et le dessus du meuble. Posez les produits sains dans une autre pièce, vous ne les examinerez pas deux fois.' },
    { q: 'Comment faire pour une armoire ?', a: 'Cintre par cintre. Regardez col, revers, ourlet, doublure. Puis le fond de l’armoire et ce qui est posé dessus : valise, chapeau, couverture. Terminez par le tapis, en soulevant le bord qui passe sous le meuble.' },
    { q: 'Quels indices prouvent que je chauffe ?', a: 'Des fils de soie, de petites crottes de la même teinte que l’étoffe, une larve vivante. Un papillon seul ne prouve que sa propre présence. Plus les indices sont frais et groupés, plus la source est proche.' },
    { q: 'Que faire de l’objet une fois trouvé ?', a: 'Enfermez-le sur place, dans un sac, avant de le déplacer. S’il est précieux, le nettoyage à sec, le lavage à chaud ou deux semaines au moins entre −18 et −20 °C peuvent le sauver. Sinon, il part à la poubelle, sac noué.' },
    { q: 'Un sachet de graines à moitié plein peut-il être gardé ?', a: 'S’il est net et de petite taille, quatre jours au congélateur à −18 °C sont la règle donnée par l’université du Kentucky. S’il contient des fils ou des larves, ne cherchez pas à le récupérer.' },
    { q: 'Un piège peut-il me montrer où est la source ?', a: 'Il indique la pièce la plus active, pas l’étagère. Il n’attire que les mâles, et ne protège ni la farine ni la laine. Nous l’employons pour confirmer que la recherche a abouti.' },
    { q: 'Les remèdes odorants font-ils sortir les mites de leur cachette ?', a: 'Non, et ils ne les éliminent pas davantage. Le cèdre est jugé rarement efficace par l’université du Kentucky. Les boules contenant du paradichlorobenzène n’ont plus leur place chez vous : l’Union européenne interdit cet usage biocide depuis 2008.' },
    { q: 'Risque-t-on une piqûre en fouillant une armoire infestée ?', a: 'Aucune, ces insectes ne piquent pas et ne sont liés à aucune maladie connue. Une personne sensible peut toutefois réagir à la mite des vêtements par une allergie. Si des boutons apparaissent, la page [punaises de lit à Vaujours](/punaises-de-lit/vaujours) sera plus utile.' },
    { q: 'Traitez-vous les mites dans les communes limitrophes ?', a: 'Oui : [Coubron](/mites/coubron), [Livry-Gargan](/mites/livry-gargan), [Sevran](/mites/sevran), [Villepinte](/mites/villepinte), [Tremblay-en-France](/mites/tremblay-en-france) et [Villeparisis](/mites/villeparisis). Notre façon de faire est décrite sur [cette page](/services/mites).' },
    { q: 'Comment vous joindre ?', a: 'Par WhatsApp ou par téléphone au **07 68 07 72 19**, tous les jours. Dites ce que vous avez déjà écarté, nous partirons de là. Le devis ne vous engage pas et reste gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    wiki('Vaujours', 'quartiers, relief, logement, histoire, parc de la Poudrerie'),
    UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Vaujours (93410) : la recherche en 7 points',
      points: [
        '**Nommer** l’insecte : deux tons pour la cuisine, doré pour les étoffes.',
        '**Écarter** les pièces et les matières qui ne le nourrissent pas.',
        '**Suivre** les larves, pas les papillons.',
        '**Ouvrir** ce qui dort : malles, décorations, fonds de sachets.',
        '**Traiter** la source et ses abords, sans produit sur les aliments ni sur le linge.',
        '**Vérifier** avec un piège, sous garantie d’un an.',
        '**Payer** le juste prix : dès 120 € TTC, devis gratuit ([barème complet](/tarifs/mites)).',
      ],
    },
    barometre: 'Nous n’avançons aucun chiffre sans son origine, donnée en fin de page. Pour affiner votre recherche, voyez [d’où sortent les mites de la cuisine](/blog/mites-alimentaires-cuisine) et [comment progressent celles des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'L’étape qui fait gagner le plus de temps est gratuite : [comparer votre insecte aux photos](/identifier-nuisible), ou relire [les différences entre les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    methodes: {
      titre: 'Une fois l’aiguille trouvée : quel traitement anti-mites appliquer ?',
      intro: 'Le foyer localisé, le traitement devient court et précis. Nous choisissons selon la nature de l’objet et celle du support qui l’entoure.',
      items: [
        { t: 'Retirer', x: 'Une denrée infestée ne se sauve pas. Elle est enfermée puis jetée hors du logement. C’est l’action qui pèse le plus lourd dans l’élimination.' },
        { t: 'Aspirer', x: 'Le pourtour du foyer, sur une largeur généreuse : rainures, taquets, plinthe, bord de tapis. On y ramasse les larves qui s’éloignaient.' },
        { t: 'Passer à la vapeur sèche', x: 'Sur un rayonnage, une boiserie solide ou un tapis robuste, la chaleur termine le nettoyage sans laisser de résidu.' },
        { t: 'Refroidir longuement', x: 'Pour ce qui est petit, précieux et fragile. L’emballage reste clos pendant tout le séjour, et encore un moment après la sortie.' },
        { t: 'Traiter une fente', x: 'Un insecticide professionnel, en quantité limitée, là où des larves ont disparu dans un interstice. Le technicien vous remet les consignes qui l’accompagnent.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Vaujours : pourquoi l’on cherche mieux à deux',
      items: [
        { t: 'Un regard neuf', x: 'Vous ne voyez plus le béret derrière le radiateur. Celui qui entre pour la première fois, si.' },
        { t: 'Un ordre de fouille', x: 'L’espèce, la pièce, la matière, l’objet : quatre filtres au lieu d’un grand déballage.' },
        { t: 'Un périmètre honnête', x: 'Si une seule pièce est concernée, nous n’en traitons pas quatre.' },
        { t: 'Un technicien certifié', x: 'Le Certibiocide est exigé pour manier les produits professionnels. Chacun de nos techniciens le détient.' },
        { t: 'Une visite effacée', x: 'Sur demande, le véhicule ne porte aucune inscription. Dans un bourg, cela compte.' },
        { t: 'Un tarif sans saison', x: 'Le prix du dimanche est celui du lundi, et il est couvert par un an de garantie.' },
      ],
    },
    attente: {
      titre: 'En attendant notre passage à Vaujours : préserver les indices, réduire la botte',
      faire: [
        'Marquer d’un ruban la **pièce** où apparaissent les larves.',
        'Sortir du tri les **bocaux intacts** et les conserves.',
        'Regrouper les **choses en sommeil** : malles, coussins, sachets anciens.',
        'Laisser en place les **fils de soie**, ils nous guident.',
        'Prendre une **vue d’ensemble** du meuble avant d’y toucher.',
      ],
      eviter: [
        'Tout vider en tas au milieu de la **cuisine**.',
        'Passer un **insecticide en bombe** qui n’atteint pas la source et salit l’étagère.',
        'Éparpiller les **cartons du garage** dans la maison.',
        'Brosser un lainage percé **au-dessus des autres**.',
        'Conclure trop vite que tout vient d’un **seul paquet**.',
      ],
      note: 'La fouille ne livre que des trous et de petites dépouilles à poils ? Changez d’aiguille : [l’anthrène](/blog/anthrenes-origine-traitement) laisse ce genre de signature.',
    },
    tarifsIntro: 'À Vaujours, ce qui compte dans le prix d’un traitement est la surface restant à inspecter une fois la paille écartée. Vos photos servent à la réduire, et le montant vous est donné ensuite.',
    garantie: {
      titre: 'Et s’il restait une aiguille ? Garantie d’un an contre les mites',
      paras: [
        'Il arrive qu’un second foyer, plus petit, se révèle après coup. Il arrive aussi qu’un papillon sorte d’un cocon déjà tissé avant notre visite, ce qui n’a pas la même portée. Le piège et vos observations permettent de faire la différence.',
        'Une larve dans un aliment récemment ouvert, un trou neuf, des captures qui grimpent : appelez, et nous reprenons la fouille à partir de ces éléments, avec un nouveau traitement si besoin. Cela vaut **douze mois**. De votre côté, gardez les denrées closes et les lainages propres, pour ne pas reconstituer la botte.',
      ],
    },
    pros: {
      titre: 'Commerces, écoles, hébergements de Vaujours : chercher sans arrêter l’activité',
      intro: 'Dans un local professionnel, une fouille désordonnée coûte plus cher que les mites. Nous établissons un plan court, un devis, puis un compte rendu.',
      items: [
        { t: 'Boulangeries et restaurants', x: 'Sacs de farine, fruits secs, chocolat : inspection par date de réception, traitement des fentes, document pour le contrôle d’hygiène au titre du règlement (CE) n° 852/2004.' },
        { t: 'Artisans et dépôts', x: 'Un atelier peut garder une réserve de café, des couvertures de protection en laine, un feutre. Le traitement ne vise que cela, et le travail continue à côté.' },
        { t: 'Établissements scolaires', x: 'Vestiaire, réserve de goûters, malle à costumes : trois points à voir, hors temps de classe.' },
        { t: 'Accueil de personnes âgées', x: 'Lainages marqués, couvertures personnelles, tapis : chaque chambre est contrôlée avec tact, les étoffes sont soignées selon leur étiquette.' },
      ],
    },
    prevention: {
      titre: 'Après l’élimination des mites : cinq moyens de ne pas refaire la botte',
      items: [
        { t: 'Moins de réserves', x: 'Une denrée sèche achetée pour le mois se surveille. Un stock pour l’année s’oublie.' },
        { t: 'Des contenants transparents', x: 'Un bocal en verre bien fermé montre une larve avant même qu’on l’ouvre.' },
        { t: 'Une liste sur le carton', x: 'Écrivez « laine » en gros. Le jour où il faudra vérifier, vous irez droit au but.' },
        { t: 'Le propre avant le clos', x: 'Un lainage se nettoie, sèche, puis s’enferme. Une housse sur un pull porté garde aussi ce qui s’y trouvait.' },
        { t: 'Un passage sous les meubles', x: 'L’aspirateur glissé sous le lit, le canapé et le bord du tapis retire la nourriture et parfois la visiteuse.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Vaujours (93410) : quand il faut trouver vite',
      paras: [
        'Réception de famille, ouverture d’un commerce, robe ancienne à porter dans la semaine : une **urgence** se reconnaît à ce qu’il n’y a plus le temps de tout retourner. Nous venons avec un plan, y compris le soir, le dimanche et les jours fériés, sans majoration.',
        'Faites le **07 68 07 72 19**, ou envoyez vos images sur WhatsApp. L’**exterminateur** vous aide à écarter l’inutile, vous indique son prix et prévoit sa venue à Vaujours.',
      ],
    },
    mairieNote: 'Les mites d’un logement ne sont pas du ressort de la **mairie** de Vaujours. Voyez votre **bailleur** ou votre **syndic** si la source se trouve hors de vos murs. La commune n’entre en jeu que pour un bâtiment insalubre ou abandonné.',
  },
}

export default fiche
