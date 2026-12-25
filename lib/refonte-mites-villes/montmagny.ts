// Mites à Montmagny (25/12/2026). Angle : les vagues. La ville s’est bâtie par vagues successives (village, pavillons, cité d’après-guerre, grands ensembles, lotissements) ; une infestation arrive elle aussi par vagues, une génération de papillons après l’autre, avec des accalmies trompeuses. On apprend à prévoir la suivante et à l’arrêter dans le creux.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/montmagny.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('95427', 'Montmagny')
const INSEE = { label: 'Insee, comparateur de territoires, Montmagny (RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599?geo=COM-95427' }
const WIKI = wiki('Montmagny', 'Butte Pinson, vagues d’urbanisation, quartiers, gares')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Dix papillons un soir, plus rien pendant trois semaines, puis quinze d’un coup : à Montmagny, comme partout, les mites arrivent par vagues. L’accalmie n’est pas une victoire, c’est une génération qui grandit hors de vue. Nous intervenons sur ce qui se prépare entre deux vagues, dans la farine ou dans la laine.',
  societe: {
    titre: 'Société de désinsectisation à Montmagny (95360) : agir entre deux vagues de mites',
    paras: [
      'Une ville peut se lire par vagues. À Montmagny, Wikipédia en décrit plusieurs : des pavillons au début du XXe siècle, une cité bâtie après la guerre, de grands ensembles dans les années 1970, des lotissements à partir des années 1980. Les **mites** progressent à leur manière, par générations. Des adultes volent, pondent et disparaissent. Pendant ce temps, leurs **larves** mangent. Quand elles deviennent papillons à leur tour, on croit à un retour, alors qu’elles n’étaient jamais parties.',
      'Le rythme n’est pas le même d’une espèce à l’autre. La **mite alimentaire**, celle des farines et des fruits secs, va vite dans une cuisine tiède. La **mite des vêtements**, celle des laines, des soies et des plumes, peut étirer une seule génération sur de longs mois. Une **société de désinsectisation** qui ignore ce décalage traite au mauvais moment ou s’arrête trop tôt. La nôtre commence par vous demander la date de la première apparition, puis celle de la dernière.',
      'Nos équipes, certifiées **Certibiocide**, sont basées à **Saint-Maurice** et rejoignent Montmagny par l’A86 et l’A1, dimanche inclus. Pour d’autres visiteurs de la maison, consultez nos pages sur les [rats et souris à Montmagny](/deratisation/montmagny) ou sur les [punaises de lit à Montmagny](/punaises-de-lit/montmagny).',
    ],
  },
  chiffres: [
    { valeur: '37,9 %', texte: 'des résidences principales magnymontoises ont été terminées entre 1971 et 1990 : la plus haute vague de construction de la commune, d’après l’Insee.', source: INSEE },
    { valeur: '5 182', texte: 'habitants au km² environ, soit 15 105 personnes sur 2,91 km². Dans un immeuble, la vague d’une cuisine peut atteindre la suivante par le palier.', source: GEO },
    { valeur: '25 jours', texte: 'au plus court entre deux générations de mites alimentaires, quand la chaleur et la nourriture s’y prêtent.', source: UKY_612 },
    { valeur: 'Jusqu’à 2 ans', texte: 'pour une génération de mites des vêtements dans les cas les plus lents : l’accalmie peut durer plus longtemps que votre vigilance.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Montmagny : cinq secteurs, cinq époques, cinq façons de voir revenir la vague',
    intro: 'Entre la **Butte Pinson** et la plaine, chaque période de construction a laissé ses logements. La date du bâtiment dit où la génération suivante a le plus de chances de se cacher.',
    zones: [
      {
        nom: 'Le vieux village et ses ruelles',
        texte: 'C’est le noyau de départ, avant les vagues de construction. Les murs y ont de l’épaisseur, les placards ont été ajoutés après coup, les caves se devinent derrière une porte basse. Une génération de larves y trouve cent interstices où se transformer. Après une première vague, nous ne regardons pas seulement l’étagère : la corniche, le dessus d’une poutre et l’arrière d’un buffet font partie du circuit.',
        photo: photoVille('montmagny', 'ruelle-creuse.jpg', 'Une ruelle de Montmagny entre des murs crépis, des grilles noires et des haies', 'La **ruelle Creuse**, à Montmagny : dans une maison ancienne, les cocons ont l’embarras du choix.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ruelle_Creuse_-_Montmagny_(FR95)_-_2024-10-13_-_1.jpg'),
      },
      {
        nom: 'Les pavillons de la route de Saint-Leu',
        texte: 'La première vague pavillonnaire a suivi les voies de circulation. Ces maisons peuvent posséder un sous-sol, un grenier bas, une cuisine agrandie sur l’ancienne cour. Quand les papillons reparaissent dans la même pièce à quelques semaines d’écart, la source n’a pas bougé. Quand ils reparaissent à un autre étage, un deuxième foyer s’est formé. Noter le lieu de chaque vague évite de traiter le mauvais niveau.',
        photo: photoVille('montmagny', 'route-saint-leu-pavillon.jpg', 'Pavillon à toit de tuiles sombres derrière un mur de pierre et une haie, route de Saint-Leu à Montmagny', 'Un pavillon de la **route de Saint-Leu** : si la vague change d’étage, c’est que le foyer s’est dédoublé.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Route_Saint_Leu_-_Montmagny_(FR95)_-_2022-08-13_-_2.jpg'),
      },
      {
        nom: 'Le Barrage et la Butte Pinson',
        texte: 'Au nord-est, le tramway **T5** dessert le quartier du Barrage, au pied de la butte. Une maison de ce côté a pu garder un abri, une volière, des graines à l’année. Un stock renouvelé sans jamais être vidé entretient une houle régulière : chaque sac neuf rejoint les larves du précédent. Vider le bac jusqu’au fond, l’aspirer, repartir de zéro, voilà ce qui casse le rythme.',
        photo: photoVille('montmagny', 'sentier-fortes-terres.jpg', 'Un sentier goudronné entre une haute haie et des clôtures de pavillons, à Montmagny', 'Le **sentier des Fortes Terres** : dans un abri, un bac de graines jamais vidé relance la vague à chaque remplissage.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Fortes_Terres_-_Montmagny_(FR95)_-_2022-08-14_-_1.jpg'),
      },
      {
        nom: 'Lévriers, Pintars, Carrières',
        texte: 'Les grands ensembles des années 1970 superposent des cuisines de même plan. Une vague peut y monter d’un logement à l’autre, avec un temps de retard qui brouille les cartes : celui qui voit les papillons aujourd’hui n’est pas toujours celui qui les a eus en premier. Comparer les dates entre voisins aide à remonter jusqu’au foyer. Le traitement se cale alors sur le même jour pour tous.',
        photo: photoVille('montmagny', 'ru-haras.jpg', 'Le ru des Haras à Montmagny entre des saules et des broussailles, avec des immeubles à l’horizon', 'Le **ru des Haras** et les immeubles au loin : entre cuisines superposées, la vague avance avec un temps de retard.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ru_des_haras_%C3%A0_Montmagny.jpg'),
      },
      {
        nom: 'Le centre, autour du parc de la Mairie',
        texte: 'Un quartier remanié, avec des logements récents à côté de plus anciens. Dans un appartement neuf, la première vague vient des cartons : une couverture infestée au départ l’est encore à l’arrivée. Elle passe d’autant plus inaperçue que tout le reste est nouveau. Quelques mois après l’installation, ouvrez de nouveau les housses fermées le jour du déménagement.',
        photo: photoVille('montmagny', 'kiosque.jpg', 'Le kiosque du parc de la Mairie de Montmagny, sous de grands arbres', 'Le **kiosque du parc de la Mairie** : dans un logement neuf du centre, la première vague arrive par les cartons.', 'Claude Villetaneuse', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Montmagny_-_Parc_de_la_Mairie.JPG'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Montmagny : quatre images pour savoir à quel moment de la vague vous êtes',
    intro: 'Un adulte, un cadavre, un éclat doré, un trou : chacune de ces images correspond à une étape du cycle. La bonne question n’est pas seulement « qu’est-ce que c’est ? » mais aussi « qu’est-ce qui vient après ? ».',
    items: [
      {
        nom: 'L’adulte en vol : la crête',
        texte: 'Ailes **grises à la base, cuivrées à l’extrémité**. Si vous en voyez plusieurs le même soir, une génération de mites alimentaires vient de sortir. Chaque femelle peut laisser **100 à 300 œufs**, éclos en 2 à 14 jours. Vous disposez donc de très peu de temps avant que la suivante se mette à table.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** au plus fort de la vague : les œufs de la prochaine sont peut-être déjà pondus.' },
      },
      {
        nom: 'L’adulte mort : le reflux',
        texte: 'Deux ou trois corps secs sur une étagère, plus aucun vol : on se croit tiré d’affaire. C’est l’heure de chercher les larves. Elles sont dans le paquet, **blanc sale ou rosées**, ou déjà en route vers le plafond. Un reflux sans traitement prépare la montée.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : la génération visible est finie, l’autre grandit dans un paquet.' },
      },
      {
        nom: 'Le papillon doré : une houle lente',
        texte: 'La mite des vêtements ne fait pas de grandes sorties. Elle mesure **7 à 10 mm**, craint la lumière et circule au ras des plis. On en aperçoit une au printemps, une autre à l’automne, et l’on n’établit pas le lien. Quarante à cinquante œufs par femelle suffisent pourtant à remplir l’intervalle.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : deux apparitions espacées peuvent appartenir à la même histoire.' },
      },
      {
        nom: 'Le lainage troué : la laisse de mer',
        texte: 'Après le passage, il reste une ligne de dégâts. Des **plaques de soie**, des crottes teintées comme le tissu, une bordure rongée. De la soie fraîche et des larves claires : la vague est en cours. Des trous secs et rien d’autre : elle peut être passée. Des mues poilues désignent un autre insecte, l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Un **tissu attaqué** : cherchez une larve vivante, elle seule prouve que la vague n’est pas finie.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi les mites reviennent par vagues dans un logement magnymontois',
    paras: [
      'Le mécanisme tient en trois temps. Les papillons pondent ; les larves mangent sans se montrer ; elles s’isolent dans un cocon et ressortent ailées. On ne voit que le premier et le dernier temps. Entre les deux, plusieurs semaines de calme donnent raison à celui qui a écrasé les adultes et rangé l’aspirateur. **Le calme ne prouve rien**, il fait partie du cycle.',
      'La chaleur règle le tempo. Il faut environ **20 °C** pour que la mite alimentaire donne des adultes, et un logement chauffé les offre en février. Un placard au-dessus du réfrigérateur ou près d’une colonne chaude accélère encore. Du côté des textiles, les larves apprécient les alentours de 28 °C, sans en avoir besoin pour survivre. Un hiver doux dans l’appartement, et la houle ne s’arrête pas.',
      'La nourriture règle la hauteur. Un fond de sachet donne quelques insectes. Un sac de farine grossière, un bac de croquettes, une boîte de noix oubliée peuvent en donner des dizaines. Retirer les adultes sans toucher à l’aliment revient à compter les vagues sur la plage. À Montmagny, **28,7 %** des résidences principales ont cinq pièces ou plus : dans un grand logement, l’aliment oublié n’est pas forcément dans la cuisine.',
      'Enfin, deux vagues peuvent se croiser. Une cuisine voisine en pleine crête, la vôtre au creux : vous traitez, elle repeuple. Dans les quartiers d’immeubles, demandez simplement « et chez vous, depuis quand ? ». La réponse vaut un diagnostic. Elle dit qui a commencé et combien de logements doivent être visités ensemble.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Montmagny (95360) : casser le cycle en quatre temps',
    etapes: [
      { t: 'Situer la vague', x: 'Donnez-nous deux dates, la première apparition et la plus récente, avec une photo. Nous en déduisons l’espèce, le stade probable et l’ampleur. L’offre part de **120 € TTC** pour une pièce ; au-delà, un devis gratuit vous est adressé ([tout sur le prix d’un traitement anti-mites](/tarifs/mites)).' },
      { t: 'Chercher la génération cachée', x: 'Pas les papillons : les larves et les cocons. Le technicien ouvre les réserves, soulève les tapis, inspecte les corniches, les rails, les trous de cheville. Il va aussi où personne n’a rien vu, puisque la prochaine sortie peut s’y préparer.' },
      { t: 'Frapper tous les stades', x: 'L’**aspiration** emporte œufs, larves et cocons. La **vapeur sèche** achève ce qui reste dans le bois, les joints, les tissus robustes. Le **froid** s’occupe des lainages fins. L’**insecticide ciblé**, posé dans les fentes, attend celles qui sortiraient plus tard. Rien de cela ne touche vos repas, vos habits ou vos draps.' },
      { t: 'Attendre la vague qui ne vient pas', x: 'Le vrai résultat se lit à la date où la génération suivante aurait dû paraître. Des **pièges à phéromones** en témoignent. Si elle vient malgré tout, la **garantie d’un an** joue et le technicien repasse si besoin. L’attestation est fournie sur demande.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Montmagny (95360) : cinq vagues types et comment les arrêter',
    cas: [
      { t: 'La vague de rentrée', x: 'Situation type : une famille revient de congés, la cuisine est pleine de papillons bicolores. La maison fermée est restée chaude, un paquet entamé a servi de berceau. On trouve le paquet, on aspire le plafond, on traite les fentes. Ouvrir les fenêtres pour les chasser ne ferait qu’aérer.' },
      { t: 'La vague de l’étage du dessus', x: 'Imaginons deux appartements superposés, trois semaines d’écart entre les plaintes. Celui du haut a été nettoyé deux fois, celui du bas jamais visité. La réserve de riz du premier logement alimente les deux. Une seule date de passage pour les deux cuisines, et le va-et-vient cesse.' },
      { t: 'La vague silencieuse du dressing', x: 'Aucun papillon remarqué, sept lainages percés en deux hivers. Dans ce scénario, le cycle s’étire et les adultes se font discrets. Une couette en plumes roulée en haut de l’armoire entretient la lignée. Elle part au froid, le meuble est aspiré et ses joints traités.' },
      { t: 'La vague après les travaux', x: 'On dépose une vieille cuisine, on découvre des toiles derrière les caissons. Les cocons dérangés donnent des adultes partout dans la pièce. Le bon moment pour intervenir se situe avant la pose des meubles neufs, quand le mur est nu et chaque fissure accessible.' },
      { t: 'La vague du bac à graines', x: 'Une remise, un bac jamais vidé, des adultes tous les mois. Chaque remplissage nourrit la génération en cours. Le contenu est évacué, le bac nettoyé et refermé avec un vrai couvercle, le mur traité. Le nouveau stock n’entre qu’après.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Montmagny : première vague ou vague héritée, qui prend le traitement en charge ?',
    paras: [
      'La date de la première apparition compte aussi pour la facture. Si elle suit de plusieurs mois votre arrivée et qu’un produit ou un tapis à vous l’explique, le traitement vous revient. Cela vaut pour les **58,5 %** de ménages propriétaires de la commune comme pour les locataires.',
      'Si elle précède votre emménagement ou l’accompagne, la vague est héritée. L’**article 6 de la loi du 6 juillet 1989** place le bailleur devant son obligation : remettre un logement exempt de toute infestation d’espèces nuisibles et parasites. Le même critère figure parmi ceux du logement décent sur service-public.fr. Un message daté, envoyé dès les premiers papillons, fait foi mieux qu’un souvenir.',
      'Dans un grand ensemble, quand plusieurs logements ou un local commun sont touchés, prévenez le gardien et le **syndic** ou le bailleur social. La désinsectisation des communs figure sur la liste des charges que le propriétaire peut récupérer. Une visite groupée coûte moins d’énergie que cinq visites en ordre dispersé. Notre article [qui paie la désinsectisation](/blog/nuisibles-location-copropriete-qui-paie) reprend chaque situation.',
    ],
  },
  faq: [
    { q: 'Les mites avaient disparu et reviennent dans mon appartement de Montmagny : pourquoi ?', a: 'Parce que la génération suivante a grandi pendant l’accalmie. Les adultes que vous avez éliminés avaient déjà pondu, ou des cocons étaient en place. Cherchez l’aliment où il y a des larves, c’est le seul moyen d’éviter une troisième apparition.' },
    { q: 'Combien de semaines séparent deux vagues de mites alimentaires ?', a: 'Cela varie avec la température et l’aliment. L’université du Kentucky donne 25 jours pour un cycle rapide, d’autres sources 50 jours dans un cas typique et jusqu’à 300 jours dans un cas lent. Dans une cuisine chaude, comptez plutôt en semaines qu’en mois.' },
    { q: 'À partir de quel prix traitez-vous les mites à Montmagny ?', a: 'À partir de **120 € TTC**, une cuisine ou une penderie. Les pavillons à plusieurs niveaux et les locaux de travail reçoivent un devis gratuit. Les éléments pris en compte sont présentés sur la page [tarif mites](/tarifs/mites).' },
    { q: 'J’habite les Pintars et mon voisin a eu des mites le mois dernier : dois-je agir maintenant ?', a: 'Oui, par la prévention. Enfermez farines, graines et fruits secs dans des bocaux, vérifiez l’angle du plafond et posez-lui la question de l’aliment en cause. Si vous voyez un premier adulte chez vous, appelez avant que la ponte n’éclose.' },
    { q: 'Mon pavillon a un grenier où je monte deux fois l’an : est-ce suffisant ?', a: 'Pour surveiller des lainages, c’est un minimum. Une génération de mites des vêtements peut y naître et mourir entre deux visites. Mieux vaut y garder des textiles propres sous housse fermée, et redescendre ce qui n’est pas protégé.' },
    { q: 'Les vagues sont-elles plus fortes en été ?', a: 'La chaleur raccourcit le cycle, on voit donc davantage d’adultes. Le chauffage produit toutefois le même effet en hiver. Une infestation qui ne se manifeste que l’été ou que l’hiver existe quand même le reste du temps, à un autre stade.' },
    { q: 'Faut-il traiter quand on ne voit plus de papillons ?', a: 'Si aucune source n’a été trouvée, oui, c’est le meilleur moment. Les larves sont rassemblées autour de leur nourriture et moins d’adultes risquent de pondre ailleurs. Si la source a été retirée et les fentes nettoyées, on surveille avant de décider.' },
    { q: 'Je vis seul et je cuisine peu : pourquoi ai-je des mites ?', a: 'Justement parce que les paquets durent. À Montmagny, 32,2 % des ménages comptent une seule personne. Un kilo de semoule ouvert pendant un an laisse le temps à plusieurs générations. Achetez plus petit et fermez dès l’ouverture.' },
    { q: 'Comment savoir si le dégât sur mon manteau est récent ?', a: 'Regardez la soie. Fraîche, elle est claire et retient des crottes de la couleur du drap. Une larve blanc crème encore présente lève le doute. Si tout est sec et que rien n’évolue en quelques semaines sous sac fermé, l’attaque est sans doute terminée.' },
    { q: 'Un seul lavage de l’armoire peut-il arrêter la vague ?', a: 'Laver les parois n’atteint pas le vêtement où se trouvent les œufs, ni la rainure où se cache un cocon. Le nettoyage fait partie du traitement, il ne le remplace pas. Textiles et meuble se traitent le même jour.' },
    { q: 'Des larves traversent mon plafond chaque soir, d’où viennent-elles ?', a: 'D’un aliment sec situé dans la pièce ou juste à côté. Repues, elles partent chercher un angle pour filer leur cocon. Suivez le trajet à l’envers, étagère après étagère. Le nombre de voyageuses donne une idée de la prochaine sortie d’adultes.' },
    { q: 'Peut-on tomber malade à cause d’une invasion de mites ?', a: 'Les deux espèces ne piquent pas et ne sont pas connues pour transmettre des maladies. Celle des vêtements peut déclencher des réactions allergiques. Évitez de consommer un produit souillé et voyez un médecin si des symptômes apparaissent.' },
    { q: 'Le congélateur interrompt-il le cycle ?', a: 'Oui, à condition de respecter la durée. Quatre jours à −18 °C pour un petit sac de graines, deux semaines ou davantage entre −18 et −20 °C pour un lainage en sac étanche. Le froid agit sur l’objet, pas sur les cocons restés dans la cuisine.' },
    { q: 'Suffit-il d’attraper tous les mâles avec des pièges ?', a: 'En pratique, on n’y parvient pas. Une seule rencontre suffit pour que des centaines d’œufs soient pondus. Le piège à phéromones montre la montée et la descente des effectifs : c’est un instrument de mesure, que nous lisons après le traitement.' },
    { q: 'Les antimites parfumés repoussent-ils la vague suivante ?', a: 'N’y comptez pas. L’université du Kentucky range le cèdre parmi les solutions rarement efficaces, et des larves déjà installées ne déménagent pas pour une odeur. Écartez aussi les anciennes boules au paradichlorobenzène, interdites d’usage biocide dans l’UE depuis 2008.' },
    { q: 'Je garde des fleurs séchées et des épis dans le salon : un problème ?', a: 'Ils peuvent servir de source discrète, loin de la cuisine. Tapotez le bouquet au-dessus d’une feuille : une poudre fine, des fils ou une larve doivent vous décider à l’enlever. On oublie ce foyer facilement, et la vague suivante surprend.' },
    { q: 'Où vont les mites quand on aère longtemps en hiver ?', a: 'Les œufs, les larves et les cocons restent là où ils sont, à l’abri dans un paquet ou un tissu. Quelques heures de fenêtre ouverte ne donnent pas un froid suffisant. Gardez l’aération pour le confort, et le traitement pour les mites.' },
    { q: 'Faut-il que je m’absente plusieurs jours pour le traitement ?', a: 'Non. L’aspiration, la vapeur et le tri se font en votre présence. En cas d’application dans les fentes, le technicien vous donne un délai avant de réoccuper la pièce. Dites-nous s’il y a un enfant en bas âge, un animal ou une personne fragile.' },
    { q: 'Dans quelles villes autour de Montmagny intervenez-vous ?', a: 'Cinq communes limitrophes ont leur page : [Deuil-la-Barre](/mites/deuil-la-barre), [Sarcelles](/mites/sarcelles), [Villetaneuse](/mites/villetaneuse), [Épinay-sur-Seine](/mites/epinay-sur-seine) et [Saint-Denis](/mites/saint-denis). Pour les autres, consultez la page [mites en Île-de-France](/services/mites).' },
    { q: 'Quel est le meilleur moment pour vous contacter ?', a: 'Dès le premier papillon, ou dès le premier trou. Attendre la deuxième vague agrandit la zone à traiter. Le **07 68 07 72 19** et WhatsApp sont ouverts tous les jours, l’identification et le devis sont gratuits.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI,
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
      titre: 'Se débarrasser des mites à Montmagny (95360) : sept idées à retenir avant la prochaine vague',
      points: [
        '**Un calme de trois semaines** n’est pas une guérison, c’est un stade du cycle.',
        '**Notez les dates** : la première et la dernière apparition guident le traitement.',
        '**Deux tempos** : rapide en cuisine, lent dans la laine.',
        '**Cible** : larves et cocons, pas seulement les adultes.',
        '**Budget** : dès 120 € TTC pour une pièce, devis gratuit pour davantage ([nos tarifs mites](/tarifs/mites)).',
        '**Voisins** : même vague, même date de passage.',
        '**Urgence** sept jours sur sept, sans supplément, avec un an de garantie.',
      ],
    },
    barometre: 'Durées de cycle, nombre d’œufs, dates de construction : tout vient de sources publiques, énumérées à la fin. Deux articles prolongent la page, l’un sur [les mites alimentaires, leur origine et leurs cachettes](/blog/mites-alimentaires-cuisine), l’autre sur [ce qui oppose les deux espèces de mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    interventionNote: 'Des insectes volent mais leurs ailes ne correspondent pas ? Avant de dater la vague, donnez-leur un nom avec notre [outil d’identification](/identifier-nuisible).',
    methodes: {
      titre: 'Quelle élimination des mites à Montmagny ? Une méthode pour chaque stade du cycle',
      intro: 'Aucun outil ne vient à bout de tous les stades à lui seul. C’est leur enchaînement qui arrête la génération suivante.',
      items: [
        { t: 'Contre la ponte à venir : retirer la nourriture', x: 'Une femelle cherche un aliment ou un lainage. Bocaux, housses et sacs fermés la laissent sans adresse. Les produits infestés quittent le logement avant toute autre opération.' },
        { t: 'Contre les œufs et les cocons : l’aspiration', x: 'Ils ne bougent pas et ne se nourrissent pas : aucun appât ne les attire. Il faut aller les prendre, fente après fente, avec un embout étroit, et sortir le sac.' },
        { t: 'Contre les larves en place : la vapeur sèche', x: 'Dans une couture de canapé, un joint de placard, la trame d’un tapis solide, la chaleur les atteint sans produit. Le passage doit être lent, sinon la surface tiédit et l’intérieur reste froid.' },
        { t: 'Contre les larves des étoffes fines : le froid', x: 'Deux semaines au moins, sac étanche, température stable. La durée paraît longue ; elle l’est moins que le cycle d’une mite des vêtements.' },
        { t: 'Contre les retardataires : l’insecticide et le piège', x: 'Le produit, réservé aux fentes, touche les larves qui changeraient d’abri. Le piège à phéromones signale les mâles qui auraient échappé au reste. L’un agit, l’autre compte.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi choisir nos techniciens pour des mites à Montmagny',
      items: [
        { t: 'Nous raisonnons en générations', x: 'Le traitement vise ce qui sortira demain, pas uniquement ce qui vole ce soir.' },
        { t: 'Nous lisons vos dates', x: 'Un simple relevé d’apparitions nous indique l’espèce et la distance du foyer.' },
        { t: 'Un prix sans marée haute', x: 'Le montant annoncé ne monte ni la nuit tombée, ni le dimanche, ni les jours fériés.' },
        { t: 'Une gamme entière de moyens', x: 'Chaleur, froid, aspiration, application ciblée : le choix suit la matière et le stade.' },
        { t: 'Un dialogue avec l’immeuble', x: 'Nous pouvons visiter plusieurs logements le même jour et remettre une attestation à chacun.' },
        { t: 'De la mesure', x: 'Pas de produit répandu par principe, et un véhicule neutre pour ceux qui le demandent.' },
      ],
    },
    attente: {
      titre: 'Entre l’appel et la visite à Montmagny : préparer le creux de la vague',
      faire: [
        'Écrire les **dates** d’apparition sur une feuille, pièce par pièce.',
        'Repérer les **larves en marche** et photographier leur direction.',
        'Enfermer chaque **aliment sec** dans une boîte, même ceux qui semblent sains.',
        'Demander aux **voisins du dessus et du dessous** s’ils ont vu la même chose.',
        'Ouvrir les **housses** scellées depuis le déménagement, hors de la chambre.',
      ],
      eviter: [
        'Se réjouir d’une **semaine sans papillon** et annuler le rendez-vous.',
        'Chasser les adultes au **torchon** en laissant le paquet en place.',
        'Verser le **nouveau sac** de graines sur le reste de l’ancien.',
        'Diffuser un **insecticide en aérosol** au-dessus du plan de travail.',
        'Mettre un **plaid** atteint dans la chambre d’un enfant ou d’un ami.',
      ],
      note: 'Une tache dégarnie sur un tapis, des larves poilues, pas de soie ? La vague est celle d’un autre insecte : voyez [l’anthrène et son traitement](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'À Montmagny, le prix du traitement dépend du chemin parcouru par la vague : une pièce, un étage, plusieurs logements. Appelé dès la première apparition, le technicien a moins de surface à reprendre. Le devis ne vous coûte rien.',
    garantie: {
      titre: 'Garantie contre les mites à Montmagny : un an, soit plusieurs vagues sous surveillance',
      paras: [
        'Une année couvre plusieurs cycles de mite alimentaire et une bonne partie de celui de la mite des vêtements. C’est la raison d’être de notre **garantie d’un an** : elle court au-delà des premières semaines rassurantes, jusqu’aux dates où une génération oubliée se montrerait.',
        'Un ou deux adultes attardés peuvent sortir de cocons anciens peu après le passage ; ils ne forment pas une vague. Si leur nombre grossit, ou si une larve neuve apparaît dans une denrée ou un pull, prévenez-nous. Nous revenons si besoin, avec les dates du premier dossier en main.',
      ],
    },
    pros: {
      titre: 'Professionnels de Montmagny : ne pas attendre la deuxième vague en réserve',
      intro: 'Commerces du centre, cantines, associations : un stock qui tourne cache mieux les larves qu’un placard. Chaque passage se programme selon vos livraisons et donne lieu à un écrit.',
      items: [
        { t: 'Boulangeries et sandwicheries', x: 'Farine livrée, farine entamée, farine au sol : trois âges, trois risques. Nous traitons les fentes du fournil et de la réserve, dans le respect de l’hygiène imposée par le règlement (CE) n° 852/2004.' },
        { t: 'Supérettes et primeurs', x: 'Fruits secs, légumineuses, épices en sachet : un rayon peut relancer les autres. La sortie des lots suspects se décide avec vous, avant l’ouverture.' },
        { t: 'Écoles, accueils de loisirs', x: 'Coin déguisements, coussins, tapis de lecture. La chaleur sèche et le froid y sont examinés avant toute application.' },
        { t: 'Gestionnaires d’immeubles', x: 'Une vague sur deux paliers se traite à la même date. Nous organisons la tournée avec le gardien ; les conditions figurent dans notre [espace professionnels](/professionnels).' },
      ],
    },
    prevention: {
      titre: 'Après le traitement à Montmagny : cinq digues contre la prochaine vague de mites',
      items: [
        { t: 'La digue des provisions', x: 'Un couvercle à joint pour chaque produit sec, et de petites quantités. Une larve enfermée dans un bocal n’ira pas pondre ailleurs une fois adulte.' },
        { t: 'La digue du fond de bac', x: 'On finit, on vide, on aspire, puis l’on remplit. Jamais de neuf par-dessus de l’ancien, qu’il s’agisse de croquettes ou de graines.' },
        { t: 'La digue des lainages', x: 'Lavés ou nettoyés, secs, enfermés. Un manteau rangé avec la sueur de l’hiver invite la génération du printemps.' },
        { t: 'La digue des sols', x: 'Bordures de tapis, dessous de lit, arrière du canapé : l’aspirateur y passe à intervalles réguliers, avant que des larves aient le temps de grandir.' },
        { t: 'La digue du calendrier', x: 'Une date notée tous les deux mois pour ouvrir un placard, une penderie, un carton. Cinq minutes suffisent, et la vague n’a plus d’endroit où se former en secret.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Montmagny (95360) : la vague est là, que faire ce soir ?',
      paras: [
        'Des dizaines d’adultes dans une cuisine, des larves qui descendent d’un faux plafond de restaurant, un costume de mariage entamé : c’est une **urgence**, prise en charge tous les jours, sans majoration. Fermez la porte de la pièce, mettez les aliments sains en boîtes, laissez le reste en l’état.',
        'Puis composez le **07 68 07 72 19** ou envoyez vos images par WhatsApp. L’**exterminateur de mites** évalue la crête, vous donne le prix du traitement et fixe un passage à Montmagny avant la ponte suivante si l’agenda le permet.',
      ],
    },
    mairieNote: 'La **mairie** de Montmagny ne traite pas les mites des particuliers. Dans une location, le **bailleur** est le premier à prévenir ; en copropriété, c’est le **syndic**. Un signalement aux services municipaux se justifie pour des parties communes laissées à l’abandon, où des denrées ou des textiles pourrissent et entretiennent des insectes pour tout l’immeuble.',
  },
}

export default fiche
