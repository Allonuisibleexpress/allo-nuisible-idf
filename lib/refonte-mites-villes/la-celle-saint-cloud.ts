// Mites à La Celle-Saint-Cloud (25/12/2026). Angle : la chasse. Au pavillon de chasse du Butard, on suivait une piste avant de lancer la meute ; contre les mites, on piste aussi, on ne tire pas en l’air.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/la-celle-saint-cloud.txt, infos.py et insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('78126', 'La Celle-Saint-Cloud')
const INSEE = { label: 'Insee, dossier complet, La Celle-Saint-Cloud (78126) : logements par type et époque, ancienneté d’emménagement, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78126' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'En forêt de Fausses-Reposes, le Butard est un ancien pavillon de chasse. Tout bon veneur le savait : on relève la piste avant de lâcher les chiens. Avec les mites de La Celle-Saint-Cloud, le réflexe inverse coûte cher en aérosols et en soirées perdues. Nous pistons d’abord, nous traitons ensuite.',
  societe: {
    titre: 'Société de désinsectisation à La Celle-Saint-Cloud (78170) : deux gibiers, deux pistes',
    paras: [
      'La première piste part de la cuisine. La **mite alimentaire** y laisse des fils dans une farine, des grains collés, une chenille rosée en route vers le plafond. La seconde part d’un lainage : la **mite des vêtements** y abandonne des trous, des fourreaux de soie et des crottes teintées. Les deux pistes ne se croisent pas, même quand elles traversent le même appartement, car les deux larves n’ont aucun aliment en commun.',
      'Courir après l’insecte volant, c’est chasser l’écho. Le papillon a déjà quitté l’endroit où il a grandi, et sa disparition ne change rien au nombre de larves restées en place. Notre **société de désinsectisation** procède à rebours : relever les indices, réduire le périmètre, atteindre le foyer, puis seulement engager le traitement. Il est alors plus court, plus précis et mieux compris par ceux qui vivent là.',
      'Nos techniciens **Certibiocide** partent de **Saint-Maurice** et arrivent par l’A86 et l’A13, week-ends et soirées compris, sans majoration. Si la piste mène à un autre animal, deux pages prennent le relais : [punaises de lit à La Celle-Saint-Cloud](/punaises-de-lit/la-celle-saint-cloud) et [dératisation à La Celle-Saint-Cloud](/deratisation/la-celle-saint-cloud).',
    ],
  },
  chiffres: [
    { valeur: '67,4 %', texte: 'des résidences principales de la ville datent de 1946 à 1970 : des immeubles et des maisons qui ont vu passer bien des tapis et des garde-robes.', source: INSEE },
    { valeur: '55,1 %', texte: 'des ménages cellois sont installés depuis dix ans ou plus : une piste peut donc remonter loin dans les placards.', source: INSEE },
    { valeur: '2 à 14 jours', texte: 'entre la ponte et l’éclosion chez la mite alimentaire : la piste est fraîche plus vite qu’on ne le croit.', source: WIKI_EN_PLODIA },
    { valeur: '28 °C', texte: 'la température qui convient le mieux aux larves de la mite des vêtements : pistez-les du côté des sources de chaleur.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'Mites à La Celle-Saint-Cloud : relever la piste, du vieux bourg à Beauregard',
    intro: 'La ville s’étage sur les deux versants du vallon de la **Drionne**, entre bois, domaines pavillonnaires et grandes résidences. Trois logements sur quatre y sont des appartements. Le terrain de recherche change d’une rue à l’autre.',
    zones: [
      {
        nom: 'Le Butard et la lisière de Fausses-Reposes',
        texte: 'Construit en **1750**, le pavillon du Butard regarde la forêt. Les maisons de lisière ont pour elles le calme et, sous les tuiles, des oiseaux de passage. Un **nid abandonné** peut mener droit à une chambre : ses plumes nourrissent des larves, puis des mites dorées gagnent les lainages voisins. La piste se relève par le haut. Nous demandons donc à voir les combles avant d’ouvrir la première armoire, si l’accès le permet.',
        photo: photoVille('la-celle-saint-cloud', 'butard.jpg', 'Le pavillon du Butard et son fronton sculpté, entre des arbres d’automne', 'Le **pavillon du Butard**, ancien pavillon de chasse : contre les mites aussi, tout commence par une piste.', 'ℍenry Salomé', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:La_Celle-Saint-Cloud_Butard.jpg'),
      },
      {
        nom: 'Le vieux bourg et sa fontaine',
        texte: 'Sur la place, la fontaine est une **copie** ; l’originale, en bronze, a été mise à l’abri dans la mairie. C’est une bonne leçon pour un lainage de valeur : on ne l’expose pas, on le protège. Dans les maisons du bourg, cherchez du côté des placards profonds, des tapis posés sur un vieux parquet et des caves où un rouleau de moquette attend. Les larves s’attardent là où l’on ne déplace jamais rien : le bord du tapis sous le buffet, l’arrière d’une malle.',
        photo: photoVille('la-celle-saint-cloud', 'fontaine-bourg.jpg', 'Détail du visage sculpté de la fontaine du vieux bourg, sur fond de feuillage', 'La **fontaine du vieux bourg** : l’originale est à l’abri. Vos lainages précieux méritent la même précaution.', 'Cellopict78', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fontaine_du_Bourg_La_Celle_Saint_Cloud.jpg'),
      },
      {
        nom: 'La gare et la Châtaigneraie',
        texte: 'La gare de la ligne L se trouve dans ce quartier, qui a aussi son centre commercial. La piste alimentaire y est courte à remonter : du sac de courses à la tablette, de la tablette au paquet du fond. Repérez le produit **ouvert depuis le plus longtemps**. Un fond de farine de sarrasin, un sachet de fruits secs, une boîte de thé offerte et jamais finie : la larve n’en demande pas davantage pour s’installer.',
        photo: photoVille('la-celle-saint-cloud', 'gare.jpg', 'La gare de La Celle-Saint-Cloud, son horloge sur pilier de pierre et son auvent', 'La **gare de La Celle-Saint-Cloud** : entre le sac de courses et le placard, la piste de la mite alimentaire est brève.', 'ℍenry Salomé', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:La_Celle-Saint-Cloud_Gare.JPG'),
      },
      {
        nom: 'Le château, Élysée 2 et les grandes résidences',
        texte: 'Bâtie en **1963**, la résidence Élysée 2 réunit **1 128 appartements** et 353 chambres de service, d’après Wikipédia. Un tel ensemble multiplie les terrains : la cuisine, la cave, et parfois une petite pièce à l’écart devenue débarras. Si vous disposez d’une de ces chambres, visitez-la avant votre penderie. Une valise de lainages, un tapis debout contre un mur, une fenêtre que l’on n’ouvre pas : voilà une remise de choix pour la mite des vêtements.',
        photo: photoVille('la-celle-saint-cloud', 'chateau.jpg', 'La façade jaune et l’escalier du château de La Celle-Saint-Cloud, face à une pelouse', 'Le **château de La Celle** : dans une demeure comme dans une grande résidence, une pièce que l’on n’ouvre plus peut abriter des mites.', 'Auteur inconnu', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_La_Celle_Saint-Cloud.jpg'),
      },
      {
        nom: 'Tournebride et les domaines pavillonnaires',
        texte: 'Au bois de **Tournebride** poussent de très vieux châtaigniers. Autour, une maison peut avoir son garage, son jardin et son abri à outils. Si vous rapportez de l’extérieur des bouquets à faire sécher, des épis ou des graines pour la mangeoire, gardez en tête qu’une réserve sèche et immobile est un gîte possible. Dans une maison, la piste peut passer du garage à la cuisine par une simple porte de service. Nous la suivons dans les deux sens, sol et plafond.',
        photo: photoVille('la-celle-saint-cloud', 'tournebride.jpg', 'De vieux châtaigniers au tronc noueux dans le bois de Tournebride, près d’un banc', 'Les **châtaigniers de Tournebride** : bouquets séchés et graines rapportés à la maison se surveillent comme une provision.', 'ℍenry Salomé', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:La_Celle-Saint-Cloud_Ch%C3%A2taigniers_de_Tournebride.JPG'),
      },
    ],
  },
  especes: {
    titre: 'Mites à La Celle-Saint-Cloud : lire les empreintes avant de partir en chasse',
    intro: 'Un pisteur ne confond pas deux traces voisines. Voici les quatre qui comptent chez vous, et ce que chacune vous apprend sur la direction à prendre.',
    items: [
      {
        nom: 'Trace n° 1 : une aile à deux couleurs',
        texte: 'Le papillon est posé, immobile, sur un mur de la cuisine. La base de ses ailes est **gris pâle**, le bout **cuivre sombre**. C’est la **pyrale des fruits secs**. Elle ne court pas, ne mord pas, ne mange pas vos biscuits. Sa présence donne la direction : un aliment sec, dans la pièce ou juste à côté, où d’autres individus se développent.',
        photo: { ...PH_PYRALE, legende: 'La **pyrale** au repos : deux couleurs franches, la première empreinte à relever dans une cuisine celloise.' },
      },
      {
        nom: 'Trace n° 2 : un corps sec et des fils',
        texte: 'L’insecte mort intéresse moins que ce qui l’entoure. Une **toile fine** entre deux grains, un bouchon de semoule, une larve de **12 à 14 mm** sur la paroi : la piste est toute proche. Plus vous rencontrez de papillons, plus elle est ancienne. Passez alors du paquet récent au paquet que personne n’a bougé depuis des semaines.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire desséchée** : un indice de passage, à compléter par la recherche de soie dans les denrées.' },
      },
      {
        nom: 'Trace n° 3 : un éclair doré au ras du tapis',
        texte: 'Il dure une seconde. Un petit insecte clair, **7 à 10 mm**, traverse un pli et disparaît dans le noir. La **mite des vêtements** adulte n’a qu’une tâche, se reproduire, et 40 à 50 œufs à placer. Retenez l’endroit exact, puis cherchez la laine, la plume ou le feutre le plus proche : c’est là que la recherche commence.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un éclair doré, puis plus rien. Notez l’endroit plutôt que de la poursuivre.' },
      },
      {
        nom: 'Trace n° 4 : le trou et ses miettes',
        texte: 'Un trou seul peut mentir : cigarette, clou, lavage. Un trou entouré de **soie** et de minuscules **crottes** de la même teinte que le tissu ne ment pas. Suivez la couture, retournez le col, regardez sous le revers. Si la soie manque et que vous trouvez des peaux brunes et velues, vous suivez la trace d’un anthrène.',
        photo: { ...PH_DEGATS, legende: 'La **trame rongée** d’un lainage : l’empreinte la plus sûre d’une larve de mite des vêtements.' },
      },
    ],
  },
  local: {
    titre: 'Mites dans un logement cellois : pourquoi la piste se perd en chemin',
    paras: [
      '**Le bruit couvre la trace.** Une bombe vidée dans le placard, un grand ménage au vinaigre, trois sachets jetés au hasard : au moment où l’on nous appelle, les indices peuvent avoir disparu. Gardez au moins un paquet suspect dans un sac fermé, une photo du plafond, un insecte dans un tube. Une piste intacte raccourcit la recherche, donc le traitement.',
      '**Le terrain est vaste.** Dans une ville où plus d’un ménage sur deux habite au même endroit depuis dix ans ou plus, les textiles se superposent : manteaux des enfants devenus grands, tapis changés de pièce, plaid de la grand-tante. La larve de la mite des vêtements peut prendre **jusqu’à deux ans** pour se développer. L’origine de vos trous d’aujourd’hui se trouve peut-être dans un rangement d’avant-hier.',
      '**La piste change de niveau.** La larve de la mite alimentaire mange en bas, se transforme en haut. On lave donc le plafond, puis l’on croit avoir fini. Or le cocon n’est que la fin du parcours. Reprenez-le à l’envers : l’angle, le mur, le dessus du meuble, la tablette, le paquet. À la fin se trouve un aliment, et c’est lui qu’il faut détruire.',
      '**La piste traverse le palier.** Dans les grandes résidences, un papillon de cuisine peut entrer par une porte entrebâillée ou une gaine. Avant d’en conclure que « ça vient d’à côté », cherchez des **larves** chez vous. Il y en a ? Le foyer est dans votre logement. Il n’y en a aucune après un contrôle complet ? Alertez le gardien ou le conseil syndical, avec vos dates et vos photos.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à La Celle-Saint-Cloud (78170) : piste, gîte, traitement, veille',
    etapes: [
      { t: 'La piste', x: 'Vous nous adressez vos indices, un papillon, une larve, un trou, un paquet. L’espèce est identifiée et le prix annoncé : **dès 120 € TTC** pour une pièce, ou un devis pour une maison, une collection de tapis, un commerce. Cette étape ne vous coûte rien ([prix pour les mites](/tarifs/mites)).' },
      { t: 'Le gîte', x: 'Sur place, la lampe rase les surfaces pour faire ressortir les fils de soie. Le technicien part de l’indice le plus récent et élargit : meuble, mur, pièce, puis cave ou chambre de service. Il s’arrête quand la réserve ou le textile d’origine est sous vos yeux.' },
      { t: 'Le traitement', x: 'Le foyer retiré, on nettoie ce qui reste. **Aspiration** fine, **vapeur sèche** pour les bois, joints et tapis qui la tolèrent, **froid** pour la soie ou la fourrure. Dans une fente profonde, un **insecticide professionnel** ciblé peut s’ajouter. Il ne touche ni vos denrées, ni vos habits, ni votre lit.' },
      { t: 'La veille', x: 'Un **piège à phéromones** garde le poste et signale les mâles. Vous gardez une attestation, des consignes simples et **un an de garantie**, avec un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à La Celle-Saint-Cloud (78170) : cinq pistes types',
    cas: [
      { t: 'La chambre de service oubliée', x: 'Situation imaginée : un appartement impeccable, des mites dorées dans le couloir. La recherche mène à une petite pièce qui sert de débarras, où un tapis roulé attend depuis un déménagement. Il est emballé avant d’être déplacé, la pièce est traitée, puis la penderie contrôlée.' },
      { t: 'Le thé offert et jamais fini', x: 'Quelques papillons, un placard bien tenu. Tout est sain, sauf une boîte de thé aux fruits, à couvercle décoratif, derrière les tasses. Personne ne la soupçonnait. On la retire, on aspire les taquets, on traite les fentes, et la veille commence.' },
      { t: 'La maison de lisière et le nid', x: 'Des trous dans deux pulls d’une chambre sous le toit. L’armoire ne livre rien ; le grenier, lui, livre un nid déserté et des plumes éparses. Dans ce scénario, le nid est retiré, le plancher aspiré, et les lainages de la chambre lavés ou passés au froid.' },
      { t: 'Le tapis ancien du séjour', x: 'Un propriétaire remarque un bord clairsemé sous la bibliothèque. Avant tout produit, on retourne le tapis : soies, crottes, larves vivantes. Le choix entre vapeur et froid dépend de la fibre et des teintures. Le parquet, dessous, est traité dans ses joints.' },
      { t: 'La réserve d’un commerce de quartier', x: 'Une épicerie de centre commercial, des sachets de fruits secs, deux papillons au plafond. Cas type : le lot fautif est isolé, les étagères sont vidées l’une après l’autre, les fentes traitées hors présence des denrées, et des pièges restent en place pour le suivi.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à La Celle-Saint-Cloud : où mène la piste, qui prend en charge ?',
    paras: [
      'Une piste qui mène à vos placards ou à votre garde-robe mène aussi à votre portefeuille. L’**occupant**, propriétaire ou locataire, assume le traitement d’une infestation née de ses denrées ou de ses textiles. C’est la situation la plus simple à trancher.',
      'Une piste qui remonte **avant votre arrivée** change le destinataire de la facture. L’article 6 de la loi du 6 juillet 1989 oblige le bailleur à délivrer un logement décent, où n’existe aucune infestation d’espèces nuisibles et parasites. Prévenez-le par lettre ou par courriel dès vos premiers constats, sans jeter les preuves.',
      'Une piste qui passe par la toiture, une cave collective ou un local commun concerne la **copropriété**. Le syndic commande l’intervention, et la part de désinsectisation des communs peut être récupérée dans les charges locatives. Pour préparer votre courrier, lisez [nuisibles : les règles de prise en charge](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Quel est le tarif pour se débarrasser des mites à La Celle-Saint-Cloud ?', a: 'Il démarre à **120 € TTC** pour une cuisine ou une penderie. Une maison du bourg, un grand appartement ou une boutique reçoivent un devis personnalisé, toujours gratuit ([consulter les tarifs](/tarifs/mites)).' },
    { q: 'Quels indices garder avant de faire le ménage ?', a: 'Un insecte entier, un paquet avec ses fils dans un sac transparent, une image de l’angle du plafond. Trois éléments suffisent à remonter la piste. Vous pouvez ensuite nettoyer sans crainte de tout effacer.' },
    { q: 'J’ai une chambre de service à Élysée 2 : faut-il l’inclure dans la visite ?', a: 'Oui, surtout si elle sert de rangement. Une pièce peu ouverte, avec des lainages ou un tapis, offre calme et obscurité aux larves. Pensez à prévoir la clé, ainsi que celle de la cave.' },
    { q: 'La forêt de Fausses-Reposes abrite-t-elle des mites qui entrent chez moi ?', a: 'Rien ne permet de l’affirmer. La forêt compte bien des papillons, mais nos deux mites domestiques vivent surtout de denrées stockées ou de fibres animales. Le lien le plus concret avec l’extérieur, c’est le nid d’oiseau vide sous votre toiture.' },
    { q: 'Mon tapis d’Orient se clairsème sous un meuble : qui appeler en premier ?', a: 'Une société de désinsectisation, pour savoir si des larves sont encore actives. Réparer avant de traiter reviendrait à leur offrir de la laine neuve. Photographiez le bord, l’envers et la trame : nous vous dirons si la vapeur sèche ou le froid peut convenir.' },
    { q: 'Un placard de cuisine des années 1960 est-il plus difficile à traiter ?', a: 'Il a parfois des joints ouverts, des fonds en panneau mince et des tasseaux sous les tablettes, bref davantage de caches. Il se traite très bien, à condition de prendre le temps de les aspirer une par une, portes démontées si nécessaire, puis de vider l’aspirateur dehors dans un sac bien fermé.' },
    { q: 'Je pars un mois en été : quel risque pour les lainages ?', a: 'Un logement fermé, chaud et sombre convient aux larves déjà présentes. Avant le départ, nettoyez et enfermez les laines, aspirez sous les tapis. Pour la cuisine, finissez ou enfermez ce qui est ouvert.' },
    { q: 'Quand on tue tous les papillons visibles, combien en reste-t-il ?', a: 'Personne ne peut le dire, et c’est le problème. Une seule femelle peut avoir laissé jusqu’à 300 œufs dans un aliment. Tant que cet aliment demeure, le compte repart. C’est la source qu’il faut éliminer.' },
    { q: 'Quels produits secs passent le plus inaperçus ?', a: 'Le thé, les épices, le cacao, le lait en poudre, les graines pour oiseaux et les épis de décoration. On ouvre la farine par réflexe, rarement la boîte à tisanes. Faites-en votre deuxième étape, juste après les paquets ouverts, et terminez par ce qui se mange sans passer par la cuisine : croquettes, bouquets secs, graines de la mangeoire.' },
    { q: 'La larve sur mon mur vient-elle d’un vêtement ou d’un aliment ?', a: 'D’un aliment, si elle est nue, blanchâtre à rosée et se dirige vers le plafond de la cuisine. La larve de la mite des vêtements reste dans la laine, abritée par sa soie. Velue et brune, elle appartient à l’anthrène.' },
    { q: 'Faut-il traiter toute la maison pour deux pulls troués ?', a: 'Pas forcément. Nous délimitons d’abord. Si les trous se concentrent dans un tiroir et que les autres pièces ne montrent ni soie ni adulte, le traitement reste local. La recherche large sert justement à éviter un traitement large.' },
    { q: 'Comment désinfester une fourrure sans l’abîmer ?', a: 'Par le froid : emballage hermétique, température de **−18 à −20 °C**, deux semaines au minimum selon les conseils d’English Heritage. Ni vapeur, ni insecticide sur le poil. Le meuble où elle était pendue se traite à part, vide, le même jour.' },
    { q: 'Un fumigène acheté en magasin peut-il régler le problème ?', a: 'Non. Il atteint ce qui vole et laisse à l’abri les larves enfouies dans un paquet, une couture ou une rainure. Il expose aussi votre vaisselle et vos provisions. Évitez-le, surtout avant une visite.' },
    { q: 'Le cèdre du dressing, est-ce une vraie protection ?', a: 'Il sent bon, mais l’université du Kentucky le dit rarement efficace. Même prudence avec les anciennes boules : le **paradichlorobenzène** n’est plus permis comme biocide dans l’Union européenne depuis 2008.' },
    { q: 'Mes petits-enfants viennent le week-end : faut-il reporter le traitement ?', a: 'Dites-le-nous au moment de fixer la date. Avec l’aspiration et la vapeur sèche, la pièce se réutilise vite. En cas d’insecticide dans les fentes, nous choisissons un jour qui laisse passer le délai annoncé.' },
    { q: 'Les mites présentent-elles un danger pour la santé ?', a: 'Elles ne piquent pas et aucune maladie transmise n’est connue. Des allergies à la mite des vêtements restent possibles. Une gêne respiratoire ou une plaque sur la peau se montre à un médecin, quel que soit l’insecte trouvé.' },
    { q: 'Pourquoi poser un piège si vous avez déjà traité ?', a: 'Pour écouter la forêt après la chasse. S’il ne prend plus de mâles, la population s’éteint. S’il recommence à en prendre, nous savons qu’une source nous a échappé, et nous revenons.' },
    { q: 'Que couvre votre garantie contre les mites ?', a: 'Le retour des mites dans l’**année** qui suit l’intervention. Un appel suffit, avec une photo si possible. Le technicien reprend la recherche et procède à un nouveau traitement si besoin.' },
    { q: 'Dans quelles villes voisines traitez-vous les mites ?', a: 'Nos pages les plus proches sont [Vaucresson](/mites/vaucresson), [Rueil-Malmaison](/mites/rueil-malmaison) et [Le Chesnay-Rocquencourt](/mites/le-chesnay-rocquencourt). Pour tout le reste de la région, voyez [notre traitement des mites](/services/mites).' },
    { q: 'Comment vous joindre et que se passe-t-il ensuite ?', a: 'Par téléphone au **07 68 07 72 19** ou par WhatsApp, tous les jours. Nous regardons vos indices, nous donnons un prix, puis nous convenons d’un horaire. Rien n’est engagé avant votre accord.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('La Celle-Saint-Cloud', 'quartiers, résidence Élysée 2, pavillon du Butard, fontaine du bourg, bois de Tournebride'),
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
      titre: 'Élimination des mites à La Celle-Saint-Cloud (78170) : la chasse en 7 règles',
      points: [
        '**Ne pas courir** après le papillon : il a déjà quitté le foyer.',
        '**Garder les indices** : fils, larve, paquet, photo du plafond.',
        '**Choisir la bonne piste** : provisions d’un côté, fibres animales de l’autre.',
        '**Aller jusqu’au gîte** : cave, combles et chambre de service comprises.',
        '**Traiter juste** : aspiration, vapeur sèche, froid, insecticide dans les fentes.',
        '**Connaître le prix avant** : dès 120 € TTC, devis gratuit ([tarifs mites](/tarifs/mites)).',
        '**Rester en veille** : garantie d’un an, et urgence prise tous les jours.',
      ],
    },
    barometre: 'Nos repères de durée, de taille et de température sont tirés de publications consultables, rassemblées au bas de cette page. Deux pistes de lecture : [mites alimentaires, d’où elles viennent](/blog/mites-alimentaires-cuisine) et [mites des vêtements, comment les traiter](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Une empreinte difficile à lire ? Faites défiler les photos de la page [identifier un nuisible](/identifier-nuisible), ou vérifiez point par point avec [les différences entre mites de cuisine et mites de penderie](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    methodes: {
      titre: 'Traitement anti-mites à La Celle-Saint-Cloud : l’équipement du pisteur',
      intro: 'On ne part pas avec tout le râtelier. L’étendue du foyer, la matière et les habitants du logement décident de ce qui sort du véhicule.',
      items: [
        { t: 'L’aspirateur, premier sur la trace', x: 'Il ramasse œufs, soies et cocons dans les joints, les rails, les franges. Son sac, fermé à la fin, emporte aussi les dernières preuves.' },
        { t: 'La vapeur sèche, en terrain résistant', x: 'Bois scellé, métal, moquette, certains tapis : la buse avance lentement pour que la chaleur pénètre. Rien ne reste sur place ensuite, ni résidu, ni protection.' },
        { t: 'Le froid, pour les belles pièces', x: 'Cachemire, soie, fourrure, chapeaux. On ferme, on date, on patiente au moins quinze jours. L’attente fait partie du soin.' },
        { t: 'L’insecticide, à bout portant', x: 'Une fente, un vide, l’arrière d’une plinthe. L’applicateur est certifié, la dose limitée, le meuble vidé. Jamais de brouillard dans la pièce.' },
        { t: 'Le piège, en sentinelle', x: 'Une phéromone attire les mâles d’une espèce donnée. Il surveille le terrain après le traitement et ne saurait le remplacer.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à La Celle-Saint-Cloud : six bonnes raisons d’appeler',
      items: [
        { t: 'Des yeux entraînés', x: 'Un fil de soie sous une tablette ou une plume dans un grenier : nous savons ce que ces détails indiquent.' },
        { t: 'Un prix avant la piste', x: 'Vous le connaissez dès l’envoi des photos, à partir de 120 € TTC, dimanche inclus.' },
        { t: 'La connaissance des grands ensembles', x: 'Appartement, cave, débarras : la visite suit l’ensemble de vos espaces, avec les clés préparées.' },
        { t: 'Un traitement proportionné', x: 'Deux pulls troués n’appellent pas la même réponse qu’une réserve de magasin.' },
        { t: 'De la réserve', x: 'Nous pouvons venir en véhicule banalisé. Le gardien n’a pas à connaître le motif de la visite.' },
        { t: 'Un engagement sur l’année', x: 'Garantie de douze mois et attestation pour le propriétaire, le syndic ou un contrôle.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à La Celle-Saint-Cloud : ne pas brouiller la piste',
      faire: [
        'Laisser la scène **en l’état** le temps de quelques photos.',
        'Mettre un **échantillon** de côté : insecte, paquet ou touffe de laine.',
        'Contrôler les aliments du **plus ancien** au plus récent.',
        'Réunir les **clés** de la cave, du grenier et des pièces annexes.',
        'Emballer les textiles atteints **sur place**, avant de les bouger.',
      ],
      eviter: [
        'Vider une **bombe** dans la penderie ou le garde-manger.',
        'Battre un tapis infesté au **balcon**, au-dessus des voisins.',
        'Confier un manteau troué à un **vide-dressing**.',
        'Reboucher les fentes avant de les avoir **aspirées**.',
        'Jeter le paquet suspect dans la **poubelle de la cuisine**.',
      ],
      note: 'Des peaux brunes et poilues près d’un lainage, aucune soie : la piste est celle d’un coléoptère. Suivez-la dans notre article [anthrènes : origine et traitement](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'À La Celle-Saint-Cloud, le prix d’un traitement contre les mites dépend de la longueur de la piste : une tablette, une penderie, ou plusieurs niveaux avec cave et combles. Il est fixé d’après vos photos.',
    garantie: {
      titre: 'La Celle-Saint-Cloud : si les mites repassent, la garantie aussi',
      paras: [
        'Une forêt n’est jamais silencieuse le soir même. Des papillons sortis de cocons antérieurs peuvent encore traverser la pièce dans les semaines qui suivent. S’ils sont rares et de moins en moins visibles, le traitement a fait son travail.',
        'Une trace fraîche, larve, soie neuve ou nouveau trou, change la donne. Prévenez-nous : pendant **un an**, nous reprenons la piste et traitons de nouveau si besoin.',
      ],
    },
    pros: {
      titre: 'Commerces et résidences de La Celle-Saint-Cloud : les mites côté professionnels',
      intro: 'Quatre centres commerciaux, des écoles, de grandes copropriétés : la ville offre des terrains très divers. Pour chacun, un devis, un horaire adapté et un compte rendu.',
      items: [
        { t: 'Alimentation et restauration', x: 'Réserves inspectées rayon après rayon, lots suspects retirés avec le responsable, fentes traitées à distance des denrées. Le règlement (CE) n° 852/2004 encadre l’hygiène de ces locaux.' },
        { t: 'Prêt-à-porter, laine, retouche', x: 'Un portant touché se met à l’écart. Nous contrôlons la réserve, les cabines et le stock dormant, en dehors des heures de vente.' },
        { t: 'Copropriétés et gardiens', x: 'Caves, locaux communs, logements signalés : une seule tournée, une attestation pour chacun, une information claire à transmettre.' },
        { t: 'Conservatoire, théâtre, cérémonies', x: 'Costumes, tentures, feutres : le tri se fait par matière, le froid protège les pièces fragiles.' },
      ],
    },
    prevention: {
      titre: 'Après la chasse : cinq façons d’éloigner les mites de votre logement cellois',
      items: [
        { t: 'Effacer les pistes', x: 'Aspirez les miettes, les plumes et les peluches là où le balai ne va pas, joints de parquet compris.' },
        { t: 'Fermer les réserves', x: 'Bocal, boîte métallique, seau à joint : une larve enfermée avec sa farine ne gagne pas le reste du placard.' },
        { t: 'Faire tourner la garde-robe', x: 'Un manteau que l’on sort, que l’on brosse et que l’on aère au jour n’est pas un bon gîte.' },
        { t: 'Visiter les annexes', x: 'Cave, chambre de service, grenier : une inspection à chaque changement d’heure, avec une lampe.' },
        { t: 'Mettre l’original à l’abri', x: 'Le lainage auquel vous tenez se range propre, dans une housse étanche, comme la fontaine du bourg dans sa mairie.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à La Celle-Saint-Cloud (78170) : un interlocuteur tous les jours',
      paras: [
        'Des vers dans le goûter d’une école, un commerce alimentaire à rouvrir, une tapisserie familiale attaquée : nous traitons ces appels comme une **urgence**, y compris le samedi soir et les jours fériés, au prix habituel.',
        'Décrivez la trace au **07 68 07 72 19** ou envoyez-la sur WhatsApp. Un **exterminateur** certifié vous guide pour les premiers gestes, chiffre l’intervention et réserve un créneau à La Celle-Saint-Cloud.',
      ],
    },
    mairieNote: 'La **mairie** de La Celle-Saint-Cloud ne se déplace pas pour des mites dans un domicile. Adressez-vous au **syndic** ou au gardien pour les parties communes, au **propriétaire** pour un logement loué. Le service d’hygiène concerne plutôt l’insalubrité et les locaux laissés sans entretien.',
  },
}

export default fiche
