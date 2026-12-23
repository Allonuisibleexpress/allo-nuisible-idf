// Cafards à Sainte-Geneviève-des-Bois (91700) : page écrite pour la ville le 23/12/2026.
// Faits : geo.api.gouv.fr, Insee RP 2023, Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/sainte-genevieve-des-bois.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, RUTGERS_1322, HYGIENE_852 } from '@/lib/refonte-cafards-commun'

const GEO = geo('91549', 'Sainte-Geneviève-des-Bois')
const INSEE = { label: 'Insee, dossier complet, Sainte-Geneviève-des-Bois (91549) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91549' }
const WIKI_SGDB = wiki('Sainte-Geneviève-des-Bois', 'territoire, quartiers, hydrographie, transports')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Vingt ans dans la même maison, un réfrigérateur de secours au garage, une cuisine que l’on n’a jamais déplacée : quand on habite longtemps au même endroit, on ne voit plus certains recoins. À Sainte-Geneviève-des-Bois, les cafards en profitent parfois. Nous rouvrons ces recoins avec vous, lampe en main et calendrier sur la table.',
  societe: {
    titre: 'Société de désinsectisation à Sainte-Geneviève-des-Bois (91700) : les cafards d’une maison que l’on croit connaître',
    paras: [
      'Les Génovéfains sont **35 438**, sur **9,38 km²**, et ils bougent peu : **7 876 ménages**, soit 53,1 % du total, vivent dans leur logement depuis dix ans ou davantage (Insee). C’est une chance pour l’enquête. Vous savez quand la chaudière a été changée, quel placard a pris l’eau, où passe l’ancienne évacuation. Il suffit de retrouver ces souvenirs et de les mettre dans l’ordre.',
      'C’est aussi un piège. À force de passer devant, on oublie la plinthe décollée derrière le buffet ou le congélateur du sous-sol. Notre **société de désinsectisation** arrive avec un regard neuf, vous apportez la mémoire des lieux. De cette conversation naît un plan de **traitement** étalé sur plusieurs semaines, écrit, que chaque membre de la famille peut suivre.',
      'Nos techniciens viennent de **Saint-Maurice**, tous les jours de la semaine, soirées comprises, sans changer de tarif. Un autre hôte s’est installé dans la maison ? Voyez [souris à Sainte-Geneviève-des-Bois](/souris/sainte-genevieve-des-bois), [fourmis à Sainte-Geneviève-des-Bois](/fourmis/sainte-genevieve-des-bois), [nid de frelons à Sainte-Geneviève-des-Bois](/destruction-nid-frelon/sainte-genevieve-des-bois) ou [chenilles processionnaires](/chenilles-processionnaires/sainte-genevieve-des-bois).',
    ],
  },
  chiffres: [
    { valeur: '7 560', texte: 'maisons à Sainte-Geneviève-des-Bois, à côté de 8 097 appartements. Les deux habitats s’équilibrent, et cette page s’adresse donc aux deux.', source: INSEE },
    { valeur: '16,1 ans', texte: 'd’ancienneté moyenne d’emménagement, tous statuts d’occupation confondus, et 19,7 ans chez les propriétaires. Assez pour accumuler des appareils de secours et des placards jamais vidés.', source: INSEE },
    { valeur: '7 jours', texte: 'au moins sont nécessaires pour qu’un appât entraîne une baisse nette. La première semaine de notre calendrier est donc une semaine d’observation, sans produit supplémentaire.', source: UC_IPM },
    { valeur: '15 °C', texte: 'est une limite utile à connaître pour un garage : en dessous, les jeunes de la blatte germanique ne parviennent plus à l’âge adulte. Le moteur tiède d’un congélateur suffit à créer une exception.', source: RUTGERS_1322 },
  ],
  quartiers: {
    titre: 'Cafards à Sainte-Geneviève-des-Bois : le bourg, le Perray, Saint-Hubert, les pavillons, les lisières',
    intro: 'Un bourg, deux anciens hameaux, des résidences et des bois communaux composent la ville. Dans chaque secteur, une habitude de vie nous intéresse autant que les murs : où range-t-on, où cuisine-t-on, que garde-t-on « au cas où » ?',
    zones: [
      {
        nom: 'Le bourg et le donjon',
        texte: 'Le **donjon** et les écuries sont les vestiges de l’ancien château, au cœur de la ville. Dans un logement de centre-bourg, demandez-vous ce qui a changé de fonction : une remise devenue cuisine d’appoint, une chambre transformée en bureau. Là où de l’eau arrivait autrefois, il peut rester une évacuation condamnée. Nous cherchons sa trace avant de poser le premier appât.',
        photo: photoVille('sainte-genevieve-des-bois', 'donjon-dome.jpg', 'Le donjon de Sainte-Geneviève-des-Bois et son dôme d’ardoise', 'Le **donjon** : comme les vieilles pierres, une ancienne évacuation laisse des traces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Donjon_Ch%C3%A2teau_-_Sainte-Genevi%C3%A8ve-des-Bois_%28FR91%29_-_2026-08-07_-_1.jpg'),
      },
      {
        nom: 'Le Perray, autour de la gare',
        texte: 'Ancien hameau, le **Perray** a bien failli devenir une commune à part entière dans les années 1930. Le RER C y dessert la gare de la ville. Quand on rentre tard, que l’on dîne vite et que la vaisselle attend le lendemain, ce rythme-là nourrit une colonie plus sûrement que le voisinage des voies. Un évier vide au coucher et une poubelle fermée constituent déjà la moitié de la prévention.',
        photo: photoVille('sainte-genevieve-des-bois', 'gare.jpg', 'La passerelle métallique de la gare de Sainte-Geneviève-des-Bois', 'La **gare**, au Perray : ce n’est pas le train qui nourrit les blattes, c’est la vaisselle du soir.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Sainte_Genevi%C3%A8ve_Bois_-_Sainte-Genevi%C3%A8ve-des-Bois_(FR91)_-_2026-08-07_-_2.jpg'),
      },
      {
        nom: 'Saint-Hubert et les Aunettes, en collectif',
        texte: 'À **Saint-Hubert** et aux **Aunettes**, des voisins installés de longue date sont une aide précieuse : ils se connaissent. Un mot dans le hall, un échange entre paliers, et l’on sait vite si trois cuisines sont touchées au lieu d’une. Transmettez ces informations au bailleur ou au syndic en une seule fois. Le traitement d’une colonne entière, en une matinée, vaut mieux que quatre rendez-vous isolés pour quatre portes.',
        photo: photoVille('sainte-genevieve-des-bois', 'saint-hubert.jpg', 'Immeubles du quartier Saint-Hubert à Sainte-Geneviève-des-Bois', '**Saint-Hubert** : des voisins qui se parlent font gagner plusieurs semaines sur une infestation.', 'Mehdi OUICI', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:St_Hubert_SGDB8.JPG'),
      },
      {
        nom: 'Les rues pavillonnaires',
        texte: 'Des arbres taillés, des toits de tuiles, une rue droite : la **rue Émile-Kahn** montre l’un des visages de la commune. Dans un pavillon, nous ouvrons le garage avant le salon. Établi, sac de graines, vieux micro-ondes, conserves : ce mélange mérite un tri. Tout ce qui se branche est écarté du mur, tout ce qui se mange passe en boîte rigide, et ce qui ne sert plus prend enfin la direction de la déchèterie.',
        photo: photoVille('sainte-genevieve-des-bois', 'rue-emile-kahn.jpg', 'Rue rectiligne avec arbres taillés à gauche et pavillons à toits de tuiles à droite, à Sainte-Geneviève-des-Bois', 'La **rue Émile-Kahn** : chez les propriétaires de pavillon, la visite débute au garage.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Émile_Kahn_-_Sainte-Geneviève-des-Bois_(FR91)_-_2026-08-07_-_1.jpg'),
      },
      {
        nom: 'Le bois des Trous et la limite de Fleury-Mérogis',
        texte: 'À l’est, le **bois des Trous** borde la commune. Dans une maison proche des arbres, on croise des coléoptères, des perce-oreilles et d’autres insectes bruns qui n’ont rien à voir avec une cuisine infestée. Avant de vous inquiéter, regardez où se dirige l’animal : un égaré cherche la sortie, une blatte de cuisine cherche l’ombre d’un meuble. La photo tranche, et nous ne traitons pas une forêt.',
        photo: photoVille('sainte-genevieve-des-bois', 'bois-des-trous.jpg', 'Le sous-bois creusé du bois des Trous à Sainte-Geneviève-des-Bois', 'Le **bois des Trous** : un insecte de sous-bois égaré dans l’entrée n’est pas forcément un cafard.', 'Tangopaso', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Bois_des_Trous_(Essonne)_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Cafard, scarabée ou perce-oreille : vérifier avant de traiter à Sainte-Geneviève-des-Bois',
    intro: 'Dans une ville bordée de bois, l’erreur d’identification est la première dépense à éviter. Voici les quatre formes de blattes à connaître, avec le détail qui les distingue d’un insecte de jardin.',
    items: [
      {
        nom: 'L’adulte brun clair : la germanique',
        texte: 'Un corps plat de **13 à 16 mm**, de longues antennes et surtout **deux bandes sombres** dans le sens de la longueur, derrière la tête. Un scarabée, lui, possède une carapace bombée et dure. La blatte germanique vit exclusivement dans les bâtiments. Si vous en voyez une dans la cuisine, la terrasse n’y est pour rien ; le lave-vaisselle, peut-être davantage.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : corps plat, deux bandes, jamais de carapace bombée.' },
      },
      {
        nom: 'L’adulte sombre : l’orientale',
        texte: 'De **18 à 29 mm**, presque noire et brillante, elle peut se confondre avec un gros scarabée. La différence tient à la silhouette aplatie et aux longues antennes. Lente et incapable de voler, elle affectionne caves, canalisations et égouts. Dans un sous-sol génovéfain, regardez autour de la bonde, derrière les bidons et sous les planches posées au sol.',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale** : prise pour un scarabée, elle garde pourtant une silhouette plate.' },
      },
      {
        nom: 'La capsule : ni graine, ni crotte',
        texte: 'Cette gélule brune, rainurée, mesure près de **6 mm** chez la germanique et contient d’ordinaire une trentaine d’œufs. Dans un placard à provisions, on la prend pour une graine ou une légumineuse. Triez sur une assiette blanche. Une capsule intacte dans un paquet oublié depuis longtemps signifie que tout le rayon doit être vidé, pas seulement le paquet.',
        photo: { ...PH_OOTHEQUE, legende: 'L’**oothèque** : tombée dans une réserve de provisions, elle ressemble à une graine.' },
      },
      {
        nom: 'La jeune blatte : la fourmi qui n’en est pas une',
        texte: 'Elle fait **3 mm** environ, elle est foncée, elle n’a pas d’ailes. Une fourmi a la taille pincée et suit une file ; la jeune blatte est ovale et part dans n’importe quelle direction. En trouver une au printemps près de la porte-fenêtre ne prouve rien. En trouver cinq sous le grille-pain, à n’importe quelle saison, demande un appel.',
        photo: { ...PH_JEUNES, legende: 'De **jeunes blattes** : ovales et désordonnées, là où des fourmis marcheraient en file.' },
      },
    ],
  },
  local: {
    titre: 'Quatre habitudes de maison qui logent les cafards sans qu’on le sache à Sainte-Geneviève-des-Bois',
    paras: [
      '**Le réfrigérateur de secours.** Il sert aux boissons, aux fêtes, aux surplus du marché. On l’ouvre, on ne le déplace jamais. Son moteur chauffe, son bac recueille l’eau, la poussière s’y dépose. Dans un garage froid, il crée un îlot confortable. Écartez-le du mur une fois par an, videz le bac et passez l’aspirateur sur la grille. S’il ne sert plus, débranchez-le et laissez sa porte ouverte.',
      '**La cuisine de toujours.** Sainte-Geneviève-des-Bois compte **5 165 résidences principales** achevées entre 1946 et 1970 et **4 096** entre 1971 et 1990 (Insee). Nous ne savons pas lesquelles gardent leurs meubles d’origine ; nous posons donc la question. Un caisson fixé depuis des décennies possède un dos que personne n’a revu. Un petit trou de visite, percé avec votre accord puis rebouché, permet de l’inspecter sans tout arracher. Il guide aussi la pose de l’appât, au plus près de l’abri.',
      '**La réserve généreuse.** Une grande maison invite à stocker : **4 673 résidences principales** ont ici cinq pièces ou plus. Farine en promotion, croquettes par quinze kilos, bocaux de l’été dernier. Rien d’anormal, à condition que le plus ancien passe devant et que chaque sac soit transvasé. Un placard où l’on voit le mur du fond se contrôle en dix secondes ; un placard plein à craquer ne se contrôle pas.',
      '**La vue qui baisse, les gestes qui coûtent.** La commune compte **2 018 habitants** de 80 ans ou plus. Un parent âgé peut ne pas remarquer des insectes minuscules, ou ne pas oser en parler. Lors d’une visite de famille, regardez sous l’évier sans faire de reproche. Nous adaptons ensuite le rendez-vous : un proche présent, peu de meubles à bouger, des consignes en gros caractères et un appât hors de portée.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Sainte-Geneviève-des-Bois (91700) : le calendrier, étape après étape',
    etapes: [
      { t: 'Avant la visite : la mémoire', x: 'Racontez-nous le logement : travaux, fuites, appareils anciens, première observation. Une photo complète le récit. Pour un **T1 ou un T2**, comptez **à partir de 120 € TTC** ; pavillons et grands appartements reçoivent un devis gratuit ([tarifs cafards](/tarifs/cafards)).' },
      { t: 'Le premier jour : l’appât et les témoins', x: 'Le technicien inspecte, puis dépose le **gel** dans les refuges. Des pièges datés servent de témoins. Si la colonie l’exige, il ajoute la **vapeur sèche** ou une pulvérisation ciblée, réalisée par un titulaire du **Certibiocide**.' },
      { t: 'Les semaines suivantes : la patience', x: 'Vous vivez normalement, sans laver les points de gel ni vaporiser autre chose. Un relevé rapide des pièges, toujours le même jour, montre la tendance. Des jeunes peuvent encore éclore ; l’appât est là pour eux aussi.' },
      { t: 'Le contrôle : la décision', x: 'À la date inscrite au devis, on compare les captures avec celles du départ. L’appât est complété ou retiré, les trous sont colmatés, l’**attestation** est remise. La **garantie d’un an** prolonge ce calendrier.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Sainte-Geneviève-des-Bois (91700) : cinq scènes types de la vie à la maison',
    cas: [
      { t: 'Scène type : le congélateur du garage', x: 'Imaginons un père de famille qui déplace enfin l’appareil pour le remplacer. Une quinzaine de blattes s’éparpillent. Le nouveau congélateur attendrait dehors, l’ancien serait emballé avant d’être emporté, et le mur traité. La cuisine recevrait seulement des pièges de contrôle, puisqu’elle ne montre aucune trace.' },
      { t: 'Scène type : chez une mère de quatre-vingt-quatre ans', x: 'Sa fille découvre des taches brunes dans le tiroir à couverts. Nous fixerions le rendez-vous quand elle peut être là. Un appât discret, un seul meuble déplacé, deux pages de consignes sur le réfrigérateur. L’aide à domicile saurait quelles surfaces nettoyer et lesquelles laisser tranquilles.' },
      { t: 'Scène type : trois paliers à Saint-Hubert', x: 'Au pied de l’immeuble, trois voisines s’aperçoivent qu’elles ont acheté le même aérosol. Aucune n’a obtenu de résultat. Une lettre commune part chez le bailleur, avec trois photos. Le traitement serait mené dans les trois cuisines et devant la trappe technique, le même jour.' },
      { t: 'Scène type : la fausse alerte du bois', x: 'Un enfant montre fièrement une boîte d’allumettes et son occupant brun. La carapace est bombée, les antennes sont courtes. Nous répondrions à distance : ce n’est pas une blatte. L’insecte retournerait sous les arbres, et la famille n’aurait rien à payer.' },
      { t: 'Scène type : un commerce de la Croix-Blanche', x: 'Un responsable de magasin trouve une blatte dans la salle de pause. Le micro-ondes et le distributeur de boissons partagent la même prise murale. Nous contrôlerions ces deux appareils, la réserve et le local ménage avant l’ouverture, puis laisserions une fiche de suivi à l’équipe.' },
    ],
  },
  quiPaie: {
    titre: 'Propriétaire de pavillon, locataire, enfant qui aide un parent : qui paie contre les cafards ?',
    paras: [
      '**Vous êtes chez vous.** C’est le cas de **8 783 ménages** génovéfains, soit 59,2 % (Insee). Le traitement de la maison est alors à votre charge, dépendances comprises. Si un proche règle la dépense pour un parent, demandez que le devis soit établi à l’adresse traitée, avec les coordonnées de la personne qui l’accepte : le suivi et l’attestation n’en seront que plus simples.',
      '**Vous êtes locataire.** La loi du 6 juillet 1989, à l’article 6, fait obligation au bailleur de délivrer un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Une longue occupation ne retire pas ce principe, même si elle peut compliquer la discussion sur l’origine. Envoyez un écrit daté, des photos, et la liste des entretiens que vous avez faits. Restez factuel.',
      '**Vous vivez en résidence.** Caves, gaines et locaux communs dépendent du **syndic** ou du bailleur. Leur désinsectisation compte parmi les **charges récupérables**, comme l’indique service-public.fr. Si un désaccord persiste, l’**ADIL** de votre département vous informe et un **conciliateur de justice** aide à chercher un accord, sans imposer de solution. Gardez vos relevés de pièges avec les courriers.',
    ],
  },
  faq: [
    { q: 'Nous habitons la même maison depuis vingt ans : pourquoi des cafards maintenant ?', a: 'Parce qu’il suffit d’une seule introduction : un appareil prêté, un sac de provisions, un carton rapporté d’un autre logement. L’ancienneté ne protège pas, elle retarde parfois la découverte. Cherchez ce qui est entré dans la maison ces derniers mois, puis regardez derrière ce qui n’a pas bougé depuis des années. Les deux réponses se trouvent parfois au même endroit.' },
    { q: 'Combien prévoir pour un pavillon de Sainte-Geneviève-des-Bois ?', a: 'Un devis gratuit, établi selon les pièces touchées et non selon le nombre de chambres. Notre tarif de départ, **120 € TTC**, concerne un T1 ou un T2. Pour une maison, envoyez une photo de la cuisine, du garage et de l’insecte. Le détail des critères figure sur [la page des tarifs](/tarifs/cafards).' },
    { q: 'Le réfrigérateur du garage peut-il contaminer la cuisine ?', a: 'Oui, si une colonie y vit et que des objets circulent entre les deux pièces. Une bouteille, un sac ou un torchon peut transporter un insecte. Posez un piège au pied de chaque appareil. Tant que le garage est actif, transférez les aliments dans une caisse propre que vous inspectez avant d’entrer.' },
    { q: 'Les bois des Trous ou de Séquigny amènent-ils des blattes chez les riverains ?', a: 'Pas la blatte germanique, qui ne vit que dans les bâtiments. Des insectes de sous-bois peuvent entrer par une fenêtre et ressembler à une petite blatte. Prenez une photo de dessus et une de profil. Si l’animal vit réellement dehors, un traitement de la cuisine serait inutile.' },
    { q: 'Ma mère vit seule et ne voit pas bien : comment préparer l’intervention ?', a: 'Soyez présent ou confiez les clés à une personne de confiance. Videz un seul meuble à la fois, gardez les passages libres et signalez une canne, un déambulateur ou un appareil médical. Nous écrivons les consignes en grand et nous expliquons à votre mère ce que nous plaçons, sans la presser.' },
    { q: 'L’aide à domicile peut-elle continuer le ménage après le traitement ?', a: 'Oui, sauf sur les points de gel et les zones pulvérisées. Laissez-lui une note avec trois mentions : ce qui se nettoie, ce qui ne se touche pas, jusqu’à quelle date. Un coup d’éponge bien intentionné au fond d’un placard peut retirer l’appât et faire perdre deux semaines.' },
    { q: 'Faut-il jeter une vieille cuisine infestée ?', a: 'Non, pas d’emblée. Des meubles anciens se traitent si l’on accède à leur dos et à leurs charnières. Le remplacement se justifie quand le panneau est gonflé par l’eau ou inaccessible. Dans ce cas, traitez avant la dépose, sinon les insectes partiront vers la pièce voisine avec les planches.' },
    { q: 'Nous stockons des provisions au sous-sol : que garder, que jeter ?', a: 'Gardez les conserves et les bocaux fermés, après un coup de chiffon. Jetez les paquets percés, souillés ou contenant des débris. Farine, riz et croquettes passent en récipients rigides. Rangez le tout à dix centimètres du mur et du sol, pour que la lampe puisse circuler autour.' },
    { q: 'Un immeuble des Aunettes ou de Saint-Hubert peut-il être traité appartement par appartement ?', a: 'Oui si les pièges montrent un foyer isolé. Quand plusieurs cuisines d’une même colonne sont actives, il vaut mieux les traiter ensemble. Le bailleur ou le syndic fixe la date, chacun ouvre sa porte, et le relevé des captures permet de vérifier que rien n’a changé d’étage.' },
    { q: 'La proximité de la gare du Perray explique-t-elle mes cafards ?', a: 'Rien ne nous permet de l’avancer. Une blatte de cuisine a besoin d’un meuble tiède et de nourriture, pas d’un quai. Regardez plutôt les objets récemment entrés, la gaine si vous êtes en immeuble, le lave-vaisselle dans tous les cas. Les transports servent trop facilement d’explication, et pendant que l’on accuse la gare, la colonie grandit derrière un appareil.' },
    { q: 'L’hiver règle-t-il le problème dans un garage non chauffé ?', a: 'Pas à coup sûr. Sous 15 °C, les jeunes blattes germaniques ne terminent plus leur développement, selon l’université Rutgers. Mais un moteur de congélateur ou une chaudière entretient un coin tiède. Profitez du froid pour trier et colmater, sans considérer la saison comme un traitement.' },
    { q: 'À quoi ressemble la première semaine après votre passage ?', a: 'À une semaine ordinaire, avec quelques insectes encore visibles. L’appât agit progressivement et la baisse nette demande sept jours au minimum. Ne changez rien à la recette : pas de second produit, pas de grand lavage des charnières. Notez simplement ce que vous voyez, l’heure et la pièce.' },
    { q: 'Et si j’en vois encore au bout d’un mois ?', a: 'Appelez-nous avec le relevé des pièges. De jeunes insectes peuvent provenir d’étuis éclos après la pose. Des adultes en nombre stable signalent un refuge oublié ou un appât épuisé. Le contrôle prévu au devis sert à cela, et la garantie d’un an prend ensuite le relais.' },
    { q: 'Les cafards sont-ils mauvais pour mes petits-enfants asthmatiques ?', a: 'Oui, leurs allergènes peuvent aggraver un asthme. Évitez de faire dormir un enfant sensible dans une pièce infestée et demandez conseil à son médecin. Après le traitement, un nettoyage humide des étagères et des plinthes retire mues et déjections, qui ne disparaissent pas avec les insectes.' },
    { q: 'Quel aérosol me conseillez-vous en attendant ?', a: 'Aucun. Il éloignerait les blattes de l’appât que nous allons poser. Employez des pièges collants, une éponge et des boîtes fermées. Ce trio paraît modeste, mais il réduit la nourriture disponible, nous renseigne et prépare le traitement. Si vous avez déjà vaporisé, dites-nous où et quand : ce n’est pas un drame, c’est une information.' },
    { q: 'Peut-on recevoir la famille le dimanche suivant un traitement ?', a: 'Oui après une pose de gel, à condition de laisser intacts les points déposés. Après une pulvérisation, respectez d’abord la durée d’évacuation et d’aération indiquée. Servez le repas dans une autre pièce si la cuisine est encore encombrée, et rangez les restes avant de prendre le café.' },
    { q: 'Avons-nous droit à une intervention en urgence sans contrat ?', a: 'Oui. Un particulier nous appelle au moment où il en a besoin, sans abonnement. Une **urgence** se justifie par exemple avec une personne fragile au domicile, des blattes en plein jour ou un établissement qui sert des repas. Nous annonçons un créneau réel, week-end compris.' },
    { q: 'Une boutique de la Croix-Blanche a-t-elle les mêmes obligations qu’un restaurant ?', a: 'Non. Le règlement européen 852/2004 s’adresse aux exploitants du secteur alimentaire et leur demande des procédures contre les nuisibles. Une boutique sans denrées n’a pas ce dossier à tenir au même titre, mais une salle de pause se contrôle avec les mêmes pièges.' },
    { q: 'Quelles villes proches de Sainte-Geneviève-des-Bois desservez-vous ?', a: 'Saint-Michel-sur-Orge, Longpont-sur-Orge, Villiers-sur-Orge, Villemoisson-sur-Orge, Morsang-sur-Orge, Fleury-Mérogis et Le Plessis-Pâté, toutes limitrophes : partez de [cafards dans l’Essonne](/cafards/essonne). Un peu plus loin dans le département, des pages existent pour [Savigny-sur-Orge](/cafards/savigny-sur-orge), [Viry-Châtillon](/cafards/viry-chatillon) et [Ris-Orangis](/cafards/ris-orangis).' },
    { q: 'Comment comparer deux entreprises pour une maison familiale ?', a: 'Regardez le contenu plutôt que la dernière ligne. Combien de contrôles, quelles pièces, quelle garantie, quel certificat ? Une offre sérieuse prévoit du temps après la pose. Demandez aussi qui viendra et si la personne détient le Certibiocide. Notre réponse est gratuite au **07 68 07 72 19**.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_SGDB,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    RUTGERS_1322,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Cafards à Sainte-Geneviève-des-Bois (91700) : la page à coller dans le carnet de la maison',
      points: [
        '**Au garage** : écarter du mur tout appareil branché, puis poser un piège.',
        '**Au jardin** : photographier avant d’accuser, un scarabée n’est pas une blatte.',
        '**Dans la réserve** : des boîtes rigides, le plus ancien devant.',
        '**Sur le devis** : 120 € TTC au départ pour un T1 ou un T2, devis gratuit et écrit pour un pavillon ([tarifs](/tarifs/cafards)).',
        '**Au calendrier** : une semaine d’observation, puis un relevé à jour fixe.',
        '**Chez un parent âgé** : un proche présent et des consignes lisibles.',
        '**Au classeur** : l’attestation et la garantie d’un an.',
      ],
    },
    barometre: 'L’Insee renseigne sur la durée d’occupation, l’âge et la taille des logements génovéfains. Ces données expliquent comment nous préparons nos visites ; elles ne disent pas qui a des cafards. Le comportement des insectes est décrit d’après l’université de Californie, l’université Rutgers et deux articles encyclopédiques.',
    interventionNote: 'Les images qui suivent viennent de nos chantiers d’Île-de-France. Elles donnent une idée de ce que cache un appareil resté longtemps à la même place. Pour comprendre notre façon de travailler, lisez la page [traiter les cafards et les blattes](/services/cafards-blattes).',
    methodes: {
      titre: 'Quel produit, à quel moment ? Le traitement anti-cafards dans la durée à Sainte-Geneviève-des-Bois',
      intro: 'Une même méthode peut être excellente le premier jour et inutile le vingtième. Nous les présentons donc dans l’ordre où elles interviennent.',
      items: [
        { t: 'Au début : les pièges', x: 'Ils ne tuent pas une colonie, ils la localisent. Laissés trois ou quatre nuits avant la visite, ils épargnent des recherches. Ensuite, ils serviront à mesurer la baisse.' },
        { t: 'Le jour venu : le gel appât', x: 'Quelques gouttes au plus près des abris. L’université de Californie observe de meilleurs résultats avec les appâts qu’avec les pulvérisations. Le vrai travail est de choisir l’emplacement, pas d’augmenter la dose. Un traitement réussi tient dans quelques points bien placés.' },
        { t: 'En complément : la vapeur sèche', x: 'Très utile sur un piètement métallique, un joint de carrelage ou les rainures d’un vieux buffet solide. Nous nous en abstenons sur les placages fragiles auxquels vous tenez.' },
        { t: 'En renfort : l’insecticide pulvérisé', x: 'Pour un garage ou un dos de cloison très occupé, un technicien **Certibiocide** traite les fentes. Outils, jouets et nourriture sont sortis avant, puis la pièce est aérée.' },
        { t: 'À la fin : le colmatage', x: 'On referme quand les pièges restent vides. Tour de tuyau, plinthe, ancienne évacuation : ces petites réparations concluent le traitement et facilitent les contrôles des années suivantes.' },
      ],
    },
    pourquoi: {
      titre: 'Une société de désinsectisation qui prend le temps, pour les maisons et résidences génovéfaines',
      items: [
        { t: 'Nous écoutons d’abord', x: 'Une fuite ancienne, un carrelage refait, un voisin parti : ce que vous racontez oriente la lampe.' },
        { t: 'Nous respectons vos affaires', x: 'Un buffet de famille ne se perce pas. Nous cherchons un autre accès ou nous vous demandons votre accord.' },
        { t: 'Nous écrivons les dates', x: 'Pose, relevé, contrôle : le calendrier tient sur une page et se fixe sur la porte du réfrigérateur.' },
        { t: 'Nous parlons aux aidants', x: 'Enfants, aide à domicile, gardien : chacun sait ce qu’il doit faire, et surtout ce qu’il doit laisser en place.' },
        { t: 'Nous détenons le certificat requis', x: 'Le **Certibiocide** conditionne l’emploi des insecticides professionnels. Nos techniciens le détiennent.' },
        { t: 'Nous revenons si nécessaire', x: 'Le contrôle suit le devis, et la garantie d’un an couvre la reprise de la colonie traitée.' },
      ],
    },
    attente: {
      titre: 'Les jours qui précèdent la visite à Sainte-Geneviève-des-Bois : rouvrir la maison, sans la retourner',
      faire: [
        'Lister les **appareils branchés** hors de la cuisine.',
        'Chercher les **factures de plomberie** ou l’année des travaux.',
        'Poser un piège au **garage**, un autre à la cuisine.',
        'Prévenir la personne qui fait le **ménage**.',
        'Garder à portée de main les **médicaments** et les objets du quotidien.',
      ],
      eviter: [
        'Vider **tout le garage** dans la cuisine.',
        'Faire porter des **meubles lourds** à une personne âgée.',
        'Donner un **appareil suspect** à un voisin.',
        'Jeter les **pièges remplis** avant de les photographier.',
        'Commencer deux **traitements** à la fois.',
      ],
      note: 'Vous avez trouvé une petite gélule brune dans la réserve ? Comparez-la avec nos photos d’[œufs et d’oothèques de cafards](/blog/oeufs-de-cafards-ootheques-reconnaitre).',
    },
    tarifsIntro: 'Dans une maison de cinq pièces, il arrive que deux seulement aient besoin d’un produit. Dans un trois-pièces relié à une gaine active, il faut au contraire voir plus large. Le devis gratuit sépare les zones à traiter des zones à surveiller, afin que vous sachiez à quoi correspond chaque ligne.',
    garantie: {
      titre: 'Garantie cafards à Sainte-Geneviève-des-Bois : douze mois inscrits dans le carnet de la maison',
      paras: [
        'Notez la date de fin de garantie à côté de celle de l’entretien de la chaudière : vous saurez toujours où vous en êtes. Pendant cette année, un retour de la colonie traitée déclenche un contrôle puis, au besoin, une reprise du **traitement**. Une photo et le nom de la pièce nous suffisent pour préparer la visite.',
        'L’attestation reste utile plus tard, lors d’une vente, d’une location ou d’un changement de cuisine. Elle indique les endroits où des insectes ont été trouvés et ceux qui étaient sains. Un artisan averti saura qu’il doit refermer derrière le meuble au lieu de laisser un vide.',
      ],
    },
    pros: {
      titre: 'De la Croix-Blanche au centre-ville : commerces, bureaux et Ehpad face aux cafards',
      intro: 'Sainte-Geneviève-des-Bois possède au sud une vaste zone d’activités, la Croix-Blanche, et des commerces de centre-ville. Dans ces lieux aussi, les habitudes comptent : qui vide le bac, qui ferme la réserve, qui regarde les pièges ?',
      items: [
        { t: 'Restaurants et métiers de bouche', x: 'Nous fixons un relevé à jour fixe et tenons un registre, en lien avec les procédures prévues par le règlement (CE) 852/2004. Exemple de méthode : [plan nuisibles d’un restaurant](/blog/restaurant-plan-lutte-nuisibles).' },
        { t: 'Magasins et réserves', x: 'Le risque vient surtout de la salle de pause et des emballages. Un piège derrière chaque appareil, une palette éloignée du mur, un responsable nommé.' },
        { t: 'Bureaux', x: 'Une passation écrite évite que la surveillance disparaisse avec la personne qui s’en occupait. Notre fiche tient en une page : emplacement des pièges, jour du relevé, numéro à appeler en cas de capture.' },
        { t: 'Ehpad, foyers et résidences', x: 'Nous préparons la liste des chambres avec la direction. L’appât est choisi en priorité près des résidents, et les objets personnels sont déplacés avec leur accord.' },
      ],
    },
    prevention: {
      titre: 'Une année sans cafards à Sainte-Geneviève-des-Bois : le programme par saison',
      items: [
        { t: 'En hiver', x: 'Tri du garage. On débranche ce qui ne sert plus, on nettoie sous ce qui reste, on bouche les trous repérés à l’automne.' },
        { t: 'Au printemps', x: 'Grand ménage des placards du haut et du fond. Les pots d’épices sans âge s’en vont, les étagères se lavent à l’eau savonneuse.' },
        { t: 'En été', x: 'Avant de partir, réfrigérateur trié, évier sec, poubelle sortie. Un voisin peut jeter un regard aux pièges en arrosant les plantes.' },
        { t: 'À l’automne', x: 'Contrôle des bas de porte et des évacuations. Des insectes du jardin peuvent entrer à cette période : photographiez avant de vous alarmer.' },
        { t: 'À chaque passage de témoin', x: 'Garde d’enfants, aide à domicile, location de l’étage : expliquez où sont les pièges et à qui signaler une capture.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Sainte-Geneviève-des-Bois (91700) : une personne fragile, un repas de famille, un commerce',
      paras: [
        'Parfois, le calendrier n’attend pas. Un retour d’hospitalisation prévu demain, un nouveau-né, une cuisine professionnelle à l’arrêt : ces **urgences** changent l’ordre des opérations. Nous sécurisons d’abord la pièce où l’on dort et celle où l’on prépare les repas, puis nous revenons au reste de la maison.',
        'Téléphonez au **07 68 07 72 19** ou écrivez sur WhatsApp, à toute heure de la journée et en soirée. L’**exterminateur** vous demandera qui vit au domicile, quels produits ont servi et s’il peut accéder au garage. Si vous appelez pour un parent, donnez aussi le numéro de la personne qui ouvrira.',
      ],
    },
    mairieNote: 'La mairie de Sainte-Geneviève-des-Bois ne traite pas les cafards d’un pavillon ou d’un appartement. Le propriétaire occupant fait appel à une entreprise, le locataire écrit à son **bailleur**, le résident d’une copropriété saisit le **syndic**. Pour une personne âgée isolée en difficulté dans son logement, les services sociaux de la commune peuvent vous orienter.',
  },
}

export default fiche
