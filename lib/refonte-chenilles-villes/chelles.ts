// Chenilles processionnaires à Chelles : refonte des pages chenilles par ville (23/12/2026).
// Faits sur la ville : geo.api.gouv.fr (77108 : 54 620 habitants, 16,00 km², 3 414 hab/km²), Insee RP 2023 (maisons, appartements,
// statut, ancienneté d’emménagement), dossier maquettes/outils/derat-blocs/dossiers/chelles.txt (Wikipédia : Marne et canal au sud, ru de
// Chantereine à l’est, mont Châlats et fort, mont Guichet, sols de sable, graviers et limon, espaces verts, réserve régionale des îles,
// quarante-et-un établissements scolaires), photos de la fiche, IGN BD Forêt V2 (0 ha).
// Écartés : essences et état sanitaire des arbres des parcs (non donnés, sauf le séquoia et l’araucaria des photos), emplacement du parc du
// Moulin, personnes, surfaces manquantes dans l’extrait. Limitrophe avec page chenilles : Champs-sur-Marne (dossier de Champs-sur-Marne).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PROCESSION, PH_NID_PIN, PH_CHENE_NID, PH_CHENE_TRONC, WIKI_PIN, WIKI_CHENE, ARS_IDF, ARS_IDF_DEPLIANT, SANTE_FR, ARS_ARA, DSF_PIN, PARIS_CHENILLES, SENAT_DECRET, IGN_BDFORET } from '@/lib/refonte-chenilles-commun'

const GEO = geo('77108', 'Chelles')
const WIKI_CHELLES = wiki('Chelles', 'relief, sols, Marne et canal, espaces verts, îles, écoles')
const INSEE_CHELLES = { label: 'Insee, dossier complet, Chelles (77108) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77108' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Un fort posé sur sa butte, un mail de six hectares au milieu des pavillons, un canal bordé d’arbres, sept îles sur la Marne : Chelles se parcourt de haut en bas, et ses arbres aussi. Avant de craindre chaque conifère, encore faut-il savoir lequel peut héberger des chenilles processionnaires. Nous trions les vraies alertes des fausses sur vos photos, puis nous retirons et détruisons les nids, par des moyens mécaniques.',
  societe: {
    titre: 'Société de lutte contre les chenilles processionnaires à Chelles (77500), de la montagne aux bords de Marne',
    paras: [
      'Chelles s’étage. En haut, le **mont Châlats**, ou montagne de Chelles, porte le fort et le point culminant de la commune. Au nord, le **mont Guichet** présente un coteau boisé et une terrasse agricole. En bas, la ville s’est installée au creux d’un ancien méandre de la Marne. L’Insee y compte **54 620 habitants** pour **16 km²**, et Wikipédia évalue à 40 % la part du territoire occupée par des espaces verts.',
      'Voilà pour le décor ; reste à savoir où regarder. La BD Forêt de l’IGN ne recense pas de forêt de pins à Chelles. Le risque se joue donc arbre par arbre : un pin noir au fond d’un terrain, un cèdre devant une résidence, un chêne en bord de chemin. D’après le ministère de l’Agriculture, les papillons du pin visent les silhouettes qui se détachent sur un fond clair, ce qui avantage les sujets isolés et les bords de bois. Une hauteur dégagée ou une berge mérite donc un coup d’œil, sans présumer de ce qu’on y trouvera.',
      'Allo Nuisible IDF, **société de lutte contre les chenilles processionnaires** installée à Saint-Maurice (94), se déplace à Chelles tous les jours de la semaine. Le premier service rendu est un tri : araignée, autre papillon, vieux nid ou colonie active ? Un **traitement** n’est proposé que si l’arbre le demande, à partir de **89 € TTC** pour un nid accessible. Le détail de la prestation figure sur la page [chenilles processionnaires](/services/chenilles-processionnaires).',
    ],
  },
  chiffres: [
    { valeur: '10 152 maisons', texte: 'à Chelles, soit 41,3 % des logements en 2023. Ce chiffre ne dit rien des jardins ni des arbres, mais il donne la mesure de l’habitat individuel, où chaque terrain a son propre responsable en cas de nid.', source: INSEE_CHELLES },
    { valeur: '11 591 ménages', texte: 'habitent leur logement chellois depuis dix ans ou plus : un ménage sur deux. Le petit conifère planté à l’arrivée a eu le temps de grandir, et son sommet ne se voit peut-être plus depuis la terrasse.', source: INSEE_CHELLES },
    { valeur: '40 mm', texte: 'la taille maximale d’une processionnaire du pin d’après l’ARS Île-de-France ; celle du chêne atteint 50 mm. Des bêtes discrètes, que leur file trahit davantage que leur gabarit.', source: ARS_IDF_DEPLIANT },
    { valeur: '8 heures', texte: 'le délai dans lequel la peau peut réagir après un contact, selon Santé.fr. Une plaque rouge au dîner peut donc venir d’une promenade du matin.', source: SANTE_FR },
  ],
  quartiers: {
    titre: 'Où chercher des chenilles processionnaires à Chelles : cinq paysages, du sommet à la rivière',
    intro: 'Aucun des lieux ci-dessous n’est signalé comme infesté. Ils servent d’exemples pour apprendre à lire un arbre selon sa situation : hauteur dégagée, quartier de pavillons, parc du centre, collection de conifères, bord de l’eau.',
    zones: [
      {
        nom: 'La montagne de Chelles et les abords du fort',
        texte: 'Le fort occupe le lieu-dit de la **montagne de Chelles**. Devant sa façade basse s’ouvre une prairie, et un bois se dresse juste derrière : une lisière au sens propre. C’est dans ce genre de limite entre l’herbe et les arbres que le ministère de l’Agriculture situe les concentrations de processionnaires du pin, quand des pins s’y trouvent. En balade, balayez du regard la pointe des branches de janvier à mai, puis l’écorce des chênes à partir d’avril. Le chien reste sur le chemin.',
        photo: photoVille('chelles', 'fort-glacis.jpg', 'La prairie du glacis et la façade basse du fort de Chelles adossée à un bois', 'Le **glacis du fort**, entre prairie et bois : une limite de ce type s’observe arbre après arbre, en restant sur le chemin.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fort_Chelles_-_Chelles_%28FR77%29_-_2025-02-22_-_1.jpg'),
      },
      {
        nom: 'Le mail du Mont-Chalâts et les pavillons autour',
        texte: 'Six hectares aménagés au centre d’un quartier pavillonnaire, écrit Wikipédia : le **mail du Mont-Chalâts** met une grande pelouse arborée au contact des clôtures. Deux responsables se partagent alors le paysage. Du côté du mail, l’arbre dépend de la collectivité ; du côté du jardin, de son propriétaire. Avant d’appeler, repérez le pied du tronc plutôt que la branche qui dépasse : c’est lui qui indique à qui parler.',
        photo: photoVille('chelles', 'mail-chalats.jpg', 'Allée sinueuse dans une pelouse plantée de jeunes arbres, bordée de grands arbres et d’une haie, au mail du Mont Chalâts à Chelles', 'Le **mail du Mont-Chalâts** : jeunes plantations d’un côté, grands sujets de l’autre, et des jardins tout près.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mail_Mont_Chal%C3%A2ts_-_Chelles_(FR77)_-_2025-02-23_-_1.jpg'),
      },
      {
        nom: 'Le parc du Souvenir, au centre-ville',
        texte: 'Cinq hectares en plein centre : on traverse le **parc du Souvenir** pour rejoindre un commerce, on y promène une poussette, on s’y assoit. Le bon réflexe tient en un geste, lever les yeux avant de choisir son banc. Une boule blanche tout au bout d’un rameau de pin, une plaque de soie collée à un tronc de chêne ? On change de place, on photographie de loin et on avertit la mairie en décrivant l’allée.',
        photo: photoVille('chelles', 'parc-souvenir.jpg', 'Une allée bordée de haies et de grands arbres dans le parc du Souvenir à Chelles', 'Une **allée du parc du Souvenir** : pour signaler un arbre, précisez l’entrée du parc et le banc le plus proche.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Souvenir_%C3%89mile_Fouchard_-_Chelles_%28FR77%29_-_2025-09-04_-_2.jpg'),
      },
      {
        nom: 'Le parc du Moulin et ses conifères venus d’ailleurs',
        texte: 'Un séquoia en cône, un araucaria aux bras en candélabre : le **parc du Moulin**, avec son mini-golf et son aire de jeux, offre une leçon de botanique. Ni l’un ni l’autre ne figure parmi les arbres que cite l’ARS Île-de-France pour la processionnaire du pin, à savoir les pins noir, sylvestre et maritime, et parfois les cèdres. Porter des aiguilles ne suffit donc pas à faire un arbre à risque. Même chose pour la haie de thuyas de votre allée.',
        photo: photoVille('chelles', 'sequoia-parc-moulin.jpg', 'Le grand séquoia conique du parc du Moulin à Chelles', 'Le **séquoia du parc du Moulin** : un grand conifère, mais pas un pin. L’espèce de l’arbre est la première chose à vérifier.', 'Tangopaso', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:Sequoia_au_parc_du_moulin_%28Chelles%29.jpg'),
      },
      {
        nom: 'Le canal de Chelles, la Marne et les îles',
        texte: 'Au sud, le **canal** double la rivière, et la réserve régionale classée en 2008 réunit sept îles et trois groupes d’îlots. Les berges se parcourent à pied, à vélo ou en roller, jusqu’à Vaires et Torcy d’un côté, Nogent de l’autre. Joggeurs et cyclistes ne regardent guère les troncs : adossez votre vélo ailleurs que contre un chêne d’avril à juillet, et ne posez pas la nappe sous un arbre sans l’avoir observé.',
        photo: photoVille('chelles', 'canal.jpg', 'Le canal de Chelles, son chemin de halage et sa rangée d’arbres', 'Le **canal de Chelles** et son chemin de halage : on regarde la rangée d’arbres avant d’y faire la pause.', 'Benoît Vicart', 'CC0', 'https://commons.wikimedia.org/wiki/File:Canal_Chelles.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Chenilles processionnaires à Chelles : quatre photos pour ne plus confondre pin et chêne',
    intro: 'Deux insectes, deux arbres, deux saisons. Commencez par la feuille : des aiguilles réunies en petits faisceaux ou une feuille à lobes arrondis ? Le reste suit. Si aucune image ne correspond à ce que vous voyez, la page [identifier un nuisible](/identifier-nuisible) passe en revue d’autres insectes.',
    items: [
      {
        nom: 'La file au sol, signature du pin',
        texte: 'Tête contre queue, les chenilles avancent en cordon. Leur robe brune à taches rougeâtres les distingue de l’espèce du chêne. L’ARS d’Auvergne-Rhône-Alpes situe cette descente entre février et avril : la colonie abandonne l’arbre pour s’enterrer. Une file sur votre allée signifie que l’arbre de départ se trouve tout près ; inutile de la suivre jusqu’au bout, prenez-la en photo debout, à bonne distance.',
        photo: { ...PH_PROCESSION, legende: 'Une **file de chenilles du pin** : sur une allée de Chelles, elle conduit en sens inverse jusqu’à l’arbre d’où elle est partie.' },
      },
      {
        nom: 'La pelote blanche au bout du rameau',
        texte: 'En novembre, dès que le froid s’installe, la colonie épaissit son abri de soie du côté du soleil. Le nid est donc plus facile à voir depuis le sud de l’arbre. À l’éclosion, une colonie compte 200 individus en moyenne, d’après le ministère de l’Agriculture. Lisez notre article sur [la processionnaire du pin](/blog/chenille-processionnaire-du-pin) pour la suite de l’histoire.',
        photo: { ...PH_NID_PIN, legende: 'Un **nid d’hiver** au bout d’une branche de pin : à Chelles, cherchez-le sur la face ensoleillée de l’arbre.' },
      },
      {
        nom: 'La plaque de soie sur l’écorce du chêne',
        texte: 'Pas de pelote ici, mais un tissu grisâtre appliqué contre le bois, à la fourche des grosses branches ou sur le fût. Il peut abriter des centaines de chenilles. Elles ne mangent que du chêne : si votre arbre est un érable, un tilleul ou un bouleau, il ne s’agit pas d’elles. La métamorphose s’y déroule en juin, indique Wikipédia, de sorte qu’une plaque d’apparence calme peut rester occupée.',
        photo: { ...PH_CHENE_NID, legende: 'Des **chenilles du chêne sur leur nid** : cette plaque se confond avec l’écorce, d’où l’intérêt de faire le tour du tronc du regard.' },
      },
      {
        nom: 'Le ruban de chenilles le long du tronc',
        texte: 'La processionnaire du chêne marche surtout sur son arbre. La Ville de Paris signale ses premières files entre mai et la mi-juillet, rares au sol. Le danger passe alors par l’air : ses poils mesurent autour de 200 microns et voyagent avec la brise. Un chêne qui surplombe une terrasse vous concerne donc même si aucune chenille n’en descend.',
        photo: { ...PH_CHENE_TRONC, legende: 'Des **chenilles du chêne en rangs serrés** sur un tronc : au bord d’un chemin chellois, passez au large, côté d’où vient le vent.' },
      },
    ],
  },
  local: {
    titre: 'Sable, écoles, potagers : ce que Chelles change face aux chenilles processionnaires',
    paras: [
      'Le sol compte. Celui de Chelles se compose surtout de **sable et de graviers** déposés par la Marne pendant les périodes glaciaires, puis de limon argileux, rapporte Wikipédia. Or la chenille du pin achève sa procession dans une terre meuble et chaude, à quelques centimètres sous la surface. Personne n’a mesuré ce que cette rencontre produit ici, et nous ne prétendons pas le savoir. La précaution pratique reste valable : là où une file s’est enfoncée, on ne bine pas, on ne pose pas de bac à sable.',
      'La ville réunit **quarante-et-un établissements scolaires**, publics et privés, toujours d’après Wikipédia. Sur ces sites, l’inspection des arbres revient au gestionnaire. Les adultes peuvent apprendre aux enfants une consigne courte : on ne touche pas une chenille poilue, on n’en ramasse pas avec un bâton, on prévient. Le ministère de la Santé cite d’ailleurs la cour d’école parmi les lieux où la destruction des nids peut être imposée lorsque l’impact sanitaire est manifeste.',
      'Au potager, l’ARS Île-de-France recommande de laver les fruits et légumes cueillis près d’un arbre infesté et de renoncer à étendre le linge dehors. Un conseil qui parle à qui fait sécher ses draps au fond du jardin. Ajoutez les coussins de la balancelle, la gamelle du chat et les jouets restés dans l’herbe : tout cela se rentre quand un nid est repéré au-dessus.',
      'Un chien curieux risque davantage que son maître. Truffe au sol, il lèche ce qui bouge, et l’atteinte de la langue peut aller jusqu’à la nécrose. Salive abondante, gueule gonflée, gêne pour respirer : c’est une **urgence**. Enfilez des gants, ne frottez pas et partez chez le vétérinaire. Les centres antipoison vétérinaires conseillent aussi par téléphone de 8 h 30 à minuit, au 04 78 87 10 40 ou au 02 40 68 77 40.',
    ],
  },
  intervention: {
    titre: 'Traitement des chenilles processionnaires à Chelles (77500) : de la photo au tronc équipé',
    etapes: [
      { t: 'Trier l’alerte', x: 'Envoyez trois images prises de loin : l’arbre entier, le nid en zoom, le pied du tronc avec ce qui l’entoure. Nous vous disons s’il s’agit d’une processionnaire et de laquelle. Quand ce n’est pas le cas, l’échange s’arrête là, sans engagement de votre part.' },
      { t: 'Fixer le prix et le moment', x: 'Nid accessible : **dès 89 € TTC**. Nid en hauteur pris à la perche télescopique : **149 € TTC**. Nacelle, copropriété ou série d’arbres : devis gratuit. Pour un pin, nous visons l’hiver, avant la descente ; pour un chêne, le printemps et l’été.' },
      { t: 'Retirer et détruire', x: 'Le technicien travaille en combinaison, avec gants, masque et lunettes. Le nid est détaché sans être déchiré, puis détruit dans des conditions qui évitent la dispersion des poils. Pendant ce **traitement**, vous restez à l’intérieur, animaux compris.' },
      { t: 'Préparer la saison suivante', x: 'Selon l’arbre, nous posons un **écopiège** sur le tronc ou des **pièges à phéromones** en été, et nous vous laissons des repères de calendrier. Le retrait est garanti **1 an**. Une attestation d’intervention est remise au syndic ou au bailleur qui la demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de chenilles processionnaires à Chelles (77500) : cinq situations types',
    cas: [
      { t: 'Le conifère planté il y a vingt ans, devenu trop haut', x: 'Situation type d’un propriétaire installé de longue date : deux pelotes blanches au sommet, invisibles depuis la terrasse, repérées de la rue. La perche télescopique règle le problème si l’arbre se laisse approcher, pour **149 € TTC** ; sinon, nacelle sur devis.' },
      { t: 'La fausse alerte dans une haie de thuyas', x: 'Une toile épaisse dans la haie, une photo, et une réponse : le thuya ne compte pas parmi les hôtes que cite l’ARS, et la toile n’a pas la forme d’un nid de processionnaires. Pas de **traitement** à commander. Un tel message reste utile, mieux vaut demander pour rien.' },
      { t: 'La branche qui passe par-dessus la clôture', x: 'Le nid pend chez vous, le tronc pousse à côté. Nous avons besoin de l’accord du voisin pour intervenir sur son arbre. Une photo datée et un mot courtois aident à lancer la discussion ; à défaut d’accord, un conciliateur de justice peut aider.' },
      { t: 'La plaque sur un chêne près d’un parking de résidence', x: 'En juin, des résidents se plaignent de démangeaisons. Les places voisines sont libérées, le syndic valide le devis, puis l’**élimination des nids** se fait en tenue complète. Le syndic reçoit ensuite l’attestation de **traitement** pour ses archives.' },
      { t: 'La file qui traverse l’allée du garage', x: 'En mars, une procession coupe le passage. Ne roulez pas dessus, n’y passez ni balai ni tondeuse. Gardez tout le monde à distance et appelez : notre **exterminateur** cherche l’arbre d’origine, retire ce qui y reste et prévoit l’écopiège de l’hiver prochain.' },
    ],
  },
  quiPaie: {
    titre: 'Un nid de chenilles processionnaires à Chelles : à qui appartient l’arbre, qui fait venir l’équipe ?',
    paras: [
      'Partez du tronc. Sur le domaine public (rue, mail, parc communal), l’ARS Île-de-France confie la tâche à des agents communaux formés et équipés : votre rôle consiste à prévenir la mairie. Sur un terrain privé, elle oriente vers une entreprise spécialisée. À Chelles, **55,7 % des ménages** sont propriétaires de leur résidence principale : pour l’arbre de leur maison, ce sont eux qui commandent le **traitement**.',
      'En copropriété, un arbre des parties communes se traite avec le **syndic**, qui reçoit le devis et l’attestation. Dans le parc social, où vivent 21,2 % des ménages chellois, le gestionnaire de l’immeuble est l’interlocuteur. Locataire d’une maison ? Écrivez à votre bailleur, photo et date à l’appui, avant d’engager une dépense. Si la réponse tarde ou si le partage des frais fait débat, l’ADIL peut vous renseigner.',
      'Côté réglementation, les deux chenilles figurent depuis avril 2022 parmi les espèces nuisibles à la santé humaine (décret n° 2022-686). Le code de la santé publique prévoit que le préfet arrête les mesures pour les départements concernés, et que le maire veille à leur application dans sa commune. Existe-t-il un texte propre à Chelles ? La mairie est la mieux placée pour vous le dire.',
    ],
  },
  faq: [
    { q: 'Mon séquoia ou mon araucaria peut-il avoir un nid de processionnaires ?', a: 'Ces arbres ne font pas partie de ceux que cite l’ARS Île-de-France, qui nomme les pins noir, sylvestre et maritime, et parfois les cèdres ; le ministère de l’Agriculture relègue les « autres conifères » en tout dernier choix. Au parc du Moulin comme chez vous, commencez par nommer l’arbre. En cas de doute sur une masse blanche, une photo permet de trancher.' },
    { q: 'Combien prévoir pour le traitement d’un nid dans un jardin de Chelles ?', a: '**89 € TTC** pour un nid accessible, **149 € TTC** s’il faut la perche télescopique. Le tarif comprend le retrait, la destruction, l’équipement de protection et les conseils pour l’année suivante. Au-delà, le devis est gratuit : voyez [les tarifs chenilles](/tarifs/chenilles-processionnaires).' },
    { q: 'La montagne de Chelles est-elle un secteur à chenilles processionnaires ?', a: 'Rien ne permet de l’affirmer : nous ne disposons d’aucun relevé pour ce lieu, et l’IGN ne recense pas de forêt de pins dans la commune. Son mélange de prairies et de bois forme toutefois des lisières, où l’observation des arbres garde tout son sens, de janvier à juillet.' },
    { q: 'Que faire si je vois un nid au-dessus du mini-golf ou de l’aire de jeux du parc du Moulin ?', a: 'Éloignez les enfants, puis prévenez la mairie : elle est l’interlocutrice pour un parc communal. Donnez un repère simple, par exemple le numéro du trou de golf ou le jeu le plus proche. Ne secouez pas la branche et ne cherchez pas à décrocher le nid.' },
    { q: 'Le sable du sous-sol chellois attire-t-il les chenilles du pin ?', a: 'Non, elles ne choisissent pas la ville pour son sol : c’est le pin qui décide de leur présence. Une fois descendues, elles recherchent en revanche un sol meuble et chaud pour s’enfouir. Une plate-bande légère au pied d’un pin colonisé est donc à laisser tranquille, gants ou pas.' },
    { q: 'J’ai emménagé il y a dix ans et mon pin a poussé : à quel âge devient-il exposé ?', a: 'Aucune donnée publique ne donne d’âge seuil. Le ministère de l’Agriculture parle de silhouette, d’isolement et de lisière, pas d’années. Un arbre qui se détache désormais du reste du jardin se regarde donc chaque hiver, depuis la rue si le sommet échappe à la terrasse.' },
    { q: 'Les îles de la réserve régionale sont-elles traitées contre les chenilles ?', a: 'Seul le gestionnaire de la réserve peut le dire. Ce site classé en 2008 abrite des espèces protégées, et personne ne doit y toucher quoi que ce soit de sa propre initiative. Depuis la rive, si un nid vous semble menacer un passage, décrivez l’endroit à la mairie.' },
    { q: 'Puis-je courir le long du canal de Chelles au printemps ?', a: 'Oui, en gardant vos distances avec les arbres qui portent de la soie. Évitez les étirements contre un tronc de chêne et les pauses dans l’herbe au pied d’un pin. Si vous avez traversé une zone infestée, douche avec shampoing et vêtements directement en machine.' },
    { q: 'Notre copropriété a des pins et des chênes : faut-il deux traitements ?', a: 'Oui, dans le cas où les deux espèces sont présentes, car leurs nids ne se retirent pas à la même saison. Ceux du pin s’enlèvent en hiver, ceux du chêne au printemps ou en été. Un seul devis de traitement peut prévoir les deux dates, avec la liste des arbres concernés.' },
    { q: 'Je loue une maison à Chelles : est-ce à moi d’appeler l’entreprise ?', a: 'Commencez par avertir votre propriétaire par écrit, avec une photo datée. Le bail et la situation de l’arbre peuvent entrer en ligne de compte, et l’ADIL renseigne sur ce partage. Nous pouvons adresser le devis directement au bailleur, puis lui remettre l’attestation.' },
    { q: 'Un vieux nid est tombé pendant un coup de vent : puis-je le mettre à la poubelle ?', a: 'Non. Les poils d’un nid vide restent irritants plusieurs années d’après l’ARS Île-de-France. Neutralisez la zone avec deux chaises et une ficelle, gardez le chien à l’intérieur et envoyez-nous une photo. Un nid à terre fait partie des nids accessibles.' },
    { q: 'Peut-on tailler une branche avec un nid et la jeter dans un feu ?', a: 'Non : couper, brûler ou arroser secoue la soie et libère les poils. Vous seriez dessous au plus mauvais moment. Le retrait demande une tenue complète et une destruction maîtrisée, et la suite à donner à la branche se décide avec le technicien.' },
    { q: 'La haie de thuyas entre deux pavillons est-elle concernée ?', a: 'Le thuya n’est pas cité parmi les hôtes par l’ARS Île-de-France. Si votre haie grouille d’insectes volants plutôt que de chenilles, la question est tout autre : voyez [les nids de guêpes à Chelles](/destruction-nid-guepes/chelles) avant d’y passer le taille-haie.' },
    { q: 'Combien de temps dure une réaction de la peau ?', a: 'De dix à dix-huit jours dans les cas décrits par l’ARS d’Auvergne-Rhône-Alpes, l’éruption débutant une à douze heures après le contact. Demandez conseil à un médecin ou au centre antipoison (**01 40 05 48 48**). Difficulté à respirer ou malaise : c’est une **urgence**, le 15 ou le 112.' },
    { q: 'Faut-il s’inquiéter chaque année après un premier traitement ?', a: 'Surveiller, oui ; s’alarmer, non. Les populations du pin connaissent des pics d’un à trois ans puis des creux de cinq à huit ans, d’après le ministère de l’Agriculture. Pour le chêne, Wikipédia mentionne des pullulations possibles quatre ou cinq années de suite.' },
    { q: 'Que valent les mésanges du jardin contre ces chenilles ?', a: 'Elles aident sans régler le problème. La Ville de Paris avance qu’une mésange peut en consommer jusqu’à 500 dans une journée. Un nichoir posé avant la fin de l’hiver complète le retrait des nids ; il ne protège ni le chien ni la terrasse à lui seul.' },
    { q: 'Employez-vous un produit pulvérisé dans l’arbre ?', a: 'Non, nous n’en proposons pas. Il existe un traitement à base de Bacillus thuringiensis contre les jeunes chenilles, mais il ne fait pas partie de nos prestations. Nous travaillons avec la perche, les gants, l’écopiège et les phéromones, donc par des moyens mécaniques ou de piégeage.' },
    { q: 'La base de loisirs de Vaires-Torcy s’étend jusqu’à Chelles : que surveiller en famille ?', a: 'Les arbres sous lesquels vous vous installez. Une partie de l’île de loisirs se trouve bien sur la commune, avec des bois et une piste cyclable. Regardez les pointes des pins et les troncs des chênes avant de déplier la serviette, et prévenez le gestionnaire si un nid apparaît.' },
    { q: 'Allez-vous aussi de l’autre côté de la Marne ?', a: 'Oui. En face, les îles de la réserve séparent Chelles de [Champs-sur-Marne](/chenilles-processionnaires/champs-sur-marne), ville de bois et d’étangs. Nous nous déplaçons aussi dans les autres communes proches : indiquez simplement l’adresse de l’arbre avec vos photos.' },
    { q: 'Pouvez-vous venir en urgence un dimanche si un nid menace l’entrée ?', a: 'Oui, nous intervenons 7 jours sur 7. Expliquez ce qui rend la situation pressante : passage obligé, enfant en bas âge, chien. En attendant, utilisez une autre porte et fermez les fenêtres de ce côté. Le **07 68 07 72 19** et WhatsApp fonctionnent aussi le week-end.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_CHELLES,
    WIKI_CHELLES,
    IGN_BDFORET,
    ARS_IDF,
    ARS_IDF_DEPLIANT,
    DSF_PIN,
    WIKI_PIN,
    WIKI_CHENE,
    SANTE_FR,
    ARS_ARA,
    PARIS_CHENILLES,
    SENAT_DECRET,
  ],
  blocs: {
    essentiel: {
      titre: 'Chenilles processionnaires à Chelles (77500) : l’essentiel avant de lever la tête',
      points: [
        '**Quels arbres ?** Les pins, parfois les cèdres, et les chênes. Ni le thuya, ni le séquoia ne sont cités par l’ARS.',
        '**Quand ?** De janvier à mai sous les pins, d’avril à juillet sous les chênes.',
        '**Où à Chelles ?** Aucune forêt de pins selon l’IGN : regardez les arbres isolés et les lisières.',
        '**À quel prix ?** Dès 89 € TTC, 149 € TTC à la perche, devis gratuit pour le reste.',
        '**Quel traitement ?** Retrait et destruction des nids, écopièges, pièges à phéromones, nichoirs.',
        '**Qui appeler ?** La mairie pour un arbre public, une entreprise spécialisée pour un arbre privé.',
        '**Et après ?** Garantie 1 an et repères pour la saison suivante.',
      ],
    },
    barometre: 'Les chiffres sur les logements viennent de l’Insee et ceux sur les insectes d’organismes publics ou de Wikipédia ; chacun est relié à sa source en bas de page. Aucun ne mesure le nombre de nids à Chelles, que personne ne publie. Pour comprendre les stades de la chenille : [cycle et dangers des processionnaires](/blog/chenilles-processionnaires-cycle-dangers).',
    interventionNote: 'Envie de voir le geste avant de nous confier un arbre ? Notre vidéo tournée à Versailles montre des nids décrochés à la perche télescopique dans un pin, puis dans des cèdres, les deux genres d’arbres que l’ARS cite pour cette espèce. Aucune nacelle n’a été utilisée ce jour-là.',
    methodes: {
      titre: 'Du retrait des nids au nichoir : nos moyens contre les chenilles processionnaires à Chelles',
      intro: 'Un jardin en pente vers la ville, un parking de résidence et une berge ne se travaillent pas pareil. Nous choisissons selon trois critères : l’espèce, la hauteur, le mois.',
      items: [
        { t: 'L’échenillage à la main ou à la perche', x: 'C’est le cœur du **traitement** : enlever la colonie entière avant qu’elle ne se disperse. Pour le pin, Wikipédia conseille d’opérer après une nuit fraîche.' },
        { t: 'L’écopiège autour du tronc', x: 'Un collier dévie les chenilles qui descendent et les conduit dans un sac de terre. Il se pose avant la procession et concerne le pin, puisque l’espèce du chêne ne s’enterre pas.' },
        { t: 'Le piège à phéromones', x: 'Un parfum de femelle attire les papillons mâles pendant l’été. Moins d’accouplements, donc moins de pontes à craindre sur les arbres proches.' },
        { t: 'L’accueil des prédateurs', x: 'Nichoirs pour les mésanges, gîtes pour les chauves-souris qui chassent les papillons de nuit : un renfort discret, utile dans un jardin installé depuis longtemps.' },
        { t: 'Le choix de ne rien faire', x: 'Arbre non concerné, toile d’une autre espèce : nous vous le disons. Un déplacement inutile ne protège personne, et vous gardez votre budget pour le bon moment.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi confier vos arbres à notre société de lutte contre les chenilles processionnaires à Chelles',
      items: [
        { t: 'Un tri honnête', x: 'Nous écartons les fausses alertes sur photo, avant toute dépense.' },
        { t: 'Des prix lisibles', x: 'Dès 89 € TTC au sol, 149 € TTC à la perche, le reste sur devis gratuit.' },
        { t: 'Le bon calendrier', x: 'Hiver pour le pin, printemps et été pour le chêne.' },
        { t: 'Une protection complète', x: 'Combinaison, gants, masque et lunettes portés du début à la fin.' },
        { t: 'Un papier pour le syndic', x: 'Attestation d’intervention sur demande, pour l’immeuble ou le bailleur.' },
        { t: 'Une équipe voisine', x: 'Nous venons de Saint-Maurice, semaine et week-end, soirs compris.' },
      ],
    },
    attente: {
      titre: 'Un nid repéré à Chelles : que faire en attendant le technicien ?',
      faire: [
        'Noter **l’espèce de l’arbre**, ou photographier une feuille tombée plus loin.',
        'Délimiter un **périmètre** au pied du tronc.',
        'Rentrer **linge, coussins et jouets** posés dessous.',
        'Fermer les **fenêtres** qui donnent sur l’arbre.',
        'Prévenir les **voisins** dont le jardin touche le vôtre.',
      ],
      eviter: [
        'Viser le nid au **jet d’eau**.',
        'Grimper avec un **sécateur**.',
        'Écraser une file avec la **voiture**.',
        'Laisser le **chat** dormir sous l’arbre.',
        'Ramasser un nid tombé, **même vide**.',
      ],
      note: 'Contact déjà survenu ? Retirez les vêtements, douchez-vous cheveux compris et décollez les poils de la peau avec un ruban adhésif. La suite dans notre article [traitement et prévention des chenilles](/blog/chenilles-processionnaires-traitement-prevention).',
    },
    tarifsIntro: 'À Chelles, la hauteur de l’arbre pèse davantage que le quartier. Un nid à portée se retire dès 89 € TTC, un nid pris à la perche télescopique coûte 149 € TTC. Le traitement d’un grand sujet qui exige une nacelle, d’une copropriété ou de plusieurs arbres passe par un devis gratuit, établi à partir de vos photos.',
    garantie: {
      titre: 'Un an de garantie sur le retrait des nids à Chelles : comment cela se passe',
      paras: [
        'La garantie dure **1 an** et ses conditions sont inscrites sur le devis. Conservez-le avec vos photos d’avant et d’après : si un nid reparaît sur un arbre traité, la comparaison permet de répondre rapidement.',
        'Elle ne met pas l’arbre sous cloche. Le ministère de l’Agriculture rappelle qu’aucune lutte n’interdit une nouvelle pullulation, et une femelle franchit quelques kilomètres pour pondre. D’où l’intérêt de coupler le **traitement** à un piège et à un contrôle visuel l’hiver suivant.',
      ],
    },
    pros: {
      titre: 'Copropriétés, écoles, commerces de Chelles : organiser la lutte contre les chenilles processionnaires',
      intro: 'Dès que plusieurs personnes passent sous le même arbre, la question devient collective. Nous préparons un devis de **traitement** par site, avec la liste des arbres à vérifier.',
      items: [
        { t: 'Syndics et conseils syndicaux', x: 'Un tour des arbres en hiver, un devis à présenter, puis une attestation après chaque **échenillage**.' },
        { t: 'Bailleurs et gardiens', x: 'Les gardiens connaissent les troncs mieux que personne : leurs photos servent de point de départ.' },
        { t: 'Gestionnaires d’écoles et de crèches', x: 'Travaux programmés quand la cour est vide, sur les arbres qui surplombent les jeux.' },
        { t: 'Hôtels, restaurants, bureaux', x: 'Terrasses, entrées et parkings plantés : retrait à une heure sans clientèle, puis pose de pièges.' },
      ],
    },
    prevention: {
      titre: 'Un an d’avance : empêcher le retour des chenilles processionnaires dans un jardin de Chelles',
      items: [
        { t: 'Prendre du recul', x: 'En décembre, observez la cime depuis le trottoir d’en face : le haut du pin s’y voit mieux que du jardin.' },
        { t: 'Équiper le tronc', x: 'Collier en place avant février, le temps que la première file se présente.' },
        { t: 'Piéger les papillons', x: 'Les phéromones s’installent l’été, période de vol des adultes du pin.' },
        { t: 'Garder une trace', x: 'Une photo de l’arbre chaque hiver, sous le même angle, montre aussitôt une pelote nouvelle.' },
        { t: 'Réfléchir avant de planter', x: 'Pin ou chêne près d’une balançoire ? Demandez-nous conseil sur l’essence avant l’achat.' },
      ],
    },
    urgence: {
      titre: 'Urgence chenilles processionnaires à Chelles (77500) : trois situations qui n’attendent pas',
      paras: [
        'Une file sur le seuil d’une maison, un nid tombé dans une cour, un animal qui salive après avoir fouillé sous un pin. Dans le dernier cas, le vétérinaire passe avant nous. Pour une personne qui respire mal ou dont le visage gonfle, appelez le **15** ou le **112**, ou le **114** si vous êtes sourd ou malentendant.',
        'Pour l’arbre, joignez-nous au **07 68 07 72 19**. Décrivez l’accès, la pente éventuelle du terrain et la hauteur estimée ; un **exterminateur de chenilles processionnaires** vient à Chelles avec le matériel adapté, 7j/7, une fois le prix accepté.',
      ],
    },
    mairieNote: 'Un nid sur le mail, dans un parc communal ou le long d’une rue de Chelles se signale à la mairie, avec une photo et un repère précis. L’ARS Île-de-France rappelle qu’il existe aussi un dispositif national de signalement. Nous intervenons sur les arbres privés, à la demande de leur propriétaire ou du gestionnaire.',
  },
}
export default fiche
