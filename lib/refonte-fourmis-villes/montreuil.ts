// Fourmis à Montreuil (93100) : page refondue le 23/12/2026, écrite pour la ville. Angle : une ville de murs et de pente.
// Faits : geo.api.gouv.fr, dossier complet Insee (RP 2023), Wikipédia (dossier maquettes/outils/derat-blocs/dossiers/montreuil.txt).
// Aucune mention de Tapinoma. Pas de lien vers la page département (absente).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('93048', 'Montreuil')
const INSEE = { label: 'Insee, dossier complet, Montreuil (93048) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-93048' }
const WIKI_MTR = wiki('Montreuil (Seine-Saint-Denis)', 'relief, sols argileux et anciennes carrières, Haut et Bas-Montreuil, quartiers, habitat, parcs, murs à pêches')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Montreuil a longtemps vécu de ses murs : ils gardaient la chaleur pour les pêchers. Une fourmi voit les choses autrement. Un vieil enduit fendu, un muret de jardin, le seuil d’un ancien atelier, et la voilà chez vous. Avant de déposer la moindre goutte d’appât, nous cherchons donc par quel mur elle passe, et où loge sa reine.',
  societe: {
    titre: 'Société de désinsectisation à Montreuil (93100) : une ville de murs, donc de passages',
    paras: [
      'Avec **111 934 habitants** sur **8,91 km²**, Montreuil est la deuxième ville de Seine-Saint-Denis et la quatrième d’Île-de-France. La commune se partage entre le **Bas-Montreuil**, au sud-ouest, collé à Paris, et le **Haut-Montreuil**, au nord et à l’est, posé sur le plateau. Entre les deux, une pente, et donc des terrains où la terre du jardin peut se trouver plus haut que le sol de la cuisine.',
      'Ce relief compte pour une **société de désinsectisation**. Une file de fourmis qui surgit derrière un évier n’a pas la même origine dans un ancien atelier du bas, dans un pavillon du plateau ou au sixième étage d’une cité. Wikipédia décrit un tissu pavillonnaire très mélangé : fermes et maisons maraîchères, maisons ouvrières en briquettes, demeures en meulière, pavillons standardisés. Chaque matériau vieillit à sa façon, et chaque défaut fait une porte.',
      'Nos techniciens viennent de **Saint-Maurice**, sept jours sur sept, soirs et week-ends compris. Si ce que vous voyez n’est pas une fourmi, d’autres pages concernent votre ville : [punaises de lit à Montreuil](/punaises-de-lit/montreuil), [dératisation à Montreuil](/deratisation/montreuil), [nid de guêpes à Montreuil](/destruction-nid-guepes/montreuil) et [nid de frelons à Montreuil](/destruction-nid-frelon/montreuil).',
    ],
  },
  chiffres: [
    { valeur: '7 720', texte: 'maisons à Montreuil en 2023, soit 14,2 % des logements. L’Insee compte des toits, pas des fourmilières, mais une maison a un pied de mur, un seuil et parfois une terrasse à surveiller.', source: INSEE },
    { valeur: '17,3 %', texte: 'des résidences principales achevées avant 2021 datent d’avant 1946 (8 640 sur 49 845). Dans ces murs anciens, nous regardons d’abord les joints, les plinthes et les bois.', source: INSEE },
    { valeur: '5 000 à 15 000', texte: 'fourmis noires dans une seule colonie, selon la saison. Les vingt ouvrières visibles sur le plan de travail ne sont que l’équipe envoyée aux courses.', source: WIKI_LASIUS },
    { valeur: '5 à 10 jours', texte: 'pour voir nettement moins de fourmis avec un appât, d’après l’université de Californie. Pour la colonie entière, il faut parfois compter plusieurs semaines.', source: UC_IPM_FOURMIS },
  ],
  quartiers: {
    titre: 'Fourmis à Montreuil, du Bas au Haut : cinq secteurs, cinq façons de chercher le nid',
    intro: 'La limite entre les deux Montreuil suit la topographie, et notre recherche la suit aussi. En bas, on inspecte des cours, des appentis et des rez-de-chaussée. En haut, des jardins, des dalles et des immeubles chauffés. Voici ce que nous regardons dans cinq secteurs.',
    zones: [
      {
        nom: 'Le Bas-Montreuil : ateliers, cours et appentis',
        texte: 'Anciens ateliers, petites cours et toits de tuiles se touchent dans ce quartier voisin de Paris, de Bagnolet, de Saint-Mandé et de Vincennes. Quand un atelier devient un logement, le sol de la cour et celui de la cuisine se retrouvent presque au même niveau. Une colonie logée sous un pavage n’a plus qu’un seuil à franchir. Nous partons de la pièce touchée, puis nous sortons vérifier le bas de la porte, le caniveau et l’appentis mitoyen.',
        photo: photoVille('montreuil', 'toits-bas-montreuil.jpg', 'Vue plongeante sur des toits de tuiles rouges, des appentis de tôle et des jardins, puis les immeubles du Bas-Montreuil, au coucher du soleil', 'Le **Bas-Montreuil** vu d’en haut : tuiles, appentis et jardins imbriqués, avec des murs que plusieurs voisins partagent.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Vue_Bas_Montreuil_depuis_Rue_Ravins_-_Montreuil_(FR93)_-_2020-10-22_-_2.jpg'),
      },
      {
        nom: 'Les murs à pêches : un vieux plâtre et des potagers',
        texte: 'Les horticulteurs montreuillois palissaient leurs pêchers contre des murs qui les protégeaient du froid. Il en reste des pans, certains étayés, au milieu de parcelles cultivées. Dehors, les fourmis y ont toute leur place : l’université du Kentucky rappelle qu’elles aèrent la terre et recyclent les débris. Nous ne traitons pas un potager pour le principe. En revanche, si votre maison s’appuie sur un mur ancien et qu’une file en sort pour gagner la cuisine, c’est ce point précis qu’il faut étudier.',
        photo: photoVille('montreuil', 'mur-peches-etaye.jpg', 'Pan de vieux mur à pêches effondré soutenu par des madriers croisés, devant un potager fleuri et des tas de végétaux, à Montreuil', 'Un **mur à pêches** étayé : moellons, plâtre et vides. Au potager, on laisse les fourmis travailler.', 'Patrick.charpiat', 'CC BY-SA 2.5', 'https://commons.wikimedia.org/wiki/File:Murp%C3%AAche3.JPG'),
      },
      {
        nom: 'Le Bel-Air : le confort des immeubles chauffés',
        texte: 'Le quartier du Bel-Air réunit la cité du même nom et celle des Grands Pêchers, au bord du parc des Beaumonts. Dans un logement collectif, la question change : une fourmi minuscule et jaune, présente en janvier comme en juillet, ne vient pas de la pelouse. Il peut s’agir de la fourmi pharaon. Nous demandons alors si d’autres paliers en voient, car traiter un appartement sur cinq laisse le reste de la colonie tranquille.',
        photo: photoVille('montreuil', 'chateau-d-eau-bel-air.jpg', 'Le château d’eau du Bel Air sur ses piliers de béton, devant des immeubles, à Montreuil', 'Le **château d’eau du Bel-Air** et ses voisins de béton : en étage, une fourmi vue en plein hiver mérite une photo.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_Eau_Bel_Air_Montreuil_Seine_St_Denis_1.jpg'),
      },
      {
        nom: 'Montreau et les Ruffins : brique, clôtures et jardins',
        texte: 'À l’est de la commune, autour du parc Montreau et des Ruffins, on croise aussi bien des tours que des pavillons. Côté pavillon, notre visite commence dehors : pied de la façade, bordure de terrasse, poteaux de clôture, abri de jardin. Un bois posé à même une terre humide peut intéresser la charpentière ; un joint de brique creusé suffit à la fourmi noire. Le mortier se refait après le traitement, une fois la colonie éteinte. Dans une tour, la visite démarre au contraire à l’intérieur, par la cuisine et la salle d’eau.',
        photo: photoVille('montreuil', 'chapelle-des-ruffins.jpg', 'La petite chapelle de brique rouge à clocheton et statue de Saint-Charles des Ruffins, derrière une palissade', 'La **chapelle des Ruffins**, tout en brique : sur ce matériau, l’état des joints compte plus que l’âge du mur.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Chapelle_St_Charles_Ruffins_Montreuil_Seine_St_Denis_1.jpg'),
      },
      {
        nom: 'La Noue et le Clos français : au bord des Guilands',
        texte: 'Le nom de la Noue viendrait d’un mot celtique désignant un terrain marécageux, avance Wikipédia. Aujourd’hui, le quartier côtoie le parc des Guilands et Bagnolet. Un rez-de-chaussée proche d’une pelouse peut voir arriver des ouvrières par une porte-fenêtre ou un balcon bas, alors que le troisième étage n’en verra aucune. Lors du diagnostic, le numéro de l’étage nous renseigne donc autant que la couleur de l’insecte.',
        photo: photoVille('montreuil', 'parc-des-guilands.jpg', 'La grande pelouse et le chemin du parc Jean-Moulin Les Guilands, avec un bâtiment coloré au loin', 'La pelouse du **parc des Guilands** : une fourmi des gazons a sa place dans l’herbe, pas dans votre séjour.', '*_* (Flickr)', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Parc_d%C3%A9partemental_Jean-Moulin_les_Guilands_@_Bagnolet_@_Paris_(31300691662).jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quelles fourmis avez-vous à Montreuil ? Une règle et une photo suffisent presque',
    intro: 'Posez l’insecte mort à côté d’une règle d’écolier. Sa longueur écarte déjà deux espèces sur quatre, et sa couleur règle en général le reste. Ce tri n’a rien d’un caprice de spécialiste : l’appât, l’endroit où le poser et la suite des opérations en dépendent.',
    items: [
      {
        nom: 'La noire des jardins (Lasius niger), 3 à 5 mm',
        texte: 'C’est elle que l’on soupçonne quand une file brun-noir traverse le carrelage au printemps. Son nid est en terre, sous une dalle, au pied d’un mur ou dans un joint. Sa force tient à sa reine : une vingtaine d’années de vie, et jusqu’à **28 ans et 8 mois** en laboratoire. Écraser les ouvrières n’y change rien, car la ponte continue. Le traitement doit donc parvenir jusqu’à elle.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire** : dans une maison montreuilloise à jardin, on cherche son nid au pied des murs.' },
      },
      {
        nom: 'La pharaon (Monomorium pharaonis), 1,5 à 2,5 mm',
        texte: 'Jaune pâle, presque transparente sur un évier clair, elle passe facilement pour une poussière qui bouge. Elle ne connaît pas l’hiver, puisqu’elle habite toute l’année les **immeubles chauffés**. Dans une ville où 83,4 % des logements sont des appartements, la photo rapprochée devient précieuse. Si le diagnostic se confirme, le travail se prépare avec le gestionnaire, logement par logement.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : dans un immeuble de Montreuil, on la cherche près des tuyaux et des plinthes, en toute saison.' },
      },
      {
        nom: 'La charpentière (Camponotus ligniperda), 7 à 15 mm',
        texte: 'Impossible de la manquer : une ouvrière peut dépasser un centimètre et la reine approche **19 mm**. Elle ne mange pas le bois, elle y creuse des galeries, et choisit pour cela une pièce **humide ou abîmée**. Appui de fenêtre, poutre d’ancien atelier sous une toiture qui goutte, poteau d’abri : la sciure tombée au sol donne l’adresse. Ses fourmis ailées sortent surtout en mai et juin, parfois jusqu’en août.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **charpentière** : à Montreuil comme ailleurs, sa présence invite à chercher une fuite avant tout.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium), petite et brun foncé',
        texte: 'Elle aime les pelouses, les dalles et les pavés. Devant une maison du plateau, elle fait remonter du sable fin entre deux carreaux de terrasse, et ce spectacle n’appelle aucune intervention. Nous changeons d’avis si elle franchit une baie vitrée ou s’installe sous un seuil. Il faut alors traiter l’entrée et laisser en paix le reste du jardin.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : un petit cratère de sable sur une terrasse montreuilloise trahit sa présence.' },
      },
    ],
  },
  local: {
    titre: 'Argile, pente et façades fendues : comment les fourmis trouvent leur entrée à Montreuil',
    paras: [
      'Le sous-sol montreuillois bouge. Wikipédia signale des **terrains argileux** qui se rétractent ou gonflent, et d’**anciennes carrières de gypse**, avec un risque de tassement. La sécheresse de 2003 a endommagé des habitations de la ville, au point que l’État a officiellement reconnu le sinistre. Une fissure au bas d’un mur n’attire pas les fourmis par elle-même, mais elle leur ouvre un couloir : deux ou trois millimètres suffisent à une petite ouvrière.',
      'Nous ne sommes pas experts en bâtiment. Une lézarde qui s’élargit relève d’un professionnel de la construction, et nous vous le dirons franchement. Notre rôle est plus modeste : remonter la file des ouvrières jusqu’au point où elle disparaît, puis vous montrer du doigt la fente, le tour de tuyau ou le bas de porte concerné. L’université du Kentucky recommande elle aussi de remonter la piste, puis de calfeutrer les ouvertures.',
      'L’eau joue aussi son rôle. Aucun cours d’eau ne traverse la commune, mais des **inondations pluviales** ponctuelles peuvent survenir, car les sols sont fortement imperméabilisés. Après un gros orage, regardez les bois restés mouillés : porte de cave, bas d’huisserie, plancher d’abri. Un bois qui sèche vite n’intéresse guère la charpentière ; un bois gorgé d’eau pendant des semaines, si. Dans une cave montreuilloise, commencez par les étagères et les cadres de porte qui touchent le sol, puis remontez vers l’escalier.',
      'Reste la ville verte. Le parc Montreau, les Beaumonts et les Guilands offrent aux colonies tout l’espace dont elles ont besoin, et les deux derniers sont classés Natura 2000. Habiter en face d’une pelouse ne condamne donc personne à vivre avec des fourmis dans le sucrier. Pour comprendre comment une colonie s’organise, de la ponte à l’essaimage, lisez notre article sur [le mode de vie et la reproduction des fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Montreuil (93100) : remonter la file, puis nourrir le nid',
    etapes: [
      { t: 'Vous nous racontez la file', x: 'D’où sort-elle, où va-t-elle, à quelle heure la voyez-vous ? Ajoutez une photo nette sur WhatsApp et le type de logement. Un appartement se traite **dès 120 € TTC** ; une maison, un jardin ou un local professionnel reçoit un devis gratuit, établi d’après vos images ([les prix en détail](/tarifs/fourmis)).' },
      { t: 'Nous suivons le mur', x: 'Le technicien identifie l’espèce, puis longe la plinthe, le bas des meubles et la façade. Dans une maison en pente, il compare le niveau du sol dehors avec celui de la pièce : une cuisine semi-enterrée a parfois un jardin derrière son carrelage. Ce détail explique parfois pourquoi le problème revient chaque année au même endroit, malgré les produits du commerce.' },
      { t: 'L’appât part avec les ouvrières', x: 'Un **gel appât professionnel**, choisi pour l’espèce, est déposé en petits points au bord de la piste. Les ouvrières l’emportent et le partagent au nid, reine comprise : c’est ainsi que l’on obtient l’élimination de la colonie. Si le nid est accessible, sous une dalle ou dans une boiserie, un traitement ciblé complète le gel. Nos techniciens sont titulaires du **Certibiocide**.' },
      { t: 'On rebouche, on contrôle', x: 'La baisse se remarque en général sous **48 h**, la fin de la colonie demande davantage de patience. Les passages repérés sont colmatés ou vous sont signalés. Un contrôle et un second passage ont lieu si besoin. Vous disposez d’une **garantie d’un an** et d’une attestation, utile auprès d’un syndic ou d’un bailleur.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Montreuil (93100) : cinq situations types, du loft au pavillon',
    cas: [
      { t: 'Situation type : le loft de plain-pied', x: 'Imaginons un ancien atelier transformé en logement, avec une large porte vitrée sur cour. Des fourmis noires suivent le rail métallique et rejoignent l’îlot de cuisine. On traite au ras du rail et sous les pavés voisins, puis on remplace le joint bas de la porte, écrasé par les passages.' },
      { t: 'Situation type : la cuisine contre le talus', x: 'Dans une maison bâtie sur la pente, le mur du fond retient la terre du voisin. La file sort d’une prise ou d’un angle de carrelage. Inutile de creuser chez le voisin : l’appât est placé à la sortie, les ouvrières se chargent du transport, et le passage est rebouché une fois le calme revenu.' },
      { t: 'Situation type : la poutre qui poudre', x: 'Sous un toit d’atelier, un petit tas de sciure réapparaît après chaque coup de balai. De grosses fourmis sombres circulent le soir. Deux chantiers se suivent alors : le traitement des galeries par nos soins, la réparation de la fuite et du bois par un couvreur ou un charpentier.' },
      { t: 'Situation type : trois paliers, une même fourmi jaune', x: 'Des locataires d’une résidence découvrent, en discutant, qu’ils ont tous de minuscules fourmis dans la salle de bains. Un seul traitement chez l’un d’eux ne suffirait pas, puisque la colonie circule par les gaines et derrière les plinthes. Nous proposons au bailleur une intervention groupée, avec un gel identique dans chaque logement concerné.' },
      { t: 'Situation type : la terrasse couverte de petits cônes de sable', x: 'Les dalles posées sur sable se soulèvent par endroits et des fourmis brunes s’activent dessous. Tant que rien n’entre, notre conseil est gratuit : balayez, regarnissez les joints et observez. Si une colonne passe la baie, le seuil est traité.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis dans un logement loué à Montreuil : à qui écrire, qui règle la facture ?',
    paras: [
      'Près de deux ménages montreuillois sur trois sont locataires (**62,5 %**), dont 31,1 % des ménages de la ville en HLM. La loi du 6 juillet 1989, article 6, demande au bailleur un logement **décent**, sans espèces nuisibles ni parasites. Dès les premières files, écrivez-lui avec la date, la pièce et deux photos. Ce courrier daté compte plus qu’un appel dont il ne reste rien. Précisez aussi si les fourmis étaient déjà là à votre arrivée, si un voisin en voit, et si un bois ou un mur vous semble abîmé.',
      'La réponse dépend ensuite de l’origine. Une boiserie pourrie, une façade fissurée ou plusieurs logements atteints orientent vers le propriétaire ou la copropriété. Une file apparue en cours de bail, attirée par des denrées ouvertes, se discute davantage. En cas de désaccord, l’ADIL renseigne gratuitement et un conciliateur de justice peut aider à trouver un accord.',
      'Dans les parties communes, c’est le syndic ou le bailleur qui commande le traitement ; la dépense de désinsectisation peut figurer parmi les charges récupérables. Pour les cas mêlant voisin, copropriété et bail, notre article [qui paie en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie) détaille les démarches.',
    ],
  },
  faq: [
    { q: 'Ma maison de Montreuil est adossée à un ancien mur à pêches : les fourmis peuvent-elles vivre dedans ?', a: 'Oui, c’est possible : un enduit décollé et des moellons disjoints laissent des vides où la fourmi noire des jardins peut loger. Cela ne justifie pas de traiter tout le mur. Nous cherchons l’endroit où la file entre chez vous et nous posons l’appât à cet endroit.' },
    { q: 'Combien coûte un traitement contre les fourmis à Montreuil ?', a: 'Comptez à partir de **120 € TTC** pour un appartement. Une maison avec jardin, une copropriété ou un commerce fait l’objet d’un devis gratuit sur photo. Les éléments qui comptent sont détaillés sur la page [prix du traitement des fourmis](/tarifs/fourmis).' },
    { q: 'J’ai emménagé dans un ancien atelier du Bas-Montreuil : pourquoi des fourmis chaque printemps ?', a: 'Un logement de plain-pied sur cour offre peu d’obstacles. Une colonie installée sous les pavés ou contre un mur mitoyen retrouve la même entrée d’une année à l’autre, tant que la reine pond. Le gel vise la colonie, le joint de porte ferme la route ensuite.' },
    { q: 'Une fissure est apparue au bas de ma façade et des fourmis en sortent : que faire d’abord ?', a: 'Photographiez la fissure avec une règle, sans la boucher. Nous traitons les fourmis par ce passage, puis il peut être refermé. Si elle s’allonge ou s’élargit, faites-la examiner par un professionnel du bâtiment : les sols argileux de Montreuil justifient cette prudence.' },
    { q: 'Je vis au septième étage au Bel-Air : d’où viennent des fourmis à cette hauteur ?', a: 'Probablement de l’immeuble lui-même, plutôt que du parc. Des fourmis minuscules et jaune pâle font penser à la pharaon, qui habite les bâtiments chauffés. Une plante rempotée ou un bac de balcon peut aussi abriter des fourmis noires. La photo tranche entre ces deux pistes.' },
    { q: 'Le parc des Beaumonts ou celui des Guilands envoient-ils des fourmis chez les riverains ?', a: 'Un parc n’envoie rien : ses colonies ont leur propre terrain. Les fourmis qui entrent dans un rez-de-chaussée viennent en règle générale d’un nid bien plus proche, sous la terrasse, dans la jardinière ou contre la façade. C’est là que nous cherchons.' },
    { q: 'Faut-il détruire les fourmilières de mon potager montreuillois ?', a: 'Non, sauf si elles entrent dans la maison ou abîment une boiserie. Au jardin, l’université du Kentucky leur reconnaît un rôle utile : elles aèrent la terre, recyclent les débris et chassent de petits insectes. Gardez votre budget pour la cuisine.' },
    { q: 'Mon pavillon est en meulière : comment trouver l’entrée des fourmis dans un mur aussi irrégulier ?', a: 'En regardant bouger les fourmis plutôt que le mur. Par temps doux, suivez une ouvrière chargée : elle rentre au nid. Repérez à la craie l’endroit où elle disparaît, sans rien reboucher, et montrez-nous cette marque.' },
    { q: 'Un restaurant de la Croix de Chavaux doit-il fermer pendant le traitement ?', a: 'Pas forcément. Nous convenons d’un passage hors service et le gel est posé loin des denrées et des plans de travail. Le règlement (CE) 852/2004 impose aux commerces alimentaires de maîtriser les nuisibles ; notre attestation se range dans votre dossier d’hygiène.' },
    { q: 'Après un orage, j’ai vu de grosses fourmis près de la porte de ma cave : est-ce lié à l’eau ?', a: 'Cela peut l’être. La charpentière recherche un bois humide ou abîmé, et une porte de cave qui a trempé en fait partie. Laissez sécher, cherchez de la sciure au sol et envoyez-nous une photo de l’insecte à côté d’une pièce.' },
    { q: 'Nous sommes plusieurs voisins à partager une cour à Montreuil : qui faut-il traiter ?', a: 'Le logement où les fourmis entrent, et le nid s’il se trouve dans la partie commune. Le plus simple est de comparer vos observations sur un plan de la cour, puis de prévenir le syndic. Une seule intervention coordonnée vaut mieux que trois bombes achetées chacun de son côté.' },
    { q: 'Pouvez-vous intervenir en urgence un dimanche à Montreuil ?', a: 'Oui, nous travaillons sept jours sur sept, soirées comprises. Appelez le **07 68 07 72 19** et décrivez la pièce touchée. L’heure dépend du planning. En attendant notre traitement, mettez la nourriture sous couvercle et ne pulvérisez rien.' },
    { q: 'Le vinaigre et le marc de café font-ils partir les fourmis ?', a: 'Ils ne touchent pas la reine. Laver la piste efface la route pour un moment, puis les ouvrières en cherchent une autre. Ce lavage devient même gênant quand un gel vient d’être posé, car il éloigne les fourmis de l’appât.' },
    { q: 'Pourquoi voit-on parfois plus de fourmis juste après la pose du gel ?', a: 'Parce qu’elles ont trouvé l’appât et viennent le chercher. C’est bon signe. Résistez à l’envie de les écraser : chacune rapporte sa part au nid. La baisse s’observe en général sous 48 h, puis se poursuit.' },
    { q: 'Mon chat dort dans la cuisine : le gel est-il à sa portée ?', a: 'Non, nous le plaçons dans les fentes, derrière les plinthes ou dans des boîtes fermées. Signalez-nous vos animaux avant la visite. À la fin, le technicien vous montre chaque emplacement pour éviter un nettoyage involontaire.' },
    { q: 'Comment savoir si le bois de ma charpente est attaqué par des fourmis ?', a: 'Cherchez une sciure fine et propre sous la poutre, et des fourmis de plus de 7 mm, surtout le soir. Sondez légèrement le bois avec un tournevis : une zone molle indique l’humidité. En cas de doute avec un autre insecte, passez par notre [outil d’identification](/identifier-nuisible).' },
    { q: 'Des fourmis avec des ailes sont sorties de mon plancher : dois-je m’inquiéter ?', a: 'Il faut chercher leur origine. Dehors, un envol est un épisode bref du printemps ou de l’été. Dans une pièce, il indique qu’un nid se trouve probablement dans le bâtiment. Gardez deux individus dans un bocal pour l’identification.' },
    { q: 'Que se passe-t-il si les fourmis reviennent dans l’année ?', a: 'La garantie d’un an s’applique aux zones traitées : prévenez-nous et nous revenons contrôler. Dites-nous aussi ce qui a changé depuis, comme des travaux, une nouvelle terrasse ou un dégât des eaux, car cela aide à comprendre ce retour.' },
    { q: 'Traitez-vous aussi Bagnolet, Vincennes et Fontenay-sous-Bois ?', a: 'Oui. Autour de Montreuil, nous avons une page fourmis pour [Bagnolet](/fourmis/bagnolet), [Saint-Mandé](/fourmis/saint-mande), [Vincennes](/fourmis/vincennes) et [Fontenay-sous-Bois](/fourmis/fontenay-sous-bois). Nous allons également à Romainville, Noisy-le-Sec et Rosny-sous-Bois.' },
    { q: 'Quelles photos envoyer pour obtenir un devis à Montreuil ?', a: 'Trois suffisent : l’insecte de près, la file dans son ensemble, et l’endroit où elle disparaît. Ajoutez l’étage ou la mention « maison ». Envoyez le tout sur WhatsApp ou téléphonez au **07 68 07 72 19** : le devis est gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_MTR,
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
      titre: 'Se débarrasser des fourmis à Montreuil (93100) : ce qu’il faut savoir en 7 lignes',
      points: [
        '**Budget** : dès 120 € TTC en appartement, devis gratuit sur photo pour une maison, un jardin ou un local.',
        '**Réflexe** : ne bouchez pas la fente par où passe la file, elle conduit au nid.',
        '**Cible** : la reine, que les ouvrières nourrissent elles-mêmes avec notre gel appât.',
        '**Particularité montreuilloise** : vieux murs, pente et sols argileux multiplient les petites ouvertures.',
        '**Au jardin** : on laisse vivre les colonies qui n’entrent pas.',
        '**Après** : une attestation et une garantie d’un an sur les zones traitées.',
        '**Contact** : 07 68 07 72 19 ou WhatsApp, sept jours sur sept.',
      ],
    },
    barometre: 'Les tailles, les durées de vie et les délais donnés ici viennent d’encyclopédies et d’universités, les chiffres du logement de l’Insee ; tout est listé en bas de page. Pour comparer d’autres espèces, ouvrez notre guide des [fourmis d’Île-de-France](/fourmis).',
    interventionNote: 'Vous voulez savoir quel produit convient à quelle espèce ? La page [traitement des fourmis](/services/fourmis) présente notre protocole complet.',
    methodes: {
      titre: 'Mur, sol, bois ou immeuble : le traitement anti-fourmis adapté à chaque logement de Montreuil',
      intro: 'Le produit ne fait pas tout. L’endroit où vit la colonie décide de la méthode, et voici comment nous raisonnons.',
      items: [
        { t: 'La colonie est dans le mur', x: 'On ne démolit rien. Le gel est posé à la sortie, dans la fente ou juste à côté, et les ouvrières le transportent là où aucun outil n’irait.' },
        { t: 'La colonie est sous le sol', x: 'Dalle, pavé ou bordure : si le nid se laisse atteindre, le technicien le traite sur place, de façon localisée, en plus de l’appât intérieur.' },
        { t: 'La colonie est dans le bois', x: 'Les galeries de la charpentière reçoivent un traitement ciblé. La pièce abîmée doit ensuite sécher, être réparée ou remplacée, sinon elle reste accueillante.' },
        { t: 'La colonie est dans l’immeuble', x: 'Avec la pharaon, la réussite se joue au nombre de portes ouvertes. Un gel accepté par l’espèce est placé dans tous les logements atteints, avec l’accord du gestionnaire.' },
        { t: 'Ce que nous évitons', x: 'La pulvérisation générale tue les ouvrières visibles et manque le nid, selon l’université de Californie. Quant aux diffuseurs automatiques, l’université du Kentucky constate qu’ils n’atteignent pas les insectes cachés.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi confier vos fourmis montreuilloises à notre société de désinsectisation',
      items: [
        { t: 'Nous cherchons avant de traiter', x: 'Une bonne part du travail se fait à genoux, une lampe à la main, le long d’une plinthe.' },
        { t: 'Nous savons dire non', x: 'Une fourmilière au fond du jardin n’a pas besoin de nous, et vous l’apprendrez au téléphone.' },
        { t: 'Un tarif connu d’avance', x: 'Vous recevez le devis avant la visite, établi d’après vos photos.' },
        { t: 'Des techniciens certifiés', x: 'Le **Certibiocide** encadre l’usage des produits réservés aux professionnels.' },
        { t: 'Un regard sur le bâti', x: 'Joint creusé, bois humide, bas de porte usé : vous savez quoi réparer, et dans quel ordre.' },
        { t: 'De la discrétion', x: 'Un véhicule banalisé peut être demandé lors de la prise de rendez-vous.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Montreuil : aidez-nous à retrouver le nid des fourmis',
      faire: [
        'Dessinez le **trajet de la file** sur un plan rapide de la pièce.',
        'Conservez **deux ou trois fourmis** dans une boîte, sans les écraser.',
        'Enfermez **sucre, fruits et croquettes** dans des contenants rigides.',
        'Ouvrez l’accès au **bas des murs**, dedans comme dehors.',
        'Prévenez le **voisin** si la cour ou le mur est partagé.',
      ],
      eviter: [
        'Boucher le trou au **mastic** ou au plâtre avant notre venue.',
        'Verser de l’**eau bouillante** entre les dalles de la terrasse.',
        'Vaporiser une **bombe** sur la colonne d’ouvrières.',
        'Arracher un **enduit** ancien pour voir ce qu’il cache.',
        'Déplacer un **bois infesté** à travers le logement.',
      ],
      note: 'Si la file occupe surtout votre plan de travail, notre article [fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser) donne les bons gestes pour patienter.',
    },
    tarifsIntro: 'À Montreuil, le devis dépend surtout de trois réponses : appartement ou maison, une pièce ou plusieurs, nid accessible ou caché dans un mur. Un appartement se traite dès 120 € TTC ; pour le reste, vos photos nous servent à chiffrer.',
    garantie: {
      titre: 'Un an de garantie sur votre traitement contre les fourmis à Montreuil',
      paras: [
        'Pendant douze mois, si l’espèce traitée réapparaît dans une zone où nous sommes intervenus, vous nous appelez et nous revenons. Gardez l’attestation et notez la date des premières ouvrières revues : ces deux éléments facilitent le contrôle.',
        'Une garantie ne remplace pas les réparations. Un seuil resté ouvert ou une boiserie toujours trempée peut accueillir une autre colonie. Nous vous indiquons donc les travaux utiles, et vous décidez de leur calendrier. Si l’origine se trouve chez un voisin ou dans une cour partagée, l’attestation vous aide à lui expliquer la situation, date à l’appui.',
      ],
    },
    pros: {
      titre: 'Ateliers, restaurants, copropriétés : la lutte contre les fourmis chez les professionnels montreuillois',
      intro: 'Montreuil mêle logements et activités dans les mêmes îlots. Pour un professionnel, une file de fourmis pose vite une question d’image ou d’hygiène.',
      items: [
        { t: 'Métiers de bouche', x: 'Réserve, laboratoire et salle sont inspectés hors service. Le gel reste éloigné des aliments, et l’attestation rejoint votre plan d’hygiène.' },
        { t: 'Bureaux et ateliers', x: 'Coin café, corbeilles et placards à biscuits attirent les ouvrières. Nous venons avant l’ouverture ou après la fermeture.' },
        { t: 'Syndics et bailleurs', x: 'Nous organisons le passage par cage d’escalier, avec le même traitement pour tous les logements concernés et les parties communes.' },
        { t: 'Hôtels et foyers', x: 'Chambres, office et salle du petit-déjeuner demandent des appâts invisibles et une intervention sans allées et venues inutiles.' },
      ],
    },
    prevention: {
      titre: 'Garder les fourmis dehors à Montreuil : cinq vérifications après l’hiver',
      items: [
        { t: 'Le pied de façade', x: 'Écartez paillage, bois de chauffage et plantes grimpantes du mur : l’université de Californie conseille de garder cette bande dégagée.' },
        { t: 'Les joints', x: 'Reprenez les joints de brique ou de meulière creusés, une fois la colonie éliminée.' },
        { t: 'Les tuyaux', x: 'Sous l’évier et derrière la chaudière, fermez l’espace entre le tuyau et le mur.' },
        { t: 'Les bois', x: 'Peignez, surélevez ou remplacez les pièces qui touchent la terre ou qui restent mouillées.' },
        { t: 'Les jardinières', x: 'Soulevez les pots de temps en temps : des fourmis qui s’agitent dessous signalent un nid tout proche.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Montreuil (93100) : quand faut-il nous appeler sans attendre ?',
      paras: [
        'Toutes les files ne sont pas des **urgences**. Appelez vite si des fourmis ailées sortent d’un mur, si de la sciure tombe d’une poutre, si une chambre d’enfant est envahie ou si votre commerce prépare des aliments. Dans les autres cas, une photo et un rendez-vous dans de bonnes conditions donnent un meilleur diagnostic.',
        'Notre **exterminateur** répond au **07 68 07 72 19**, le week-end et en soirée aussi. Décrivez l’étage, la pièce et la taille de l’insecte : nous vous dirons quoi faire et quoi éviter jusqu’au traitement.',
      ],
    },
    mairieNote: 'Pour des fourmis dans un parc ou une rue de Montreuil, adressez-vous à la mairie ou au gestionnaire du site. Dans un logement privé, la démarche passe par le propriétaire, le bailleur ou le syndic.',
  },
}

export default fiche
