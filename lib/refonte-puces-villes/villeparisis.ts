// Puces à Villeparisis (77270), refonte du 24/12/2026. Fil de la page : les endroits de service oubliés (buanderie, garage, cellier, voiture familiale).
// La voiture est traitée comme un simple conseil de ménage : aucune prestation sur véhicule n’est annoncée.
// Faits : geo.api (77514), Insee RP 2023 (4 963 maisons et 6 367 appartements, 3 765 résidences principales achevées de 1971 à 1990, 790 logements vacants,
// 54,9 % de propriétaires, un hôtel), Wikipédia (quartiers, canal de l’Ourcq, gare du RER B, 20,8 % de terres arables en 2018, marché).
// Le dossier ne liste pas les communes limitrophes : seules Claye-Souilly et Mitry-Mory sont citées, sans lien. Écartés : seigneurs, personnalités, équipements nommés.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('77514', 'Villeparisis')
const WIKI_VILLE = wiki('Villeparisis', 'quartiers, canal de l’Ourcq, gare, occupation des sols, marché')
const INSEE_VPS = { label: 'Insee, dossier complet, Villeparisis (77514) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77514' }

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'Le salon est impeccable, le canapé a été aspiré trois fois, et pourtant une puce saute encore près de la machine à laver. Dans une maison, on nettoie les pièces que l’on montre. Les autres, buanderie, garage, cellier, coffre de voiture, gardent la gamelle, le vieux tapis et la litière. À Villeparisis, commençons par elles.',
  societe: {
    titre: 'Société de désinsectisation à Villeparisis (77270) : les puces des pièces que l’on oublie de nettoyer',
    paras: [
      'Où dort votre chat quand personne ne le voit ? Très probablement là où il fait tiède et calme : contre le ballon d’eau chaude, sur une pile de linge, au-dessus du congélateur. À Villeparisis, **4 963 maisons** et 6 367 appartements (Insee, 2023) ont chacun leur coin de service. Il n’a pas de tapis coûteux ni de fauteuil, alors on n’y pense pas. Une puce, elle, ne fait pas la différence entre un salon et un cagibi.',
      'La ville alterne pavillons, résidences récentes et ensembles plus anciens, avec un canal au sud et des terres cultivées sur une partie de la commune. Les habitudes suivent : on rentre par le garage après la balade, on lâche la laisse dans l’arrière-cuisine, on secoue la couverture près de la voiture. Ce petit circuit quotidien dessine **la carte des œufs** bien mieux qu’un plan d’architecte. Nous vous proposons de le refaire avec nous.',
      'Allo Nuisible IDF est une **société de désinsectisation** installée à Saint-Maurice, qui intervient tous les jours, y compris le soir et le week-end. Les techniciens possèdent le **Certibiocide**. Un devis gratuit s’obtient avec des photos. Vérifiez d’abord l’insecte : dans une lingerie, un petit coléoptère des lainages ou, plus rarement, une [punaise de lit à Villeparisis](/punaises-de-lit/villeparisis) peuvent aussi se faire remarquer.',
    ],
  },
  chiffres: [
    { valeur: '4 963', texte: 'maisons à Villeparisis, soit 42,5 % des logements. Certaines ont un garage, un cellier ou un sous-sol, d’autres non : le recensement ne le précise pas, et il ne parle évidemment pas de puces.', source: INSEE_VPS },
    { valeur: '95 %', texte: 'à peu près des puces d’un foyer infesté se trouvent hors de l’animal, dans son environnement. Et cet environnement ne s’arrête pas à la porte du séjour.', source: WIKI_FELIS },
    { valeur: '25', texte: 'œufs par jour environ pour une puce femelle. Une sieste quotidienne sur le linge propre suffit à faire de la buanderie une pièce à traiter.', source: WIKI_FELIS },
    { valeur: '790', texte: 'logements étaient vacants dans la commune en 2023. Dans un lieu inoccupé, l’éclosion des adultes peut être retardée ; la remise en service du cellier ou du garage mérite alors un regard attentif.', source: INSEE_VPS },
  ],
  quartiers: {
    titre: 'Puces à Villeparisis (77270) : cinq coins de service, du Vieux Pays au canal de l’Ourcq',
    intro: 'Chaque type de logement a son angle mort. Nous l’avons cherché dans cinq secteurs de la ville, à partir de leur habitat. Rien n’indique que des puces s’y trouvent : ce sont des suggestions pour votre propre tour.',
    zones: [
      {
        nom: 'Les rues de pavillons : le garage qui sert à tout',
        texte: 'Voiture, vélos, sacs de croquettes, canapé en attente de départ : le garage accueille ce dont on ne sait que faire. Le chien y attend qu’on lui essuie les pattes, le chat y passe les nuits froides. Le béton nu n’est pas le problème. Ce sont **les textiles posés dessus** qui comptent : tapis de sol, couverture de déménagement, vieux coussin. Soulevez-les, aspirez dessous, lavez ou jetez. Vérifiez aussi le bas de la porte : un jour assez large pour une souris ou un chat errant annule vos efforts.',
        photo: photoVille('villeparisis', 'pavillons-murets.jpg', 'Rue droite, pavillons blancs aux toits rouges et bruns derrière murets et grilles, passage piéton au premier plan', 'La **rue Lavoisier** : dans un pavillon, demandez-vous ce qui traîne au garage depuis le dernier déménagement.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Lavoisier_-_Villeparisis_(FR77)_-_2023-04-07_-_1.jpg'),
      },
      {
        nom: 'Le Boisparisis : la machine à laver dans la salle de bains',
        texte: 'En résidence, la buanderie se réduit parfois à cinquante centimètres entre une machine et un mur. C’est justement là que tombent chaussettes et peluches de sèche-linge, là que le chat se glisse après sa bêtise. Tirez l’appareil **si vous pouvez le faire sans forcer**, coupez l’arrivée d’eau au besoin et passez l’embout fin. Pour l’immeuble, pensez au local à vélos, à la cave et au chariot commun où circulent les couvertures. Un copropriétaire attentif remarque plus de choses qu’un affichage.',
        photo: photoVille('villeparisis', 'boisparisis-tilleuls.jpg', 'Tilleuls aux feuilles orangées devant des résidences crème et brique, l’une coiffée d’un clocheton', 'Le **Boisparisis** en automne : en appartement, l’espace derrière la machine à laver est un vrai angle mort.', 'Benjamin Smith', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Villeparisis_-_Boisparisis_-_2.jpg'),
      },
      {
        nom: 'L’avenue Balzac : la voiture devant la maison',
        texte: 'Des toits de tuiles, une file de voitures le long du trottoir. La vôtre transporte le chien deux fois par semaine, son plaid reste sur la banquette, et des poils tapissent le coffre. Un ménage simple aide : **plaid à la machine**, aspirateur sous les tapis et dans les rails de sièges, sac jeté aussitôt. N’y pulvérisez pas d’insecticide ménager, l’espace est trop confiné. Faites cette corvée la semaine où le logement est traité et où l’animal voit son vétérinaire, sinon les œufs feront la navette.',
        photo: photoVille('villeparisis', 'maisons-tuiles.jpg', 'Voitures garées en file le long de maisons basses aux grands toits de tuiles orange, ciel bleu', 'L’**avenue Balzac** : le plaid du coffre se lave en même temps que celui du salon, pas trois semaines plus tard.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Avenue_Balzac_-_Villeparisis_(FR77)_-_2023-10-29_-_1.jpg'),
      },
      {
        nom: 'Le canal de l’Ourcq : l’arrière-cuisine du retour de balade',
        texte: 'La piste file sous les arbres, le chien adore ces talus. On rentre, il boit, il s’affale près du frigo. Voilà comment une arrière-cuisine devient, sans décision de personne, **la vraie chambre de l’animal**. Installez-y un tapis lavable, pas trois chiffons. Gardez une brosse et un sac à linge sur un crochet. Si le sol est carrelé, regardez le joint du bas de meuble et le dessous de la plinthe amovible, où les poils s’amassent hors de vue. C’est par là que nous commencerions.',
        photo: photoVille('villeparisis', 'piste-ourcq.jpg', 'Piste goudronnée rectiligne sous une voûte d’arbres, talus de terre à gauche et taillis à droite', 'La **piste du canal de l’Ourcq** : après la sortie, la place du chien est dans l’arrière-cuisine, et c’est elle qu’il faut entretenir.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Piste_Cyclable_Ourcq_-_Villeparisis_%28FR77%29_-_2026-07-22_-_1.jpg'),
      },
      {
        nom: 'Le Vieux Pays : caves, celliers et réserves',
        texte: 'Le quartier historique est en rénovation depuis des années et mêle bâtiments récents et maisons anciennes. Une cave y sert de cellier, un appentis abrite les outils, une ancienne pièce de service attend une idée. Ces volumes sont frais, sombres, peu visités : une puce formée peut **y patienter longtemps** dans son cocon. Avant d’y descendre un canapé ou d’y monter des étagères, balayez la lumière d’une lampe le long des murs. Si vous découvrez des crottes, ouvrez aussi la page [souris à Villeparisis](/souris/villeparisis).',
        photo: photoVille('villeparisis', 'vieux-pays.jpg', 'Rue en courbe, bâtiment bas aux fenêtres alignées derrière un muret, maison crépie et immeuble blanc plus loin', 'La **rue de la République**, dans le Vieux Pays : dans une maison ancienne, le cellier mérite la même visite que le séjour.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_R%C3%A9publique_-_Villeparisis_(FR77)_-_2023-10-29_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces dans la buanderie ou le garage à Villeparisis : ce que l’on trouve, et sous quoi',
    intro: 'Peluches de linge, sciure, terre sèche, grains de litière : ces pièces sont pleines de fausses pistes. Un essuie-tout blanc humide et la lampe du téléphone suffisent pour faire le tri.',
    items: [
      {
        nom: 'Sur le sol clair de la lingerie : l’adulte',
        texte: 'Un carrelage pâle est un bon écran. Une puce y forme une virgule brune de **1 à 3 mm**, qui démarre d’un saut au lieu de courir. Les adultes du chat et du chien se ressemblent, et plus de 90 % de ceux trouvés sur nos compagnons appartiennent à la puce du chat. Pas besoin de savoir laquelle vous avez : coincez-la sous un ruban adhésif et photographiez-la de profil.',
        photo: { ...PH_PUCE, legende: 'La **puce adulte** : sur le carrelage de la buanderie, elle se voit mieux que dans le tapis du salon.' },
      },
      {
        nom: 'Dans le panier du bas de l’étagère : la larve',
        texte: 'Le panier de chiffons ne sert jamais, le chat l’a remarqué avant vous. Videz-le au-dessus d’un drap blanc. Des filaments crème, terminés par une petite tête plus foncée et sans pattes, peuvent être des **larves**. Elles vivent des débris tombés de l’animal, à l’abri de la lumière. Ne les confondez pas avec des asticots, plus trapus, attirés par une nourriture abîmée.',
        photo: { ...PH_LARVE, legende: 'Une **larve** agrandie : un panier de chiffons à l’abandon lui offre l’obscurité et la nourriture.' },
      },
      {
        nom: 'Derrière le congélateur : les cocons',
        texte: 'La chaleur du moteur, une plinthe jamais nettoyée, un voile de poussière. Avant de glisser le balai, éclairez en biais. Des grains gris qui **suivent la jonction du mur et du sol** et résistent au souffle sont suspects. Le cocon tient grâce à sa soie, dans laquelle se prennent les saletés de la pièce : il aura donc la couleur de votre buanderie, blanche de lessive ou brune de terre.',
        photo: { ...PH_COCONS, legende: 'Des **cocons** alignés : on en découvre derrière les appareils que l’on ne déplace pas de l’année.' },
      },
      {
        nom: 'Après avoir étendu le linge : la piqûre',
        texte: 'Vous restez debout dix minutes, pieds nus, au même endroit : une occasion rêvée pour l’insecte. Notez si les boutons apparaissent **après la lessive, le bricolage ou un trajet**. Un tel lien désigne un lieu mieux que ne le ferait la forme du bouton. Une lessive nouvelle ou la laine de verre du garage peuvent aussi irriter la peau. En cas de lésions étendues ou de malaise, adressez-vous à un professionnel de santé.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres en petit groupe** : demandez-vous ce que vous faisiez, et dans quelle pièce, juste avant.' },
      },
    ],
  },
  local: {
    titre: 'Buanderie, garage, cellier, voiture : la tournée des oubliés contre les puces à Villeparisis',
    paras: [
      '**La buanderie, carrefour des textiles.** Tout y passe, le sale comme le propre. L’erreur est de poser le panier de linge infesté à côté du linge plié. Créez un sens unique : on entre avec un sac fermé, on le vide dans le tambour, on jette ou on lave le sac, on ressort par l’autre côté avec le linge sec. Le lavage à **60 °C** fait le travail si l’étiquette le permet. Nettoyez ensuite le filtre, le joint et le sol, puis fermez la porte. Un chat adore le linge tiède ; il devra se trouver une autre passion pendant quelques semaines.',
      '**Le garage, salle d’attente des objets.** Faites deux tas. À gauche, le dur : outils, bidons, métal, qui se dépoussièrent. À droite, le mou : tapis, housses, duvets, matelas de camping, sièges auto rangés, qui se lavent, s’inspectent ou s’en vont. La niche d’hiver et le panier de rechange appartiennent au second tas. Aspirez les angles et le pied des étagères, sans brasser les produits dangereux. Pour les bidons d’essence ou de solvant, prévenez-nous : le technicien doit savoir ce que la pièce contient.',
      '**La voiture, un simple coup de propre.** Il s’agit d’un ménage ordinaire, avec votre aspirateur et votre machine. L’habitacle ne nourrit pas les puces, mais il peut transporter un œuf ou une larve pris dans le plaid. Retirez tapis et housses, aspirez les sièges, le coffre, les interstices, puis lavez ce qui se lave. Laissez les vitres ouvertes pendant l’opération. Répétez une semaine plus tard si le chien a voyagé. Et ne le laissez jamais patienter seul dans l’auto pendant notre intervention, même à l’ombre.',
      '**Le cellier et le dessous d’escalier, chambres secrètes.** On y range la litière, les croquettes et les manteaux de l’an passé. Un animal malade ou craintif s’y réfugie. Videz l’étagère du bas, secouez les manteaux dehors, passez l’embout le long des marches. Écrivez sur une feuille **les quatre lieux et la date** de leur nettoyage. Le jour de la visite, donnez-nous cette feuille : elle nous dit où l’animal va, où vous êtes déjà passé, et quel recoin personne n’a osé ouvrir.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Villeparisis (77270) : une visite qui passe aussi par la porte de service',
    etapes: [
      { t: 'La liste des portes fermées', x: 'Appelez le **07 68 07 72 19** ou envoyez vos photos par WhatsApp. En plus du séjour et des chambres, citez la lingerie, le garage, le cellier, la cave et l’abri de jardin. Nous préparons un devis gratuit : **dès 120 € TTC** pour un appartement, sur étude pour une maison ou un local. Les tarifs sont expliqués sur [prix d’un traitement contre les puces](/tarifs/puces).' },
      { t: 'Une inspection qui suit la gamelle', x: 'De l’endroit où l’animal mange à celui où il dort, puis à celui où il se cache : le technicien refait ce trajet et contrôle les plinthes, les textiles, les fentes, l’arrière accessible des appareils. Il vous dira quelles pièces de service doivent être traitées et lesquelles demandent seulement un nettoyage.' },
      { t: 'Une application raisonnée', x: 'L’**insecticide professionnel** et le **régulateur de croissance** visent les sols et les textiles utiles, au salon comme dans la buanderie si l’inspection le justifie. La **vapeur sèche** complète sur les tissus. Les aliments, la litière neuve, les gamelles et le linge propre sont sortis de la pièce avant.' },
      { t: 'Un relais simple', x: 'Pendant deux semaines environ, des adultes peuvent encore sortir des cocons. Passez l’aspirateur chaque jour ou tous les deux jours, sans sauter la pièce du fond. Un second passage a lieu si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Villeparisis (77270) : cinq scènes types où le salon n’y est pour rien',
    cas: [
      { t: 'Scène type 1 : la corbeille à linge vivante', x: 'Des jumeaux se plaignent de puces dans leur chambre. En réalité, la chatte dort dans la corbeille de la buanderie, et l’on monte chaque soir une pile de vêtements garnie d’œufs. On traite le lieu de repos et la chambre ; on change surtout le circuit du linge, sinon tout recommence au prochain pyjama.' },
      { t: 'Scène type 2 : le canapé « en attente » au garage', x: 'Il devait partir à la déchèterie en mars, nous sommes en septembre. Le chien en a fait son trône. Le séjour est propre, mais les piqûres surviennent dès que l’on bricole. La décision est rapide : traiter ou évacuer dans un emballage, puis s’occuper du sol et du seuil de la maison.' },
      { t: 'Scène type 3 : les départs du samedi', x: 'Chaque week-end, un épagneul fait une heure de route jusqu’à la maison d’un oncle. Les puces apparaissent dans les deux lieux, et l’on accuse chacun son tour l’autre famille. Il faut deux inspections de logement, une visite chez le vétérinaire et un bon ménage du coffre entre les deux.' },
      { t: 'Scène type 4 : l’appartement et sa cave', x: 'Un locataire remonte un matelas d’appoint pour un invité. Le lendemain, tous les deux se grattent. Le matelas retourne en sac, pas dans la cave ouverte. On regarde la literie, la cave et les parties communes, avec le bailleur si nécessaire.' },
      { t: 'Scène type 5 : l’arrière-boutique', x: 'Un commerçant héberge un chat pour éloigner les souris. Le coin des emballages devient son dortoir et une vendeuse se fait piquer. Le chat relève du vétérinaire, la réserve d’un traitement sur devis, les souris d’une vraie [dératisation à Villeparisis](/deratisation/villeparisis). Trois sujets, un seul rendez-vous pour en parler.' },
    ],
  },
  quiPaie: {
    titre: 'Cave, garage, appartement : qui paie la désinsectisation des puces à Villeparisis ?',
    paras: [
      'La réponse dépend de la porte que l’on ouvre. Un garage privatif, une cave numérotée ou une lingerie font partie de votre logement : le propriétaire occupant paie donc pour l’ensemble. À Villeparisis, **54,9 %** des ménages sont dans ce cas. Listez ces annexes avant le devis, car une cave ajoutée au dernier moment change la surface à étudier.',
      'Un local à vélos, une buanderie commune ou un couloir de caves appartiennent à l’immeuble. Le syndic, ou le bailleur s’il est seul propriétaire, organise le traitement ; la désinsectisation des parties communes entre dans les charges récupérables. Un signalement utile nomme l’endroit : « deuxième sous-sol, près de la porte coupe-feu » vaut mieux que « il y a des puces en bas ».',
      'Reste le locataire (43,9 % des ménages). La loi de 1989 impose au bailleur la remise d’un logement décent, sans infestation d’espèces nuisibles et parasites. Une cave louée avec l’appartement et infestée dès le jour de l’entrée se photographie et se signale par écrit. Si votre animal a rapporté les puces plus tard, la charge peut vous revenir. L’**ADIL** vous renseignera sans frais ; notre dossier [qui paie en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie) prépare l’échange.',
    ],
  },
  faq: [
    { q: 'Des puces peuvent-elles vivre dans une buanderie sans tapis ?', a: 'Oui, si un animal y dort ou si du linge y reste au sol. Les larves se contentent de fentes, de peluches et de poussière à l’abri de la lumière. Une pièce carrelée se nettoie cependant plus facilement, à condition de déplacer ce qui traîne contre les murs.' },
    { q: 'Le lave-linge tue-t-il les puces à 30 °C ?', a: 'Ne vous y fiez pas. L’eau et l’essorage en emportent, mais un cycle à 60 °C est la recommandation la plus sûre quand le tissu le supporte. Pour un lainage ou un duvet, consultez l’étiquette ou un pressing, en prévenant de la raison de l’envoi.' },
    { q: 'Faut-il désinfecter la machine après avoir lavé le panier du chien ?', a: 'Un nettoyage suffit. Retirez les poils du joint et du filtre, essuyez le hublot, faites tourner un cycle chaud à vide si vous le souhaitez. La machine n’est pas un lieu où les puces s’installent ; c’est le sol autour d’elle qu’il faut aspirer.' },
    { q: 'Comment nettoyer la voiture sans produit insecticide ?', a: 'Retirez les tapis, aspirez dessous, dans les glissières et dans le coffre, puis lavez le plaid à 60 °C. Terminez par un linge humide sur les plastiques. N’utilisez ni bombe ni fumigène dans un habitacle. Renouvelez l’opération quelques jours plus tard si l’animal est remonté à bord.' },
    { q: 'Mon garage ouvre sur les champs, les mulots peuvent-ils apporter des puces ?', a: 'C’est possible, les rongeurs peuvent en porter. Un cinquième environ du territoire communal était encore en terres arables en 2018, et un garage tiède attire à l’automne. Cherchez crottes, sacs grignotés, jour sous la porte. On traite alors les puces et l’accès des rongeurs, pas seulement l’un des deux.' },
    { q: 'Combien coûte le traitement d’une maison avec sous-sol à Villeparisis ?', a: 'Il se calcule sur devis gratuit. Dites-nous si le sous-sol est relié à la maison, si l’animal y va, et quels textiles y sont stockés. Pour un appartement, le traitement commence à 120 € TTC. Des photos des quatre angles du garage aident à répondre.' },
    { q: 'La litière du chat attire-t-elle les puces ?', a: 'La litière propre, non. Mais le tapis posé dessous, avec ses poils et ses miettes, peut accueillir des œufs. Lavez-le chaque semaine et passez l’aspirateur autour du bac. Ne répandez aucune poudre dans la litière : votre chat l’avalerait en se léchant.' },
    { q: 'Peut-on laisser le chien au garage pendant l’intervention ?', a: 'Non, surtout si le garage doit être inspecté ou traité. Confiez-le à un proche avec un couchage propre. Il rentre lorsque le technicien vous l’a indiqué. Un box voisin ou une voiture ne sont pas non plus des solutions d’attente.' },
    { q: 'Le tapis d’occasion acheté sur un marché peut-il contenir des puces ?', a: 'Tout textile qui a connu un animal peut transporter œufs ou cocons. Posez-le dans le garage, face visible vers le haut, inspectez les bords et le dessous, aspirez-le des deux côtés. En cas de grains suspects, emballez-le et montrez-nous une photo avant de l’installer.' },
    { q: 'Que faire de l’abri de jardin où nous rangeons les coussins ?', a: 'Traitez-le comme une pièce de service. Sortez les coussins, lavez les housses, balayez, puis rangez dans des bacs fermés. Si un animal y dort, trouvez par où il passe et fermez une fois que l’abri est vide. Le technicien regardera l’intérieur si vous le lui demandez.' },
    { q: 'L’entrée de notre immeuble est propre, alors pourquoi des piqûres ?', a: 'Une entrée propre n’exclut ni une cave ni un logement touché. Interrogez les voisins sur la date et le lieu des piqûres. Le syndic pourra demander l’inspection des locaux partagés. Dans votre appartement, commencez par la salle de bains, le placard et le couchage de l’animal.' },
    { q: 'Puis-je continuer à étendre mon linge dans la pièce traitée ?', a: 'Pas avant l’heure de retour indiquée. Ensuite, utilisez un séchoir sur pied et évitez que les draps touchent le sol. Ne lavez pas tout de suite ce sol à grande eau, sinon vous retireriez une partie du produit appliqué.' },
    { q: 'Est-ce qu’un insecticide en poudre dans les rails du garage suffirait ?', a: 'Non. Une poudre dispersée sans repérage n’atteint pas toutes les larves et expose enfants, chats et bricoleurs. Elle ne protège ni l’animal ni le salon. L’infestation demande un ensemble : vétérinaire, nettoyage, traitement professionnel, aspiration dans la durée.' },
    { q: 'Le fumigène convient-il à un sous-sol fermé ?', a: 'Pour les puces, l’université du Kentucky ne le recommande pas : les stades cachés sous les objets et dans les fissures lui échappent. Dans un sous-sol avec chaudière ou voiture, s’ajoutent des questions de sécurité. Rapportez la boîte non utilisée au point de vente ou en déchèterie.' },
    { q: 'Pourquoi en ai-je revu dans le cellier dix jours après le traitement ?', a: 'Des adultes terminent leur formation et quittent leur cocon pendant environ deux semaines. Un cellier calme, où l’on marche peu, peut les laisser sortir plus tard qu’un salon. Entrez-y, aspirez, notez le nombre. S’il augmente ou persiste après quatre semaines, appelez-nous.' },
    { q: 'Le facteur ou l’agent de relevé peut-il transporter une puce chez nous ?', a: 'Ce n’est pas la première explication à retenir. Les puces du chat restent surtout liées aux animaux et à leurs lieux de repos. Cherchez un visiteur à quatre pattes, un textile récupéré ou une pièce rouverte avant de soupçonner une personne pressée sur le pas de la porte.' },
    { q: 'Quel est le risque de ténia pour le chat qui attrape des puces au garage ?', a: 'En avalant une puce porteuse, il peut contracter Dipylidium caninum. Des segments ressemblant à des grains de riz près de la queue doivent vous conduire chez le vétérinaire. La transmission à l’enfant est rare et suppose aussi d’avaler une puce : lavage des mains et ménage restent de bons réflexes.' },
    { q: 'Intervenez-vous dans les hôtels et les entreprises des zones d’activités ?', a: 'Oui, sur devis, pour des chambres, des bureaux, des restaurants, des commerces et leurs réserves. Précisez les horaires d’activité et l’endroit où sont lavés ou stockés les textiles. Une attestation est remise après le traitement, et un véhicule discret peut être demandé.' },
    { q: 'J’habite près de la gare du RER B : quel créneau choisir si je rentre tard ?', a: 'Le traitement peut se faire en soirée ou le week-end, selon les disponibilités. Prévoyez d’avoir libéré le sol la veille, car vingt minutes de rangement après une journée de travail sont pénibles pour tout le monde. L’animal doit déjà être chez la personne qui le garde.' },
    { q: 'Pouvez-vous aussi venir à Claye-Souilly ou à Mitry-Mory ?', a: 'Oui, pour un traitement comme pour une urgence : indiquez simplement l’adresse lors de l’appel. Pour connaître nos villes du département, parcourez [les puces en Seine-et-Marne](/puces/seine-et-marne). Si vos parents habitent plus loin sur l’ancienne nationale 3, la page [puces à Meaux](/puces/meaux) leur sera utile.' },
  ],
  faqComplete: true,
  sources: [INSEE_VPS, GEO, WIKI_VILLE, WIKI_FELIS, WIKI_CATFLEA, WIKI_FLEA, UC_IPM_PUCES, KENTUCKY_602, NPIC_PUCES, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des puces à Villeparisis (77270) : sept endroits à cocher',
      points: [
        '**Derrière la machine à laver** : poils, chaussettes, poussière.',
        '**Sous les textiles du garage** : tapis, duvets, vieux canapé.',
        '**Dans le coffre de la voiture** : plaid au lavage, aspirateur dans les rails.',
        '**Au fond du cellier** : tour de litière, manteaux, étagère du bas.',
        '**Chez le vétérinaire** : chaque animal du foyer.',
        '**Dans le devis gratuit** : traitement dès 120 € TTC en appartement, annexes à signaler.',
        '**Sur le calendrier** : aspirateur suivi, garantie un an.',
      ],
    },
    barometre: 'Les nombres de maisons, d’appartements et de logements vacants sont ceux du recensement 2023. La part de terres arables et les quartiers sont décrits d’après Wikipédia. Les chiffres sur la ponte et la répartition des puces viennent de publications sur l’espèce. Aucune statistique ne dit combien de buanderies sont concernées : le tour des oubliés est un conseil de terrain, pas une mesure.',
    interventionNote: 'Une bête trouvée dans le linge n’est pas forcément une puce. Faites le point avec [le guide pour identifier un nuisible](/identifier-nuisible). Pour ceux qui n’ont ni chien ni chat, lisez [d’où viennent les puces sans animal](/blog/puces-maison-sans-animal). Le déroulé type est sur [désinsectisation des puces en Île-de-France](/services/puces).',
    methodes: {
      titre: 'Élimination des puces à Villeparisis : cinq gestes, de la machine à laver au fond du garage',
      intro: 'Les moyens sont connus. Ce qui fait la différence est de ne pas les arrêter à la porte du salon.',
      items: [
        { t: 'Vider', x: 'Une pièce de service encombrée ne se traite pas correctement. Commencez par les textiles et le carton, gardez les objets durs pour la fin. Rien ne sort sans avoir été regardé ou emballé.' },
        { t: 'Laver à chaud', x: 'Plaid du coffre, housse du panier, serpillière en tissu, rideau de porte : 60 °C lorsque c’est possible. Séchez complètement avant de ranger, la buanderie n’a pas besoin d’humidité supplémentaire.' },
        { t: 'Aspirer dans les angles', x: 'Pied de ballon, arrière accessible du congélateur, seuil du garage, marches de cave. Un suceur plat vaut mieux qu’une large brosse. Le contenu file à la poubelle extérieure.' },
        { t: 'Traiter en professionnel', x: 'L’insecticide agit sur les adultes, le régulateur empêche les stades jeunes de prendre la suite. La vapeur sèche s’ajoute sur les textiles rembourrés. Le technicien écarte les zones inadaptées, par exemple près d’une flamme ou d’aliments.' },
        { t: 'Protéger l’animal', x: 'Le vétérinaire prescrit, vous appliquez, et l’on note la date. Pendant ce temps, un seul couchage propre remplace la corbeille à linge, le carton et le siège du garage.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi appeler notre société de désinsectisation à Villeparisis ?',
      items: [
        { t: 'Nous demandons à voir la pièce du fond', x: 'Celle dont on dit « excusez le désordre ». Elle nous renseigne plus vite que le salon rangé pour l’occasion.' },
        { t: 'Nous distinguons nettoyer et traiter', x: 'Un garage vide n’a pas forcément besoin d’insecticide. Nous vous le disons pendant l’inspection.' },
        { t: 'Nous venons avec un Certibiocide', x: 'Produits, doses et précautions sont maniés par des techniciens formés à cet usage.' },
        { t: 'Nous parlons aussi des rongeurs', x: 'En lisière de champs comme en cave, une souris peut être le chaînon manquant d’une histoire de puces.' },
        { t: 'Nous travaillons tard et le week-end', x: 'Vous n’avez pas à poser une journée pour ouvrir la porte du sous-sol.' },
        { t: 'Nous laissons un document', x: 'L’attestation cite l’intervention, utile pour un bailleur, un syndic ou votre propre dossier.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Villeparisis : ranger, laver, fermer',
      faire: [
        '**Fermer la porte de la buanderie** au chat et lui offrir un panier lavable ailleurs.',
        '**Sortir le linge propre** de la pièce suspecte dans un sac fermé.',
        '**Photographier** l’arrière des appareils sans les débrancher dans la précipitation.',
        '**Séparer** au garage les objets mous et les objets durs.',
        '**Réserver une matinée** pour le ménage de la voiture.',
      ],
      eviter: [
        '**Déménager le vieux canapé** dans la cave pour faire de la place.',
        '**Entasser les draps** au pied de la machine pendant deux jours.',
        '**Pulvériser** près de la chaudière, du tableau électrique ou des denrées.',
        '**Oublier la clé** du box, de l’abri ou du cellier le jour du rendez-vous.',
        '**Confier au voisin** un aspirateur encore plein.',
      ],
      note: 'Pour l’intervention, laissez un passage dans chaque annexe et signalez les liquides inflammables. Les croquettes vont dans une boîte fermée, hors de la zone. Si une machine est trop lourde, ne la bougez pas : dites-le et montrez l’espace disponible. Un dos bloqué n’a jamais éliminé une seule puce.',
    },
    tarifsIntro: 'Le traitement des puces commence à 120 € TTC pour un appartement villeparisien. Pour une maison avec garage, sous-sol ou cellier, ainsi que pour un hôtel ou un commerce, un devis gratuit tient compte des pièces réellement concernées.',
    garantie: {
      titre: 'Garantie d’un an sur le traitement à Villeparisis : ne rayez pas le garage de la liste',
      paras: [
        'Nous garantissons le traitement pendant une année et revenons si besoin. Pour que cette garantie vous serve, continuez à regarder les annexes. Une reprise commence parfois par un objet anodin : coussin remonté de la cave, panier de rechange, tapis récupéré chez un cousin.',
        'Choisissez un repère qui revient tout seul. Le changement d’heure, le nettoyage du filtre de la hotte ou la sortie des vélos conviennent. Ce jour-là, regardez derrière la machine et sous l’étagère du garage. Si une puce saute, capturez-la et envoyez-nous la photo avec le nom de la pièce.',
      ],
    },
    pros: {
      titre: 'Hôtel, commerces et bureaux de Villeparisis : les puces côté réserve',
      intro: 'Un client voit la salle, l’équipe connaît l’arrière. C’est là que se trouvent les textiles en attente, les cartons bas et la porte de livraison entrouverte.',
      items: [
        { t: 'Hôtels', x: 'La lingerie est le premier lieu à visiter. Séparez le linge des chambres signalées, notez leur numéro et suspendez les échanges de couvertures entre étages jusqu’à l’inspection.' },
        { t: 'Restaurants', x: 'Vestiaire du personnel, tabliers, banquettes, cellier : voilà l’ordre de visite. Les denrées sont mises hors de la zone, et l’on intervient lorsque la cuisine est à l’arrêt.' },
        { t: 'Commerces autour du marché', x: 'Un tapis de présentation, un chat de réserve ou un fauteuil d’essayage méritent un examen. Dites-nous quand la livraison est terminée et qui possède la clé de l’arrière-boutique.' },
        { t: 'Bureaux et copropriétés', x: 'Local de ménage, salle de pause, vestiaire, garage à vélos : dressez la carte des annexes. Le gestionnaire centralise les signalements et reçoit l’attestation.' },
      ],
    },
    prevention: {
      titre: 'Une maison villeparisienne sans recoins à puces : cinq réflexes d’organisation',
      items: [
        { t: 'Rien de mou au sol', x: 'Tapis roulés, duvets, manteaux : en hauteur et dans des bacs fermés. Un sol de garage dégagé se balaie en cinq minutes.' },
        { t: 'Un bac à linge avec couvercle', x: 'Le chat n’y dormira plus et les vêtements monteront à l’étage sans passager. Choisissez-le facile à essuyer.' },
        { t: 'Un plaid, deux exemplaires', x: 'L’un protège la banquette de la voiture, l’autre tourne en machine. On échange chaque semaine quand le chien voyage régulièrement.' },
        { t: 'Des portes qui ferment vraiment', x: 'Joint de seuil au garage, grille sur l’aération, abri verrouillé. Sans obstruer la ventilation, on limite rongeurs et chats de passage.' },
        { t: 'Une quarantaine pour l’occasion', x: 'Fauteuil donné ou panier de seconde main : deux minutes sous une lampe, puis lavage ou refus. Dire non à un cadeau est parfois la meilleure prévention.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Villeparisis (77270) : quand elles passent du sous-sol au salon',
      paras: [
        'Vous descendez chercher un carton et vos chaussettes se couvrent de points noirs. Remontez sans courir partout, retirez vos chaussettes au-dessus de la baignoire, mettez-les au lavage et fermez la porte du sous-sol. Bloquez le bas avec un linge humide en attendant le traitement. Puis signalez l’**urgence** au **07 68 07 72 19**, par appel ou WhatsApp.',
        'Dites si le garage communique avec la maison, si une chaudière fonctionne et qui a été piqué. Notre **exterminateur** vous guidera pour préparer les lieux, et nous proposerons le premier créneau disponible, week-end compris. Une forte réaction à une piqûre se traite avec un médecin, sans attendre l’insecticide.',
      ],
    },
    mairieNote: 'La mairie de Villeparisis n’intervient pas dans les garages, les caves privées ou les appartements pour y traiter des puces. Adressez-vous au bailleur ou au syndic pour les locaux partagés, et aux services municipaux pour un animal errant dans l’espace public.',
  },
}

export default fiche
