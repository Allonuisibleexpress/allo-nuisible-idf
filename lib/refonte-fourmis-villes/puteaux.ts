// Fourmis à Puteaux (92800) : refonte de la page fourmis par ville (23/12/2026), texte écrit pour la ville.
// Angle : les usages du lieu. Habiter, travailler, séjourner : la même fourmi, mais pas les mêmes miettes, horaires ni responsables.
// Faits sur la ville : geo.api.gouv.fr (92062 : 44 002 habitants, 3,19 km², 13 794 hab/km²) ; Insee RP 2023 (logements, types, pièces,
// périodes de construction, statut, ménages, hôtels, hébergements touristiques) ; Wikipédia (Bas et Haut de Puteaux, voie ferrée, plateau
// d’usines, brique des années 1950, La Défense aux deux tiers sur la commune, habitations de La Défense, île de Puteaux, comblement de 1935,
// roses cultivées au temps de l’industrie, crue de 1910, sens du nom, climat, communes limitrophes).
// Écartés par prudence : entreprises, centres commerciaux et résidences nommés, maires, fortune de la commune, hôpital, projets de ZAC.
// Photo écartée : haut-de-puteaux-cites.jpg (un cimetière occupe le premier plan, la description d’origine ne le dit pas).
// Page département fourmis absente : aucun lien. Paris (bois de Boulogne) : pas de page fourmis voisine, cité sans lien.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('92062', 'Puteaux')
const WIKI_PUT = wiki('Puteaux', 'Bas et Haut de Puteaux, ancien plateau industriel, quartier de La Défense, île de Puteaux, culture des roses, crue de 1910, toponymie, climat, communes limitrophes')
const INSEE_PUT = { label: 'Insee, dossier complet, Puteaux (92062) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92062' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Puteaux se vit de trois façons : chez soi dans un appartement, au bureau sous les tours, à l’hôtel avec une valise au pied du lit. La même fourmi peut entrer dans ces trois décors, mais elle n’y trouve ni les mêmes miettes, ni les mêmes horaires, ni la même personne à prévenir. Partons donc de l’usage des lieux pour choisir l’appât, l’endroit et le moment.',
  societe: {
    titre: 'Société de désinsectisation à Puteaux (92800) : des fourmis à la maison, au bureau, à l’hôtel',
    paras: [
      'Sur **3,19 km²**, Puteaux loge **44 002 habitants** (geo.api.gouv.fr) et porte, selon Wikipédia, près des deux tiers du quartier d’affaires de La Défense. On y dort, on y travaille, on y descend pour deux nuits. L’Insee y dénombre 26 464 logements, mais aussi douze hôtels. Trois façons d’occuper un étage se croisent donc dans une même commune.',
      'Pour une **société de désinsectisation**, cette différence d’usage pèse plus que l’adresse. Une cuisine familiale sert trois fois par jour. Un coin café de bureau se remplit à midi, puis reste vide du vendredi soir au lundi. Une chambre d’hôtel change d’occupant avant que quiconque ait remarqué une file. Le même gel posé sans tenir compte de ces rythmes finit balayé, recouvert ou oublié.',
      'Notre équipe se déplace depuis **Saint-Maurice**, sept jours sur sept, soirées comprises : c’est commode pour un bureau que l’on préfère traiter une fois les postes éteints. À Puteaux, elle prend aussi en charge les [punaises de lit](/punaises-de-lit/puteaux), les [nids de guêpes](/destruction-nid-guepes/puteaux) et le [nettoyage après un syndrome de Diogène](/nettoyage-diogene/puteaux). Un rongeur dans un faux plafond relève, lui, de la [dératisation à Puteaux](/deratisation/puteaux).',
    ],
  },
  chiffres: [
    { valeur: '1 160 chambres', texte: 'réparties dans douze hôtels putéoliens, d’après l’Insee, auxquelles s’ajoutent 935 places en résidence de tourisme. Des lieux où l’on mange parfois au lit et où personne ne reste assez longtemps pour suivre une piste.', source: INSEE_PUT },
    { valeur: '45 %', texte: 'des ménages de Puteaux se composent d’une seule personne. Quand on part tôt et rentre tard, la file se découvre le soir, d’un coup, alors qu’elle circulait peut-être depuis le matin.', source: INSEE_PUT },
    { valeur: '1,5 à 2,5 mm', texte: 'voilà tout ce que mesure une ouvrière de fourmi pharaon. Elle vit toute l’année dans les immeubles chauffés, ce qui oblige à penser à elle au bureau et à l’hôtel comme dans un salon.', source: WIKI_PHARAON },
    { valeur: '5 à 10 jours', texte: 'c’est le délai indiqué par l’université de Californie pour voir nettement moins de fourmis avec un appât. Une à deux semaines de travail, en somme, pendant lesquelles l’équipe de ménage doit savoir où ne pas passer l’éponge.', source: UC_IPM_FOURMIS },
  ],
  quartiers: {
    titre: 'Fourmis à Puteaux : cinq décors, et ce que l’on y fait de ses journées',
    intro: 'Le chemin de fer coupe Puteaux en deux : le Bas descend vers la Seine, le Haut occupe un plateau autrefois industriel. La Défense forme un troisième monde au nord, et l’île un quatrième. Pour chacun de ces paysages, demandons-nous qui l’occupe et à quel moment, puis ce que cela implique si des fourmis se montrent chez vous.',
    zones: [
      {
        nom: 'La Défense : le cours Michelet et ses pavés',
        texte: 'Une grande esplanade de petits pavés carrés, des arbres en ligne, un immeuble en chantier et sa grue bleue. L’herbe perce ici et là entre les joints. Dehors, des fourmis entre deux pavés ne regardent personne. Au bureau, la question change : on cherche le **coin repas**, la corbeille du poste où l’on déjeune, la plante en pot que l’on arrose le lundi. La visite se place après le départ des équipes, avec quelqu’un qui sait ouvrir les locaux techniques.',
        photo: photoVille('puteaux', 'cours-michelet-la-defense.jpg', 'Esplanade de petits pavés, rangée d’arbres, immeuble de bureaux en chantier et grue bleue, cours Michelet à La Défense, côté Puteaux', 'Le **cours Michelet** : dehors, on laisse les pavés tranquilles ; dedans, on regarde la salle de pause.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Cours_Michelet_-_Puteaux_(FR92)_-_2023-09-16_-_1.jpg'),
      },
      {
        nom: 'La rue Cartault : de grands immeubles de brique au-dessus des arbres',
        texte: 'Cinq pignons de brique alignés sur une hauteur, un rideau d’arbres, un long mur crépi et un portail vert. On vit ici en famille ou seul, à des étages différents, avec des horaires qui ne se croisent pas forcément. Le soir venu, un occupant voit une file que son voisin de palier, parti à l’aube, n’a jamais aperçue. Avant de conclure à un problème isolé, nous demandons à quelle **heure** elle apparaît et qui se trouvait là.',
        photo: photoVille('puteaux', 'hbm-rue-cartault.jpg', 'Cinq grands immeubles de brique à pignons arrondis dominant des arbres, un mur crépi, un réverbère et un portail vert, rue Cartault à Puteaux', 'La **rue Cartault** : dans un grand immeuble, chacun voit les fourmis à son heure, d’où l’intérêt de se parler.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Habitations_Bon_March%C3%A9_4-29_Rue_Cartault_-_Puteaux_(FR92)_-_2024-06-23_-_2.jpg'),
      },
      {
        nom: 'Le quai de Dion-Bouton : façades, pavés et platanes',
        texte: 'Une allée pavée, une façade de pierre au ras du trottoir et, en face, un talus d’herbe retenu par un muret où s’alignent de gros platanes. Sur ce genre de promenade, on marche, on s’assoit, on grignote. Un logement ou un local qui donne de plain-pied sur un tel décor n’a qu’un **seuil** entre lui et l’extérieur : c’est ce bas de porte que le technicien examine avant tout, côté rue puis côté pièce.',
        photo: photoVille('puteaux', 'quai-dion-bouton-2.jpg', 'Allée pavée entre une façade de pierre, des bornes vertes et un talus d’herbe planté de platanes, quai de Dion-Bouton à Puteaux', 'Le **quai de Dion-Bouton** : au rez-de-chaussée, tout se joue sur quelques centimètres de seuil.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Quai_Dion_Bouton_-_Puteaux_(FR92)_-_2023-09-16_-_3.jpg'),
      },
      {
        nom: 'Une vigne en terrasses, un figuier et des rosiers',
        texte: 'Des murets de pierre claire, des rangs de vigne, des arceaux rouges et les tours au loin. Wikipédia rappelle que l’on cultivait encore des roses à Puteaux en pleine industrialisation : le clin d’œil est joli. Dans un jardin comme celui-là, les fourmis **ont leur place**. Elles brassent la terre et recyclent les débris, explique l’université du Kentucky. Si vous cultivez trois pots sur un rebord de fenêtre, l’enjeu n’est plus le même : la cuisine est à un pas.',
        photo: photoVille('puteaux', 'vigne-arceaux-rosiers.jpg', 'Vigne en terrasses sur des murets de pierre, figuier au premier plan, arceaux rouges et pelouse, avec des tours à l’horizon, à Puteaux', 'La **vigne en terrasses** : au jardin, on observe ; sur un rebord de fenêtre, on surveille.', 'Moonik', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Puteaux_vignes_002.JPG'),
      },
      {
        nom: 'L’île de Puteaux : on y vient, on en repart',
        texte: 'Une berge empierrée, une épaisse ligne d’arbres, les tours de l’autre côté de l’eau. L’île entière appartient à la commune, et un bras de Seine comblé en 1935 l’a soudée à celle de Neuilly. On s’y promène, on y pose un sac dans l’herbe. Au retour, secouez la nappe et videz la **boîte du pique-nique** : des restes sucrés oubliés au fond d’un sac peuvent attirer les fourmis déjà installées autour de votre immeuble.',
        photo: photoVille('puteaux', 'ile-de-puteaux-berge.jpg', 'La Seine, la berge empierrée et boisée de l’île de Puteaux, une grue et les tours de La Défense à gauche', 'L’**île de Puteaux** : le bon geste contre les fourmis se fait au retour, en vidant le sac.', 'Polymagou', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%8Ele_de_Puteaux_10.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre fourmis à Puteaux : laquelle au bureau, laquelle à la maison, laquelle dans la chambre ?',
    intro: 'Aucune espèce ne lit les plaques sur les portes. Chacune garde néanmoins ses exigences, et tous les locaux n’y répondent pas. Voici où nous pensons d’abord à elles, en attendant de les voir.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: '**Son décor à Puteaux :** le rez-de-chaussée, le rez-de-jardin, la salle de réunion ouverte sur une terrasse plantée. Brune à noire, 3 à 5 mm, elle vient d’une colonie qui compte 5 000 à 15 000 individus suivant la saison. **Son moment :** quand une boisson sucrée a coulé et que personne n’a essuyé. Au bureau, cela arrive un vendredi. À la maison, un dimanche.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : un verre renversé près d’une baie putéolienne lui suffit pour revenir.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: '**Son décor :** tout bâtiment où le chauffage ne s’arrête guère, immeuble d’habitation, résidence, hôpital, et l’hôtel n’a pas de raison d’y échapper. Jaune pâle, de 1,5 à 2,5 mm, elle passe pour une poussière sur un drap blanc. **Son moment :** n’importe lequel, janvier compris. Une file minuscule en hiver, loin de toute terre, mérite que l’on regarde les pièces voisines avant de lancer le traitement.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : bureau, chambre ou appartement, un étage chauffé de Puteaux lui va toute l’année.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: '**Son décor :** moins un usage qu’un défaut. Elle creuse un bois humide ou déjà abîmé, qu’il s’agisse d’un châssis de fenêtre, d’un bac de terrasse ou d’un cabanon. Ses 7 à 15 mm se remarquent, et sa reine approche les 19 mm. **Son moment :** les individus ailés sortent surtout de mai à juin. De la sciure au sol compte davantage que l’insecte lui-même.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : dans une maison de ville comme sur une terrasse d’entreprise, cherchez le bois mouillé.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: '**Son décor :** pelouses, dalles et pavés, dont Puteaux ne manque pas entre ses esplanades et ses quais. Petite, brun foncé, elle vit sa vie à l’air libre. **Son moment :** celui où un hall ou une boutique de plain-pied la voit franchir la porte. Jusque-là, inutile de sortir quoi que ce soit.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : chez elle entre deux pavés putéoliens, de trop dans une boutique.' },
      },
    ],
  },
  local: {
    titre: 'Habiter, travailler, séjourner à Puteaux : trois rythmes, trois façons de vaincre les fourmis',
    paras: [
      '**À la maison, on contrôle tout.** L’Insee classe 96,3 % des logements putéoliens parmi les appartements, et les deux ou trois pièces représentent plus de six résidences principales sur dix. L’avantage est réel : vous savez où sont rangés les biscuits, vous passez devant l’évier matin et soir, vous pouvez laisser une goutte de gel en place sans la perdre de vue. Le point faible tient aux absences. Un ménage d’une seule personne découvre parfois sa file quand elle est déjà bien installée.',
      '**Au bureau, personne ne contrôle.** Le micro-ondes est à tous, donc à personne. Des sachets de sucre dorment dans un tiroir, une clémentine oubliée roule derrière un caisson. Le ménage passe tôt, essuie la piste, et la file se reforme derrière lui. Désignez un **référent** pour deux semaines : il note l’heure, dit au prestataire d’entretien quelles zones éviter, et fait vider les tiroirs. Ce rôle vaut presque un second appât.',
      '**À l’hôtel, tout recommence chaque jour.** L’occupant de la 12 est parti, celui qui arrive ne sait rien. La mémoire doit donc appartenir à l’établissement : un cahier, un numéro de chambre, une date. Puteaux dispose aussi de trois résidences de tourisme et de 2 127 résidences secondaires ou logements occasionnels, selon l’Insee. Dans ces logements avec kitchenette, le pot de confiture laissé par le précédent est le premier suspect.',
      '**Et si les trois se touchent ?** À La Défense, des tours d’habitation côtoient les bureaux, relève Wikipédia. Dans le centre, des commerces occupent le pied d’immeubles habités. Une même colonie peut alors intéresser deux occupants qui ne se connaissent pas. Le gel posé chez l’un fonctionne mieux si l’autre ne vaporise pas de bombe le même jour. Pour comprendre comment les ouvrières partagent la nourriture avec leur reine, voyez [la vie d’une fourmilière](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Puteaux (92800) : une méthode, trois emplois du temps',
    etapes: [
      { t: 'Dites-nous à quoi sert la pièce', x: 'Chambre, cuisine, salle de pause, réserve : ce mot change la préparation. Ajoutez une photo de l’insecte et l’heure où vous l’avez vu. Le devis est gratuit, à partir de **120 € TTC** pour un appartement ; bureaux, hôtels et commerces sont chiffrés sur devis ([page tarifs](/tarifs/fourmis)).' },
      { t: 'Choisir la bonne heure', x: 'On suit une file quand elle circule. Chez un particulier, ce peut être en début de soirée. Dans des locaux de travail, après la fermeture. À l’hôtel, entre un départ et une arrivée. Le technicien identifie alors l’espèce et cherche l’entrée puis, si possible, le nid.' },
      { t: 'Poser là où personne ne passe', x: 'Le **gel professionnel** choisi pour l’espèce est placé à couvert, hors du trajet des éponges et des roulettes de chaises. Les ouvrières le portent à la colonie, reine comprise. Un nid accessible peut recevoir un traitement ciblé. L’intervenant est titulaire du **Certibiocide**.' },
      { t: 'Prévenir, contrôler, fermer', x: 'Ceux qui nettoient sont informés des emplacements. En général, le changement se voit sous **48 h** ; l’extinction d’une colonie peut réclamer plusieurs semaines. Contrôle, second passage si besoin, colmatage des accès, attestation. Les zones traitées sont garanties **un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Puteaux (92800) : cinq situations types, du poste de travail au canapé',
    cas: [
      { t: 'La salle de pause du lundi matin', x: 'Situation type : une boîte de viennoiseries est restée tout le week-end, une colonne traverse le plan de travail. Nous cherchons d’où elle sort, plutôt que ce qui l’a attirée. L’appât est posé derrière le meuble, et la personne chargée du ménage sait quelles zones contourner pendant le traitement.' },
      { t: 'La chambre d’hôtel aux points jaunes', x: 'Situation type : un client signale de minuscules insectes pâles près de la bouilloire, en plein hiver. La fourmi pharaon devient une hypothèse sérieuse. Nous examinons aussi les chambres mitoyennes et celles du dessus et du dessous, car traiter une seule porte risquerait de ne rien régler.' },
      { t: 'Le studio de celui qui rentre à vingt heures', x: 'Situation type : rien le matin, une file nourrie le soir autour de la poubelle. L’occupant pose une bande de papier blanc sur le trajet et regarde au réveil. L’exterminateur vient en soirée, quand la circulation se voit, et remonte jusqu’au passage d’un tuyau.' },
      { t: 'La boutique et l’appartement du dessus', x: 'Situation type : un commerce de plain-pied et le logement qui le surplombe découvrent des fourmis la même semaine. Deux occupants, deux contrats, peut-être une seule colonie. Nous conseillons un traitement le même jour des deux côtés, et aucun aérosol entre-temps.' },
      { t: 'Le jardin suspendu d’une entreprise', x: 'Situation type : bacs en bois, lattes, coussins et salariés qui déjeunent dehors. Des fourmis de grande taille sortent d’un bac qui reste trempé. Nous sondons le bois, cherchons la sciure, et le remplacement de la pièce abîmée fait partie de la solution.' },
    ],
  },
  quiPaie: {
    titre: 'Appartement loué, bureau, hôtel à Puteaux : qui s’occupe des fourmis, et qui paie ?',
    paras: [
      '**Dans un logement loué**, on part de la loi du 6 juillet 1989 : son article 6 demande au propriétaire un logement décent, notion à laquelle service-public.fr rattache l’absence de nuisibles. À Puteaux, 12 976 ménages sont locataires selon l’Insee, dont 5 769 en HLM. Écrivez au bailleur ou à l’agence dès les premiers jours, en décrivant le défaut constaté. Si vos habitudes de rangement sont en cause, il pourra vous le faire remarquer.',
      '**Dans une copropriété ou une résidence**, gaine, hall et sous-sol relèvent du gestionnaire. La désinsectisation des parties communes figure parmi les charges récupérables. Quand vous hésitez entre « chez moi » et « chez tout le monde », signalez les deux. En cas de blocage, l’ADIL renseigne sans frais et un conciliateur de justice peut aider à renouer le dialogue.',
      '**Dans un bureau, une boutique ou un hôtel**, relisez le bail et le contrat d’entretien : ils disent qui commande et qui règle, et la réponse varie d’un immeuble à l’autre. Un établissement qui prépare ou vend des denrées doit en outre se protéger des nuisibles au titre du règlement (CE) 852/2004. Côté logement, notre article [nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) passe les cas en revue.',
    ],
  },
  faq: [
    { q: 'Combien coûte un traitement contre les fourmis à Puteaux ?', a: 'Un appartement se traite dès **120 € TTC**. Un plateau de bureaux, un hôtel, une boutique ou une maison demandent un devis, gratuit lui aussi. Indiquez la surface, le nombre de pièces où vous avez vu des fourmis et vos heures d’ouverture, s’il y en a.' },
    { q: 'Pouvez-vous intervenir dans une tour de La Défense côté Puteaux ?', a: 'Oui, nous traitons les bureaux comme les appartements. Prévoyez simplement les formalités de l’immeuble : badge, accès au monte-charge, présence d’un gardien ou d’un responsable technique. Plus ces points sont réglés tôt, plus le technicien passe de temps sur la piste et moins à l’accueil.' },
    { q: 'Des fourmis au bureau : peut-on continuer à travailler pendant le traitement ?', a: 'Oui, le gel ne demande pas d’évacuer les locaux. Il est posé en très petites quantités, à l’abri des mains et des passages. Nous préférons tout de même intervenir hors des heures de travail, car il faut déplacer des caissons et regarder sous les meubles.' },
    { q: 'Pourquoi les fourmis de notre salle de pause reviennent-elles chaque lundi ?', a: 'Le week-end leur laisse deux jours sans dérangement, avec ce qui traîne depuis le vendredi. Videz la corbeille, rincez l’évier et enfermez le sucre avant de partir. Si la file reparaît malgré cela, le problème est ailleurs : un nid proche et un passage ouvert, que l’on ne supprime pas avec une éponge.' },
    { q: 'Je suis client d’un hôtel à Puteaux et je vois des fourmis : que dois-je faire ?', a: 'Prévenez la réception tout de suite et demandez à changer de chambre si cela vous gêne. Fermez vos provisions et secouez vos sacs avant de partir. N’achetez pas de bombe : le traitement appartient à l’établissement, et un produit pulvérisé compliquerait la recherche de la colonie.' },
    { q: 'Mon logement de Puteaux est vide en semaine : faut-il vider les placards ?', a: 'Vider n’est pas nécessaire, mais tout doit être fermé. Sucre, céréales, croquettes et confitures vont dans des boîtes à couvercle, et la poubelle descend avant le départ. Laissez une clé à une personne de confiance si une pose de gel est en cours, pour qu’elle vérifie la piste.' },
    { q: 'Habiter le Haut de Puteaux, sur un ancien plateau industriel, change-t-il quelque chose ?', a: 'Pas à lui seul. Les usines ont cédé la place à des logements de styles très divers, de la brique des années 1950 aux copropriétés récentes. C’est votre immeuble qui compte : âge des joints, pieds de façade plantés, gaines. L’histoire du terrain n’indique pas où se trouve un nid.' },
    { q: 'La Seine a inondé Puteaux en 1910 : l’humidité attire-t-elle les fourmis dans le Bas ?', a: 'L’humidité intéresse surtout une espèce, la charpentière, et seulement si elle touche du bois. Une cave de béton humide ne la concerne pas. Regardez plutôt une porte de cave gonflée, des étagères contre un mur froid ou un vieux plancher : de la sciure à leur pied serait un vrai indice.' },
    { q: 'Je cultive des herbes sur mon rebord de fenêtre à Puteaux : dois-je les jeter à cause des fourmis ?', a: 'Non, gardez-les. Soulevez les pots, videz les soucoupes et regardez si des ouvrières entrent et sortent du terreau. Une colonie installée dans un bac peut recevoir un traitement ciblé. Si les fourmis ne font que passer, c’est la fenêtre qu’il faut examiner, pas le basilic.' },
    { q: 'Dans une tour, faut-il prévenir le gestionnaire ou vous appeler d’abord ?', a: 'Faites les deux dans la foulée, si le logement ou le bureau est à vous seul. Le gestionnaire doit savoir, car une gaine peut relier plusieurs étages. De notre côté, une photo nous permet de dire si l’espèce paraît venir du dehors ou vivre dans le bâtiment. Sa réponse et la nôtre se complètent.' },
    { q: 'Faut-il arrêter le ménage pendant que le gel agit ?', a: 'Non, il faut seulement contourner quelques points. Continuez à laver les tables, les sols et l’évier, sans frotter les endroits désignés ni javelliser la piste. Au bureau, affichez une note près du placard à produits : la personne qui nettoie n’était sans doute pas là le jour de la pose.' },
    { q: 'Un collègue a déjà pulvérisé un insecticide : votre traitement marchera-t-il quand même ?', a: 'Oui, mais il faudra peut-être décaler la pose ou changer d’emplacement. Dites-nous le produit, le jour et l’endroit. L’université de Californie explique que ces pulvérisations tuent les ouvrières visibles et laissent le nid intact : la colonie est donc encore là, avec une piste brouillée.' },
    { q: 'Un fumigène déclenché le samedi peut-il régler le problème avant le lundi ?', a: 'Non, il faut s’attendre à une déception. L’université du Kentucky constate que les diffuseurs automatiques n’atteignent pas les insectes cachés. Dans des locaux de travail, vous auriez en plus des tables et des claviers à laver, avec une reine toujours en place. Un traitement par appât se remarque moins, mais il va plus loin.' },
    { q: 'En combien de temps retrouve-t-on une salle de pause ou une cuisine sans fourmis ?', a: 'Une première baisse apparaît en général sous **48 h**. L’université de Californie parle de 5 à 10 jours pour un net recul, et de plusieurs semaines pour la colonie entière. Voir quelques ouvrières la première semaine n’a donc rien d’un échec : ce sont elles qui livrent l’appât.' },
    { q: 'Que se passe-t-il si les fourmis reviennent après votre passage ?', a: 'Vous nous appelez, et nous revenons si elles reparaissent dans une zone traitée, pendant **un an**. Gardez l’attestation avec les papiers du logement ou du local. Elle précise ce qui a été fait, ce qui évite de tout reprendre à zéro lorsque l’interlocuteur a changé.' },
    { q: 'Avez-vous une solution pour une urgence un dimanche à Puteaux ?', a: 'Oui, nous intervenons sept jours sur sept, soirée comprise. Appelez le **07 68 07 72 19** et dites ce qui presse : une chambre d’enfant, une ouverture de commerce, un groupe attendu à l’hôtel. Nous vous proposons un créneau selon les tournées du jour et vous disons quoi faire en attendant.' },
    { q: 'Le véhicule de votre société sera-t-il reconnaissable devant l’hôtel ou l’immeuble ?', a: 'Non, si vous demandez un véhicule banalisé au moment de la réservation. C’est utile devant une réception ou une vitrine. À l’intérieur, le technicien peut aussi se présenter à une personne précise plutôt qu’à l’accueil : il suffit de nous donner son nom.' },
    { q: 'Comment savoir si ce sont bien des fourmis et non un autre insecte ?', a: 'Passez d’abord par notre outil [identifier un nuisible](/identifier-nuisible), photo en main. Les espèces d’Île-de-France sont décrites sur la page [fourmis](/fourmis). Dans le doute, enfermez un spécimen dans un tube ou un petit pot et envoyez-nous sa photo.' },
    { q: 'Traitez-vous les fourmis à Courbevoie, Nanterre ou Suresnes ?', a: 'Oui, dans toutes les communes voisines de Puteaux : [Courbevoie](/fourmis/courbevoie) au nord, [Nanterre](/fourmis/nanterre) à l’ouest, [Suresnes](/fourmis/suresnes) au sud et [Neuilly-sur-Seine](/fourmis/neuilly-sur-seine) de l’autre côté du fleuve. Le bois de Boulogne, à Paris, borde aussi la commune par la Seine.' },
    { q: 'Que dois-je préparer avant la visite du technicien ?', a: 'Dégagez l’accès à l’évier, aux plinthes et aux bas de fenêtres, sans rien nettoyer sur la piste. Dans des locaux professionnels, prévoyez les clés des placards techniques et le nom de la personne qui gère l’entretien. Notre page [traitement des fourmis](/services/fourmis) décrit le déroulement complet.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_PUT,
    WIKI_PUT,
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
      titre: 'Se débarrasser des fourmis à Puteaux (92800) : 7 repères pour le logement, le bureau et la chambre',
      points: [
        '**Logement** : dès 120 € TTC pour un appartement, devis gratuit ([tarifs fourmis](/tarifs/fourmis)).',
        '**Bureau** : passage possible une fois les équipes parties, sur devis.',
        '**Hôtel** : on regarde la chambre signalée et celles qui l’entourent.',
        '**Un seul principe** : le gel que les ouvrières rapportent jusqu’à la reine.',
        '**Un seul interdit** : la bombe, qui vide la piste sans vider le nid.',
        '**Un délai** : du mieux en général sous 48 h, quelques semaines pour toute la colonie.',
        '**Une garantie** : un an sur les zones traitées, avec une attestation.',
      ],
    },
    barometre: 'Les tailles, les délais et les habitudes des fourmis cités ici proviennent d’universités et d’encyclopédies ; les nombres de logements, de ménages et de chambres d’hôtel, de l’Insee. Aucun de ces chiffres ne mesure la présence de fourmis à Puteaux. Les références complètes sont rangées en fin de page.',
    interventionNote: 'La file passe par votre cuisine plutôt que par une salle de pause ? Commencez par notre guide [fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser). Vous gérez un établissement ? La page [professionnels](/professionnels) présente nos interventions.',
    methodes: {
      titre: 'Traitement anti-fourmis à Puteaux : cinq outils, réglés sur la vie du lieu',
      intro: 'Les moyens restent identiques d’une adresse à l’autre. Le réglage du traitement, lui, change.',
      items: [
        { t: 'Le gel, à l’abri du ménage', x: 'Chez vous, il tient derrière une plinthe. Dans un bureau, il doit aussi échapper au chariot d’entretien. Nous choisissons des endroits que l’on ne nettoie pas, tout près de la file.' },
        { t: 'Le nid, quand on y accède', x: 'Bac planté, bois creusé, dalle extérieure : un traitement ciblé peut y être appliqué directement. Il s’ajoute à l’appât et contribue à l’élimination de la colonie.' },
        { t: 'Le joint, après le calme', x: 'Traversées de câbles, tuyaux de kitchenette, bas de porte vitrée : l’université du Kentucky invite à calfeutrer ces passages. Nous le faisons une fois la circulation tarie.' },
        { t: 'La consigne écrite', x: 'Trois lignes affichées près de l’évier évitent qu’un remplaçant efface en une minute ce que les fourmis transportent depuis deux jours.' },
        { t: 'Ce que nous laissons de côté', x: 'Pas de brouillard d’insecticide dans une chambre, pas d’aérosol sur un clavier. Les ouvrières tomberaient, la reine continuerait de pondre.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Puteaux : pourquoi nous confier un logement, un étage ou un établissement ?',
      items: [
        { t: 'Des horaires larges', x: 'Soirs et week-ends compris, pour travailler quand les lieux se libèrent.' },
        { t: 'Un devis avant tout', x: 'Vous connaissez le prix et le périmètre avant de réserver, sans avoir payé pour le demander.' },
        { t: 'Une espèce nommée', x: 'Nous ne posons pas d’appât au hasard : la fourmi est identifiée avant le choix du produit.' },
        { t: 'Des techniciens certifiés', x: 'Le Certibiocide encadre l’emploi des produits professionnels. Chacun de nos intervenants le détient.' },
        { t: 'De la discrétion', x: 'Véhicule banalisé sur demande, échanges avec la seule personne que vous désignez.' },
        { t: 'Un papier utile', x: 'L’attestation convient au bailleur, au syndic, à un service hygiène ou à la direction d’un site.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Puteaux : consignes pour chez vous, consignes pour le bureau',
      faire: [
        '**Chez vous** : vider et rincer la poubelle de cuisine.',
        '**Au bureau** : ouvrir les tiroirs à goûter et trier ce qui s’y trouve.',
        '**À l’hôtel** : bloquer la chambre et noter ses voisines.',
        '**Partout** : écrire l’heure à laquelle la file est la plus fournie.',
        '**Partout** : garder un spécimen dans un pot fermé.',
      ],
      eviter: [
        '**Chez vous** : inonder le dessous d’évier de vinaigre.',
        '**Au bureau** : distribuer un aérosol à chaque étage.',
        '**À l’hôtel** : relouer la chambre sans prévenir le technicien.',
        '**Partout** : boucher le trou avant que l’on ait vu où il mène.',
        '**Partout** : changer tous les meubles de place la veille.',
      ],
      note: 'Si plusieurs personnes utilisent la pièce, prévenez-les toutes. Une seule qui « rend service » avec une bombe insecticide peut retarder le résultat pour les autres.',
    },
    tarifsIntro: 'À Puteaux, le devis dépend de l’usage du lieu autant que de sa surface : nombre de pièces visitées par les fourmis, accès au nid, horaires possibles. Un appartement se traite dès 120 € TTC. Bureaux, hôtels, commerces et maisons sont étudiés sur devis gratuit.',
    garantie: {
      titre: 'Fourmis de retour à Puteaux : une garantie d’un an qui ne dépend pas de votre emploi du temps',
      paras: [
        'Vous rentrez de congés, les bureaux rouvrent, la saison hôtelière reprend : c’est à ces moments-là que l’on redécouvre une pièce. Si des fourmis y circulent de nouveau et que la zone a été traitée depuis moins de douze mois, un appel suffit. Nous revenons examiner la piste et compléter le travail.',
        'Il arrive que la nouvelle file vienne d’ailleurs : un étage jamais inspecté, une porte dont le joint a lâché, un bac tout juste livré. Nous vous dirons alors ce qui relève de la garantie et ce qui demande un autre devis ou une réparation.',
      ],
    },
    pros: {
      titre: 'Bureaux, hôtels, commerces et résidences de Puteaux : organiser la lutte contre les fourmis',
      intro: 'Dans un lieu partagé, le produit ne fait que la moitié du travail. L’autre moitié consiste à savoir qui regarde, qui note et qui appelle.',
      items: [
        { t: 'Plateaux de bureaux', x: 'Un référent par étage, un placard à sucre fermé, une visite le soir. Nous passons en revue cuisine, imprimantes, faux planchers accessibles et plantes.' },
        { t: 'Hôtels et résidences de tourisme', x: 'Un registre par chambre permet de repérer une colonne montante. Le traitement se cale entre deux séjours, kitchenette comprise.' },
        { t: 'Restaurants et métiers de bouche', x: 'Intervention hors service, appâts loin des denrées, attestation à classer avec le plan de maîtrise sanitaire prévu par le règlement (CE) 852/2004.' },
        { t: 'Syndics, bailleurs et foyers', x: 'Un mot dans le hall, une semaine pour répondre, puis une visite groupée des logements concernés et des gaines qui les relient.' },
      ],
    },
    prevention: {
      titre: 'Prévenir les fourmis à Puteaux : une habitude par moment de la semaine',
      items: [
        { t: 'Le lundi', x: 'Regardez sous l’évier avant de lancer le café. Une première éclaireuse se repère mieux quand la pièce est calme.' },
        { t: 'Le midi', x: 'Au bureau, déjeunez à une table plutôt qu’au clavier : les miettes y sont plus faciles à ramasser.' },
        { t: 'Le jeudi', x: 'Videz les soucoupes, soulevez un pot, vérifiez que nulle tige ne touche la façade.' },
        { t: 'Le vendredi soir', x: 'Poubelles descendues, fruits rangés, évier sec : le week-end devient bien moins intéressant pour une colonie.' },
        { t: 'Au changement d’heure', x: 'Deux fois l’an, passez la main sur les joints de portes et de fenêtres. Ce qui laisse filtrer l’air laisse entrer une ouvrière.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Puteaux (92800) : quand la journée ou la nuit ne peut pas attendre',
      paras: [
        'Fourmis ailées dans une chambre louée le soir même, colonne dans un local alimentaire, lit d’enfant touché : ces **urgences** ont en commun une échéance. Dites-la dès le début de l’appel, au **07 68 07 72 19**. Nous cherchons un créneau, le week-end aussi, et nous vous indiquons ce qui peut attendre.',
        'D’ici là, isolez la pièce, retirez la nourriture et laissez la file circuler. Un **exterminateur** apprend davantage d’une piste vivante que d’un sol lavé à grande eau. Si les insectes portent des ailes, lisez aussi [fourmis volantes dans la maison](/blog/fourmis-volantes-maison).',
      ],
    },
    mairieNote: 'La mairie de Puteaux n’a pas à traiter les fourmis d’un logement, d’un bureau ou d’un hôtel : adressez-vous au bailleur, au syndic ou à l’exploitant. Elle peut en revanche vous orienter si un logement dégradé reste sans réponse malgré vos courriers.',
  },
}

export default fiche
