// Mites à Villeparisis (25/12/2026). Angle : la déviation. L’ancienne route de Paris à Meaux a été déviée hors de la ville ; une infestation que l’on barre à un seul endroit fait pareil, elle contourne. La page explique ce que chaque geste arrête vraiment et ce qu’il détourne.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/villeparisis.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('77514', 'Villeparisis')
const INSEE = { label: 'Insee, dossier complet, Villeparisis (77514) : logements par type et nombre de pièces, statut et ancienneté d’occupation, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77514' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'La grande route de Paris à Meaux ne passe plus par le cœur de Villeparisis : on l’a déviée. Les mites se comportent un peu ainsi. Vous videz un placard, elles s’établissent dans le suivant ; vous lavez les pulls, elles gardent le tapis. Notre travail consiste à fermer tous les itinéraires le même jour, en commençant par le point de départ.',
  societe: {
    titre: 'Société de désinsectisation à Villeparisis (77270) : barrer la route aux mites, sans les détourner',
    paras: [
      'Déplacer un problème n’est pas le résoudre. Un paquet de riz infesté que l’on range dans le buffet, un pull troué que l’on descend au sous-sol, et voilà deux itinéraires nouveaux. Une **société de désinsectisation** utile regarde le trajet complet : d’où l’insecte est parti, par où il passe, où il pourrait aller si l’on ne ferme qu’une voie.',
      'Deux espèces, deux circuits. La **mite alimentaire** relie les denrées sèches de la maison, de la farine aux croquettes. La **mite des vêtements** relie la laine, la soie, la plume, la fourrure, le feutre et le cuir. Ces réseaux ne se croisent pas : un cachemire ne craint rien d’un papillon de cuisine, et un bocal de lentilles n’intéresse pas la larve du dressing. Savoir quel réseau est touché économise la moitié des recherches.',
      'L’équipe, titulaire du **Certibiocide**, vient de Saint-Maurice et emprunte l’A104. Villeparisis compte **26 946 habitants** (Insee), partagés entre maisons et immeubles, et nous y travaillons aussi le samedi et le dimanche. Un doute sur l’espèce ? Une bête qui circule en file sur le carrelage relève plutôt de notre page [fourmis à Villeparisis](/fourmis/villeparisis), et des crottes noires au fond d’un tiroir, de la page [souris à Villeparisis](/souris/villeparisis).',
    ],
  },
  chiffres: [
    { valeur: '42,5 %', texte: 'des logements sont des maisons (4 963 en 2023). Garage, combles, sous-sol, abri : autant ajouter quatre déviations possibles au trajet cuisine-chambre.', source: INSEE },
    { valeur: '46,4 %', texte: 'des résidences principales comptent quatre pièces ou plus. Une source traitée dans la chambre peut en laisser une autre dans la pièce du fond.', source: INSEE },
    { valeur: '2 à 14 jours', texte: 'c’est le délai avant l’éclosion d’un œuf de mite alimentaire. Un paquet déplacé « en attendant » a donc vite des larves dans son nouveau placard.', source: WIKI_EN_PLODIA },
    { valeur: '−18 °C', texte: 'pendant quatre jours : le passage au congélateur qui ferme la route aux mites dans un petit sac de graines.', source: UKY_612 },
  ],
  quartiers: {
    titre: 'Par où passent les mites à Villeparisis ? Cinq secteurs, cinq itinéraires',
    intro: 'Vieux Pays en travaux, lotissements anciens, résidences, bords du canal, abords de la gare : le chemin change avec la forme du logement. Nous décrivons le trajet le plus probable et la déviation à laquelle on ne pense pas.',
    zones: [
      {
        nom: 'Le Vieux Pays, entre rénovation et maisons anciennes',
        texte: 'Le quartier historique est en rénovation depuis **2005**, avec plus de trois cents logements prévus. On y passe d’une maison ancienne à un appartement neuf en traversant la rue. Le trajet type part du **déménagement** : un carton de lainages quitte un grenier et entre dans un dressing impeccable. Les murs neufs n’y changent rien. Contrôlez chaque lainage au moment du déballage, avant qu’il ne touche une étagère.',
        photo: photoVille('villeparisis', 'vieux-pays.jpg', 'Rue en courbe entre un bâtiment scolaire derrière un muret et une maison ancienne, dans le Vieux Pays de Villeparisis', 'Le **Vieux Pays** : entre une maison ancienne et un logement récent, les mites voyagent dans les cartons de lainages.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_R%C3%A9publique_-_Villeparisis_(FR77)_-_2023-10-29_-_1.jpg'),
      },
      {
        nom: 'Le Boisparisis et ses résidences à clocheton',
        texte: 'Ici, les appartements s’alignent le long de rues plantées. La cuisine est proche du séjour, l’entrée sert de rangement. Itinéraire principal : le placard à provisions. Itinéraire bis : le **meuble d’entrée**, où attendent le sac de friandises du chien, les biscuits de voyage ou les bonnets. Lorsque la cuisine est saine et que le vol persiste, c’est là que nous portons la lampe.',
        photo: photoVille('villeparisis', 'boisparisis-tilleuls.jpg', 'Rue bordée de tilleuls aux feuilles dorées devant des résidences à clocheton, quartier du Boisparisis à Villeparisis', 'Le **Boisparisis** : un placard d’entrée peut servir d’itinéraire bis aux mites chassées de la cuisine.', 'Benjamin Smith', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Villeparisis_-_Boisparisis_-_2.jpg'),
      },
      {
        nom: 'Les pavillons, de murets en jardins',
        texte: 'Des rues droites, des toits de tuiles, un garage sur le côté. Dans une maison, la route des mites sort de la maison : graines pour oiseaux dans l’abri, noix en filet, vieux tapis posé sur le béton du sous-sol. On traite la cuisine ou l’armoire, l’insecte garde sa **base extérieure**, puis revient. Nous demandons donc à voir ces annexes avant de poser le premier geste de traitement.',
        photo: photoVille('villeparisis', 'pavillons-murets.jpg', 'Rue rectiligne bordée de pavillons à toits de tuiles rouges derrière des murets à grilles, à Villeparisis', 'Des **pavillons** villeparisiens : l’abri et le garage offrent aux mites une route que l’on oublie de fermer.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Lavoisier_-_Villeparisis_(FR77)_-_2023-04-07_-_1.jpg'),
      },
      {
        nom: 'Le long du canal de l’Ourcq',
        texte: 'Le canal borde le sud de la ville, non loin de la place du Marché. On s’y promène, on y pédale, on en revient avec un blouson de plume ou un bonnet de laine. Le canal n’y est pour rien ; ce qui compte est le **retour à la maison**. Un vêtement qui a pris la transpiration et que l’on accroche pour six mois devient une halte parfaite. Le laver referme cette voie.',
        photo: photoVille('villeparisis', 'chemin-halage.jpg', 'Le chemin de halage du canal de l’Ourcq entre herbes hautes et haie dense à Villeparisis', 'Le **chemin de halage** du canal de l’Ourcq : après la saison des promenades, un lainage se lave avant de rejoindre l’armoire.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Berges_Canal_Ourcq_-_Villeparisis_%28FR77%29_-_2026-07-22_-_2.jpg'),
      },
      {
        nom: 'La gare et le nord de la commune',
        texte: 'La gare de **Villeparisis-Mitry-le-Neuf**, sur le RER B, se trouve à la lisière nord. Si votre studio ou votre appartement vient de changer d’occupant, le chemin des mites traverse le temps : un cocon laissé par le locataire d’hier libère un papillon chez celui d’aujourd’hui. À l’emménagement, l’aspirateur dans les perçages d’étagères passe avant les courses.',
        photo: photoVille('villeparisis', 'gare.jpg', 'Le bâtiment de la gare de Villeparisis-Mitry-le-Neuf', 'La **gare du RER B** : dans un logement repris récemment, des mites peuvent sortir de cocons laissés avant vous.', 'Geralix', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_de_Villeparisis_-_Mitry-le-Neuf_01.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Villeparisis : quatre indices pour lire l’itinéraire',
    intro: 'Un insecte vivant, un insecte mort et un dégât ne racontent pas la même étape. Placez chaque trace sur votre trajet, puis envoyez-nous la photo la plus nette.',
    items: [
      {
        nom: 'Celle qui vole dans la cuisine',
        texte: 'Vue de près, l’aile est **bicolore** : gris clair à l’avant, cuivrée à l’arrière. Il s’agit de la pyrale des fruits secs. Elle est mobile et peut se poser loin de son point de départ, jusque dans le salon. Son lieu de repos ne prouve donc rien ; seule la denrée trouvée avec des fils et des larves désigne l’origine.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** vivante : l’endroit où elle se pose n’est pas celui d’où elle vient.' },
      },
      {
        nom: 'Celle que l’on balaie',
        texte: 'Un adulte mort au pied d’une fenêtre dit **où il s’est arrêté**, pas où il est né. En revanche, plusieurs adultes morts dans un même meuble fermé resserrent la recherche : ils y sont probablement nés. Regardez les charnières et le dos des tiroirs, où subsistent des cocons vides.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : dans un meuble resté fermé, elle resserre la recherche.' },
      },
      {
        nom: 'Celle qui court dans les plis',
        texte: 'Ce petit papillon doré, d’un centimètre au plus, **évite la lumière**. Il prend le chemin le plus sombre : le bas de la penderie, le revers d’un rideau, l’espace entre deux couvertures. L’adulte ne mange pas. S’il change de meuble, c’est pour pondre sur une autre matière animale.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : elle choisit toujours l’itinéraire le plus sombre de la chambre.' },
      },
      {
        nom: 'Le textile où elle s’est arrêtée',
        texte: 'Un col percé, des **étuis de soie**, des grains de la couleur de la maille : la larve a fait halte ici, longtemps. Mesurez l’étendue : un seul revers atteint, ou toute la pile ? Des poils et des peaux vides, sans soie, vous mettent sur une autre route, celle de l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage attaqué par des larves de mites** : l’étendue des dégâts indique la durée de la halte.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi les mites contournent vos efforts dans un logement villeparisien',
    paras: [
      '**Parce qu’un seul placard a été vidé.** La semoule est partie à la poubelle, la boîte à thé est restée sur le buffet. La mite alimentaire accepte des aliments très divers : fruits secs, chocolat, lait en poudre, épices, café, pâtes, légumineuses. Chaque denrée qui ferme mal constitue une bretelle de sortie.',
      '**Parce que l’on a bougé l’objet au lieu de le traiter.** Dans une maison, la tentation est grande : le tapis part au sous-sol, le manteau au grenier. Or l’obscurité et le calme conviennent aux larves de la mite des vêtements. Leur cycle va d’un mois à deux ans ; un objet mis de côté au printemps peut rendre des papillons à l’hiver, à un autre étage.',
      '**Parce que l’on revient du marché avec de quoi recommencer.** Le marché de Villeparisis se tient trois matinées par semaine, sous la halle et sur la place. Rien ne permet de dire qu’un étal est en cause, et un paquet fermé peut lui aussi être contaminé avant l’achat. Mais quand des denrées neuves entrent dans un placard mal nettoyé, elles rallument tout. L’ordre compte : traiter, essuyer, mettre en bocal, puis ranger.',
      '**Parce que l’on a visé l’adulte.** Un papillon tué est un voyageur de moins, pas une route fermée. Les larves restent dans l’aliment, et celles qui ont fini de se nourrir montent vers le plafond pour tisser leur cocon. Une température d’environ 20 °C permet de voir sortir de nouveaux adultes, même en décembre.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Villeparisis (77270) : le plan de circulation de notre passage',
    etapes: [
      { t: 'Avant de prendre la route : le diagnostic à distance', x: 'Vos photos arrivent sur WhatsApp, nous donnons le nom de l’insecte et le prix. Comptez **120 € TTC au départ**, pour la cuisine ou pour la penderie. Une maison complète, un commerce ou un dépôt demandent un devis, toujours gratuit ([grille des tarifs](/tarifs/mites)).' },
      { t: 'Sur place : relever tous les itinéraires', x: 'Le technicien commence par la pièce où le dégât est net, puis il élargit : pièce voisine, couloir, garage, combles, abri. Rien n’est encore traité. Il s’agit de savoir combien de voies sont ouvertes.' },
      { t: 'Fermer dans l’ordre', x: 'La source sort la première, en sac noué. Viennent ensuite l’**aspiration** des recoins, la **vapeur sèche** sur les surfaces et tissus capables de la recevoir, le **froid** pour les pièces délicates. Si des larves restent hors d’atteinte dans une fente, un **insecticide ciblé** y est appliqué, à l’écart des denrées, des vêtements et des lits.' },
      { t: 'Vérifier que rien ne contourne', x: 'Des **pièges à phéromones** se placent sur les voies secondaires, là où un mâle isolé pourrait encore passer. Leur rôle est de renseigner. Notre garantie dure **un an** ; l’attestation indique l’espèce et les pièces concernées par le traitement.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Villeparisis (77270) : cinq déviations typiques',
    cas: [
      { t: 'Du placard au buffet', x: 'Imaginons une cuisine vidée, lavée, rangée en bocaux. Deux semaines plus tard, un papillon sort du buffet du salon. Il contient des chocolats, une boîte de tisane et des amandes. La source a simplement changé d’adresse avec un paquet déplacé pendant le nettoyage. Le traitement couvre alors les deux meubles.' },
      { t: 'De la chambre au sous-sol', x: 'Situation type : un tapis mité est descendu « provisoirement ». Au changement de saison, ce sont les manteaux rangés à côté qui sont troués. Nous commençons par le tapis, qui part au nettoyage ou au froid, puis nous aspirons le sol, les plinthes et le bas des housses.' },
      { t: 'De l’abri de jardin à l’évier', x: 'Un sac de tournesol pour les mésanges, des larves dans l’abri, des papillons dans la cuisine attenante. Tant que le sac demeure, nettoyer l’étagère n’y change rien. Il est évacué, l’abri vidé, puis la cuisine traitée le même jour.' },
      { t: 'D’un appartement à l’autre', x: 'Un locataire du Boisparisis a tout trié et voit encore des adultes entrer par la fenêtre. Dans ce scénario, il prévient le gestionnaire, qui interroge les voisins. Traiter deux cuisines ensemble évite que l’une serve de déviation à l’autre.' },
      { t: 'Du carton au rayon', x: 'Un commerçant reçoit un lot de bonnets en laine ; quelques jours après, une larve se promène sur une étagère. Les cartons sont mis à l’écart, la réserve inspectée, les fentes du mobilier traitées après la fermeture. Le devis tient compte de la surface.' },
    ],
  },
  quiPaie: {
    titre: 'Qui paie le traitement des mites à Villeparisis ? Tout dépend du point de départ',
    paras: [
      '**Départ dans vos affaires.** Des courses, un vêtement, un meuble chiné : la source relève de l’occupant, et la facture aussi. Avec **54,9 % de propriétaires** (Insee), la question se règle ici plus d’une fois sur deux sans bailleur.',
      '**Départ avant votre arrivée.** Le propriétaire doit remettre un logement décent, sans animaux nuisibles : c’est une obligation de la **loi du 6 juillet 1989**, à l’article 6. Encore faut-il pouvoir montrer que les mites étaient déjà là. Des photos prises placards vides, le jour de l’entrée, valent mieux qu’un souvenir. Joignez-les à une lettre et demandez une réponse écrite.',
      '**Départ dans l’immeuble.** Un comble commun où des oiseaux ont niché ou un local laissé à l’abandon concerne le **syndic**. La réglementation classe la désinsectisation des parties communes parmi les charges que le bailleur peut répercuter. Le détail se trouve dans [notre guide sur la facture des nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'À partir de quel prix traitez-vous les mites à Villeparisis ?', a: 'À partir de **120 € TTC**, si une seule pièce est touchée. Dès que plusieurs pièces, un garage ou des combles s’ajoutent, nous préparons un devis gratuit. Le tarif du dimanche est celui du mardi.' },
    { q: 'J’ai vidé ma cuisine et les papillons sont maintenant au salon : que s’est-il passé ?', a: 'Une denrée oubliée se trouve sans doute hors de la cuisine, ou un paquet a été déplacé pendant le rangement. Ouvrez le buffet, la boîte à thé, le bar, le sac de croquettes. Les larves peuvent aussi avoir tissé leurs cocons loin du paquet avant votre tri.' },
    { q: 'Peut-on acheter en vrac au marché de Villeparisis sans ramener de mites ?', a: 'Oui, à condition de transvaser dès le retour. Un sachet en papier n’arrête pas une larve, un bocal à joint l’isole. Regardez les fruits secs et les légumes secs à la lumière avant de les verser, et finissez l’ancien lot avant d’ouvrir le nouveau.' },
    { q: 'Mon pavillon a un sous-sol : puis-je y garder des tapis ?', a: 'Un tapis de laine y est exposé, car personne ne le dérange. S’il doit y rester, faites-le nettoyer, enfermez-le dans une housse étanche et contrôlez les deux faces au printemps et à l’automne. Ne descendez jamais un tapis déjà troué.' },
    { q: 'J’emménage dans un logement neuf du Vieux Pays : suis-je à l’abri ?', a: 'Non, car l’insecte arrive avec les affaires. Triez les lainages avant le départ, lavez ce qui peut l’être, jetez les denrées ouvertes. Un placard neuf dans lequel on range un pull infesté devient un placard infesté.' },
    { q: 'Un nid d’oiseau vide sous ma toiture peut-il expliquer des trous dans mes pulls ?', a: 'C’est une piste sérieuse : les larves de la mite des vêtements se nourrissent de plumes, et l’université du Kentucky mentionne les nids abandonnés. Signalez-nous sa présence lors de l’appel. Nous vérifions d’abord qu’il est inoccupé.' },
    { q: 'Les graines de mon abri de jardin sont pleines de fils : dois-je tout jeter ?', a: 'Oui, le sac entier, fermé, hors de la maison et de l’abri. Ne le versez pas dans une autre boîte. Aspirez ensuite l’emplacement. Un petit sachet simplement suspect peut passer quatre jours à −18 °C.' },
    { q: 'Je loue mon appartement du Boisparisis : mon locataire se plaint de mites, que faire ?', a: 'Demandez-lui des photos et la date des premiers signes. Si l’infestation a suivi son installation et vient de ses denrées, le traitement lui incombe. Si les traces étaient là à son arrivée, c’est à vous. Notre attestation décrit ce que le technicien a constaté.' },
    { q: 'J’ai trouvé un ver dans la farine : est-ce forcément une mite ?', a: 'Non, et nous ne l’affirmons jamais sans image. La larve de mite alimentaire va du blanc sale au rosé, mesure 12 à 14 mm et laisse des fils de soie. Si votre petite bête ne file rien, prenez-la en photo avec la denrée ; la page [identifier un nuisible](/identifier-nuisible) aide à comparer.' },
    { q: 'Pourquoi la larve quitte-t-elle la nourriture ?', a: 'Parce qu’elle a fini de manger. Elle cherche alors un angle, une fente, le haut d’un mur, et s’y enferme dans un cocon. Voilà pourquoi un placard vide peut encore donner des papillons, et pourquoi l’aspiration des recoins fait partie du traitement.' },
    { q: 'Un seul papillon : dois-je déjà m’inquiéter ?', a: 'Prenez-le comme un avertissement. Identifiez-le, puis contrôlez les paquets ouverts ou les lainages, selon la couleur des ailes. Rien trouvé, rien revu : l’affaire peut s’arrêter là. Un deuxième papillon dans la semaine justifie un appel.' },
    { q: 'Des mites dans ma cuisine, est-ce le signe qu’elle est mal tenue ?', a: 'Non, une cuisine propre convient aussi bien. Ces insectes ont besoin d’une denrée accessible et d’une température suffisante. Le ménage aide à repérer les fils et les larves, mais un sol brillant n’empêche pas un paquet de noix d’être infesté.' },
    { q: 'Que valent les pièges collants vendus pour la cuisine ?', a: 'Ceux à phéromones attirent des **mâles**, d’une espèce donnée. Les femelles et les larves suivent leur route sans être gênées. C’est un bon témoin, placé et relevé avec méthode, mais aucun piège ne remplace la recherche de la source.' },
    { q: 'Pourquoi mes pulls sont-ils troués surtout au col et aux poignets ?', a: 'Les larves vont vers les traces de transpiration et vers les épaisseurs protégées, cols, revers, coutures. Un pull rangé sans lavage leur offre les deux. Un passage en machine à chaud, si l’étiquette le permet, ou un nettoyage à sec supprime cet attrait.' },
    { q: 'Une couette en plumes peut-elle être mangée, et peut-on y réagir ?', a: 'Oui, la plume figure parmi leurs aliments. Vérifiez les coutures de l’enveloppe et l’intérieur de la housse de rangement. Nous ne pulvérisons jamais la literie : elle passe au lavage, au nettoyage ou au froid. Des réactions allergiques à la mite des vêtements sont possibles : en cas de gêne, consultez un médecin.' },
    { q: 'Combien de temps laisser une écharpe au congélateur ?', a: 'Deux semaines au moins, dans un sac parfaitement fermé, avec un appareil réglé entre −18 et −20 °C. Profitez de ce délai pour organiser le traitement de l’armoire.' },
    { q: 'Des boules antimites suffisent-elles à fermer la route ?', a: 'Non. Elles ne retirent ni la source ni les larves déjà installées. Les anciennes versions au paradichlorobenzène, interdit comme biocide dans l’Union européenne depuis 2008, ne doivent plus servir. Le cèdre, lui, déçoit d’après l’université du Kentucky.' },
    { q: 'Un chien ou un chat craint-il quelque chose pendant votre passage ?', a: 'Prévenez-nous de sa présence, et de celle d’un aquarium ou d’une volière. Le technicien choisit la méthode en conséquence et vous dit dans quelles pièces l’animal pourra retourner, et quand. Gamelle et croquettes sont retirées avant toute application.' },
    { q: 'Couvrez-vous aussi les communes autour de Villeparisis ?', a: 'Oui. Vous trouverez une page pour les [mites à Claye-Souilly](/mites/claye-souilly), à [Mitry-Mory](/mites/mitry-mory), à [Tremblay-en-France](/mites/tremblay-en-france) et à [Vaujours](/mites/vaujours), et toute notre zone sur la page [service mites](/services/mites).' },
    { q: 'Comment préparer mon appel pour gagner du temps ?', a: 'Notez trois choses : la pièce du premier signe, ce que vous avez déplacé depuis, et les réserves situées hors de cette pièce. Avec une photo envoyée au **07 68 07 72 19**, nous pouvons annoncer un prix et une méthode.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Villeparisis', 'quartiers, ancienne RN 3, canal de l’Ourcq, marché, Vieux Pays, gare du RER B'),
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
      titre: 'Se débarrasser des mites à Villeparisis (77270) : 7 panneaux à suivre',
      points: [
        '**Point de départ** : une denrée sèche ou un textile animal. On le cherche en premier.',
        '**Sens interdit** : déplacer un paquet douteux ou un tapis troué dans une autre pièce.',
        '**Itinéraires bis** : buffet, entrée, garage, abri, combles, sous-sol.',
        '**Traitement** : tri, aspiration, vapeur sèche, froid, insecticide limité aux fentes.',
        '**Contrôle** : pièges à phéromones, simples témoins, et un an de garantie.',
        '**Tarif** : 120 € TTC au minimum, pour une pièce ; devis gratuit dans les autres cas ([voir le détail](/tarifs/mites)).',
        '**Urgence** : une réponse tous les jours, sans majoration du soir ni du week-end.',
      ],
    },
    barometre: 'Les tailles, températures et durées de cette page viennent d’universités, d’organismes publics ou d’encyclopédies, cités en bas. Pour approfondir un seul circuit, ouvrez l’article sur les [mites alimentaires en cuisine](/blog/mites-alimentaires-cuisine) ou celui sur les [mites des vêtements et leur traitement](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Vous avez vu deux papillons différents dans deux pièces ? Ce sont peut-être deux itinéraires distincts. Notre article compare les [deux espèces de mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference), signe par signe.',
    methodes: {
      titre: 'Élimination des mites à Villeparisis : ce que chaque méthode arrête, ce qu’elle laisse passer',
      intro: 'Prise seule, chaque technique ferme une voie et en laisse une autre ouverte. Leur combinaison fait le traitement.',
      items: [
        { t: 'Trier et évacuer', x: 'Arrête la source que l’on a trouvée. Laisse passer celle que l’on n’a pas cherchée, d’où notre insistance sur les annexes de la maison.' },
        { t: 'Aspirer', x: 'Arrête les larves et les cocons à portée de l’embout. Laisse passer ceux qui sont logés derrière un caisson fixe ou au fond d’une fissure.' },
        { t: 'Chauffer à la vapeur sèche', x: 'Arrête ce que la chaleur touche, sur un meuble, un tapis, un canapé. Laisse passer tout insecte qui arriverait après, puisqu’elle ne dépose rien.' },
        { t: 'Refroidir', x: 'Arrête œufs et larves dans un textile emballé, si la durée est respectée. Laisse passer ce qui se trouve dans la pièce : le meuble doit être traité à part.' },
        { t: 'Traiter les fentes, puis surveiller', x: 'L’insecticide professionnel atteint l’interstice que ni l’embout ni la vapeur ne gagnent. Le piège à phéromones, posé ensuite, signale un mâle qui aurait trouvé une échappatoire.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi appeler notre société de désinsectisation à Villeparisis plutôt que de refaire un tri',
      items: [
        { t: 'Un regard extérieur', x: 'Vous connaissez trop bien votre maison pour en voir les oublis. Le technicien, lui, demande ce qu’il y a derrière chaque porte.' },
        { t: 'Tout le trajet, à la suite', x: 'Cuisine, garage et abri se traitent lors de la même visite, sans laisser à l’insecte le temps de changer d’adresse.' },
        { t: 'Un prix donné d’avance', x: 'Vous l’avez avant notre départ, avec ce qu’il couvre.' },
        { t: 'Des outils pour chaque matière', x: 'Bois, mélaminé, laine, plume : à chacun son mode de traitement, y compris sans insecticide quand la situation le permet.' },
        { t: 'De la réserve', x: 'Le véhicule peut venir sans inscription, sur demande.' },
        { t: 'Un papier utile', x: 'L’attestation nomme l’espèce et les pièces traitées ; elle se transmet au bailleur, au syndic ou lors d’un contrôle d’hygiène.' },
      ],
    },
    attente: {
      titre: 'En attendant le passage à Villeparisis : ne créez pas de déviation',
      faire: [
        'Laisser les objets touchés **dans leur pièce**, emballés.',
        'Mettre au rebut, en **sac noué**, la denrée où vivent des larves.',
        'Dresser la liste de **toutes les réserves**, abri et garage compris.',
        'Prendre en photo le **papillon** ou le **dégât**, avec un objet à côté pour l’échelle.',
        'Prévenir le **gestionnaire** si vous êtes locataire.',
      ],
      eviter: [
        'Descendre un **tapis** ou un manteau au sous-sol.',
        'Transvaser une farine douteuse dans une **boîte propre**.',
        'Diffuser un aérosol dans un **meuble alimentaire**.',
        'Rapporter des courses avant d’avoir **aspiré les étagères**.',
        'Donner des lainages **non contrôlés** à un proche.',
      ],
      note: 'Vos lainages sont percés, mais vous ne trouvez aucun fil de soie ? Le trajet est peut-être celui d’un autre insecte : voyez l’article sur [l’anthrène](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'À Villeparisis, le prix du traitement suit le nombre de voies à fermer : une cuisine d’appartement se traite plus simplement qu’un pavillon avec garage, combles et abri. Nous le fixons à partir de vos photos, et vous décidez ensuite.',
    garantie: {
      titre: 'Des mites après notre passage à Villeparisis : détour ou retour ?',
      paras: [
        'Un papillon aperçu peu après le traitement peut sortir d’un cocon ancien ; il a pris du retard, pas une nouvelle route. Gardez les denrées en bocaux, laissez les pièges en place, notez ce que vous voyez.',
        'Une denrée de nouveau pleine de soie ou un lainage percé après notre visite signale une voie restée ouverte. Appelez-nous. La **garantie d’un an** sert à la chercher : nous reprenons le plan depuis le début et retraitons si besoin.',
      ],
    },
    pros: {
      titre: 'Entreprises et commerces de Villeparisis : arrêter les mites entre le camion et le rayon',
      intro: 'La ville possède trois parcs d’activités et un marché couvert. Dès qu’il y a réception, stockage et vente, l’insecte dispose de plusieurs étapes. Nous établissons le devis après avoir compris votre circuit.',
      items: [
        { t: 'Métiers de bouche', x: 'De la réception à la réserve, chaque lot de farine, de fruits secs ou d’épices est contrôlé. La maîtrise des organismes nuisibles fait partie des exigences du règlement (CE) n° 852/2004.' },
        { t: 'Restaurants', x: 'Nous passons avant l’ouverture ou après le service. Les denrées sont écartées, les fentes traitées, des pièges de surveillance posés près des étagères sèches.' },
        { t: 'Dépôts et magasins', x: 'Un carton de laine ou de plumes en provenance d’un lot suspect reste au quai. Le technicien inspecte les rayonnages bas et l’envers des palettes.' },
        { t: 'Hôtels et loueurs', x: 'Rideaux, plaids et tapis de laine se vérifient chambre par chambre, avec une attestation pour chaque logement traité.' },
      ],
    },
    prevention: {
      titre: 'Garder la route fermée aux mites : cinq règles pour une maison ou un appartement de Villeparisis',
      items: [
        { t: 'Un sas au retour des courses', x: 'Une étagère vide près de l’entrée de la cuisine : on y ouvre, on regarde, on met en bocal, puis seulement on range.' },
        { t: 'Une seule adresse pour le sec', x: 'Moins il y a de meubles à provisions, moins il y a d’oublis. Regroupez chocolats, tisanes et biscuits au même endroit.' },
        { t: 'Aucun textile sale à la cave', x: 'Lavé, séché, enfermé, ou bien donné : un lainage ne descend au sous-sol qu’à cette condition.' },
        { t: 'Un tour des annexes', x: 'Au début du printemps et de l’automne, ouvrez l’abri, le garage et les combles. Vérifiez graines, tapis, couvertures.' },
        { t: 'La lumière au ras du sol', x: 'Tirez les meubles, soulevez le bord des tapis, passez l’aspirateur. La mite des vêtements perd ainsi ses chemins les plus tranquilles.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Villeparisis (77270) : fermer la première voie dès l’appel',
      paras: [
        'Une livraison infestée la veille d’un jour de marché, un mariage dans deux jours et une robe de soie entamée : certaines situations ne supportent pas l’attente. Dites « **urgence** » en début d’appel, nous répondons sept jours sur sept, soirées comprises, au tarif habituel.',
        'Au **07 68 07 72 19**, un **exterminateur** vous explique quoi enfermer, quoi laisser en place et quoi photographier. Le prix du traitement vous est donné, puis nous convenons du passage à Villeparisis.',
      ],
    },
    mairieNote: 'Pour des mites chez vous, la **mairie** de Villeparisis n’est pas le bon guichet : voyez votre **bailleur** ou votre **syndic** selon l’origine. Elle peut en revanche être alertée, par son service d’hygiène, lorsqu’un local abandonné ou un logement insalubre attire des insectes dans le voisinage.',
  },
}

export default fiche
