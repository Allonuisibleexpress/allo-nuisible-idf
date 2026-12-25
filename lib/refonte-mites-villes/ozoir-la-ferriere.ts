// Mites à Ozoir-la-Ferrière (25/12/2026). Angle : la forge. « Ferrière » garde la mémoire des forges de fer de la forêt : contre les mites, on repère le foyer, on lui coupe le combustible, puis on travaille au chaud ou au froid selon la matière.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/ozoir-la-ferriere.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('77350', 'Ozoir-la-Ferrière')
const INSEE = { label: 'Insee, dossier complet, Ozoir-la-Ferrière (77350) : logements par type, taille et époque de construction, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77350' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Il y eut des forges dans la forêt d’Ozoir-la-Ferrière, et le nom de la ville s’en souvient. Un forgeron sait qu’un feu privé de combustible finit par mourir. Un foyer de mites aussi. Farine d’un côté, laine de l’autre : nous trouvons ce qui l’alimente, nous le retirons, puis le chaud, le froid ou un produit ciblé terminent l’ouvrage.',
  societe: {
    titre: 'Société de désinsectisation à Ozoir-la-Ferrière (77330) : éteindre le foyer des mites',
    paras: [
      'Le mot « foyer » convient à la forge comme à l’infestation. Dans les deux cas, ce que l’on voit de loin, l’étincelle ou le papillon, ne dit pas ce qui brûle. La **mite alimentaire** s’entretient avec des denrées sèches : farine, semoule, noix, chocolat, croquettes. La **mite des vêtements** s’entretient avec des matières animales : laine, soie, feutre, plume, cuir. Le premier service que rend une **société de désinsectisation** est de désigner le bon combustible, donc la bonne pièce.',
      'Un foyer, ici, peut avoir de la place. Les **21 238 Ozoiriens** (Insee) disposent d’un parc où la maison domine, avec 59,2 % des logements, et où l’on compte volumes sous toiture, garages et jardins. Une tour a peu de recoins éloignés ; un pavillon en a plusieurs, et l’étincelle visible dans la cuisine peut venir d’un sac posé à côté de la chaudière. Nous partons donc avec un plan de toute la maison, même quand une seule pièce semble atteinte.',
      'L’équipe vient de Saint-Maurice par la N4, chaque jour de la semaine, et chaque intervenant est titulaire du **Certibiocide**. Elle sait aussi écarter les mites quand un autre animal est en cause. Une literie tachée et des piqûres mènent à la page [punaises de lit à Ozoir](/punaises-de-lit/ozoir-la-ferriere) ; un isolant déchiqueté et des bruits nocturnes, à la [dératisation à Ozoir](/deratisation/ozoir-la-ferriere).',
    ],
  },
  chiffres: [
    { valeur: '43,1 %', texte: 'des résidences principales ozoiriennes ont cinq pièces ou plus. Dans une grande maison, le foyer peut se trouver loin du papillon.', source: INSEE },
    { valeur: '46,2 %', texte: 'ont été achevées entre 1971 et 1990. Ces maisons ont eu le temps d’accumuler tapis, couvertures et réserves.', source: INSEE },
    { valeur: '28 °C', texte: 'environ : la température à laquelle les larves de la mite des vêtements se développent le mieux. Le dessous d’un meuble près d’un radiateur peut s’en approcher.', source: WIKI_TINEOLA },
    { valeur: '4 jours', texte: 'à −18 °C pour un petit sac de graines suspect. Le froid ne se mesure pas à la sensation, il se mesure en jours.', source: UKY_612 },
  ],
  quartiers: {
    titre: 'Mites à Ozoir-la-Ferrière : cinq foyers possibles, du Vieux Village à la lisière',
    intro: 'Wikipédia énumère douze quartiers, entre la RN 4 et la forêt d’Armainvilliers. Nous avons retenu cinq secteurs, avec pour chacun un combustible à chercher en premier et l’outil qui lui convient.',
    zones: [
      {
        nom: 'Le Vieux Village, là où l’on trouvait des scories',
        texte: 'Une monographie de 1889, citée par Wikipédia, signale des **scories de fer** dans le sol, près du vieux centre. Une scorie prouve qu’un feu a existé, pas qu’il brûle encore. Il en va ainsi d’un cocon vide dans une maison ancienne. Nous distinguons ces restes d’une activité présente : soie fraîche, larve mobile, papillon récent. Caves et armoires passent ensuite à l’aspirateur, puis les fentes à la vapeur si le bois l’accepte.',
      },
      {
        nom: 'La gare et le quartier de l’Archevêché',
        texte: 'Le lotissement de l’**Archevêché**, loti à partir de 1927 près des trains, est né loin du bourg rural. Une maison de cette époque a pu être agrandie, avec une cuisine d’un côté et une ancienne buanderie de l’autre. Le combustible à chercher : la réserve alimentaire mise à distance, farine en double, croquettes, légumes secs. L’outil : le tri complet, puis l’embout fin dans les étagères. Dans les appartements proches de la gare, la même recherche se fait en quelques mètres.',
        photo: photoVille('ozoir-la-ferriere', 'gare.jpg', 'Les arcades en brique de l’entrée de la gare d’Ozoir-la-Ferrière', 'La **gare d’Ozoir** : autour, une réserve de farine gardée dans une ancienne buanderie peut alimenter les mites de la cuisine.', 'Geralix', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_d%27Ozoir-la-F_01.jpg'),
      },
      {
        nom: 'La Doutre et son parc',
        texte: 'Autour du parc et de son grand cèdre, une idée reçue tombe bien : le bois de **cèdre** est réputé chasser les mites. L’université du Kentucky le juge rarement efficace dans un placard. Un bel arbre n’y est pour rien, c’est la larve qui s’en moque. Le combustible à retirer se trouve plutôt dans l’armoire : lainages portés puis rangés, chapeau de feutre, écharpe tombée au fond. Lavage, froid ou pressing pour eux, vapeur sèche pour le meuble.',
        photo: photoVille('ozoir-la-ferriere', 'parc-doutre.jpg', 'Un grand arbre, une allée et une petite boîte à livres en bois dans le parc de la Doutre', 'Le **parc de la Doutre** : le bois de cèdre a bonne réputation, mais il arrête rarement les mites d’un placard.', 'Xw', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ozoir-la-Ferri%C3%A8re_-_Parc_de_la_Doutre_-_bo%C3%AEte_%C3%A0_livres.jpg'),
      },
      {
        nom: 'Armainvilliers, la ferme et la lisière',
        texte: 'La **ferme** à tour d’horloge, aujourd’hui occupée par le conservatoire de musique, rappelle les grands domaines. En lisière de forêt, une toiture peut accueillir des oiseaux. Le combustible, ici, ce sont les **plumes** d’un nid abandonné, dont se nourrissent les larves de la mite des vêtements. L’outil est l’inspection des combles, quand ils sont accessibles. Un nid vide s’enlève, le plancher s’aspire, et l’on contrôle la chambre située juste en dessous.',
        photo: photoVille('ozoir-la-ferriere', 'ferme-pereire.jpg', 'La ferme à tour d’horloge et sa grille, à Ozoir-la-Ferrière', 'La **ferme à tour d’horloge** d’Armainvilliers : près des bois, un nid d’oiseau abandonné sous un toit peut nourrir des mites.', 'Grefeuille', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ozoirfermepereire.jpg'),
      },
      {
        nom: 'La Brèche-aux-Loups et Belle-Croix',
        texte: 'Des rues de pavillons, quelques résidences, un gymnase. Le combustible probable est celui des loisirs : sac de sport oublié avec un bonnet de laine, doublure de plume, **graines pour oiseaux** dans l’abri. Pour l’abri, une caisse rigide et un joint ; pour le sac, un lavage et un vrai séchage. Nous vérifions aussi les tapis des pièces du bas, dont le bord caché sous le canapé échappe au ménage courant.',
        photo: photoVille('ozoir-la-ferriere', 'breche-aux-loups.jpg', 'Le gymnase rouge de la Brèche-aux-Loups au milieu des pelouses', 'Le **gymnase de la Brèche-aux-Loups** : un bonnet de laine laissé dans un sac de sport suffit à une larve de mite.', 'Romain D C', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ozoir-la-Ferri%C3%A8re_Gymnase_de_la_Br%C3%A8che_aux_Loups_(1).jpg'),
      },
    ],
  },
  especes: {
    titre: 'Étincelle ou braise ? Lire quatre photos de mites avant de traiter à Ozoir',
    intro: 'Un papillon est une étincelle : il vole, il attire l’œil. Les larves sont la braise. Voici comment passer de l’une à l’autre, d’abord dans la cuisine, ensuite dans la chambre.',
    items: [
      {
        nom: 'L’étincelle cuivrée de la cuisine',
        texte: 'Le bout des ailes a la couleur du **cuivre**, la base est gris clair : voilà la mite alimentaire, que les spécialistes nomment pyrale des fruits secs. Elle ne touche pas à vos biscuits, elle y pond, jusqu’à 300 œufs pour certaines femelles. La braise est à quelques pas, dans un emballage que l’on croyait fermé.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** et le bout cuivré de ses ailes : la denrée infestée se trouve ailleurs que sur le mur.' },
      },
      {
        nom: 'L’étincelle éteinte sur une tablette',
        texte: 'Un insecte mort peut dater. Pour savoir si la braise couve, regardez plus haut et plus bas. Plus haut : une larve pâle, tirant sur le rose, longue de 12 à 14 mm, qui rejoint le plafond. Plus bas : une poudre ou des grains retenus par des fils. Ces deux indices valent mieux que le nombre de cadavres ramassés.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : un reste, comme une scorie, qui invite à vérifier si le foyer est encore actif.' },
      },
      {
        nom: 'La lueur dorée de la penderie',
        texte: 'La mite des vêtements, longue de 7 à 10 mm, a l’éclat de l’**or pâle** et déteste être vue. Sa bouche ne lui sert pas à l’âge adulte. Ce sont les larves, d’un blanc crème, qui entament la fibre. Vous la voyez marcher sur un manteau plutôt que tourner autour de l’ampoule ? L’identification est presque faite.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements**, dorée et discrète : on la surprend en déplaçant un lainage, rarement près d’une lampe.' },
      },
      {
        nom: 'La brûlure qui n’en est pas une',
        texte: 'Un trou de cigarette a un bord roussi. Une attaque de mites ne brûle rien : elle laisse **des tubes de soie** et de minuscules crottes de la teinte du tissu. L’attaque commence là où la peau a frotté : col, manchette, couture. Des mues hérissées de poils font plutôt penser à l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Des **trous de mites dans de la laine** : aucune trace roussie, petites crottes prises dans la trame.' },
      },
    ],
  },
  local: {
    titre: 'Ce qui entretient un foyer de mites dans une maison ozoirienne',
    paras: [
      '**Le combustible livré à domicile.** Un paquet contaminé peut provenir de n’importe quel commerce, et nul ne peut le deviner à travers le carton. La ville a son marché le mercredi et le samedi matin, ses commerces, sa zone commerciale : vous n’avez pas à changer d’adresse. Changez ce qui suit l’achat. Une denrée versée dans une boîte à joint est un combustible enfermé. Si des larves s’y trouvaient déjà, elles y restent, et le reste de l’étagère est épargné.',
      '**Le tirage.** Un feu prend mieux quand l’air circule ; une infestation prend mieux quand rien ne la dérange. La moitié des ménages ozoiriens habitent leur logement depuis au moins dix ans (50,5 %, Insee). Avec le temps, une chambre d’enfant peut devenir une réserve, une armoire se remplir de lainages que plus personne ne porte. Or un vêtement qui sort régulièrement est rarement atteint. Remettre les choses en mouvement est donc une vraie mesure de lutte.',
      '**La chaleur.** Au-dessus de 20 °C environ, les papillons de la mite alimentaire apparaissent toute l’année. Une étagère au-dessus d’un four, une buanderie avec sèche-linge, un placard adossé à une chaudière offrent des conditions régulières. Cela ne veut pas dire qu’il faille grelotter. Déplacez simplement les farines vers l’endroit le plus frais de la cuisine et gardez les boîtes bien closes.',
      '**La braise sous la cendre.** Après un tri énergique, le calme peut durer. Chez la mite des vêtements, une génération demande parfois deux ans. Une larve restée dans le feutre d’un piano, sous un tapis ou dans la doublure d’un manteau continue sans bruit. Nous passons donc en revue les objets que l’on ne pense pas à qualifier de textile, avant de déclarer le foyer éteint.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Ozoir (77330) : repérer, priver, travailler, refroidir',
    etapes: [
      { t: 'Repérer le foyer', x: 'Vous envoyez la photo de l’insecte et celle de la pièce. Nous donnons l’espèce et un tarif, **dès 120 € TTC** quand une seule pièce est à traiter. Pour un pavillon touché à plusieurs niveaux, un devis gratuit détaille les zones ([prix du traitement anti-mites](/tarifs/mites)).' },
      { t: 'Le priver de combustible', x: 'Le technicien ouvre, soupèse, soulève. Une denrée atteinte est enfermée dans un sac et évacuée. Un lainage atteint est isolé et orienté vers le bon soin. Cette phase prend du temps dans une grande maison ; elle décide de tout ce qui suit.' },
      { t: 'Travailler la matière', x: 'L’**aspirateur** retire cocons, soie et larves accessibles. La **vapeur sèche** s’applique ensuite aux supports qui la tolèrent. Dans une fente profonde, un **insecticide professionnel** est posé en quantité mesurée. Vaisselle, provisions, vêtements et literie restent hors de sa portée.' },
      { t: 'Laisser refroidir et contrôler', x: 'Un foyer ne se juge pas le soir de la visite. Des **pièges à phéromones** indiquent si des mâles circulent encore. Une attestation vous est remise. Pendant **un an**, la garantie prévoit un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Ozoir-la-Ferrière (77330) : cinq foyers imaginés, cinq façons de les éteindre',
    cas: [
      { t: 'Le sac près de la chaudière', x: 'Situation type : des papillons dans la cuisine, des placards irréprochables. Au sous-sol, un sac de croquettes roulé sur lui-même reste au chaud. L’intérieur est tapissé de soie. Le sac s’en va, la réserve est aspirée jusqu’aux plinthes, puis nous revenons aux fentes de la cuisine, où des larves ont pu s’installer.' },
      { t: 'La chambre d’un enfant parti', x: 'Imaginons une penderie pleine de manteaux et de pulls laissés « pour plus tard ». Les larves ont eu des mois de tranquillité. Nous vidons l’armoire, trions avec la famille, traitons les angles et le dessous du tapis. Ce qui est conservé rentre propre, en housse, avec une date sur l’étiquette.' },
      { t: 'Le piano et son feutre', x: 'Cas imaginé : aucun vêtement troué, mais des papillons dorés dans le salon. Le feutre d’un instrument est une matière que la mite des vêtements peut consommer. Nous n’y appliquons ni vapeur ni produit. Nous repérons les traces, traitons le sol et les tapis voisins, et vous orientons vers un accordeur pour l’intérieur.' },
      { t: 'Les combles au-dessus du dressing', x: 'Situation type en lisière : des trous reviennent chaque année malgré les lavages. Un nid abandonné repose dans l’isolant, juste au-dessus. Il est retiré une fois vide, le plancher est aspiré, les fentes entre les combles et le dressing sont traités. Les lainages, soignés pendant ce temps, retrouvent leur place à la fin.' },
      { t: 'Le stock d’un commerce de la zone', x: 'Supposons une réserve où des sachets de noix montrent des fils. Un seul carton alimente l’ensemble. Nous proposons d’isoler le lot, de dégager le rayonnage, de traiter les jonctions du sol et du mur, puis de poser des témoins. Le gérant garde un compte rendu daté pour ses contrôles.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Ozoir : qui paie le traitement, du propriétaire de pavillon au locataire ?',
    paras: [
      'Deux tiers des ménages ozoiriens sont propriétaires de leur résidence principale (66 %, Insee). Pour eux, la question est vite réglée : le traitement leur revient, de la cave au grenier. Un nid sous la toiture d’un pavillon fait partie de l’entretien de la maison, au même titre qu’une gouttière.',
      'Un locataire prend en charge ce qui découle de son occupation : ses provisions, ses tapis, ses vêtements. En revanche, il ne reprend pas un foyer allumé par d’autres. L’article 6 de la **loi du 6 juillet 1989** exige du bailleur un logement sans infestation, exigence qui figure aussi parmi les critères de décence. Signalez par écrit, avec des images, ce que vous découvrez en arrivant.',
      'Dans les résidences, un foyer peut couver dans un comble ou un local partagé. Le **syndic** est alors votre interlocuteur, et la désinsectisation de ces lieux est susceptible d’entrer dans les charges locatives. Pour préparer votre demande, appuyez-vous sur [ce que chacun doit payer en cas de nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Par où commencer dans un grand pavillon d’Ozoir ?', a: 'Par la pièce où vous avez vu le plus d’indices, puis par les réserves qui lui ressemblent. Papillon cuivré : cuisine, cellier, garage, abri. Papillon doré : dressing, chambres peu utilisées, combles. Inutile de vider toute la maison le premier jour : vous risqueriez de déplacer des larves d’une pièce à l’autre.' },
    { q: 'Quel est le prix d’un traitement contre les mites à Ozoir-la-Ferrière ?', a: 'Il part de **120 € TTC** pour une cuisine ou une penderie. Plusieurs niveaux, des combles à inspecter ou un local professionnel appellent un devis, qui est gratuit. Nos horaires du soir et du week-end ne font pas monter la note.' },
    { q: 'La forêt d’Armainvilliers envoie-t-elle des mites dans les maisons ?', a: 'Rien ne permet de l’affirmer. La forêt joue un rôle indirect, par les oiseaux qui nichent dans une toiture. Leurs plumes, une fois le nid déserté, peuvent nourrir des larves de mite des vêtements. Les mites de cuisine, elles, arrivent surtout avec une denrée.' },
    { q: 'Mon dressing est en cèdre : pourquoi mes pulls sont-ils troués ?', a: 'Parce que ce bois ne tient pas sa promesse. L’université du Kentucky constate que les placards en cèdre sont rarement efficaces. Ce sont la propreté des lainages et la fermeture de la housse qui comptent. Votre dressing reste joli, il a seulement besoin d’un traitement et d’un tri.' },
    { q: 'Les achats du marché de la place Horizon sont-ils en cause ?', a: 'Pas plus que ceux d’un autre commerce. Une noix en vrac ou un paquet scellé peuvent être contaminés avant la vente, sans signe visible. Versez vos denrées sèches en bocal dès votre retour, le mercredi ou le samedi, et la question ne se posera plus pour les autres.' },
    { q: 'J’ai un vieux tapis dans la maison de l’Archevêché : vapeur ou froid ?', a: 'Un tapis épais et solide supporte en général la vapeur sèche, si ses teintures sont stables. Une petite pièce fragile préfère le froid, emballée pendant deux semaines au moins. Nous tranchons après avoir vu l’envers, où les larves s’installent plus facilement que sur le dessus.' },
    { q: 'Mes enfants jouent au grenier : faut-il l’interdire en cas de mites ?', a: 'Les mites ne piquent pas. En revanche, laissez les jeux et les déguisements en place le temps de l’inspection, pour ne pas descendre des larves dans une chambre. Si l’un de vos enfants est allergique, parlez-en à son médecin et tenez-le éloigné de la poussière de laine.' },
    { q: 'Un repassage très chaud tue-t-il les mites ?', a: 'La chaleur agit sur les zones qu’elle touche vraiment. Un fer passe vite et néglige les coutures, les doublures et les revers. Préférez un lavage à la température permise par l’étiquette, un sèche-linge ou un nettoyage à sec. Le fer vient après, pour le pli.' },
    { q: 'Peut-on passer un paquet de farine au four pour sauver le contenu ?', a: 'Nous ne le conseillons pas. Une farine qui contient de la soie, des mues et des crottes n’est plus un aliment, même si les larves sont mortes. Jetez-la dans un sac fermé, puis occupez-vous de l’étagère. Le prix d’un paquet ne vaut pas ce sauvetage.' },
    { q: 'Le garage est froid l’hiver : les larves y meurent-elles ?', a: 'Ne comptez pas dessus. Pour un textile, il faut tenir entre −18 et −20 °C pendant deux semaines au minimum, ce qu’un garage ne garantit pas. Un hiver doux ou une porte ouverte suffisent à fausser le traitement. Un congélateur réglé, lui, tient la température.' },
    { q: 'Pourquoi les larves montent-elles au plafond ?', a: 'Une fois nourrie, la larve de mite alimentaire quitte la denrée et cherche un angle pour filer son cocon. Le haut des murs lui convient. La retirer soulage la vue sans atteindre le foyer. Suivez son trajet à l’envers, et ouvrez le premier placard rencontré.' },
    { q: 'Que valent les bombes insecticides vendues au bricolage ?', a: 'Elles touchent les papillons présents dans l’air, pas la farine infestée ni l’intérieur d’une couture. Le foyer continue. Il y a aussi le risque de déposer du produit sur des surfaces alimentaires. Un traitement ciblé demande d’avoir d’abord localisé les larves.' },
    { q: 'J’ai retrouvé des boules blanches dans une malle : que sont-elles ?', a: 'Sans doute de vieilles boules antimites. Celles à base de paradichlorobenzène ne sont plus autorisées comme biocide dans l’Union européenne depuis 2008. Refermez la malle, aérez la pièce et ne transvasez rien. Les textiles seront contrôlés à part.' },
    { q: 'Une larve peut-elle percer un emballage ?', a: 'Partez du principe qu’un sachet mince ou un carton ne l’arrêtera pas. Le verre et le plastique épais, fermés par un joint, constituent la solution de rangement. Un paquet neuf resté longtemps près d’un paquet infesté doit donc être ouvert et vérifié.' },
    { q: 'Comment savoir si le foyer est vraiment éteint ?', a: 'Aucune larve, aucun fil nouveau, des pièges vides pendant plusieurs semaines : il faut les trois. Pour la mite alimentaire, comptez au-delà d’un cycle ordinaire d’environ 50 jours. Pour la mite des vêtements, gardez l’œil sur la penderie pendant plusieurs saisons.' },
    { q: 'Les mites laissent-elles une odeur de brûlé ou de renfermé ?', a: 'L’odeur n’est pas un critère fiable. Fiez-vous à ce que l’on voit : fils, grumeaux, trous, crottes, mues. Si une réserve sent mauvais, cherchez aussi une autre cause, comme une denrée gâtée ou un problème d’humidité.' },
    { q: 'Ma fille est rentrée avec un manteau troué : toute sa penderie est-elle perdue ?', a: 'Non. Un trou indique une larve, pas une ruine. Dépliez chaque lainage près d’une fenêtre, séparez les sains des suspects, puis soignez les seconds. Les cotons et les synthétiques peuvent rester. Nous pouvons traiter le meuble pendant que le linge est au lavage.' },
    { q: 'Faut-il un traitement si je n’ai vu qu’un seul papillon ?', a: 'Pas toujours. Commencez par une inspection sérieuse et envoyez-nous l’image. Un individu isolé peut être arrivé seul. S’il en revient un autre, ou si vous découvrez de la soie, n’attendez plus : plus l’on voit d’insectes, plus l’infestation est ancienne.' },
    { q: 'Quelles communes proches d’Ozoir ont leur page ?', a: 'Deux voisines directes : [mites à Pontault-Combault](/mites/pontault-combault) et [mites à Roissy-en-Brie](/mites/roissy-en-brie). Le reste de l’Île-de-France est accessible par la page générale du [traitement contre les mites](/services/mites).' },
    { q: 'Que préparer pour le devis ?', a: 'Une photo de l’insecte, une de la trace, une du meuble. Ajoutez le nombre de niveaux de la maison et dites si les combles sont accessibles. Envoyez tout sur WhatsApp au **07 68 07 72 19** ou racontez-le de vive voix. Vous aurez un prix gratuitement.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Ozoir-la-Ferrière', 'toponymie, forges, quartiers, lotissement de l’Archevêché, marché, ferme et conservatoire'),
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
      titre: 'Se débarrasser des mites à Ozoir-la-Ferrière (77330) : sept coups de marteau bien placés',
      points: [
        '**Nommer le combustible** : denrée sèche en cuisine, matière animale dans l’armoire.',
        '**Chercher loin** : garage, abri et combles comptent comme des pièces.',
        '**Retirer avant de traiter**, car un produit ne remplace pas un tri.',
        '**Chaud pour le solide, froid pour le fragile** : la matière décide.',
        '**Garder les denrées closes** pour qu’aucun feu ne reprenne.',
        '**Budget** : 120 € TTC en prix de départ pour une pièce, devis au-delà ([tarif mites](/tarifs/mites)).',
        '**Suivi** : un an de garantie, une ligne ouverte 7j/7, urgence comprise.',
      ],
    },
    barometre: 'Températures, durées, nombres d’œufs : chaque valeur est reliée à une référence publique, listée après la FAQ. Pour suivre un foyer depuis son origine, nous proposons un article sur [les mites du garde-manger](/blog/mites-alimentaires-cuisine) et un autre sur [celles de la garde-robe](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Cuivre ou or, vous hésitez devant l’aile ? Le comparatif [mite alimentaire ou mite des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference) les montre côte à côte. Pour les insectes qui courent ou qui sautent, passez par [notre guide d’identification](/identifier-nuisible).',
    methodes: {
      titre: 'Élimination des mites : le chaud, le froid et le reste de l’outillage',
      intro: 'Un artisan ne donne pas la même chauffe à toutes les pièces. Nous non plus : chêne, velours, fourrure et mélaminé réclament des gestes différents, que nous combinons au cours de la même visite.',
      items: [
        { t: 'Dégager la pièce : tri et aspiration', x: 'Avant toute chauffe, on nettoie. Les fibres mortes, les cocons et la poussière alimentaire partent dans un sac, qui quitte la maison à la fin de l’opération.' },
        { t: 'Chauffer : la vapeur sèche', x: 'Elle suit les joints, l’envers du tapis, la structure d’un fauteuil. Une zone oubliée n’est pas traitée, d’où un passage méthodique. Aucun résidu ne reste sur le support.' },
        { t: 'Refroidir : le congélateur', x: 'Il convient aux petites pièces précieuses, emballées de façon étanche. Deux semaines sont un minimum, sur lequel on ne rogne pas, même pour un petit col de fourrure.' },
        { t: 'Atteindre la fente : l’insecticide ciblé', x: 'Il arrive en dernier et seulement s’il apporte quelque chose. Derrière une plinthe ou un caisson, il va là où ni la chaleur ni l’aspirateur ne passent correctement.' },
        { t: 'Surveiller la braise : les pièges', x: 'Leur phéromone attire des mâles d’une espèce donnée. Relevés au même rythme, ils montrent si l’activité s’éteint. Ils ne détruisent ni œuf ni larve.' },
      ],
    },
    pourquoi: {
      titre: 'Une société de désinsectisation outillée pour les maisons d’Ozoir',
      items: [
        { t: 'Un œil sur toute la maison', x: 'Du cellier aux combles accessibles, nous suivons les indices sans nous limiter à la pièce où vole l’insecte.' },
        { t: 'Le geste adapté à la matière', x: 'Chaleur, froid, aspiration ou produit : le choix vous est montré sur l’objet lui-même.' },
        { t: 'Un devis lisible', x: 'Il sépare la pièce principale des dépendances et ne change pas selon l’heure du rendez-vous.' },
        { t: 'Le respect du foyer', x: 'Enfants, animaux, personne allergique : dites-le à l’appel, la méthode en tient compte.' },
        { t: 'Une arrivée sans publicité', x: 'Dans une rue pavillonnaire, un véhicule banalisé peut être préférable. Il suffit de le demander.' },
        { t: 'Un suivi d’une année', x: 'La garantie et l’attestation prolongent la visite, avec des consignes propres à votre rangement.' },
      ],
    },
    attente: {
      titre: 'Avant l’arrivée du technicien à Ozoir : ne pas attiser le foyer',
      faire: [
        'Refermer la **réserve suspecte** et en limiter l’accès.',
        'Éclairer l’**angle du plafond** pour y repérer un cocon.',
        'Emballer séparément le **premier lainage troué**.',
        'Relever les endroits **chauds** proches des denrées.',
        'Préparer l’accès à la **trappe des combles**.',
      ],
      eviter: [
        'Battre un tapis **dans la maison**.',
        'Monter le contenu du **garage** à la cuisine.',
        'Envoyer de la **fumée** ou un aérosol dans un placard.',
        'Laver à l’eau bouillante une laine **fragile** sans lire l’étiquette.',
        'Décrocher un **nid occupé** par des oiseaux.',
      ],
      note: 'Pas de soie, mais de petites larves velues sous le tapis ? Vous avez peut-être affaire à un coléoptère : voyez [les anthrènes et leur traitement](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Le prix d’un traitement à Ozoir dépend moins de la superficie totale que du nombre d’endroits où un foyer est trouvé. Une maison de six pièces avec une seule armoire atteinte reste un petit chantier.',
    garantie: {
      titre: 'Si le foyer se ranime : la garantie d’un an à Ozoir-la-Ferrière',
      paras: [
        'Une étincelle tardive est possible. Un cocon formé avant notre passage peut livrer un papillon, que le piège retiendra peut-être. Ce n’est pas une reprise. La reprise se reconnaît à des larves jeunes, à des fils sur une denrée récente ou à un nouveau trou.',
        'Vous la constatez ? Appelez-nous sans refaire vous-même tout le tri. La garantie dure **un an** : nous revenons, nous relisons la maison à partir des derniers indices et nous appliquons un autre traitement si besoin.',
      ],
    },
    pros: {
      titre: 'Artisans, commerces et hébergeurs d’Ozoir : protéger la matière première',
      intro: 'Entre le marché, la zone industrielle et commerciale et les restaurants, la ville compte des activités où la matière est le capital. Nous adaptons l’horaire et la méthode, puis nous laissons une trace écrite.',
      items: [
        { t: 'Boulangers et pâtissiers', x: 'Le contrôle porte sur les sacs entamés, les poudres d’amande, le chocolat et l’arrière des machines. Le règlement (CE) n° 852/2004 fait de la lutte contre les nuisibles une obligation d’hygiène.' },
        { t: 'Restaurants', x: 'Riz, épices, légumes secs et farines sont examinés par famille. Le traitement des fentes a lieu en l’absence de denrées et de service.' },
        { t: 'Tapissiers et selliers', x: 'Crins, laines, feutres, cuirs : la réserve d’un atelier peut nourrir les deux ennemis du textile, mite et anthrène. L’identification précède tout achat de produit.' },
        { t: 'Hôtels et salles de réception', x: 'Moquettes, couvertures et tentures se contrôlent de nuit ou entre deux événements, avec la vapeur sèche quand la matière le permet.' },
      ],
    },
    prevention: {
      titre: 'Cinq habitudes pour ne plus fournir de combustible aux mites à Ozoir',
      items: [
        { t: 'Rassembler les réserves', x: 'Un seul lieu pour les denrées sèches, un seul pour la nourriture des animaux. Ce qui est regroupé se surveille d’un regard.' },
        { t: 'Éloigner du chaud', x: 'La farine et les noix se tiennent à l’écart du four, du radiateur et de la chaudière, dans des boîtes à joint.' },
        { t: 'Faire circuler les lainages', x: 'Portez, lavez, donnez. Une pièce oubliée au fond d’un dressing est celle qui sera choisie.' },
        { t: 'Visiter le dessus et le dessous', x: 'Une inspection des combles à l’automne, un tapis retourné au printemps : les deux extrémités de la maison sont vues chaque année.' },
        { t: 'Vider les chambres en sommeil', x: 'Une pièce inoccupée n’a pas besoin d’armoire pleine. Gardez-y le strict nécessaire, propre et sous housse.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Ozoir (77330) : intervenir pendant que l’indice est frais',
      paras: [
        'Larves dans un placard d’enfant, stock gâté avant un jour de marché, tapis ancien attaqué sur toute sa bordure : une **urgence** se traite d’abord par téléphone. Nous vous aidons à isoler le foyer sans le disperser, tous les jours, tard le soir également, au prix habituel.',
        'Le numéro est le **07 68 07 72 19**, utilisable aussi sur WhatsApp. L’**exterminateur** de service regarde vos photos, vous propose une date à Ozoir-la-Ferrière et annonce le coût du traitement avant de prendre la N4.',
      ],
    },
    mairieNote: 'La **mairie d’Ozoir-la-Ferrière** n’assure pas la désinsectisation des maisons ni des appartements privés. Contactez-la seulement si un bâtiment délaissé ou insalubre devient la source d’une infestation pour tout un voisinage, après avoir averti son **propriétaire**.',
  },
}

export default fiche
