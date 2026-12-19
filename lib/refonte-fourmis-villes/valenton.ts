// Fourmis à Valenton (94460) : refonte de la page fourmis par ville (19/12/2026), modèle validé de Créteil, texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (94074), dossier Insee complet (94074, logements 2023) et extrait Wikipédia du dossier
// maquettes/outils/derat-blocs/dossiers/valenton.txt (espaces verts, Plage bleue, A86 et RN 6, triage, Câble 1, huit quartiers,
// histoire rurale, quartiers de 1936, bombardements de 1944, ZAC, zones d’activités, usine Seine-Amont, château de la Tourelle).
// Voisines : rubrique « Communes limitrophes » vide. Retenues car confirmées par un dossier : Créteil (« Valenton au sud »),
// Choisy-le-Roi (« Valenton et Villeneuve-Saint-Georges au sud-est »), Villeneuve-Saint-Georges (Tourelles « limitrophe avec
// Villeneuve-Saint-Georges », Champ-Saint-Julien « jouxtant le Quartier Nord »). Limeil-Brévannes et Bonneuil-sur-Marne non confirmées.
// Photos : quatre jamais utilisées sur les pages cafards, souris et puces de la ville (chapelle Sainte-Thérèse, château de la Tourelle,
// parc de la Libération, avenue de la Plage-Bleue) ; une reprise faute d’autre photo du secteur ferroviaire (rue de la Saussaie-Ban,
// déjà sur la page puces). Le château de la Tourelle et le petit pavillon de la Tourelle sont deux fichiers Commons distincts.
// Écartés par prudence : chiffres absents de l’extrait (surface d’espaces verts, logements du Val Pompadour, population), bilan
// humain des bombardements, taux de chômage, noms des établissements de santé, de l’exploitant, des personnalités, de l’école
// et de l’urbaniste du cimetière, distinctions du parc (média nommé), projets de ligne 18 et arrêt La Végétale, climat.
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import type { Source } from '@/lib/refonte-deratisation'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94074', 'Valenton')
const WIKI_VAL = wiki('Valenton', 'espaces verts publics, desserte routière, triage, téléphérique Câble 1, huit quartiers, passé viticole et maraîcher, quartiers pavillonnaires de 1936, bombardements de 1944, zones d’activités, parc départemental de la Plage bleue, château de la Tourelle')
const INSEE_VAL: Source = { label: 'Insee, dossier complet de Valenton (94074) : types de logements, époque d’achèvement, locataires et HLM, chauffage des résidences principales en 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94074' }

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Valenton se partage entre un coteau de pavillons, une plaine où d’anciens bassins de sablon sont devenus un parc, un triage ferroviaire et des quartiers d’immeubles. La fourmi qui traverse la cuisine d’un pavillon n’a presque rien de commun avec celle qui file dans les gaines d’un immeuble chauffé. Avant tout produit, nous cherchons donc qui elle est et d’où elle part.',
  societe: {
    titre: 'Fourmis à Valenton (94460) : notre société de désinsectisation, du Coteau à la Plage bleue',
    paras: [
      'Les chiffres de geo.api.gouv.fr donnent **14 406 Valentonnais** sur **5,31 km²**, d’où une densité de **2 711 au km²**. Placée au sud-est de la capitale, Valenton met en avant, d’après Wikipédia, ses espaces verts ouverts au public, avec le parc départemental de la **Plage bleue**, où se tiennent chaque année le Festival de l’Oh et un tournoi international de beach-volley. L’**A86** et la **RN 6**, au carrefour Pompadour, la desservent, et un triage ferroviaire subsiste sur son territoire.',
      'Le logement penche nettement vers le collectif : d’après l’Insee, **75,4 %** des logements étaient des appartements en 2023, et **51,5 %** des résidences principales étaient des HLM louées vides. Un immeuble chauffé peut héberger une fourmi qui ne met jamais une patte dehors, tandis qu’un pavillon avec jardin reçoit plutôt la visite des colonies du sol. Voilà pourquoi notre **société de désinsectisation** regarde l’insecte de près avant de sortir le moindre tube.',
      'Nous intervenons depuis **Saint-Maurice**, chaque jour, soirées incluses. À Valenton, nous nous occupons aussi des [cafards](/cafards/valenton), des [punaises de lit](/punaises-de-lit/valenton), des [acariens](/acariens/valenton) et des [nids de guêpes](/destruction-nid-guepes/valenton) ; pour les rongeurs, consultez notre page [dératisation à Valenton](/deratisation/valenton).',
    ],
  },
  chiffres: [
    { valeur: '75,4 %', texte: 'd’appartements dans le parc de logements valentonnais en 2023, pour 19,5 % de maisons, selon l’Insee. Une espèce d’intérieur installée dans une cage d’escalier circule de palier en palier par les conduits : soigner un seul foyer ne fait que repousser la colonie chez le voisin.', source: INSEE_VAL },
    { valeur: '40 hectares', texte: 'pour le parc départemental de la Plage bleue, créé après une convention signée en 1987, d’après Wikipédia. Pelouses, talus et plans d’eau forment un vaste terrain de fourmis de plein air, qui n’appelle aucun traitement.', source: WIKI_VAL },
    { valeur: '1,5 à 2,5 mm', texte: 'suffisent à la pharaon, ouvrière blond pâle qui hiverne et estive à l’abri du chauffage collectif (Wikipédia). Sa file, à peine visible, se remarque d’abord le long d’une plinthe ou d’un joint de faïence.', source: WIKI_PHARAON },
    { valeur: '3 à 5 mm', texte: 'chez Lasius niger, espèce des plates-bandes dont la pondeuse traverse une vingtaine d’années (Wikipédia). Les ouvrières que vous voyez sur le carrelage ne sont qu’une avant-garde : la colonie reste à l’abri, sous une dalle ou un massif.', source: WIKI_LASIUS },
  ],
  quartiers: {
    titre: 'Fourmis à Valenton : cinq photos, de la chapelle Sainte-Thérèse aux voies ferrées',
    intro: 'L’encyclopédie découpe la ville en huit secteurs : Fonx, Centre-Ville avec le grand marché, Lutèce au contact de la Plage bleue, Coteau perché sur le plateau, Polognes plus à l’est, Tourelles accrochées au versant, Champ-Saint-Julien et ses enseignes, enfin Val Pompadour. Les Vignes et le Val Pompadour sont nés en 1936 comme quartiers d’habitat individuel. Voici cinq lieux, regardés avec les yeux d’une fourmi.',
    zones: [
      {
        nom: 'La chapelle Sainte-Thérèse et son clocheton',
        texte: 'Murs roses, baies cintrées soulignées de rouge, petit clocheton : la **chapelle Sainte-Thérèse** se dresse au bord d’une bande d’herbe haute. Le long de ses murs, l’enduit rejoint directement la terre, configuration où une colonie de fourmi noire peut nicher au pied de la maçonnerie et explorer chaque fissure. Pour un lieu de culte comme pour une maison voisine, la démarche reste la même : on suit la file, on appâte, puis on referme. Herbes et massifs gagnent à être tenus à un pas du mur.',
        photo: photoVille('valenton', 'chapelle-sainte-therese.jpg', 'Chapelle Sainte-Thérèse aux murs roses et baies cintrées, avec son clocheton, à Valenton', 'La **chapelle Sainte-Thérèse** : herbe haute contre l’enduit, une route toute tracée pour une fourmi noire en quête de fissures.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chapelle_Sainte_Th%C3%A9r%C3%A8se_-_Valenton_(FR94)_-_2022-05-11_-_3.jpg'),
      },
      {
        nom: 'Le château de la Tourelle, entre conifères et branches nues',
        texte: 'Cité parmi les monuments de la commune par Wikipédia, le **château de la Tourelle** apparaît ici en hiver, sa tourelle pointue dépassant des conifères et des branches dénudées. Toitures, charpentes et menuiseries de bois : dans une demeure ancienne, le point faible face aux fourmis s’appelle humidité. Une gouttière qui déborde, un appui de fenêtre qui retient l’eau, et la charpentière peut s’installer dans le bois ramolli. Une pincée de copeaux sous une huisserie : voilà le signal que décrivent les entomologistes du Kentucky.',
        photo: photoVille('valenton', 'chateau-tourelle.jpg', 'Tourelle pointue et façade du château de la Tourelle derrière des arbres d’hiver, à Valenton', 'Le **château de la Tourelle** : de vieilles charpentes qui, tenues au sec, n’offrent aucun logis à Camponotus.', 'Artvill', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_la_Tourelle,_Valenton,_d%C3%A9cembre_2024_1.jpg'),
      },
      {
        nom: 'Libération : grands arbres et pelouses tondues',
        texte: 'Grands arbres, pelouses tondues, allées sablées : le **parc de la Libération** fait partie des espaces verts publics de la ville. Les fourmis y jouent leur partition : l’université du Kentucky rappelle qu’elles brassent la terre et transforment les débris végétaux, et qu’elles ne méritent un traitement que si elles pénètrent dans un bâtiment ou causent des dégâts. Si votre logement donne sur un tel espace, gardez simplement le rez-de-chaussée bien jointé et les plantations à distance de la façade.',
        photo: photoVille('valenton', 'parc-liberation.jpg', 'Allées sablées sous de grands arbres et pelouses du parc de la Libération, à Valenton', 'Le **parc de la Libération** : pelouses et allées où les fourmis restent dans leur rôle de jardinières.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Lib%C3%A9ration_-_Valenton_(FR94)_-_2022-05-11_-_1.jpg'),
      },
      {
        nom: 'Vélos et feuillages sur l’avenue de la Plage-Bleue',
        texte: 'Une piste cyclable file sous un alignement d’arbres, entre feuilles mortes et pelouse, le long de l’**avenue de la Plage-Bleue**. Le parc qui lui donne son nom occupe, selon Wikipédia, une plaine alluviale jadis maraîchère, que l’extraction industrielle du sablon a transformée en mosaïque de petits bassins alimentés par la nappe. Un plan d’eau, adopté par les baigneurs au milieu des années 1960, est fermé en 1979 ; le parc naît ensuite d’une convention de 1987. Pelouses et talus y forment un habitat de plein air sans enjeu ; c’est en lisière des immeubles que la vigilance s’impose.',
        photo: photoVille('valenton', 'piste-avenue-plage-bleue.jpg', 'Piste cyclable sous un alignement d’arbres et pelouse le long de l’avenue de la Plage-Bleue à Valenton', 'L’**avenue de la Plage-Bleue** : feuilles mortes et pelouses, un monde de fourmis du sol qui ne réclame aucun traitement.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Voie_Cyclable_Avenue_Plage_Bleue_-_Valenton_(FR94)_-_2025-10-08_-_1.jpg'),
      },
      {
        nom: 'Saussaie-Ban, une rue bordée par le rail',
        texte: 'Une haie taillée borde ici une voie ferrée, une bande de graminées occupe l’autre rive de la chaussée : la **rue de la Saussaie-Ban** rappelle que le rail structure Valenton. La gare de voyageurs de la Grande Ceinture a disparu, mais un triage subsiste ; côté nord, l’article évoque une plateforme où conteneurs et camions changent de mode, et une station d’épuration dite Seine-Amont, mise en route en 1987 ; on dénombre en tout 11 zones d’activités. Entrepôts, ateliers et bureaux ont leurs propres besoins : un réfectoire ou un vestiaire chauffé attire les ouvrières, quelle que soit l’espèce.',
        photo: photoVille('valenton', 'rue-saussaie-ban.jpg', 'Rue de la Saussaie-Ban à Valenton entre une haie taillée le long d’une voie ferrée et une bande de graminées', 'Haie, graminées et ballast : ici les colonies restent à l’air libre ; un entrepôt chauffé, en revanche, change la donne.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Saussaie_Ban_-_Valenton_(FR94)_-_2022-05-11_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Valenton : quelle fourmi, et quel traitement pour elle ?',
    intro: 'Gabarit, couleur, point d’apparition, mois de sortie : quatre indices trahissent l’espèce. Un cliché rapproché avec une pièce pour l’échelle, un second montrant le parcours, et nous devinons en général si le nid se cache dans la terre, dans une cloison tiède ou dans une poutre.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'D’un noir tirant sur le brun, ses ouvrières (**3 à 5 mm**) vivent par **5 000 à 15 000**, chiffre variable au fil de l’année. Leur mère peut franchir les vingt ans ; un spécimen d’élevage a même atteint **28 ans et 8 mois**. Aussi longtemps qu’elle reste en vie, les pertes se comblent. Côté logement, elle vise surtout les maisons à jardin, presque un logement sur cinq ici, et les appartements de plain-pied donnant sur l’herbe.',
        photo: { ...PH_LASIUS, legende: 'Lasius niger : nichée sous une dalle ou un massif, elle entre par le premier seuil disjoint.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Teinte de paille et **1,5 à 2,5 mm** au plus : cette casanière ne sort jamais des **bâtiments chauffés**, qu’il s’agisse de barres d’habitation, de cliniques ou de foyers. Doublages, colonnes montantes et fourreaux de tuyauterie forment son réseau de couloirs. À Valenton, 67,9 % des résidences principales se chauffent au gaz de ville ou par un réseau de chaleur (Insee) : dans un immeuble tiède en hiver, une file très fine et pâle observée en janvier doit l’évoquer, et bannir le spray.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : minuscule, pâle et casanière, elle ne quitte pas les immeubles chauffés ; seul l’appât l’atteint.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Imposante, la charpentière aligne des ouvrières de **7 à 15 mm** et une reine proche de **19 mm**. Elle aménage ses chambres dans une pièce de bois **humide ou abîmée**, sans la manger, et pousse dehors une sciure qui la dénonce. Les sexués quittent le nid à la fin du printemps, **mai et juin** pour l’essentiel, avec quelques retardataires en août. Un abri de jardin posé à même le sol, une palissade ou une menuiserie qui prend la pluie sont les endroits à inspecter.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : pas de bois mouillé, pas de charpentière ; sa sciure au pied d’une planche la signale.' },
      },
      {
        nom: 'La petite fourmi des gazons (Tetramorium)',
        texte: 'Discrète, sombre, de faible gabarit, Tetramorium creuse sous l’**herbe**, les **dallages** et les **pavés**. Elle ne provoque pas de dégât et reste dehors tant que rien ne l’invite à entrer. Les pelouses publiques sont son terrain, et il n’y a là rien à traiter ; un nid logé sous le carrelage extérieur d’une maison ne pose problème qu’une fois la baie franchie.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : dalles et pelouses, son domaine ; elle ne nous concerne qu’à l’intérieur.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à Valenton : ce que changent les cités, le rail et les grands espaces verts',
    paras: [
      'Valenton a longtemps été rurale. Dépendance de l’abbaye de Saint-Germain-des-Prés, elle vit de la vigne, puis d’arbres fruitiers, de cultures légumières et d’élevage, rappelle Wikipédia. En 1936 naissent les quartiers d’habitat individuel des Vignes et du Val Pompadour. En 1944, les bombardements visant le triage de Villeneuve-Saint-Georges détruisent totalement ou partiellement 274 immeubles sur 518. Vient ensuite le temps de rebâtir et de densifier : l’Insee rattache **35,7 %** des résidences principales à la période 1946-1970. Dans ces bâtiments, joints de carrelage usés, gaines anciennes et passages de canalisations offrent des itinéraires aux colonies d’intérieur.',
      'Le logement social se regroupe dans deux secteurs : la **Lutèce**, que l’article décrit comme formée surtout d’HLM au contact du parc, et les **Polognes**, à l’orient du Coteau. D’après l’Insee, **70,2 %** des ménages sont locataires. Pour une fourmi des bâtiments chauffés, cela désigne un interlocuteur décisif : le bailleur, seul à pouvoir organiser un traitement simultané de tous les logements touchés et des parties communes.',
      'Au **Val Pompadour**, relié au RER D par la gare de Créteil-Pompadour, les logements se multiplient, d’après l’encyclopédie ; deux zones d’aménagement concerté, Val Pompadour et Colombier, y ont vu le jour. L’Insee compte **22,9 %** de résidences principales achevées entre 2006 et 2020. Un immeuble neuf a ses faiblesses : fourreaux de câbles pas encore calfeutrés, joints de menuiserie frais, massifs fraîchement plantés que des reines viennent coloniser. Le **Câble 1**, enfin, dessert la station Valenton Le Château sur sa ligne entre Pointe du Lac et Villeneuve-Saint-Georges.',
      'Au **Champ-Saint-Julien**, pôle commercial collé au quartier Nord de la ville voisine, se côtoient moyennes surfaces, entreprises et restaurants ; dans les 11 zones d’activités de la commune, trois secteurs ressortent d’après Wikipédia : commerce, transports et services divers, administration publique, construction. Une cuisine de restaurant ou une réserve de magasin demande une intervention hors des heures d’ouverture, avec un gel tenu à l’écart des denrées. Le Carnavalenton, fête populaire de fin juin, et les rendez-vous de la Plage bleue rappellent aussi que pique-niques et buffets en plein air n’attirent les fourmis que si l’on laisse des restes.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Valenton (94460) : nos quatre étapes',
    etapes: [
      { t: 'Photo, espèce, prix', x: 'Tout démarre par une image : une fourmi bien nette à côté d’une pièce, et une autre de sa colonne. Transmise par WhatsApp, ou décrite au **07 68 07 72 19**, elle nous permet d’annoncer l’espèce vraisemblable et un tarif : **120 € TTC** pour démarrer en appartement, chiffrage offert pour un pavillon, un jardin, une boutique ou un immeuble ([tarifs détaillés](/tarifs/fourmis)).' },
      { t: 'À la recherche de l’entrée', x: 'Sur place, nous reprenons la colonne là où vous la voyez et la suivons jusqu’à son point d’accès : bas de porte, fente de carrelage, gaine, passage de tuyau, rebord de fenêtre. Dehors, terrasse, massifs, bordures et pied de façade passent en revue tour à tour, à la manière préconisée par les spécialistes du Kentucky.' },
      { t: 'Le gel, outil de l’élimination de la colonie', x: 'Le long du parcours, nous déposons des gouttes de **gel appât professionnel** assorti à l’espèce. Chargées, les ouvrières rentrent nourrir larves et pondeuse : la fourmilière s’éteint de l’intérieur. Un nid accessible (sous un dallage, dans un parterre, au creux d’une planche) reçoit en plus un traitement direct de la part de notre technicien **Certibiocide**.' },
      { t: 'Colmatage et suivi', x: 'Les accès sont fermés une fois l’appât emporté, ou signalés au bailleur ou au propriétaire quand la réparation lui incombe. Passé **48 h**, il ne reste en général que quelques égarées, même si la colonie peut résister plusieurs semaines. Suivent un contrôle, un deuxième passage si besoin, une garantie d’**un an** et, si vous la demandez, une attestation.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Valenton (94460) : cinq situations que nous traitons',
    cas: [
      { t: 'Des fourmis claires d’un appartement à l’autre', x: 'Dans un immeuble collectif, plusieurs familles croisent, jusqu’en plein hiver, des fourmis minuscules et jaunâtres près des robinets. Le tableau évoque la pharaon : gel uniquement, aucune bombe, et rapport au bailleur pour coordonner tous les logements touchés.' },
      { t: 'Une colonne noire venue du jardin d’un pavillon', x: 'Partie d’un parterre, la colonne rase le soubassement puis se glisse sous le seuil côté cuisine. Gel sur le parcours, seuil rejointoyé ensuite, jardinière décollée de la façade.' },
      { t: 'Une cuisine de restaurant en zone commerciale', x: 'Des ouvrières autour de la plonge et des bacs à épices. Intervention une fois les fourneaux éteints, gel à distance des produits, certificat joint au plan de maîtrise sanitaire.' },
      { t: 'Un logement neuf, premier printemps', x: 'Une piste sort d’une gaine électrique quelques mois après la livraison. Gel, repérage des ouvertures laissées par les finitions, note au bailleur, puis colmatage.' },
      { t: 'Une palissade en bois qui s’effrite', x: 'Grosses fourmis noires, sciure au pied des poteaux d’une clôture restée humide : une charpentière. Injection dans les galeries, puis recommandation de changer les lattes gorgées d’eau.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Valenton : qui prend en charge le traitement ?',
    paras: [
      'Avec sept ménages sur dix locataires (Insee), Valenton est d’abord une ville de bailleurs. La loi du 6 juillet 1989 règle la question : son article 6, que commente service-public.fr, oblige le bailleur à louer un logement **décent**, exempt de nuisibles comme de parasites. Colonie antérieure à l’emménagement, ou maintenue par un vice du bâti (conduit béant, seuil dégarni, boiserie qui pourrit) : la facture lui revient. Adressez-lui un courrier illustré de clichés datés.',
      'Des fourmis surgies une fois installé, et seulement chez vous ? La dépense vous incombe en général. Si l’immeuble entier est concerné, ou si la colonie remonte des sous-sols, des gaines ou des halls, c’est au **bailleur** ou au **syndic** de trancher ; ce qu’il paie pour les communs peut ensuite figurer dans les charges récupérables.',
      'Le propriétaire d’une maison du Coteau ou des Tourelles règle sa propre intervention. Pour une boutique ou un restaurant, le règlement (CE) 852/2004 impose une preuve de vigilance face aux nuisibles ; notre attestation recense la fourmi rencontrée, les surfaces couvertes et les ouvertures bouchées. Les cas particuliers sont développés dans [notre article sur les nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien coûte le traitement des fourmis d’un appartement à Valenton ?', a: 'Comptez **à partir de 120 € TTC**. Maison avec jardin, commerce, local d’activité ou immeuble : devis gratuit sur photos ([tous les tarifs](/tarifs/fourmis)).' },
    { q: 'Dans mon immeuble, des voisins signalent aussi de petites fourmis pâles : que faire ?', a: 'Une fourmi minuscule et pâle signalée dans plusieurs appartements oriente vers une espèce des immeubles chauffés, la pharaon par exemple. Pas d’aérosol : écrivez au bailleur avec la liste des appartements concernés, pour qu’un traitement au gel soit mené partout dans la même période, parties communes comprises si besoin.' },
    { q: 'Ma maison du Coteau a une terrasse et un potager : dois-je m’inquiéter des fourmis du jardin ?', a: 'Non. Au jardin, elles brassent la terre et recyclent la matière végétale (université du Kentucky). On ne traite que celles qui entrent dans la maison ou endommagent quelque chose ; l’université de Californie conseille aussi de dégager le bas des façades de tout paillis.' },
    { q: 'Nous venons d’emménager au Val Pompadour, dans un immeuble récent : pourquoi des fourmis ?', a: 'Les chantiers retournent la terre et délogent des colonies, qui explorent ensuite les bâtiments neufs. Gaines électriques, menuiseries tout juste posées et seuils neufs gardent alors quelques interstices. Le gel règle la colonie ; nous notons ensuite chaque défaut pour appuyer votre réclamation.' },
    { q: 'J’habite près du parc de la Plage bleue : les plans d’eau attirent-ils les fourmis ?', a: 'Non, l’eau n’attire pas les fourmis du jardin en tant que telle. Les pelouses du parc abritent des colonies qui restent dehors. Chez vous, surveillez plutôt les bois humides (abri, clôture, terrasse) et les seuils mal jointés.' },
    { q: 'Mon restaurant est installé au Champ-Saint-Julien : un passage après la fermeture est-il possible ?', a: 'Oui : le soir, à l’aube ou le jour de relâche. La réglementation européenne (règlement (CE) 852/2004) exige d’un lieu de restauration qu’il tienne les nuisibles à l’écart ; le gel reste éloigné des aliments et un certificat rejoint votre classeur.' },
    { q: 'Notre entreprise est installée dans une zone d’activités de Valenton : intervenez-vous dans les bureaux et entrepôts ?', a: 'Oui : bureaux, salles de pause, vestiaires, zones de stockage. Passage hors des horaires, gel loin des postes et des marchandises, rapport écrit pour le responsable.' },
    { q: 'Une maison de retraite ou une résidence médicalisée de Valenton peut-elle vous appeler ?', a: 'Oui. Nous intervenons en dehors des soins et des repas, sans aucune pulvérisation, avec un gel glissé dans des recoins inaccessibles aux résidents, et remettons un compte rendu à la direction.' },
    { q: 'J’ai une maison ancienne avec des boiseries près des Tourelles : comment repérer une fourmi charpentière ?', a: 'Cherchez de grosses fourmis noires de 7 à 15 mm et une sciure fine sous une poutre, un appui ou une plinthe. Pas de bois mouillé, pas de charpentière : supprimez l’infiltration en premier, nous traiterons ensuite ses galeries.' },
    { q: 'Des fourmis dans une école ou un gymnase de la commune : comment cela se passe-t-il ?', a: 'Le gestionnaire de l’équipement commande l’intervention. Nous venons quand les locaux sont vides, sans pulvérisation, avec un gel inaccessible aux enfants, puis transmettons un compte rendu.' },
    { q: 'Des fourmis ailées sortent du parquet au printemps : faut-il s’alarmer ?', a: 'Si elles jaillissent d’un plancher ou d’une cloison, la colonie vit dans la maison. Ne pulvérisez rien, prenez une photo et lisez [fourmis volantes : que faire chez soi](/blog/fourmis-volantes-maison) pour distinguer un essaim intérieur d’ailées venues du dehors.' },
    { q: 'Le spray anti-fourmis du supermarché, est-ce efficace ?', a: 'Non : selon l’université de Californie, l’aérosol abat les fourmis atteintes mais épargne la fourmilière ; les fumigènes ne rejoignent pas les insectes cachés, ajoute l’université du Kentucky. Et l’insecticide resté sur le carrelage fait fuir les porteuses qui devaient emmener l’appât au nid.' },
    { q: 'Quand verrai-je la différence après la pose du gel ?', a: 'En général sous **48 h**, les passages deviennent rares. Les chercheurs californiens évoquent une baisse marquée en cinq à dix jours, et des semaines parfois pour que la colonie disparaisse. Au début, voir des ouvrières attroupées sur le gel est plutôt rassurant.' },
    { q: 'Que ne faut-il surtout pas faire après votre passage ?', a: 'Effacer les gouttes de gel, passer la serpillière dessus ou vaporiser un insecticide. Fermez les paquets entamés, essuyez les miettes et videz la poubelle : moins la colonie trouve à manger ailleurs, plus elle consomme l’appât.' },
    { q: 'Avec un bébé et un chien, le gel est-il adapté ?', a: 'Les doses sont minuscules et placées hors de portée : dans des fentes, derrière l’électroménager, dans des boîtiers. Dites-nous qui vit chez vous : chaque goutte sera placée en fonction, et le technicien vous fera le tour des points de pose.' },
    { q: 'Les fourmis peuvent-elles revenir l’année suivante ?', a: 'Oui, si une autre colonie trouve un passage. Notre garantie d’**un an** couvre l’espèce traitée : nous revenons, cherchons l’accès et complétons le traitement. En attendant, ne pulvérisez rien.' },
    { q: 'Dois-je reboucher la fente par laquelle passent les fourmis avant le rendez-vous ?', a: 'Surtout pas : la colonie percerait une issue ailleurs, peut-être indétectable. D’abord l’appât, ensuite le mastic sur seuils, châssis et traversées de canalisations, dans l’ordre recommandé par l’université du Kentucky.' },
    { q: 'Un soir de week-end, la cuisine est envahie : venez-vous en urgence à Valenton ?', a: 'Oui, nous intervenons tous les jours, soirée comprise. Restaurants, crèches, chambres de nourrisson et établissements de soins passent en priorité. Un message WhatsApp illustré ou un coup de fil au **07 68 07 72 19** suffit à caler l’heure.' },
    { q: 'Intervenez-vous dans les villes qui touchent Valenton ?', a: 'Oui. Côté nord, [Créteil](/fourmis/creteil) ; vers le nord-ouest, [Choisy-le-Roi](/fourmis/choisy-le-roi) ; et [Villeneuve-Saint-Georges](/fourmis/villeneuve-saint-georges), que jouxtent les Tourelles et le Champ-Saint-Julien.' },
    { q: 'Valenton : par quel moyen obtenir un chiffrage pour des fourmis ?', a: 'Deux images sur WhatsApp suffisent, l’insecte et son trajet, ou un appel au **07 68 07 72 19**. En retour, un nom d’espèce, une idée de l’ampleur et une proposition écrite gratuite, sans obligation.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VAL,
    INSEE_VAL,
    WIKI_LASIUS,
    WIKI_PHARAON,
    WIKI_CAMPONOTUS,
    WIKI_TETRAMORIUM,
    UC_IPM_FOURMIS,
    KENTUCKY_619,
    KENTUCKY_603,
    KENTUCKY_643,
    KENTUCKY_458,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Valenton (94460) : l’essentiel en sept lignes',
      points: [
        '**Budget** : dès 120 € TTC pour un appartement, chiffrage offert dans les autres cas ([grille tarifaire](/tarifs/fourmis)).',
        '**Espèces en cause** : Lasius au jardin, pharaon dans le collectif chauffé, Camponotus dans le bois humide, Tetramorium sous les dalles.',
        '**Par où** : la file est suivie jusqu’à son entrée avant toute pose.',
        '**Pourquoi le gel** : rapporté au nid, il conduit à l’élimination de la colonie, reine comprise.',
        '**Ce qu’il ne faut pas faire** : sortir la bombe ou le fumigène avant notre visite.',
        '**Garantie** : douze mois, et un document remis pour le propriétaire, la copropriété ou l’inspection sanitaire.',
        '**Quand** : tous les jours, soirée comprise, depuis Saint-Maurice.',
      ],
    },
    barometre: 'Tailles, longévité des pondeuses, vitesse d’action du gel : chaque donnée vient d’une université ou d’une encyclopédie, liste complète en pied de page. Pour comprendre la naissance, l’organisation et l’essaimage d’une fourmilière, voyez [notre article complet sur la vie des fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    interventionNote: 'Vous ne savez pas quel insecte vous envahit ? Passez par [notre page d’aide à l’identification](/identifier-nuisible), feuilletez [les fiches de chaque espèce de fourmi](/fourmis) ou découvrez [le détail de notre service fourmis](/services/fourmis).',
    methodes: {
      titre: 'Valenton : la panoplie de notre traitement contre les fourmis',
      intro: 'Immeuble social de la Lutèce, maison du Coteau, logement neuf du Val Pompadour, restaurant de la zone commerciale : la fourmi varie selon le lieu, notre réponse aussi.',
      items: [
        { t: 'Un appât sur mesure', x: 'Certaines colonies veulent du sucre, d’autres des protéines, et la préférence change avec la saison. Nous choisissons la formule adaptée, posée en gouttelettes que les ouvrières convoient jusqu’au nid.' },
        { t: 'Le nid visé quand il est accessible', x: 'Lorsque la fourmilière se laisse atteindre, sous un pavé, dans un parterre ou dans une planche, le technicien **Certibiocide** complète le gel par un traitement ciblé, injecté au besoin dans les cavités creusées par la charpentière.' },
        { t: 'Des accès refermés', x: 'Seuils, gaines, coffrages, passages de tuyaux et de câbles sont obturés quand la file a disparu, comme l’université du Kentucky le recommande.' },
        { t: 'Un traitement pour tout l’immeuble', x: 'Face à la pharaon, nous soumettons au bailleur un calendrier unique couvrant chaque appartement concerné, plus caves et halls.' },
        { t: 'Aucun geste contre-productif', x: 'On range la bombe et le fumigène le temps que le gel agisse : un tapis d’ouvrières mortes ne prouve rien tant que la pondeuse vit.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Valenton : ce que notre société de désinsectisation vous apporte, en six points',
      items: [
        { t: 'Un prix clair dès le départ', x: '120 € TTC minimum en appartement, chiffrage écrit et gratuit pour tout autre lieu.' },
        { t: 'Une espèce identifiée', x: 'Le gel doit correspondre à la fourmi, sinon il reste dans son coin.' },
        { t: 'La colonie traitée en entier', x: 'Les fourmis visibles ne sont que la partie émergée ; la reine est l’objectif.' },
        { t: 'Des techniciens Certibiocide', x: 'Produits professionnels autorisés, doses infimes, emplacements hors de portée.' },
        { t: 'Le dialogue avec le bailleur', x: 'Un écrit circonstancié qui l’aide à programmer un traitement commun à tout l’immeuble.' },
        { t: 'Un suivi assuré', x: 'Contrôle et retour sous garantie, du Fonx au Val Pompadour.' },
      ],
    },
    attente: {
      titre: 'Fourmis à Valenton : vos réflexes, et vos interdits, jusqu’au rendez-vous',
      faire: [
        'Conserver **sucre, confiture, gâteaux secs et céréales** dans des boîtes closes.',
        'Remplir la **gamelle** du chien ou du chat juste avant qu’il mange.',
        'Repérer le **point de départ** de la file.',
        'Photographier une **fourmi** avec une pièce à côté.',
        'Prévenir le **bailleur** si l’immeuble entier est touché.',
      ],
      eviter: [
        'Arroser la file d’**insecticide**.',
        'Déclencher une **bombe fumigène**.',
        'Nettoyer la piste au **vinaigre blanc**.',
        'Installer des **pièges vendus en magasin** partout.',
        'Mastiquer l’**ouverture** avant le traitement.',
      ],
      note: 'Une procession de fourmis sur le plan de travail ? Les conseils de notre article [fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) vous aideront à tenir jusqu’au rendez-vous.',
    },
    tarifsIntro: 'À Valenton, le coût d’un traitement anti-fourmis se règle selon la fourmi en cause, les mètres carrés et l’éventuel jardin ou hall à inclure. Quelques photos suffisent pour l’établir.',
    garantie: {
      titre: 'Valenton : des fourmis reviennent dans l’année, comment réagissons-nous ?',
      paras: [
        'Trois scénarios se présentent : une colonie voisine (logement contigu, plate-bande, gaine collective) découvre un nouvel accès ; un bois resté humide attire une autre charpentière ; ou un coup de bombe trop précoce a décimé les porteuses avant leur retour au nid.',
        'Durant les douze mois de garantie, un simple appel suffit : nous revenons, vérifions qu’il s’agit de la même espèce dans les mêmes pièces, puis relançons le traitement. Si le foyer se situe dans les communs ou chez un voisin, notre rapport écrit appuie votre démarche auprès du gestionnaire.',
      ],
    },
    pros: {
      titre: 'Bailleurs, commerces, entreprises et établissements de Valenton : la lutte contre les fourmis',
      intro: 'HLM pour plus d’une résidence principale sur deux, un pôle commercial, 11 zones d’activités, des lieux de soins : en milieu professionnel, chaque passage se conclut par un compte rendu écrit.',
      items: [
        { t: 'Bailleurs sociaux et syndics', x: 'Tous les appartements déclarés, puis sous-sols, halls et colonnes : contre la pharaon, oublier une cage d’escalier, c’est lui laisser une base arrière.' },
        { t: 'Restaurants et commerces', x: 'Rideau baissé, gel loin des aliments, document prêt pour les services d’hygiène (règlement (CE) 852/2004).' },
        { t: 'Entreprises des zones d’activités', x: 'Un exterminateur identifie l’espèce et place le gel loin des postes et des stocks, en dehors des heures de travail.' },
        { t: 'Établissements de soins et écoles', x: 'Créneau choisi avec la direction, aucune vaporisation, appâts inaccessibles, bilan écrit en fin de visite.' },
      ],
    },
    prevention: {
      titre: 'Valenton : une fois le traitement fini, fermer la porte aux fourmis',
      items: [
        { t: 'Jointer', x: 'Seuils fendus, gaines ouvertes, plinthes décollées : un trait de mastic ferme le passage.' },
        { t: 'Écarter la végétation', x: 'Paillis, pots et haies à bonne distance de la façade, selon le conseil de l’université de Californie.' },
        { t: 'Garder le bois sec', x: 'Abri surélevé, gouttière réparée, planche pourrie changée.' },
        { t: 'Couper les vivres', x: 'Miettes ramassées, paquets fermés, poubelle sortie le soir.' },
        { t: 'Surveiller la belle saison', x: 'Dès les premiers jours doux, inspectez seuils, rebords et bas des baies.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Valenton (94460) : votre société de désinsectisation répond sept jours sur sept',
      paras: [
        'Contrôle sanitaire annoncé dans un restaurant, crèche ou maison de retraite colonisée, berceau cerné, nuée d’ailées jaillie d’une cloison : de telles **urgences** passent avant le reste, y compris le soir et le dimanche.',
        'Un cliché sur WhatsApp, ou un appel au **07 68 07 72 19**, et vous connaissez dans l’instant le tarif et l’horaire. L’**exterminateur** prend la route à Saint-Maurice avec un appât pour chacune des quatre fourmis présentées ici, et peut venir sans logo sur le véhicule si vous le préférez.',
      ],
    },
    mairieNote: 'À Valenton, une colonie qui monte des sous-sols, des conduits ou des couloirs d’un immeuble regarde en premier le gestionnaire : prévenez-le par lettre. Faute de suite, et si la salubrité se dégrade, informez les services municipaux.',
  },
}

export default fiche
