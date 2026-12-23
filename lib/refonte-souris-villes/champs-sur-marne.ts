import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Champs-sur-Marne, refonte du 23/12/2026. Fil de la page : l’année d’une ville de campus et de bois (rentrée, automne, hiver,
// départs d’été), et le moment où chaque quartier doit regarder. Faits : infos.py (Insee 77083 : 27 451 habitants, 7,68 km²), tableaux
// Insee RP 2023 (logements d’une pièce 1 046 en 2012 et 1 877 en 2023, 15 à 24 ans, ménages d’une personne, statut, périodes
// d’achèvement, emménagements récents, hôtel) et dossier derat-blocs (article Wikipédia : quartiers, ville nouvelle, sept étangs, ru du
// Merdereau, 29,5 % de forêts en 2018, zone pavillonnaire de l’entre-deux-guerres, ancien marché, campus Descartes, limites communales).
// Limitrophe avec page souris : Chelles (au nord). Écartés : nombre d’étudiants (absent), établissement de soins du campus, promoteur
// et architectes, travaux anti-crue, base de loisirs réservée aux groupes.
const GEO = geo('77083', 'Champs-sur-Marne')
const WIKI_VILLE = wiki('Champs-sur-Marne', 'quartiers, ville nouvelle, étangs, ru du Merdereau, occupation des sols, campus Descartes, gare de Noisy-Champs, communes limitrophes')
const INSEE_CSM = { label: 'Insee, dossier complet, Champs-sur-Marne (77083) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77083' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'En septembre, les clés des studios changent de main ; en novembre, les feuilles s’entassent devant les seuils ; en juillet, des voisins s’en vont pour l’été. À Champs-sur-Marne, la vie suit le calendrier du campus et celui des bois. La souris suit le sien : elle entre quand il fait froid et se montre quand la maison se tait. Nous savons où l’attendre, mois après mois.',
  societe: {
    titre: 'Société de dératisation à Champs-sur-Marne (77420) : agir au bon moment de l’année',
    paras: [
      'Avec **27 451 habitants** sur **7,68 km²** (Insee), Champs-sur-Marne pourrait passer pour une ville serrée. Elle est surtout éclatée : le bois de Grâce au milieu, la ligne du RER A et l’autoroute A199 en travers. En 2018, la forêt occupait **29,5 %** du territoire, d’après Wikipédia. Entre deux quartiers, on traverse des arbres ; entre deux saisons, les habitudes changent. C’est ce rythme que nous regardons quand un habitant nous parle de souris.',
      'Une question revient donc au téléphone : « depuis quand ? » Des grattements apparus à la rentrée n’ont pas la même explication que des crottes découvertes au retour des vacances. Dans le premier cas, un emménagement a pu ouvrir une gaine ou déplacer un meuble. Dans le second, plusieurs semaines de silence ont laissé le champ libre. Notre **société de dératisation** fait de cette date le point de départ du diagnostic, avant même de choisir un piège.',
      'Le dératiseur qui se déplace détient le **Certibiocide** et arrive de **Saint-Maurice**. Nous travaillons aussi le samedi, le dimanche et en soirée, ce qui arrange ceux qui ont cours ou bureau en semaine. Un rongeur aperçu près d’un étang ou d’une berge fait plutôt penser au rat : direction [dératisation à Champs-sur-Marne](/deratisation/champs-sur-marne). Et pour un insecte brun près de la plaque de cuisson, voyez [cafards à Champs-sur-Marne](/cafards/champs-sur-marne).',
    ],
  },
  chiffres: [
    { valeur: '1 877', texte: 'résidences principales d’une seule pièce à Champs en 2023, contre 1 046 en 2012 (Insee). On y dort, on y cuisine, on y range : si une souris s’y invite, elle a tout à portée, et vous l’entendez.', source: INSEE_CSM },
    { valeur: '39,0 %', texte: 'des ménages de la commune se composent d’une personne (Insee, 2023). Quand elle part quinze jours, plus rien ne bouge chez elle ; un contrôle au retour prend cinq minutes.', source: INSEE_CSM },
    { valeur: '18 à 21 jours', texte: 'séparent l’accouplement de la naissance chez la souris, d’après l’université de Californie. Des vacances d’été suffisent pour qu’une visiteuse devienne une famille.', source: UC_IPM_SOURIS },
    { valeur: '25 cm', texte: 'environ : la hauteur qu’une souris franchit d’un bond (université du Nebraska). Un sac de riz posé sur un tabouret n’est donc pas rangé, il est servi.', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Souris à Champs-sur-Marne : une année en cinq étapes, du campus aux bords de Marne',
    intro: 'Chaque quartier a sa période sensible. Nous les présentons dans l’ordre du calendrier, en commençant par la rentrée. Il s’agit de moments où vérifier, pas d’un classement des secteurs infestés : aucun chiffre public ne permet d’en dresser un.',
    zones: [
      {
        nom: 'Septembre, à la Cité Descartes : la visite d’entrée',
        texte: 'Le campus réunit l’université Gustave-Eiffel, de grandes écoles et un lycée, avec la gare de **Noisy-Champs** au cœur du quartier. Quand on emménage dans une chambre ou un studio, on a l’état des lieux en main : profitez-en. Ouvrez le caisson de l’évier, tirez le réfrigérateur, passez la main sous le radiateur. Un trou autour d’un tuyau se note sur le document avec une photo. Fait le premier jour, ce contrôle évite la dispute du dernier, et il nous donne une date sûre si une souris arrive en cours d’année.',
        photo: photoVille('champs-sur-marne', 'parcelle-y.jpg', 'Un sentier traversant la pelouse de la parcelle Y vers les bâtiments de la Cité Descartes à Champs-sur-Marne', 'La **Cité Descartes** vue de la parcelle Y : à la rentrée, un studio se vérifie sous l’évier avant de déballer les cartons.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Parcelle_Y_-_Champs-sur-Marne_%28FR77%29_-_2026-02-05_-_1.jpg'),
      },
      {
        nom: 'Octobre et novembre, au Bois de Grâce : les feuilles et les seuils',
        texte: 'Ce quartier compte parmi les premiers bâtis avec la ville nouvelle, vers **1980 à 1985**. Son nom dit le reste : les arbres sont là, et les étangs aussi. À l’automne, un tapis de feuilles contre une porte de service masque le jour qui s’agrandit dessous. Nous balayons, puis nous glissons un crayon : s’il passe, une souris passera. Dans un immeuble, regardez également l’accès au local à vélos ; dans une maison, la sortie du sèche-linge et la grille basse.',
        photo: photoVille('champs-sur-marne', 'bois-etang.jpg', 'Une passerelle en bois et un sentier sinueux dans le bois de l’Étang à Champs-sur-Marne', 'Un **sentier du bois de l’Étang** : quand les feuilles tombent, un petit rongeur se déplace à couvert jusqu’au premier seuil mal fermé.', 'Powerbike', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Bois_de_l%27%C3%A9tang_-_panoramio.jpg'),
      },
      {
        nom: 'Décembre à février, au Nesles et aux Pyramides : la chaleur des gaines',
        texte: 'Le **Nesles** porte aussi le nom de la résidence des **Pyramides**, élevée de 1973 à 1975 et reconnaissable à ses immeubles en gradins. L’hiver, les conduites tièdes deviennent des chemins confortables. Une souris entendue au troisième étage n’a pas forcément grimpé la façade ; elle a pu suivre un tuyau. Nous regardons où il traverse la dalle, dans la cuisine puis dans la salle de bains. L’heure du bruit aide : tôt le matin et en début de nuit, l’animal est au plus actif.',
        photo: photoVille('champs-sur-marne', 'pyramides.jpg', 'Le rond-point des Pyramides à Champs-sur-Marne', 'Le **rond-point des Pyramides** : en hiver, dans les étages, c’est autour des conduites de chauffage que nous cherchons le passage.', 'Thibault.taillandier', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Quartier_des_Pyramides,_Champs-sur-Marne,_France.jpg'),
      },
      {
        nom: 'Au printemps, sur les Bords de Marne : le grand ménage du pavillon',
        texte: 'Bâti pour l’essentiel entre les deux guerres, ce vaste secteur de pavillons se reconnaît à ses rues bordées d’arbres taillés et à son **rond-point de l’ancien marché**. Mars et avril y sont le bon moment : on rouvre l’appentis, on sort la tondeuse, on découvre ce que l’hiver a laissé. Un sac d’engrais percé, une bâche effilochée, des crottes sèches près du compteur d’eau. Même si tout paraît ancien, cherchez l’ouverture. Refermée en mai, elle ne servira pas en octobre.',
        photo: photoVille('champs-sur-marne', 'rue-arbres-tailles.jpg', 'Rue rectiligne bordée de deux alignements d’arbres taillés, entre grilles et haies de jardins, à Champs-sur-Marne', 'Une **rue aux arbres taillés**, entre grilles et haies : au printemps, c’est l’appentis et la porte du garage que l’on passe en revue.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Pivert_-_Champs-sur-Marne_(FR77)_-_2023-03-30_-_1.jpg'),
      },
      {
        nom: 'Juillet et août, au Luzard et à Pablo-Picasso : les étages silencieux',
        texte: 'Le **Luzard**, à cheval sur Noisiel, est surtout fait d’immeubles collectifs ; **Pablo-Picasso** s’organise autour de sa place. L’été, des voisins partent, d’autres déménagent, et le palier devient calme. Une souris qui évitait un appartement bruyant peut s’y aventurer. Avant de partir, videz la poubelle, fermez les paquets, dites au gardien qui a vos clés. Si plusieurs foyers trouvent des traces en septembre, un traitement coordonné par le bailleur ou le syndic fera mieux que cinq achats de tapettes.',
        photo: photoVille('champs-sur-marne', 'bois-luzard.jpg', 'Une allée sous une voûte de feuillage dans le bois du Luzard à Champs-sur-Marne', 'Le **bois du Luzard** en plein feuillage : pendant les congés, les logements voisins se taisent et les souris osent davantage.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Bois_Luzard_-_Champs-sur-Marne_%28FR77%29_-_2025-09-02_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Souris à Champs-sur-Marne : quatre indices à dater avant d’appeler',
    intro: 'Une trace ne vaut que si l’on sait de quand elle date. Nettoyez à l’humide une petite zone témoin, notez le jour, revenez le lendemain : ce qui a réapparu est récent. Voici les quatre signes à observer de cette façon.',
    items: [
      {
        nom: 'La silhouette, vue trois secondes',
        texte: 'Vous rentrez d’un cours du soir, vous allumez, une forme grise longe la plinthe. Retenez la taille : du museau à la pointe de la queue, une souris adulte fait **13 à 18 cm**, dont **7,5 à 10 cm** pour la queue seule, et son poids reste entre **11 et 30 g**. Dans une ville de bois, le mulot peut prêter à confusion. Une photo floue nous sert déjà ; à défaut, notre page [reconnaître un rat d’une souris](/blog/rat-ou-souris-comment-reconnaitre) aide à trancher.',
        photo: { ...PH_SOURIS, legende: 'La **souris domestique** saisie sur un sol nu : dans un studio de Champs, on la surprend plutôt en rentrant tard, juste après avoir allumé.' },
      },
      {
        nom: 'La crotte fraîche et la crotte ancienne',
        texte: 'La plus utile est celle qui n’était pas là hier : d’où l’intérêt de la zone témoin. Sa longueur, **3 à 6 mm**, permet de l’attribuer à la souris, qui en dépose **50 à 75 par jour** (université du Nebraska). Trois grains poussiéreux derrière un four racontent peut-être l’histoire du locataire précédent. Vingt grains apparus le lendemain d’un nettoyage parlent d’aujourd’hui. En cas de doute sur l’auteur, comparez avec nos [photos de crottes de rongeurs](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** à l’échelle de deux pièces de monnaie : photographiez-les ainsi, avec la date, avant de nettoyer la zone.' },
      },
      {
        nom: 'Le dessous d’étagère au retour des vacances',
        texte: 'Deux semaines d’absence, et le paquet de céréales a un trou. Le fond du placard porte des grains, parfois des miettes de carton, et l’air sent le **musc**. Ne remettez rien en place. Repérez de quel côté les débris sont les plus denses : l’entrée se trouve en général dans cette direction. Le nid, lui, est fait de fibres déchirées, papier, isolant ou tissu. Pour les heures qui suivent la découverte, lisez [que faire d’une souris dans la cuisine](/blog/souris-dans-la-cuisine-que-faire).',
        photo: { ...PH_PLACARD, legende: 'Un **bas de placard souillé contre la cloison** : au retour de congés, commencez par cette ligne-là, entre le fond du meuble et le mur.' },
      },
      {
        nom: 'La fente qui bâille avec la saison',
        texte: 'Un bas de porte se rétracte, un joint sèche, une grille se tord sous un coup de tondeuse. Un vide d’environ **6 mm** suffit alors pour qu’un animal entre. Testez les abords du compteur, des prises et du radiateur. Selon l’université du Nebraska, le **mortier**, la **fibre d’inox**, le **treillis de cuivre** ou un **grillage à mailles de 6 mm** conviennent ; la paille de fer ordinaire finit par rouiller. Plus de pistes dans [les entrées de souris](/blog/souris-par-ou-entrent-elles).',
        photo: { ...PH_FENTE, legende: 'Une **souris réfugiée dans l’écart entre un mur et une pierre** : un vide pareil au pied d’un pavillon se repère mieux en hiver, quand les plantes ont disparu.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi des souris à Champs-sur-Marne ? Un campus, des bois et des logements qui se vident',
    paras: [
      'La ville a changé d’échelle en peu de temps. L’Insee y recensait **2 175 logements** en 1975, **6 444** en 1982 et **12 291** en 2023. Plus d’une résidence principale sur deux, **52,4 %**, a été achevée de 1971 à 1990. Des équipements posés dans les mêmes années vieillissent en même temps : manchons autour des tuyaux, trappes de gaines, bas de porte. Un défaut observé dans un appartement vaut donc la peine d’être cherché dans celui du dessus.',
      'Le va-et-vient compte aussi. **15,6 %** des ménages étaient installés depuis moins de deux ans en 2023, et **18,4 %** des habitants avaient entre 15 et 24 ans (Insee). Personne n’apporte forcément une souris dans ses valises. Mais un logement qui change d’occupant change d’histoire : le nouveau ignore que l’ancien a bouché un trou avec du ruban adhésif. Transmettre cette information, c’est déjà de la prévention.',
      'Côté verdure, Wikipédia évoque une moitié de territoire en espaces verts et bleus : bois, parcs, jardins familiaux, rives de la Marne et **sept étangs**. La souris domestique n’a pas besoin d’un étang, car l’eau de ses aliments lui suffit. Ce qu’elle peut trouver près des lisières, ce sont des graines en été et des abris sous les branchages. Quand ce couvert disparaît, un garage tiède a des arguments.',
      'Enfin, il y a le froid. L’article de la commune, d’après Météo-France, parle d’un hiver froid et de pluies faibles, surtout au printemps. Dehors, une souris vit moins d’un an ; à l’abri, elle peut tenir deux à trois ans. L’écart résume son intérêt pour votre isolant. Un traitement mené en novembre, avant que le nid ne se remplisse, demande en général moins de travail que le même en février.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Champs-sur-Marne (77420) : quatre temps, une seule méthode',
    etapes: [
      { t: 'Le jour de l’appel : on remonte la chronologie', x: 'Première trace, derniers travaux, dernière absence, voisin concerné : ces quatre dates orientent la recherche. Ajoutez une photo sur WhatsApp ou téléphonez au **07 68 07 72 19**. Le traitement d’un appartement est proposé **dès 120 € TTC** ; maison, résidence ou local professionnel font l’objet d’un devis gratuit ([détail des tarifs](/tarifs/deratisation)).' },
      { t: 'Le jour de la visite : on suit les indices récents', x: 'Le technicien sépare le vieux du neuf, éclaire les plinthes, ouvre les trappes et teste les ouvertures. Une souris s’écarte peu de son nid, moins de neuf mètres en général. Dans un studio, tout se joue sur trois murs ; dans un pavillon, sur un étage et ses annexes.' },
      { t: 'La même visite : on équipe', x: 'Deux pièges côte à côte contre la paroi, puis deux autres à trois mètres au plus, et ainsi de suite. Des plaques engluées complètent les angles secs. Si la colonie est installée, un appât réservé aux professionnels prend place dans un **poste verrouillé**. Vous préférez vous en passer ? L’option [Ekomille, sans raticide](/services/deratisation-ecologique), est étudiée avec vous.' },
      { t: 'Après les captures : on ferme la saison', x: 'Les ouvertures sont comblées au mortier, au cuivre ou à l’inox. Un second passage peut être prévu, si besoin et selon le devis. L’attestation indique la date du traitement, et la **garantie d’un an** couvre les quatre saisons qui suivent.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Champs-sur-Marne (77420) : cinq cas types au fil des mois',
    cas: [
      { t: 'La colocation qui se renvoie la balle', x: 'Cas type : trois chambres, une cuisine, et chacun pense que l’autre a laissé traîner du pain. Peu importe le coupable. Nous traitons la cuisine et la chambre où l’on entend gratter, nous fermons le tour des tuyaux, puis une boîte rigide par colocataire remet tout le monde d’accord.' },
      { t: 'Le retour de vacances', x: 'Placards visités, crottes sur le plan de travail, aucun bruit pendant la journée. L’animal s’est habitué au calme. Les pièges sont posés le long des trajets déjà tracés, nourriture mise sous verre, et le logement retrouve ses horaires normaux sans que l’on ait à le quitter.' },
      { t: 'Le pavillon de l’entre-deux-guerres', x: 'Un soupirail grillagé trop large, une cave fraîche, un escalier de bois. Le traitement démarre en bas, avec un contrôle des marches et de la porte qui mène à l’entrée. On finit dehors, au pied du mur, en remplaçant la grille par une maille plus serrée.' },
      { t: 'L’appartement au-dessus d’un logement vide', x: 'Le voisin est parti en juin, le suivant arrive en octobre. Entre-temps, le bruit monte par la gaine. Nous protégeons votre côté et conseillons un message daté au bailleur, afin que l’appartement inoccupé soit ouvert et contrôlé avant la remise des clés.' },
      { t: 'La cafétéria ou le commerce de quartier', x: 'La fermeture estivale est le bon créneau : cuisine froide, réserve vidée, personne à déranger. On profite de l’arrêt pour traiter, reboucher et nettoyer. Le règlement (CE) 852/2004 attend des exploitants alimentaires qu’ils aient des procédures contre les nuisibles, toute l’année.' },
    ],
  },
  quiPaie: {
    titre: 'Souris dans un logement de Champs-sur-Marne : étudiant, famille, bailleur, qui règle ?',
    paras: [
      'Champs est une ville de locataires : **56,6 %** des ménages louent leur logement, dont **26,3 %** de l’ensemble en HLM (Insee, 2023). Pour eux, le principe est posé par la loi du 6 juillet 1989, article 6 : le bailleur délivre un logement sans infestation d’espèces nuisibles ou parasites. Service-public.fr reprend cette exigence dans la définition du logement décent.',
      'En pratique, tout repose sur les dates. Envoyez un message écrit dès la découverte, avec photos, puis gardez les réponses. Une chambre meublée louée pour l’année d’études appelle le même réflexe. Si le propriétaire conteste ou se tait, l’ADIL vous explique vos droits sans frais, et un conciliateur peut être saisi. Un état des lieux où le trou est noté dès l’arrivée simplifie nettement la suite.',
      'Les **41,7 %** de ménages propriétaires financent le traitement de leur logement. En copropriété, les caves, gaines et locaux communs relèvent du syndic, et la dératisation de ces parties fait partie des charges récupérables auprès des locataires (service-public.fr). Notre guide [qui paie les nuisibles en location](/blog/nuisibles-location-copropriete-qui-paie) reprend chaque situation, y compris les cas discutés.',
    ],
  },
  faq: [
    { q: 'Je suis étudiant à la Cité Descartes et j’ai une souris dans mon studio : par où commencer ?', a: 'Prévenez votre bailleur ou le gestionnaire de la résidence par écrit, photo à l’appui, avant d’acheter quoi que ce soit. Rangez la nourriture dans des boîtes rigides et notez les heures de bruit. Avec leur accord, ou à votre demande, nous établissons un devis à partir de vos images.' },
    { q: 'Combien coûte le traitement d’un petit logement à Champs-sur-Marne ?', a: 'Pour un appartement, studio compris, il est proposé **dès 120 € TTC**. Le devis est gratuit et confirme la somme selon les pièces touchées et les trous à fermer. Tout est présenté sur [les tarifs de dératisation](/tarifs/deratisation).' },
    { q: 'À quelle période les souris entrent-elles dans les maisons de Champs ?', a: 'Surtout quand les nuits fraîchissent et que la nourriture extérieure se raréfie. Rien n’empêche une entrée en plein mois de juin si une porte bâille. Le bon rythme : un contrôle des seuils en septembre, un tour des annexes en mars.' },
    { q: 'Le bois de Grâce est-il responsable des souris du quartier ?', a: 'Un bois abrite des petits rongeurs, c’est sa vie ordinaire, et cela ne prouve rien pour votre appartement. La souris qui vit dans un immeuble y niche. Occupez-vous des seuils, des gaines et du local à vélos : ce sont les seuls points sur lesquels vous avez prise.' },
    { q: 'Souris ou mulot, comment savoir quand on habite près d’une lisière ?', a: 'Envoyez-nous une photo de l’animal ou des dégâts, et dites où vous l’avez prise : abri, garage ou cuisine. Les deux se ressemblent, et l’endroit nous renseigne autant que l’image. La réponse détermine le traitement et l’emplacement des pièges.' },
    { q: 'J’ai emménagé il y a dix jours et je trouve des crottes : sont-elles anciennes ?', a: 'Nettoyez une bande de cinquante centimètres avec les précautions d’usage, puis regardez le lendemain et le surlendemain. Rien de neuf : la visite est sans doute passée. De nouveaux grains : l’animal est là. Dans les deux cas, écrivez au bailleur, tant que la date d’entrée est toute proche.' },
    { q: 'Ma résidence est en forme de pyramide : la souris peut-elle monter par les terrasses ?', a: 'Ce n’est pas exclu, mais les conduites restent la première piste à suivre. Sur une terrasse, contrôlez le bas de la baie, l’évacuation d’eau et les bacs à fleurs collés au mur. À l’intérieur, vérifiez la trappe de visite de la salle de bains.' },
    { q: 'Les étangs de Champs attirent-ils les souris ou les rats ?', a: 'Plutôt les rats, à l’aise au bord de l’eau. Une souris domestique peut vivre sans jamais boire. Si vous observez des trous dans un talus ou un rongeur massif près d’un étang, la page à lire est [rats à Champs-sur-Marne](/deratisation/champs-sur-marne).' },
    { q: 'Je pars en stage six mois : comment protéger mon appartement ?', a: 'Videz les placards de tout aliment sec, sortez les poubelles, bouchez la bonde de l’évier et fermez les portes intérieures. Confiez une clé à quelqu’un qui passera chaque mois, lampe en main, regarder sous l’évier. Une trace vue tôt se traite plus simplement qu’un nid.' },
    { q: 'Mon voisin de palier refuse qu’on entre chez lui : le traitement servira-t-il quand même ?', a: 'Il protégera votre logement si vos passages sont fermés, sans supprimer le foyer d’à côté. Informez le syndic ou le bailleur, à qui il revient d’organiser les accès. Joignez vos photos et notre attestation à ce courrier.' },
    { q: 'Peut-on se débarrasser des souris sans produit dans une chambre de 18 m² ?', a: 'Oui, dans une petite surface, les captures mécaniques et le rebouchage suffisent dans bien des cas. On évite ainsi un appât dans la pièce où l’on dort. Si le nid se trouve dans la gaine commune, il faudra élargir le traitement à l’immeuble.' },
    { q: 'La souris a mordu le fil de mon ordinateur, est-ce dangereux ?', a: 'Oui, un fil entamé peut provoquer un incendie, signale l’université de Californie. Coupez l’alimentation, remplacez le chargeur, inspectez la multiprise et le câble de la lampe. Puis cherchez les crottes autour du bureau : elles donnent la direction du passage.' },
    { q: 'Faut-il laver tout le linge d’une armoire où la souris est passée ?', a: 'Oui, celui qui porte des traces ou une odeur, à la température indiquée sur l’étiquette. Les étagères se nettoient à l’eau de Javel étendue (un volume dans neuf d’eau), cinq minutes de contact, gants aux mains, fenêtre ouverte depuis une demi-heure. Pas d’aspirateur sur les crottes, préviennent les CDC.' },
    { q: 'Y a-t-il un risque pour la santé dans un logement avec des souris ?', a: 'La souris peut transmettre des agents infectieux : la leptospirose, dont elle est un réservoir selon Santé publique France, la salmonellose ou la chorioméningite lymphocytaire d’après l’université de Californie. Une femme enceinte ou une personne fragile laissera le nettoyage à quelqu’un d’autre et demandera conseil à son médecin. À lire : [leptospirose, les bons réflexes](/blog/leptospirose-ile-de-france-risques-prevention).' },
    { q: 'Quel piège poser avant le traitement quand on n’a qu’une seule pièce ?', a: 'Deux petites tapettes à ressort, collées au mur derrière le réfrigérateur, et deux autres près de l’évier. Pas au pied du lit, pas au milieu du passage. Notre article [placer ses pièges à souris](/blog/ou-poser-piege-a-souris) donne le sens dans lequel les tourner.' },
    { q: 'Le gardien a posé des boîtes noires dans le hall : que contiennent-elles ?', a: 'Probablement un appât enfermé ou un piège. N’y touchez pas, ne les déplacez pas et tenez les enfants à distance. Regardez si une étiquette indique l’entreprise et le produit. Vous pouvez aussi demander au syndic la date du dernier contrôle.' },
    { q: 'J’entends gratter derrière la cloison uniquement l’hiver : que se passe-t-il l’été ?', a: 'L’animal passe peut-être la belle saison dehors, ou bien vous ouvrez les fenêtres et ne l’entendez plus. Profitez des mois calmes pour fermer l’accès. La marche à suivre selon le type de mur se trouve dans [souris dans les cloisons](/blog/souris-dans-les-murs-cloisons).' },
    { q: 'Combien de temps dure un traitement contre les souris à Champs-sur-Marne ?', a: 'Les premières prises peuvent avoir lieu dans la nuit qui suit la pose, tandis qu’un appât réclame plusieurs jours. L’élimination est acquise lorsque plus aucune trace fraîche n’apparaît et que les accès sont clos. Un studio va plus vite qu’une résidence où dix logements partagent la même gaine.' },
    { q: 'Quelles communes autour de Champs-sur-Marne sont couvertes contre les souris ?', a: 'Au nord, sur l’autre rive, [Chelles](/souris/chelles). À l’ouest, Gournay-sur-Marne et Noisy-le-Grand se trouvent en [Seine-Saint-Denis](/souris/seine-saint-denis). À l’est et au sud, pour Noisiel et Émerainville, suivez la page [souris en Seine-et-Marne](/souris/seine-et-marne).' },
    { q: 'La garantie me suit-elle si je déménage en cours d’année ?', a: 'Non, elle porte sur les pièces traitées, pendant **un an**, et pas sur votre prochaine adresse. Prévenez-nous de votre départ et transmettez l’attestation au propriétaire. Pour le nouveau logement, un devis séparé, gratuit, sera établi.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_CSM,
    WIKI_VILLE,
    UC_IPM_SOURIS,
    NEBRASKA_G1105,
    CDC_NETTOYAGE,
    SPF_LEPTO,
    WIKI_HOUSE_MOUSE,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Souris à Champs-sur-Marne (77420) : l’année résumée en sept lignes',
      points: [
        '**À la rentrée** : inspecter le logement et noter chaque trou sur l’état des lieux.',
        '**En automne** : dégager les feuilles, vérifier les bas de porte, rentrer les graines.',
        '**En hiver** : écouter les gaines tôt le matin et en début de nuit.',
        '**Au printemps** : vider l’appentis et refermer ce que le gel a ouvert.',
        '**Avant l’été** : ne laisser aucun paquet entamé dans un logement vide.',
        '**Le budget** : dès 120 € TTC en appartement, devis gratuit ailleurs ([tarifs](/tarifs/deratisation)).',
        '**Après le traitement** : un an de garantie, attestation à l’appui.',
      ],
    },
    barometre: 'Les données sur la commune viennent du recensement de l’Insee et de Wikipédia. Pour la biologie de l’animal, nous suivons les universités de Californie et du Nebraska ; pour le nettoyage et les maladies, les CDC américains et Santé publique France. La présentation générale de la prestation se trouve sur [notre page souris](/services/souris).',
    interventionNote: 'À quoi ressemble une capture dans un vrai logement ? Lisez [notre chantier de Paris 11e](/blog/souris-plaque-engluee-paris-11), photos comprises. Les propriétaires qui louent à la semaine trouveront aussi un exemple parlant dans [une souris en location saisonnière](/blog/souris-piege-glu-gite-location).',
    methodes: {
      titre: 'Quel traitement contre les souris à Champs-sur-Marne, selon la saison et la surface ?',
      intro: 'On n’équipe pas de la même façon une chambre où l’on dort, une cave froide et un local fermé tout l’été. Voici nos choix habituels et la raison de chacun.',
      items: [
        { t: 'Un studio occupé jour et nuit', x: 'Pièges mécaniques compacts, derrière les appareils et sous l’évier. Pas de poudre, pas d’appât à l’air libre dans la pièce où l’on mange et où l’on dort.' },
        { t: 'Une cuisine sèche et rangée', x: 'Plaques engluées contre la paroi, sur le trajet repéré. Elles renseignent vite : au bout d’une nuit, on sait si l’on a choisi le bon côté.' },
        { t: 'Un local fermé pendant les congés', x: 'Pièges connectés, qui avertissent d’une capture. Ils conviennent aux périodes où personne ne passe, à condition qu’un responsable puisse ouvrir.' },
        { t: 'Des gaines ou des caves partagées', x: 'Postes d’appâtage fermés à clé, placés hors du passage. Seul un technicien certifié les charge et les ouvre ; l’effet se mesure en jours, pas en heures.' },
        { t: 'Un jardin près des arbres', x: 'Ekomille, un appareil de capture en série qui se passe de raticide. Il a sa place près d’un appentis, loin des jeux d’enfants.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de dératisation à Champs-sur-Marne : six engagements qui tiennent toute l’année',
      items: [
        { t: 'Une enquête datée', x: 'Quand, où, après quel événement : le diagnostic repose sur des faits, pas sur une impression.' },
        { t: 'Des créneaux qui s’adaptent', x: 'Soir et week-end sont possibles, pratique lorsque l’on travaille ou que l’on étudie loin.' },
        { t: 'Un langage clair', x: 'Vous savez quel animal est en cause, par où il passe et ce que nous allons poser.' },
        { t: 'Le Certibiocide', x: 'Ce certificat conditionne l’emploi des produits professionnels ; tous nos techniciens le possèdent.' },
        { t: 'Un papier utile', x: 'L’attestation d’intervention sert au bailleur, au syndic ou lors d’un contrôle d’hygiène.' },
        { t: 'La discrétion', x: 'Véhicule banalisé sur demande : vos voisins de palier n’ont pas à deviner le motif de la visite.' },
      ],
    },
    attente: {
      titre: 'Souris à Champs-sur-Marne : vos premières vingt-quatre heures',
      faire: [
        'Écrire **la date et l’heure** de chaque bruit ou trace.',
        'Mettre **pâtes, riz et pain** dans des boîtes rigides.',
        'Prévenir **bailleur, gestionnaire ou syndic** par écrit.',
        'Tirer le **réfrigérateur** de dix centimètres pour voir derrière.',
        'Garder la **zone témoin** propre et y revenir le lendemain.',
      ],
      eviter: [
        'Laisser une **gamelle** pleine toute la nuit.',
        'Asperger la pièce de **vinaigre ou de parfum** : l’odeur masque l’indice, pas l’animal.',
        'Balayer les **crottes à sec**.',
        'Poser un **appât** sans boîtier, surtout en colocation.',
        'Accuser le **voisin du dessous** avant d’avoir vérifié la gaine.',
      ],
      note: 'Vous dormez dans la pièce concernée ? Déplacez les aliments ailleurs, éloignez le lit du mur et gardez une lampe à portée. La souris vous évite ; elle vient pour les miettes, pas pour vous. S’il y a **urgence**, un bébé dans la pièce par exemple, dites-le dans le premier message.',
    },
    tarifsIntro: 'Dans un appartement de Champs-sur-Marne, le traitement contre les souris commence à 120 € TTC. Un pavillon des Bords de Marne, une cage d’escalier ou une cafétéria se chiffrent sur devis gratuit, car le nombre de niveaux et d’accès varie trop. Joignez la date des premières traces à vos photos.',
    garantie: {
      titre: 'Un an de garantie souris à Champs-sur-Marne : de quoi traverser une rentrée et un hiver',
      paras: [
        'Un traitement jugé après trois semaines ne dit pas tout. Il faut le voir passer l’automne, le chauffage qui repart, les départs de juillet. Notre garantie dure un an pour cette raison : si une souris revient dans les pièces traitées, nous reprenons l’enquête et corrigeons ce qui a lâché.',
        'Rangez l’attestation avec votre bail ou vos papiers de copropriété. La date qu’elle porte servira aussi bien à nous rappeler qu’à informer le prochain occupant.',
      ],
    },
    pros: {
      titre: 'Résidences, cafétérias, bureaux et hôtel de Champs-sur-Marne : prévoir avant la réouverture',
      intro: 'Pour un gestionnaire, la meilleure date est celle où le bâtiment se repose. Nous calons la visite sur vos fermetures, afin de traiter et de reboucher sans public.',
      items: [
        { t: 'Résidences et logements meublés', x: 'Contrôle entre deux locataires, chambre vide et meubles tirés. Un traitement ou un trou fermé en août évite un courrier en novembre.' },
        { t: 'Restauration du campus et du quartier', x: 'Réserve, laverie et local à déchets sont inspectés pendant l’arrêt. L’attestation complète votre dossier d’hygiène au titre du règlement (CE) 852/2004.' },
        { t: 'Hôtel et hébergement', x: 'La commune compte un hôtel classé trois étoiles, de 110 chambres (Insee). Pour ce type d’établissement, lingerie, gaines d’étage et salle du petit-déjeuner se visitent l’une après l’autre, sans alerter la clientèle.' },
        { t: 'Bureaux et syndics', x: 'Coins repas, faux plafonds, parkings et locaux techniques : nous proposons un traitement adapté et une attestation remise au donneur d’ordre.' },
      ],
    },
    prevention: {
      titre: 'Éviter les souris à Champs-sur-Marne : cinq rendez-vous à inscrire dans l’agenda',
      items: [
        { t: 'Le jour des clés', x: 'Avant les meubles, la lampe. Évier, radiateurs, prises, trappe de la salle de bains : dix minutes suffisent dans un deux-pièces.' },
        { t: 'Le premier week-end d’octobre', x: 'Changez le joint du bas de porte, balayez les seuils, rentrez les bulbes et les graines du jardin dans un seau à couvercle.' },
        { t: 'La veille d’un départ', x: 'Réfrigérateur fermé, corbeille de fruits vidée, miettes du grille-pain jetées. Une cuisine sans repas intéresse peu une souris.' },
        { t: 'Le premier jour du printemps', x: 'Sortez tout de l’appentis, secouez dehors ce qui est propre, jetez les emballages rongés et rebouchez avant de remettre en place.' },
        { t: 'La fin d’un chantier', x: 'Fibre, chaudière, salle de bains : demandez à l’artisan de montrer ses percements et de les combler au mortier.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Champs-sur-Marne (77420) : la veille d’un examen, d’une ouverture ou d’un retour',
      paras: [
        'Une **urgence** se reconnaît à ceci : la date ne se déplace pas. Un nourrisson qui rentre à la maison, une cuisine collective qui rouvre, un fil électrique entamé dans une chambre : dites-le dès la première phrase au **07 68 07 72 19**, et nous chercherons ensemble le créneau le plus proche.',
        'En attendant, isolez la pièce, coupez le circuit si un câble est à nu et supprimez toute nourriture accessible. Précisez le quartier, l’étage, le code d’entrée et la présence d’un animal domestique. L’exterminateur viendra avec le matériel adapté à une chambre, une cave ou un pavillon.',
      ],
    },
    mairieNote: 'Un local abandonné ou un dépôt de déchets attire des rongeurs dans votre rue de Champs-sur-Marne ? Relevez l’adresse et les dates, puis écrivez au propriétaire ou au gestionnaire. La mairie peut être informée si la salubrité publique est en jeu. Elle ne prend pas en charge les logements : ceux-ci dépendent du bailleur, du syndic ou de l’occupant propriétaire.',
  },
}
export default fiche
