// Cafards à Palaiseau (91120) : page écrite pour la ville le 23/12/2026.
// Faits : geo.api.gouv.fr, Insee RP 2023, Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/palaiseau.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('91477', 'Palaiseau')
const INSEE = { label: 'Insee, dossier complet, Palaiseau (91477) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91477' }
const WIKI_PAL = wiki('Palaiseau', 'relief, quartiers, écoquartier, gares, campus du plateau')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Un évier et une douche dans un studio du plateau, cinq ou six arrivées d’eau dans une villa de Lozère : à Palaiseau, le nombre de points d’eau guide mieux une recherche de cafards que le nombre de mètres carrés. Faites le tour de votre logement, donnez-nous ce nombre avec une photo de l’insecte, et le devis prend forme.',
  societe: {
    titre: 'Société de désinsectisation à Palaiseau (91120) : chercher les cafards là où l’eau arrive',
    paras: [
      'Palaiseau rassemble **37 471 habitants** sur **11,66 km²**, entre la rive de l’Yvette, à 47 mètres d’altitude, et le plateau de Saclay, à 159 mètres. On y trouve un centre étiré le long de la rue de Paris, un ancien quartier de villégiature, des pavillons, un grand ensemble et un campus. Aucune consigne unique ne convient à tout cela, sauf une : la blatte de cuisine s’installe près de l’eau, de la chaleur et des miettes.',
      'Notre **société de désinsectisation** raisonne donc en points d’eau. Un lave-linge, une bouilloire et un siphon rapprochés forment un petit territoire à eux seuls. Une maison en possède plusieurs, éloignés les uns des autres, et rien ne dit qu’ils soient tous occupés. Ce repérage, fait avant tout traitement, évite deux erreurs : poser trop peu d’appât dans un petit logement, ou en semer partout dans un grand.',
      'Nous partons de **Saint-Maurice** et venons à Palaiseau du lundi au dimanche ; le tarif du soir est celui de l’après-midi. Si l’animal aperçu n’est pas une blatte, voyez nos pages [fourmis à Palaiseau](/fourmis/palaiseau), [souris à Palaiseau](/souris/palaiseau), [punaises de lit à Palaiseau](/punaises-de-lit/palaiseau) ou [puces à Palaiseau](/puces/palaiseau).',
    ],
  },
  chiffres: [
    { valeur: '3 327', texte: 'résidences principales palaisiennes n’ont qu’une pièce, soit 18,9 % du total. Cuisiner, se laver et dormir au même endroit laisse peu de choix pour placer un appât, mais rend la recherche très rapide.', source: INSEE },
    { valeur: '8 248', texte: 'ménages de la ville se composent d’une seule personne (46,9 %). Vivre seul, c’est aussi être le seul témoin : la photo datée prend ici toute son importance.', source: INSEE },
    { valeur: '30 000', texte: 'descendants, et même davantage, peuvent provenir d’une femelle de blatte germanique en un an, selon l’université de Californie. Attendre la fin du semestre n’est pas une stratégie.', source: UC_IPM },
    { valeur: '12 à 18', texte: 'œufs dans une oothèque de blatte orientale, l’espèce noire des caves et des canalisations. Elle la dépose à proximité d’une source de nourriture.', source: WIKI_ORIENTALE },
  ],
  quartiers: {
    titre: 'De la rue de Paris au campus : les cafards à Palaiseau, quartier par quartier',
    intro: 'La commune se lit en cinq grands ensembles urbains, auxquels s’ajoute le campus du plateau. Pour chacun, voici l’endroit que notre technicien éclaire en premier.',
    zones: [
      {
        nom: 'Le centre ancien et la rue de Paris',
        texte: 'La **rue de Paris** suit l’ancienne route de Chartres, du nord au sud. Non loin de là, la rue pavée de la Pie-Voleuse garde ses maisons anciennes aux volets bleus. Dans un logement ancien, la salle d’eau est parfois une addition tardive ; quand c’est le cas, nous cherchons par où passe son évacuation avant de regarder ailleurs. S’il y a un commerce au rez-de-chaussée, nous demandons où se trouve sa réserve, simplement pour comprendre le bâtiment.',
        photo: photoVille('palaiseau', 'rue-pie-voleuse.jpg', 'Rue pavée du vieux centre bordée de maisons anciennes aux volets bleus et d’une lanterne, à Palaiseau', 'La **rue de la Pie-Voleuse** : dans une maison ancienne, on suit d’abord l’évacuation de la salle d’eau.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_de_la_Pie_voleuse.jpg'),
      },
      {
        nom: 'Lozère, la villégiature au bord de l’Yvette',
        texte: 'Le chemin de fer a fait de **Lozère** un lieu de villégiature. Il en reste des demeures, une église de meulière et un lac qui sert de bassin de retenue. Une grande maison multiplie les robinets : cuisine, lingerie, sanitaires d’étage, évier de sous-sol. Nous posons un piège par point d’eau et ne traitons que ceux qui parlent. Une évacuation inutilisée depuis des mois figure toujours sur la liste.',
        photo: photoVille('palaiseau', 'notre-dame-lozere.jpg', 'L’église Notre-Dame de Lozère en meulière et brique à Palaiseau', 'L’église de **Lozère** : dans une grande maison du quartier, chaque robinet a droit à son piège.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Notre-Dame_de_Loz%C3%A8re.jpg'),
      },
      {
        nom: 'Le Pileu et les Joncherettes, côté résidentiel',
        texte: 'Au **Pileu** et aux **Joncherettes**, quartier résidentiel, l’enquête commence dans la cuisine et se poursuit au garage, si un congélateur ou une machine à laver y fonctionne. L’arrière d’un moteur tiède vaut un placard. Une blatte vue une fois sur la terrasse, en revanche, ne justifie aucun traitement avant identification : bien d’autres insectes bruns vivent dehors.',
        photo: photoVille('palaiseau', 'saint-michel-pileu.jpg', 'L’église Saint-Michel du Pileu à Palaiseau, son clocher-mur blanc et ses cloches apparentes', 'Saint-Michel du **Pileu** : du côté des maisons, pensez à l’appareil branché dans le garage.', 'Cyrilb1881', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:EgliseStMichelPalaiseau.JPG'),
      },
      {
        nom: 'Les Hautes et Basses-Garennes, le grand ensemble',
        texte: 'Dans le grand ensemble des **Garennes**, un point d’eau ne concerne pas toujours un seul logement : l’évier du dessus et celui du dessous peuvent partager la même colonne. Nous demandons donc l’étage, le numéro d’escalier et la position de la cuisine sur le palier. Quand deux voisins superposés signalent la même chose, l’affaire devient celle du bailleur ou du syndic, et le traitement s’organise à cette échelle.',
        photo: photoVille('palaiseau', 'vallee-yvette.jpg', 'La vallée de l’Yvette vue depuis les hauteurs de Palaiseau, champs, toits et viaduc au loin', 'La **vallée de l’Yvette** depuis les hauteurs : en immeuble, on raisonne par colonne d’eau, pas par porte.', 'M. Henrot', 'CC0', 'https://commons.wikimedia.org/wiki/File:Palaiseau_-_Vall%C3%A9e_de_l%27Yvette_vue_de_la_vall%C3%A9e_haute_de_Palaiseau.jpg'),
      },
      {
        nom: 'Le Plateau : pavillons, écoquartier et campus',
        texte: 'En haut cohabitent des pavillons, l’écoquartier **Camille-Claudel**, inauguré en 2016, et les grandes écoles avec leur lac artificiel. Pour un studio, tout tient dans quelques pas : kitchenette, bac de douche, réfrigérateur. Contrôle et traitement y sont courts, encore faut-il que la chambre soit accessible. Les cuisines partagées, elles, se traitent avec le gestionnaire, casier par casier.',
        photo: photoVille('palaiseau', 'plateau-lac.jpg', 'Le grand lac artificiel et les bâtiments d’un campus sur le plateau de Saclay à Palaiseau', 'Le lac du **campus**, sur le plateau : un studio se contrôle vite, une cuisine partagée demande de l’organisation.', 'David Monniaux', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ecole_Polytechnique_France_seen_from_lake_DSC03389.JPG'),
      },
    ],
  },
  especes: {
    titre: 'Cafard brun de kitchenette ou cafard noir de sous-sol : reconnaître celui de Palaiseau',
    intro: 'Un verre retourné, une feuille glissée dessous, et l’insecte se laisse observer sans courir. Voici ce qu’il faut regarder, dans l’ordre où vous risquez de le rencontrer.',
    items: [
      {
        nom: 'La blatte germanique, locataire des petites cuisines',
        texte: 'Elle mesure entre **13 et 16 mm**. Son corps est brun clair, et deux traits foncés parallèles se dessinent derrière la tête. Elle passe toute sa vie à l’intérieur : cuisine, salle de bains, dos des appareils. Dans une pièce unique, elle peut se trouver à deux mètres de l’oreiller sans avoir jamais quitté sa kitchenette. Notre article sur le [petit cafard marron clair](/blog/petit-cafard-marron-clair) montre d’autres vues.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : deux traits sombres derrière la tête, et un goût marqué pour les kitchenettes.' },
      },
      {
        nom: 'La blatte orientale, du côté des évacuations',
        texte: 'Plus longue, de **18 à 29 mm**, luisante et presque noire, elle avance lentement et ne vole pas. Caves, égouts et canalisations forment son domaine. Dans une maison palaisienne, un exemplaire dans la buanderie nous envoie vers le siphon de sol, puis vers le regard. Dans un studio en étage, elle étonnerait davantage : une photo est alors indispensable avant de conclure.',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale** : quand elle est là, on examine siphons et regards.' },
      },
      {
        nom: 'L’oothèque, une réserve d’œufs au bout de l’abdomen',
        texte: 'Ce petit étui brun de **6 mm** environ renferme en général une trentaine d’œufs. Chez l’espèce germanique, la mère le transporte presque jusqu’à l’éclosion, qui demande à peu près trente jours. Une femelle ainsi chargée se cache et sort peu. C’est l’une des raisons pour lesquelles une cuisine calme depuis une semaine n’est pas forcément une cuisine débarrassée.',
        photo: { ...PH_OOTHEQUE, legende: 'L’**oothèque** encore portée par la femelle : un mois d’attente, puis une trentaine de naissances possibles.' },
      },
      {
        nom: 'Les jeunes, sombres et sans ailes',
        texte: 'À la sortie de l’œuf, une jeune blatte atteint à peine **3 mm**. On la prend pour une fourmi, sauf qu’elle est plate et qu’elle fuit la lumière. Sur un plan de travail blanc, passez un ruban adhésif et regardez-le sur votre téléphone, en agrandissant. Plusieurs jeunes autour du même évier désignent ce point d’eau comme le premier à traiter.',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes** autour d’un évier : voilà par où débuter.' },
      },
    ],
  },
  local: {
    titre: 'Un, deux ou six points d’eau : la taille du logement palaisien change la chasse aux cafards',
    paras: [
      '**Une pièce : 3 327 résidences principales.** Leur part est passée de 6,0 % en 2012 à 18,9 % en 2023 (Insee). Dans si peu d’espace, un aérosol imprègne aussi la literie et les vêtements, et pousse les insectes vers la prise ou la gaine. Quelques gouttes de gel, placées sous l’évier et derrière le réfrigérateur, font un meilleur travail. Le vrai obstacle est l’encombrement : dégager un mètre au pied de la kitchenette change la visite.',
      '**Deux ou trois pièces : 2 788 et 4 076 résidences principales.** La cuisine et la salle de bains sont parfois dos à dos, avec un même passage de tuyaux entre les deux. Nous vérifions ce mur des deux côtés. Un piège sous le lavabo et un autre sous l’évier, relevés le même matin, montrent de quel côté se trouve l’abri. Cette comparaison coûte trois minutes et peut éviter le démontage d’un meuble.',
      '**Cinq pièces ou plus : 4 022 résidences principales.** Ici, le danger est de tout traiter par principe. Un sanitaire d’étage intact n’a pas besoin d’insecticide. Nous dressons la carte des robinets, des machines et des évacuations, nous éliminons ceux qui ne montrent rien, et nous concentrons l’appât. La surface totale compte moins que le nombre de foyers réels, et le devis le reflète.',
      '**L’eau que l’on ne voit pas.** Condensation derrière un réfrigérateur, soucoupe de plante, joint qui goutte, gamelle du chat : ces ressources échappent au premier inventaire. L’Insee indique que **5 008 résidences principales** de Palaiseau ont été achevées entre 2006 et 2020 ; une construction récente a, elle aussi, ses fuites lentes et ses percements oubliés. Essuyez, réparez, et l’appât deviendra plus attirant que le reste.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Palaiseau (91120) : du décompte des robinets au dernier piège vide',
    etapes: [
      { t: 'Le décompte à distance', x: 'Vous nous dites combien d’éviers, de lavabos, de douches et de machines compte le logement, et vous joignez la photo de l’insecte. Pour un **T1 ou un T2**, le prix commence **à 120 € TTC**. Une maison, un commerce ou une résidence reçoit un devis gratuit ([voir les tarifs](/tarifs/cafards)).' },
      { t: 'Le tour des points d’eau', x: 'Sur place, chaque arrivée est examinée : collerette, dessous de bac, dos de machine, fond de meuble. Le technicien note « actif », « douteux » ou « vide ». Cette carte vous est montrée avant que le traitement ne débute.' },
      { t: 'La pose', x: 'Le **gel appât** va aux points actifs. La **vapeur sèche** passe dans les joints et les rainures qui la supportent. Si la colonie est étendue, un professionnel titulaire du **Certibiocide** ajoute une pulvérisation ciblée dans les vides, hors des surfaces de cuisine.' },
      { t: 'Le relevé et la fermeture', x: 'Selon ce que prévoit le devis, nous relevons les pièges et complétons l’appât. Quand les captures cessent, les passages de tuyaux sont colmatés. Vous recevez une **attestation**, et la **garantie d’un an** court.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Palaiseau (91120) : cinq exemples types, classés par taille',
    cas: [
      { t: 'Exemple type : dix-huit mètres carrés sur le plateau', x: 'Imaginons une étudiante qui trouve deux blattes dans son évier un dimanche. Le lit est à trois pas de la plaque. Nous prévoirions du gel uniquement, un piège sous la douche et un autre derrière le réfrigérateur. Elle dormirait chez elle le soir même, et le gestionnaire recevrait notre compte rendu, avec son accord.' },
      { t: 'Exemple type : un trois-pièces et sa cloison humide', x: 'Un couple ne voit d’insectes que dans la salle de bains. Un collier de tuyau fuit derrière le lavabo, et le mur donne sur la cuisine. Le plombier interviendrait d’abord, l’appât serait posé de part et d’autre de la cloison, puis le percement serait refermé. Sans la réparation, le traitement aurait un concurrent permanent.' },
      { t: 'Exemple type : la villa aux six robinets', x: 'Un propriétaire signale des cafards « partout ». Six pièges posés, un seul rempli : celui de l’évier du sous-sol. Les insectes sont noirs. Le travail se limiterait à ce niveau, au siphon et au regard, tandis que les étages resteraient sous simple surveillance.' },
      { t: 'Exemple type : une cuisine commune, trente utilisateurs', x: 'Dans une résidence, les casiers débordent et le micro-ondes grouille. Le gestionnaire affiche une date, chacun vide son casier la veille. Nous poserions l’appât dans les charnières et sous les appareils, puis une personne désignée contrôlerait les pièges entre deux visites.' },
      { t: 'Exemple type : un restaurant de la rue de Paris', x: 'Plonge, lave-mains, machine à glaçons, siphons de sol : les points d’eau dépassent la dizaine. L’équipe interviendrait après le service, avec un plan numéroté. Chaque piège porterait le même numéro que sur le plan, ce qui rend le suivi lisible lors d’un contrôle d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Studio étudiant, HLM, copropriété, maison : qui règle le traitement des cafards à Palaiseau ?',
    paras: [
      '**En location.** Palaiseau compte **9 473 ménages locataires** (53,9 %, Insee). L’article 6 de la loi du 6 juillet 1989 demande au bailleur de remettre un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Prévenez-le par un écrit daté, avec vos photos, et proposez des créneaux d’accès. Dans une résidence étudiante, adressez-vous au gestionnaire désigné par votre contrat, car toutes les formules d’hébergement ne relèvent pas des mêmes règles.',
      '**En copropriété.** Le **syndic** s’occupe des gaines, des caves et des locaux communs, chaque copropriétaire de son lot. D’après service-public.fr, la désinsectisation des parties communes entre dans les **charges récupérables** auprès des locataires. Un relevé de pièges qui désigne une colonne d’eau aide à présenter la demande, parce qu’il montre où le problème circule au lieu de désigner un voisin.',
      '**Quand personne ne répond.** Ne suspendez pas votre loyer et n’engagez pas de dépense au nom du propriétaire. L’**ADIL** renseigne gratuitement sur votre cas ; un **conciliateur de justice** peut ensuite aider les deux parties à s’entendre, sans trancher à leur place. Notre rôle se limite à décrire ce que nous voyons. Pour les cas habituels, lisez [nuisibles : qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'J’ai un studio sur le plateau de Saclay et des cafards : combien cela coûte-t-il ?', a: 'Pour un T1 ou un T2, le traitement est proposé **dès 120 € TTC**. Le montant final est écrit avant l’intervention et tient compte de l’état de la kitchenette et du suivi retenu. Le devis est gratuit, sur photo dans les cas simples ([tarifs détaillés](/tarifs/cafards)).' },
    { q: 'Puis-je dormir dans mon studio après la pose du gel ?', a: 'Oui. Le gel se place en petits points dans des fentes, hors de portée, et la pièce reste habitable. Une pulvérisation suit d’autres règles : le technicien vous donne alors une durée d’absence, puis d’aération. Dans une pièce unique, nous privilégions donc l’appât chaque fois que l’infestation le permet.' },
    { q: 'Qui dois-je prévenir dans une résidence étudiante de Palaiseau ?', a: 'Le gestionnaire, par écrit, dès la première blatte. Donnez le numéro de chambre, la date et la pièce concernée. Mentionnez aussi la cuisine partagée si vous y avez vu des insectes. Évitez de traiter seul un espace commun : votre produit pourrait repousser les blattes loin de l’appât prévu.' },
    { q: 'Je quitte mon logement pour l’été : faut-il traiter avant ou après ?', a: 'Avant, dès que vous voyez un insecte. Une chambre vide et chaude ne règle rien, et les appâts agissent aussi en votre absence. Videz le réfrigérateur, sortez la poubelle, essuyez le bac de douche. Laissez au gestionnaire ou au propriétaire un moyen d’entrer pour relever les pièges.' },
    { q: 'Les cafards viennent-ils des champs et des bois du plateau ?', a: 'Non, pas les blattes de cuisine : l’espèce germanique vit à l’intérieur des bâtiments. Un insecte brun trouvé près d’une baie vitrée peut appartenir à une tout autre famille. Avant de vous inquiéter, comparez-le avec notre guide des [insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards).' },
    { q: 'J’habite près de l’Yvette : la rivière attire-t-elle les blattes ?', a: 'La rivière elle-même, non. Ce qui compte est l’humidité de votre maison : cave, vide sanitaire, évacuation ancienne. La blatte orientale apprécie ces lieux frais. Regardez le siphon de sol et le regard, faites réparer une infiltration, et signalez-nous tout gros insecte noir trouvé au niveau bas.' },
    { q: 'Mon logement de l’écoquartier est récent : comment un cafard a-t-il pu entrer ?', a: 'Par un objet, le plus simplement : carton, appareil d’occasion, valise. Il peut aussi suivre un percement resté ouvert entre deux logements. L’année de construction n’empêche ni l’un ni l’autre. Demandez au syndic s’il possède le plan des gaines : ce document fait gagner du temps lors de la visite.' },
    { q: 'Le RER B ou le tramway peuvent-ils transporter des cafards jusqu’à chez moi ?', a: 'Un insecte peut voyager dans n’importe quel sac, mais nous n’avons aucune donnée qui désigne les transports de Palaiseau. Le trajet n’explique pas une colonie : il faut un abri, de l’eau et de la nourriture sur place. C’est ce trio que nous recherchons chez vous.' },
    { q: 'Je vis seul et je n’ai vu qu’une blatte : dois-je m’alarmer ?', a: 'Pas forcément, mais vérifiez sans attendre. Personne d’autre ne peut confirmer ce que vous avez vu, alors posez trois pièges collants : évier, douche, réfrigérateur. Relevez-les chaque matin et photographiez-les. Une capture d’adulte et de jeunes signifie que la reproduction a commencé.' },
    { q: 'Ma villa de Lozère a six points d’eau : traitez-vous tout ?', a: 'Non, nous traitons ce qui est occupé. Les six sont contrôlés, les pièges départagent les foyers actifs des autres, et l’appât se concentre là où les insectes passent. Le devis nomme les pièces retenues. Si un nouveau foyer apparaît au contrôle, nous en parlons avant d’ajouter quoi que ce soit.' },
    { q: 'La machine à laver du garage peut-elle abriter une colonie ?', a: 'Oui, si l’appareil reste tiède et que de l’eau stagne dessous. Débranchez-le, écartez-le du mur et éclairez la base. Ne pulvérisez pas d’aérosol dans le moteur : le produit repousse les blattes et peut abîmer les composants. Une photo de l’arrière nous suffit pour vous conseiller.' },
    { q: 'Pourquoi faut-il une semaine avant de voir une vraie baisse ?', a: 'L’appât doit être mangé, puis agir. L’université de Californie parle de **sept jours ou plus** avant une diminution nette. Les étuis d’œufs déjà formés éclosent ensuite à leur rythme. Continuez à noter les captures ; une courbe qui descend vaut mieux qu’une soirée sans insecte. Détails dans [le cycle de vie du cafard](/blog/cycle-de-vie-cafard).' },
    { q: 'Un fumigène ne serait-il pas plus rapide dans une seule pièce ?', a: 'Non. La fumée disperse les blattes vers la gaine ou la chambre voisine et peut souiller l’appât posé ensuite. Dans un studio, elle se dépose aussi sur le lit, la vaisselle et les vêtements. Nous expliquons ce mécanisme dans [fumigène anti-cafard : ce qu’il faut savoir](/blog/fumigene-anti-cafard).' },
    { q: 'Mon colocataire refuse de vider les placards : le traitement marchera-t-il quand même ?', a: 'Moins bien. Le technicien a besoin de voir les charnières et le fond du meuble qui touche l’évier. Entendez-vous au moins sur ces deux zones. Le reste peut attendre, à condition que les aliments soient enfermés dans des boîtes et que la vaisselle ne passe pas la nuit dans l’évier.' },
    { q: 'Les cafards sont-ils un problème pour une personne asthmatique ?', a: 'Oui, ils peuvent l’être : leurs déjections et leurs mues contiennent des allergènes susceptibles d’aggraver un asthme. Signalez-le avant la visite et parlez-en à votre médecin. Après le traitement, nettoyez à l’humide plutôt qu’au balai, pour ne pas remettre ces poussières en suspension.' },
    { q: 'Traitez-vous les bureaux et les hébergements du plateau ?', a: 'Oui : bureaux, hôtels, foyers et résidences. L’Insee recense dans la commune deux hôtels et trois résidences de tourisme ou assimilées, avec 824 places. Dans ce type d’établissement, nous convenons d’un interlocuteur unique, d’un plan des tisaneries et d’un horaire qui ne perturbe ni les réunions ni les arrivées.' },
    { q: 'Un locataire peut-il commander le traitement au nom de son propriétaire ?', a: 'Non, pas sans son accord. Prévenez-le d’abord par un écrit daté, avec vos photos ; vous pouvez y joindre notre devis pour l’aider à décider. En cas de blocage, l’ADIL vous indiquera la marche à suivre.' },
    { q: 'Est-ce une urgence si je trouve des cafards la veille d’un examen ou d’un départ ?', a: 'Oui, appelez : nous cherchons un créneau, soirée et week-end compris. Pour cette **urgence**, dites-nous à quelle heure la pièce peut être libérée. En attendant, videz l’évier, fermez les aliments et gardez votre valise loin de la kitchenette, sur une surface claire.' },
    { q: 'Intervenez-vous à Massy, à Orsay et dans les communes voisines ?', a: 'Oui. Massy, limitrophe au nord-est, a sa propre page : [cafards à Massy](/cafards/massy). Pour Igny, Champlan, Villebon-sur-Yvette, Orsay, Saclay et Vauhallan, partez de la page [cafards dans l’Essonne](/cafards/essonne) ou appelez-nous : le devis est gratuit dans toutes ces communes.' },
    { q: 'Comment savoir si l’entreprise contactée connaît son métier ?', a: 'Demandez-lui le **Certibiocide**, un prix écrit et l’endroit exact où le produit sera placé. Une réponse vague sur ce dernier point doit vous arrêter. Nous vous montrons les points d’eau actifs avant de traiter, et vous repartez avec une attestation qui les nomme.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_PAL,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Cafards à Palaiseau (91120) : tout compter avant d’appeler',
      points: [
        '**Les points d’eau** : évier, lavabo, douche, machines, siphon de garage.',
        '**Les pièces** : traitement dès 120 € TTC pour un T1 ou un T2, devis gratuit au-delà ([tarifs](/tarifs/cafards)).',
        '**Les pièges** : trois suffisent dans un studio, un par robinet dans une maison.',
        '**Les jours** : sept au minimum avant une baisse nette grâce à l’appât.',
        '**Les voisins** : une cuisine superposée à la vôtre mérite une question.',
        '**Les interlocuteurs** : gestionnaire, bailleur ou syndic, toujours par écrit.',
        '**Les mois couverts** : douze, avec l’attestation remise en fin de travail.',
      ],
    },
    barometre: 'Le recensement compte des pièces, des ménages et des années de construction. Il ne compte pas les blattes, et aucun chiffre de cette page ne mesure l’infestation de Palaiseau. Les données sur les insectes viennent d’une université et d’articles encyclopédiques, tous cités plus bas.',
    interventionNote: 'Les photos de chantier présentées ici viennent de nos propres interventions franciliennes. Regardez surtout les dessous d’évier et les dos d’appareils : ce sont des recoins que l’on retrouve dans une kitchenette palaisienne, à la portée d’une lampe de téléphone et d’un peu de patience. Notre méthode est présentée en entier sur la page [désinsectisation des cafards et blattes](/services/cafards-blattes).',
    methodes: {
      titre: 'Quel traitement anti-cafards pour quel point d’eau à Palaiseau ?',
      intro: 'Un évier, une douche et un regard de jardin ne se traitent pas avec le même geste. Voici la correspondance que nous appliquons, à adapter après l’inspection.',
      items: [
        { t: 'Sous l’évier : le gel appât', x: 'Les blattes viennent s’y nourrir et rapportent le produit dans l’abri. L’université de Californie juge les appâts plus efficaces que les pulvérisations. Une condition : pas d’éponge ni de détergent sur les points déposés.' },
        { t: 'Autour de la douche : la vapeur sèche', x: 'Joints, rebord de bac, trappe de visite : la chaleur pénètre là où un pinceau n’entre pas. Nous évitons les silicones décollés et les panneaux gonflés par l’humidité, que la vapeur finirait d’abîmer.' },
        { t: 'Dans les vides et les bas de murs : la pulvérisation', x: 'Réservée aux colonies étendues, elle est appliquée par un titulaire du **Certibiocide**. Elle vise la fente, jamais le plan de travail. Dans un studio, nous préférons nous en passer quand l’appât suffit.' },
        { t: 'Au siphon de sol : l’eau, tout bêtement', x: 'Un siphon à sec perd son bouchon d’eau et ouvre un passage. En remplir un oublié fait partie du traitement. Nous vérifions ensuite la grille et le pourtour, surtout si l’insecte est noir.' },
        { t: 'Au passage des tuyaux : le colmatage', x: 'Dernière étape, une fois les captures arrêtées. Le matériau dépend du tuyau : souple s’il bouge, rigide si le mur est en maçonnerie. Refermer trop tôt déplacerait simplement la sortie.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que notre société de désinsectisation apporte à un logement palaisien, petit ou grand',
      items: [
        { t: 'Un devis à la bonne échelle', x: 'Votre maison de cinq pièces n’est pas facturée comme cinq foyers si un seul est actif.' },
        { t: 'Une carte plutôt qu’un discours', x: 'Points actifs, douteux ou vides : vous voyez où nous plaçons le produit et pourquoi.' },
        { t: 'Des horaires d’étudiant et de salarié', x: 'Soirée, samedi, dimanche : le créneau s’adapte et le prix ne bouge pas.' },
        { t: 'Une solution pensée pour la pièce unique', x: 'Quand on dort à côté de sa cuisine, le choix du produit compte double. Nous en discutons avec vous avant le traitement.' },
        { t: 'Des techniciens certifiés', x: 'Le **Certibiocide** encadre l’usage des insecticides professionnels ; nos intervenants en sont titulaires.' },
        { t: 'Un compte rendu à transmettre', x: 'Bailleur, gestionnaire de résidence, syndic : chacun reçoit le même document, avec votre accord, sans interprétation.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Palaiseau : couper l’eau aux cafards, garder les indices',
      faire: [
        'Essuyer **l’évier et la douche** avant de se coucher.',
        'Noter chaque **robinet du logement** sur une feuille, garage compris.',
        'Dégager **un mètre** devant la kitchenette.',
        'Remettre de l’eau dans les **siphons inutilisés**.',
        'Signaler toute **fuite** au propriétaire en même temps que les insectes.',
      ],
      eviter: [
        'Vider un **aérosol** dans une pièce où l’on dort.',
        'Laisser tremper la **vaisselle** jusqu’au matin.',
        'Déplacer les **pièges** d’un point d’eau à l’autre.',
        'Porter le contenu de vos **placards** chez un ami sans l’inspecter.',
        'Nettoyer les **traces** avant de les avoir photographiées.',
      ],
      note: 'Vos insectes apparaissent surtout autour du lavabo ? Commencez par [cafards dans la salle de bain et les canalisations](/blog/cafards-salle-de-bain-canalisations).',
    },
    tarifsIntro: 'Le prix dépend des foyers à traiter, de l’accès aux tuyaux et du suivi, bien plus que de la surface habitable. Pour un studio, trois photos suffisent dans les cas simples. Pour une maison, une résidence ou un commerce, nous détaillons chaque zone dans un devis gratuit que vous pouvez faire lire à votre bailleur.',
    garantie: {
      titre: 'Garantie d’un an contre les cafards à Palaiseau : que couvre-t-elle ?',
      paras: [
        'Pendant douze mois, si la colonie traitée redonne signe de vie, nous revenons contrôler et reprendre le **traitement** des points concernés. Envoyez une photo avec le nom de la pièce : nous la comparons à la carte établie lors de la première visite, et nous savons si le foyer est ancien ou s’il a surgi ailleurs.',
        'La garantie accompagne le logement traité. Si vous rendez votre studio en cours d’année, laissez l’attestation au propriétaire. Une nouvelle arrivée dans un appareil d’occasion, une fuite jamais réparée ou une colonne d’immeuble non traitée appellent une autre réponse, que nous vous expliquons avant tout nouveau devis.',
      ],
    },
    pros: {
      titre: 'Résidences, restaurants, bureaux et Ehpad de Palaiseau : une carte des points d’eau contre les cafards',
      intro: 'Dans un établissement, tout le monde connaît le plan d’évacuation incendie, personne celui des arrivées d’eau. Nous commençons par le dessiner, puis nous numérotons les pièges.',
      items: [
        { t: 'Restaurants et traiteurs', x: 'Le règlement (CE) 852/2004 exige des procédures contre les nuisibles. Notre plan, les relevés et l’attestation alimentent votre dossier ([bâtir un plan de lutte](/blog/restaurant-plan-lutte-nuisibles)).' },
        { t: 'Hébergements étudiants et foyers', x: 'Cuisine commune en premier, chambres signalées ensuite. Le succès dépend d’une date connue de tous et de casiers réellement vides.' },
        { t: 'Bureaux', x: 'Nous contrôlons tisaneries, fontaines à eau et locaux d’entretien. Un accès réglementé se prépare à l’avance avec votre responsable.' },
        { t: 'Hôtels et Ehpad', x: 'Une chambre n’a qu’une salle d’eau : son contrôle est bref. Nous suivons la colonne pour décider s’il faut ouvrir la chambre du dessous.' },
      ],
    },
    prevention: {
      titre: 'Garder ses robinets et perdre ses cafards : cinq habitudes pour les logements de Palaiseau',
      items: [
        { t: 'Chaque soir', x: 'Un évier sec et vide. Dans une seule pièce, ce geste compte plus que tous les produits rangés dessous.' },
        { t: 'Chaque semaine', x: 'Passez l’éponge sous la plaque et le micro-ondes, puis videz le tiroir à miettes. Une minute par appareil suffit.' },
        { t: 'Chaque mois', x: 'Versez de l’eau dans les évacuations que personne n’utilise, y compris celle du garage ou de la buanderie.' },
        { t: 'À chaque rentrée', x: 'Un réfrigérateur d’occasion s’inspecte sur le palier, porte ouverte et grille arrière éclairée, avant de rejoindre la kitchenette.' },
        { t: 'À chaque réparation', x: 'Demandez au plombier de refermer autour du tuyau. Prenez une photo du mur avant que le meuble ne le cache.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Palaiseau (91120) : quand la cuisine touche le lit',
      paras: [
        'Dans un petit logement, une infestation se vit vingt-quatre heures sur vingt-quatre. Si des blattes sortent en plein jour, si un bébé dort dans la même pièce ou si un commerce doit ouvrir demain, parlez d’**urgence** dès la première phrase. Nous regardons alors le premier créneau libre, sans promettre un délai que nous ne pourrions pas tenir.',
        'Le numéro est le **07 68 07 72 19**, également sur WhatsApp. L’**exterminateur** aura besoin de trois précisions : le nombre de points d’eau, les produits déjà employés et la manière d’entrer dans l’immeuble ou la résidence. Un code oublié retarde davantage qu’un embouteillage sur l’A10.',
      ],
    },
    mairieNote: 'La mairie de Palaiseau n’envoie pas d’entreprise dans un logement privé. Selon le cas, tournez-vous vers le **bailleur**, le **gestionnaire** de la résidence ou le **syndic**. Si l’état d’un logement loué met en cause votre santé et que vos écrits restent sans suite, la mairie peut vous indiquer le service compétent en matière d’hygiène.',
  },
}

export default fiche
