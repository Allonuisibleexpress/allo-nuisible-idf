// Refonte des pages « Destruction de nid de frelons et guêpes à [ville] » (01/12/2026, demande de l'utilisateur :
// « pareil que la dératisation du 94 pour les guêpes et frelons dans toute l'Île-de-France, contenu original, beaux
// titres, bons sous-titres, belles photos, bon maillage, je veux cartonner cet été »).
// Même structure de données que lib/refonte-punaises.ts (type RefontePun, blocs écrits pour la ville), affichée par
// components/VilleServicePage.tsx quand une entrée existe. Titre de page et H1 inchangés (règle de l'utilisateur).
// Règles : aucun chiffre inventé (Insee, Wikipédia, Muséum, textes officiels, Ameli), pas de tiret long, biocides jamais
// « naturel / sans danger / non toxique », aucune société ni personne nommée, garantie frelons et guêpes : 3 mois.
import type { Source } from '@/lib/refonte-deratisation'
import type { RefontePun } from '@/lib/refonte-punaises'

const W = 'https://commons.wikimedia.org/wiki/File:'
const geo = (code: string, nom: string): Source => ({ label: `Découpage administratif (Insee), geo.api.gouv.fr : commune ${code}, ${nom}`, url: `https://geo.api.gouv.fr/communes?code=${code}&fields=nom,code,codesPostaux,population,surface` })
const insee = (code: string, nom: string): Source => ({ label: `Insee, comparateur de territoires, ${nom} (RP 2023)`, url: `https://www.insee.fr/fr/statistiques/1405599?geo=COM-${code}` })
const wiki = (titre: string, detail: string): Source => ({ label: `Wikipédia, ${titre} (${detail})`, url: `https://fr.wikipedia.org/wiki/${encodeURIComponent(titre.replace(/ /g, '_'))}` })

// ── Sources communes ──
export const MNHN: Source = { label: 'Muséum national d’Histoire naturelle, Le frelon asiatique (frelonasiatique.mnhn.fr)', url: 'https://frelonasiatique.mnhn.fr/home' }
export const LOI_FRELON: Source = { label: 'Loi n° 2025-237 du 14 mars 2025 visant à endiguer la prolifération du frelon asiatique (AIDA, Ineris)', url: 'https://aida.ineris.fr/reglementation/loi-ndeg-2025-237-140325-visant-a-endiguer-proliferation-frelon-asiatique-a' }
export const PLAN_2026: Source = { label: 'Ministère de la Transition écologique, dossier de presse du 27 mars 2026 : plan national de lutte contre le frelon asiatique', url: 'https://www.ecologie.gouv.fr/sites/default/files/documents/27.03.2026-DP-frelon.pdf' }
export const AMELI_PIQURE: Source = { label: 'Assurance maladie (ameli.fr), Piqûres de guêpes, d’abeilles, de frelons et de bourdons : que faire ?', url: 'https://www.ameli.fr/assure/sante/urgence/morsures-griffures-piqures/piqures-guepes-abeilles-frelons-bourdons' }
export const GUEPES_BXL: Source = { label: 'Bruxelles Environnement, les guêpes', url: 'https://document.environnement.brussels/opac_css/elecfile/IF%20Biodiversite%20guepe%20FR' }
export const CARI_CRABRO: Source = { label: 'CARI, fiche frelon européen', url: 'https://www.cari.be/IMG/pdf/191_frelon.pdf' }

export const REFONTE_FRELONS: Record<string, RefontePun> = {
  'champigny-sur-marne': {
    maj: '2026-12-01',
    accroche: 'Les îles boisées de la Marne, le parc du Tremblay, les vergers et le vignoble du parc du Plateau, les jardins des coteaux et 7 945 arbres entretenus par la commune : à Champigny-sur-Marne, frelons asiatiques et guêpes trouvent de quoi bâtir et se nourrir. C’est ici, dans un cèdre de 12 mètres, que nous avons détruit un nid à la nacelle. Intervention en général sous une heure, 7j/7.',
    societe: {
      titre: 'Destruction de nid de guêpes et de frelons à Champigny-sur-Marne (94500) : une ville de berges, de parcs et de jardins',
      paras: [
        'Champigny-sur-Marne compte **78 072 habitants** (Insee, 2023), **31 718 ménages** et **33 951 logements**, sur 11,3 km² étagés de 32 à 106 mètres d’altitude. Selon Wikipédia, **30,9 %** des logements sont des maisons individuelles : des milliers de jardins, d’avant-toits, d’abris et de haies où une reine peut fonder son nid au printemps.',
        'La ville est bordée par la Marne, avec **quatre îles classées réserves naturelles régionales depuis 1999**, et compte deux parcs départementaux : le **parc du Tremblay** (73 hectares) et le **parc du Plateau** (19 hectares), avec verger, vignoble, érablière et prairies fleuries. La commune y ajoute 27 hectares d’espaces verts et **7 945 arbres** qu’elle entretient, rappelle Wikipédia.',
        'Notre **société de désinsectisation** est basée à Saint-Maurice, à quelques minutes par les bords de Marne. Pour une **urgence** (nid au-dessus d’une porte, guêpes dans une chambre, enfant allergique), nous intervenons **en général sous une heure**, le soir et le week-end au même tarif. Le **traitement** du nid se fait à la perche télescopique, jusqu’à 23 mètres, ou à la nacelle.',
        'À Champigny-sur-Marne, nous intervenons aussi contre les [rats et souris](/deratisation/champigny-sur-marne) et les [punaises de lit](/punaises-de-lit/champigny-sur-marne). Toutes nos villes du département : [destruction de nids de frelons dans le Val-de-Marne](/destruction-nid-frelon/val-de-marne).',
      ],
    },
    chiffres: [
      { valeur: '7 945', texte: 'arbres entretenus par la commune, sans compter les deux parcs départementaux et les îles (Wikipédia) : chacune de ces cimes peut cacher un nid secondaire jusqu’à la chute des feuilles.', source: wiki('Champigny-sur-Marne', 'environnement') },
      { valeur: '30,9 %', texte: 'des logements sont des maisons individuelles (Wikipédia) : avant-toits, coffres de volets, abris de jardin et haies à surveiller dès le printemps.', source: wiki('Champigny-sur-Marne', 'logement') },
      { valeur: '4 îles', texte: 'de la Marne classées réserves naturelles régionales depuis 1999 : îles boisées et berges arborées en bordure de la ville.', source: wiki('Champigny-sur-Marne', 'patrimoine naturel') },
      { valeur: '12 m', texte: 'de hauteur pour le nid de frelons asiatiques que nous avons détruit à la nacelle, au sommet d’un cèdre du quartier de la Fourchette.', source: { label: 'Allo Nuisible IDF, récit de l’intervention à la nacelle à Champigny-sur-Marne (vidéo et photos)', url: 'https://allonuisibleidf.fr/blog/nid-frelons-asiatiques-12-metres-nacelle-champigny-sur-marne' } },
    ],
    quartiers: {
      titre: 'Nids de frelons asiatiques et de guêpes à Champigny-sur-Marne : la ville, de la Marne au Plateau',
      intro: 'Des îles de la Marne aux pavillons du Plateau, chaque secteur de Champigny a ses nids : en hauteur près de l’eau, sous les toits sur les coteaux, dans le sol des pelouses.',
      zones: [
        {
          nom: 'Les îles de la Marne',
          texte: 'Les **îles de l’Abreuvoir, Pissevinaigre et des Gords** sont des réserves naturelles : végétation de type forestier, selon Wikipédia, au ras de l’eau. Le frelon asiatique y chasse les insectes des berges ; quand un nid est construit dans un arbre d’une propriété riveraine, en face, le traitement se fait depuis la rive, à la perche, sans toucher à l’arbre.',
          photo: { src: '/villes/champigny-sur-marne/ile-de-la-marne.jpg', alt: 'Une île boisée au milieu de la Marne à Champigny-sur-Marne', legende: 'Les **îles de la Marne** : réserves naturelles boisées face aux jardins riverains.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + '%C3%8Ele_Champigny_-_Champigny-sur-Marne_(FR94)_-_2020-10-14_-_2.jpg' },
        },
        {
          nom: 'Les berges et les grands arbres du bord de l’eau',
          texte: 'Sur les rives, les grands arbres perdent leurs feuilles en octobre et laissent apparaître des boules beiges grosses comme un ballon : ce sont des **nids secondaires de frelons asiatiques**, construits tout l’été dans la cime. Un nid encore actif à l’automne se traite au cœur ; un nid vide, en hiver, ne sera pas réoccupé, rappelle le Muséum national d’Histoire naturelle.',
          photo: { src: '/villes/champigny-sur-marne/berges-de-la-marne.jpg', alt: 'Les arbres des berges de la Marne à Champigny-sur-Marne au début du printemps', legende: 'Les **berges** : sans feuilles, les nids hauts deviennent visibles.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + '%C3%8Ele_Champigny_-_Champigny-sur-Marne_(FR94)_-_2021-03-24_-_1.jpg' },
        },
        {
          nom: 'Le chemin de halage',
          texte: 'Le long du **chemin de halage**, promeneurs, cyclistes et pique-niqueurs partagent les pelouses avec les oies. En fin d’été, les guêpes viennent aux boissons sucrées et aux restes de repas : une guêpe qui insiste autour d’un pique-nique n’annonce pas forcément un nid, mais des allées et venues au ras du sol, toujours au même point, signalent un **nid de guêpes enterré**.',
          photo: { src: '/villes/champigny-sur-marne/chemin-de-halage.jpg', alt: 'Deux oies sur la pelouse du chemin de halage au bord de la Marne à Champigny', legende: 'Le **chemin de halage** : pelouses, pique-niques et guêpes en fin d’été.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Oies_Noires_Chemin_Contre_Halage_-_Champigny-sur-Marne_(FR94)_-_2021-05-05_-_2.jpg' },
        },
        {
          nom: 'Le parc départemental du Plateau',
          texte: 'Verger, vignoble, érablière, bambouseraie et prairies fleuries : le **parc du Plateau** offre fruits mûrs et fleurs de juin à octobre. Guêpes et frelons s’y nourrissent ; les pavillons qui l’entourent reçoivent ensuite des colonies sous les tuiles et dans les coffres de volets roulants, à quelques dizaines de mètres des allées.',
          photo: { src: '/villes/champigny-sur-marne/parc-du-plateau.jpg', alt: 'Les allées arborées du parc départemental du Plateau à Champigny-sur-Marne', legende: 'Le **parc du Plateau** : verger, vignoble et prairies fleuries.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Parc_Plateau_-_Champigny-sur-Marne_(FR94)_-_2021-05-07_-_1.jpg' },
        },
        {
          nom: 'Le parc du Tremblay',
          texte: 'Sur l’ancien champ de courses fermé en 1967, le **parc du Tremblay** étend 73 hectares de pelouses, de terrains de sport et de rideaux d’arbres. Ses haies et ses lisières accueillent des nids primaires de frelons asiatiques au printemps, bas et petits ; les rues de Polangis et du Tremblay, toutes proches, ont leurs jardins et leurs avant-toits à contrôler.',
          photo: { src: '/villes/champigny-sur-marne/parc-du-tremblay.jpg', alt: 'Les grandes pelouses et les rideaux d’arbres du parc du Tremblay à Champigny-sur-Marne', legende: 'Le **parc du Tremblay** : 73 hectares de pelouses et de lisières.', credit: 'Chabe01', licence: 'CC BY-SA 4.0', page: W + 'Parc_du_Tremblay_-_Champigny-sur-Marne_-_2012-07-17_-_1.jpg' },
        },
        {
          nom: 'Les coteaux et le centre-ville',
          texte: 'Les **coteaux**, encore cultivés par des vignerons en 1945 selon Wikipédia, descendent vers la Marne en rues de pavillons et de maisons anciennes. Tuiles mécaniques, cheminées et combles y abritent des nids de **frelons européens** et de **guêpes** ; nous les traitons depuis la toiture ou par le grenier, à partir de 199 € TTC.',
        },
      ],
    },
    local: {
      titre: 'Guêpes et frelons à Champigny-sur-Marne : ce que chaque saison réserve aux Campinois',
      paras: [
        '**Avril et mai.** Une reine sortie d’hibernation construit seule un petit nid, de la taille d’une balle de ping-pong, sous un abri de jardin, un avant-toit ou dans une haie. À ce stade, il ne contient qu’une poignée d’individus : le signaler tôt évite une colonie de plusieurs centaines d’insectes en août.',
        '**Juin et juillet.** Les premières ouvrières agrandissent le nid. Le frelon asiatique quitte parfois son nid primaire pour bâtir un **nid secondaire**, plus haut dans un arbre, rappelle le Muséum national d’Histoire naturelle. Sur les coteaux et près des parcs, c’est le moment des premiers appels pour des coffres de volets roulants qui bourdonnent.',
        '**Août et septembre.** La colonie atteint sa taille maximale. Les guêpes cherchent du sucre : fruits tombés, poubelles, terrasses, boissons. Les **piqûres** se multiplient dans les jardins, sur les pelouses du Tremblay et au bord de l’eau. Un nid dans le sol, près d’une aire de jeux ou d’une piscine, se traite sans attendre.',
        '**Octobre et novembre.** Les feuilles tombent et les nids hauts apparaissent dans les cèdres et les grands arbres des berges. C’est en novembre que nous sommes montés à la **nacelle**, quartier de la Fourchette, pour un nid de frelons asiatiques à 12 mètres : la perche ne pouvait pas viser le cœur du nid à travers les branches.',
        '**Décembre à mars.** Les ouvrières meurent, les futures reines passent l’hiver à l’abri, hors du nid. Un nid vide ne sera pas réoccupé : il peut rester dans l’arbre, ou être décroché s’il gêne. Un nid encore actif en hiver est rare ; s’il l’est, nous le traitons comme en saison.',
        'Avec **44 %** de propriétaires parmi ses ménages (Insee, 2023), Champigny mêle maisons de famille et grandes résidences. En maison, l’occupant appelle directement ; en résidence, un nid dans un arbre, sur une façade ou en toiture relève du **syndic** ou du **bailleur**, qui commande l’intervention pour tous.',
        'Les grands ensembles du **Bois-l’Abbé** et des Mordacs ont leurs nids à eux : sous les rebords de toiture-terrasse, dans les joints de dilatation, dans les arbres des pelouses entre les immeubles. Le gardien ou le bailleur nous indique l’emplacement ; nous traitons à la perche depuis le sol, la zone balisée, sans fermer la résidence.',
        'Une **piscine** dans un jardin des coteaux attire guêpes et frelons qui viennent y boire. Ce n’est pas le signe d’un nid sur place : observez de loin la direction qu’ils prennent en repartant. S’ils filent toujours vers le même toit ou la même haie, le nid est là.',
        'Un **arbre fruitier** (prunier, figuier, pommier) concentre les guêpes en fin d’été. Ramasser les fruits tombés chaque jour réduit leur nombre dans le jardin, mais ne règle pas un nid installé sous la terrasse ou dans le mur : seul un **traitement** au cœur du nid élimine la colonie.',
        'Le **frelon asiatique** chasse les abeilles devant les ruches et les insectes autour des fleurs. Il n’est pas plus agressif qu’un autre frelon loin de son nid, mais une colonie dérangée attaque en groupe : jamais de jet d’eau, de pierre ou de taille de haie à moins de cinq mètres.',
        'Un **nid de guêpes dans un mur** ou un coffre de volet ne se bouche jamais : les guêpes cherchent une autre sortie, parfois vers l’intérieur de la maison. Nous injectons le produit par l’entrée, puis nous vous disons quand la boucher, une fois toute activité arrêtée.',
        'Sur la voie publique, dans un parc ou une école, un nid se signale à la **mairie** ; dans les parcs départementaux, au gestionnaire du parc. Dans votre jardin ou sur votre toit, c’est à vous de faire appel à une entreprise.',
        'Depuis la **loi du 14 mars 2025**, un plan national de lutte contre le frelon asiatique, décliné en plans départementaux par le préfet, organise le signalement et la destruction des nids ; le plan national a été lancé en mars 2026. Notre attestation précise l’espèce, la date, la hauteur et la méthode, utile si un signalement vous est demandé.',
        'Un enfant piqué à la gorge ou à la bouche, plusieurs piqûres d’un coup, un gonflement du visage ou une gêne pour respirer : appelez le **15** ou le **112** sans attendre, recommande l’Assurance maladie. Pour une piqûre simple, retirez bagues et bracelets, lavez à l’eau et au savon et appliquez du froid.',
        'Notre **exterminateur de guêpes et de frelons** arrive en tenue de protection intégrale, avec perche télescopique et produit professionnel. Il repère le nid, balise la zone, traite l’intérieur du nid, puis reste quelques minutes pour vérifier que l’activité baisse. Si elle persiste au-delà de 48 heures, nous revenons.',
        'La **perche** monte jusqu’à 23 mètres : elle atteint les cimes des jardins campinois. La **nacelle** reste l’exception, quand des branches empêchent de viser le nid, comme pour le cèdre de la Fourchette.',
        'Avant notre arrivée, fermez les fenêtres du côté du nid, rentrez les enfants et les animaux, et ne restez pas sur le trajet des insectes. Une photo prise de loin, même floue, nous dit la hauteur et l’accès : elle suffit pour annoncer le prix.',
        'Le **tarif** est annoncé avant de partir : **89 € TTC** pour un nid accessible, **149 € TTC** à la perche, **199 € TTC** en toiture, combles ou cheminée, et sur devis à la nacelle. Garantie **3 mois**, attestation remise sur place.',
      ],
    },
    intervention: {
      titre: 'Destruction d’un nid de frelons à Champigny-sur-Marne (94500) : notre intervention en 4 étapes',
      etapes: [
        { t: 'La photo et le prix', x: 'Une photo du nid ou des allées et venues, envoyée par WhatsApp : nous identifions guêpes, frelon européen ou frelon asiatique et annonçons le prix.' },
        { t: 'Le repérage', x: 'Sur place, le technicien localise l’entrée du nid, mesure la hauteur, balise la zone et fait rentrer occupants et animaux.' },
        { t: 'Le traitement du nid', x: 'Produit professionnel injecté au cœur du nid, à la main, à la perche jusqu’à 23 mètres ou depuis la nacelle, par un technicien Certibiocide.' },
        { t: 'Le contrôle', x: 'Les ouvrières encore dehors rentrent au nid et sont touchées à leur tour. Activité au-delà de 48 heures : nous revenons, garantie 3 mois.' },
      ],
    },
    cas: {
      titre: 'Champigny-sur-Marne : six nids que notre exterminateur de guêpes et frelons rencontre',
      cas: [
        { t: 'Un nid de frelons asiatiques dans un cèdre de 12 mètres', x: 'Quartier de la Fourchette, à l’entrée de Joinville-le-Pont : branches trop serrées pour la perche, intervention au **camion nacelle**, nid traité au cœur. [Voir la vidéo et le récit](/blog/nid-frelons-asiatiques-12-metres-nacelle-champigny-sur-marne).' },
        { t: 'Des guêpes dans le coffre d’un volet roulant', x: 'Bruit de bourdonnement derrière la lame, guêpes qui entrent par la fente : traitement par l’ouverture, sans démonter le coffre.' },
        { t: 'Un nid de guêpes dans la pelouse d’un pavillon du Plateau', x: 'Trou au ras du sol, va-et-vient continu : produit injecté dans la galerie, tonte interdite jusqu’au lendemain.' },
        { t: 'Des frelons européens dans une cheminée des coteaux', x: 'Conduit inutilisé, frelons roux et jaunes au faîtage : traitement depuis la toiture ou par le foyer selon l’accès.' },
        { t: 'Un nid primaire sous un abri de jardin, en mai', x: 'Une reine seule et un nid de quelques centimètres : traité en quelques minutes, avant que la colonie ne grandisse.' },
        { t: 'Un nid dans un arbre de résidence, au Bois-l’Abbé', x: 'Commandé par le bailleur, traité à la perche depuis la pelouse, zone balisée, attestation pour le gestionnaire.' },
      ],
    },
    quiPaie: {
      titre: 'Nid de guêpes à Champigny-sur-Marne : qui fait quoi, qui paie ?',
      paras: [
        'Dans votre **maison**, votre jardin ou sur votre toit, la destruction du nid revient au propriétaire ou à l’occupant, qui fait appel à une entreprise. Locataire d’une maison, prévenez votre bailleur avant notre venue.',
        'En **copropriété**, toitures, façades, arbres et espaces verts de la résidence sont des parties communes : c’est le **syndic** qui commande le traitement. Dans un logement social, adressez-vous au gardien ou au bailleur.',
        'Sur la **voie publique**, dans une école, un square ou un parc, le nid se signale à la mairie ou au gestionnaire du parc.',
        'Les **sapeurs-pompiers** répondent à l’urgence vitale (personne allergique piquée, piqûres multiples) au **18** ou au **112**. La destruction d’un nid sur une propriété privée ne fait pas partie de leurs missions, rappellent des réponses ministérielles publiées à l’Assemblée nationale.',
      ],
    },
    faqComplete: true,
    // 01/12/2026 : FAQ écrite pour Champigny-sur-Marne, aucune réponse reprise d’une autre page.
    faq: [
      { q: 'Combien coûte la destruction d’un nid de frelons à Champigny-sur-Marne ?', a: '89 € TTC pour un nid accessible, 149 € TTC à la perche, 199 € TTC en toiture, combles ou cheminée, et sur devis à la nacelle ([tous les tarifs](/tarifs/guepes-frelons)).' },
      { q: 'Et pour un nid de guêpes ?', a: 'Les mêmes tarifs : le prix dépend de la hauteur et de l’accès, pas de l’espèce.' },
      { q: 'En combien de temps pouvez-vous venir à Champigny ?', a: 'En général sous une heure depuis notre base de Saint-Maurice, 7j/7, sans majoration le soir ni le week-end.' },
      { q: 'Comment savoir si c’est un frelon asiatique ?', a: 'Thorax noir, abdomen sombre avec un seul anneau orangé, pattes jaunes au bout. Le frelon européen est roux et jaune, plus grand ([le frelon asiatique](/blog/frelon-asiatique-tout-savoir)).' },
      { q: 'J’ai vu un gros nid beige dans un arbre des bords de Marne, en hiver : est-il dangereux ?', a: 'Un nid vide en hiver ne sera pas réoccupé, selon le Muséum national d’Histoire naturelle. S’il y a encore du va-et-vient, appelez-nous.' },
      { q: 'Faut-il une nacelle pour un nid très haut ?', a: 'Rarement : notre perche monte à 23 mètres. La nacelle sert quand des branches empêchent de viser le cœur du nid, comme pour le cèdre de la Fourchette.' },
      { q: 'Des guêpes entrent dans mon coffre de volet roulant : que faire ?', a: 'Laissez le volet dans sa position et n’obstruez pas la fente : nous traitons par l’ouverture, sans démonter le coffre.' },
      { q: 'Un nid de guêpes dans ma pelouse : puis-je tondre ?', a: 'Non : les vibrations déclenchent l’attaque. Balisez l’entrée et attendez le traitement, puis le lendemain pour tondre.' },
      { q: 'Je suis en copropriété : qui appeler pour un nid sur la façade ?', a: 'Le syndic, car la façade est une partie commune. Il peut nous mandater directement ; nous remettons l’attestation au gestionnaire.' },
      { q: 'La mairie détruit-elle les nids chez les particuliers ?', a: 'Non : elle traite l’espace public. Chez vous, c’est au propriétaire ou à l’occupant de faire appel à une entreprise.' },
      { q: 'Les pompiers peuvent-ils venir ?', a: 'Pour une urgence vitale (allergie, piqûres multiples), appelez le 18 ou le 112. La destruction d’un nid chez un particulier n’est pas leur mission.' },
      { q: 'Mon enfant a été piqué : quand s’inquiéter ?', a: 'Piqûre dans la bouche ou la gorge, plusieurs piqûres, visage qui gonfle ou gêne pour respirer : appelez le 15 ou le 112, recommande l’Assurance maladie ([que faire après une piqûre](/blog/piqure-guepe-frelon-que-faire)).' },
      { q: 'Puis-je détruire le nid moi-même avec une bombe ?', a: 'Non : la colonie attaque en groupe et la bombe ne touche pas le cœur du nid. Chute d’échelle et piqûres multiples sont les deux risques.' },
      { q: 'Le produit est-il dangereux pour mon chien ou mon chat ?', a: 'Il est injecté dans le nid, pas pulvérisé dans le jardin. Gardez vos animaux à l’intérieur pendant le traitement et jusqu’au soir.' },
      { q: 'Faut-il retirer le nid après le traitement ?', a: 'Pas obligatoirement. Un nid traité puis vide peut rester ; s’il gêne, il se décroche une fois toute activité arrêtée.' },
      { q: 'Que couvre la garantie de 3 mois ?', a: 'Si l’activité reprend au même nid, nous revenons sans frais. Un nouveau nid ailleurs est une nouvelle intervention.' },
      { q: 'Des frelons tournent autour de ma piscine : y a-t-il un nid ?', a: 'Pas forcément : ils viennent boire. Regardez de loin dans quelle direction ils repartent ; s’ils filent toujours vers le même point, le nid est là.' },
      { q: 'Intervenez-vous dans les résidences du Bois-l’Abbé et des Mordacs ?', a: 'Oui, à la demande du bailleur ou du syndic, à la perche depuis la pelouse, zone balisée.' },
      { q: 'Venez-vous à Joinville, Saint-Maur et Villiers-sur-Marne ?', a: 'Oui : [Saint-Maur-des-Fossés](/destruction-nid-frelon/saint-maur-des-fosses), [Joinville-le-Pont](/destruction-nid-frelon/joinville-le-pont), [Nogent-sur-Marne](/destruction-nid-frelon/nogent-sur-marne) et tout le Val-de-Marne.' },
      { q: 'Comment prendre rendez-vous ?', a: 'Au 07 68 07 72 19, ou par WhatsApp avec une photo du nid prise de loin.' },
    ],
    sources: [geo('94017', 'Champigny-sur-Marne'), insee('94017', 'Champigny-sur-Marne'), wiki('Champigny-sur-Marne', 'géographie, logement, environnement, patrimoine naturel'), MNHN, LOI_FRELON, PLAN_2026, AMELI_PIQURE, GUEPES_BXL, CARI_CRABRO],
    blocs: {
      essentiel: {
        titre: 'Nid de guêpes ou de frelons à Champigny-sur-Marne (94500) : l’essentiel',
        points: [
          '**Prix annoncé avant de venir** : 89 € TTC accessible, 149 € TTC à la perche, 199 € TTC en toiture ou cheminée, nacelle sur devis ([tarifs](/tarifs/guepes-frelons)).',
          '**Urgence** : intervention en général sous une heure, 7j/7, même tarif le soir et le week-end.',
          '**Guêpes, frelon européen, frelon asiatique** : les trois espèces, au sol, sous les toits ou à la cime des arbres.',
          '**Perche jusqu’à 23 mètres**, nacelle pour les nids inaccessibles.',
          '**Technicien Certibiocide** en tenue de protection intégrale.',
          '**Garantie 3 mois** et attestation remise sur place.',
          '**Véhicule discret** sur simple demande.',
        ],
      },
      barometre: 'Les espèces, les risques et les erreurs à éviter sont détaillés dans nos guides : [frelon asiatique](/blog/frelon-asiatique-tout-savoir), [frelon européen](/blog/frelon-europeen-tout-savoir) et [guêpes](/blog/guepes-tout-savoir).',
      interventionNote: 'Voyez la méthode sur le terrain : [notre intervention à la nacelle à Champigny](/blog/nid-frelons-asiatiques-12-metres-nacelle-champigny-sur-marne) et [toutes nos interventions en vidéo](/nos-interventions).',
      methodes: {
        titre: 'Champigny-sur-Marne : la bonne technique pour chaque nid de guêpes et de frelons',
        intro: 'Au sol, sous un toit ou à 12 mètres dans un cèdre : la méthode dépend de la hauteur et de l’accès.',
        items: [
          { t: 'Traitement direct', x: 'Nid dans une haie, un abri, un coffre de volet ou le sol : produit injecté par l’entrée, en tenue intégrale. Dès 89 € TTC.' },
          { t: 'Perche télescopique', x: 'Nid dans un arbre ou sous un avant-toit, jusqu’à 23 mètres, sans grimper ni élaguer. Dès 149 € TTC.' },
          { t: 'Toiture, combles, cheminée', x: 'Nid sous les tuiles ou dans un conduit : accès par le toit ou par le grenier. Dès 199 € TTC.' },
          { t: 'Camion nacelle', x: 'Nid caché dans des branches, hors de portée de la perche : sur devis, après photo ([notre chantier](/blog/nid-frelons-asiatiques-12-metres-nacelle-champigny-sur-marne)).' },
          { t: 'Nid vide en hiver', x: 'Pas de traitement : un nid abandonné n’est pas réoccupé. Nous le décrochons s’il gêne ([nid de frelon en hiver](/blog/nid-de-frelon-en-hiver)).' },
        ],
        note: 'Une personne allergique vit chez vous ? Dites-le à l’appel : nous intervenons en priorité et lui demandons de rester à l’intérieur.',
      },
      pourquoi: {
        titre: 'Pourquoi les Campinois nous appellent pour leurs nids',
        intro: 'Six engagements, tenus à chaque intervention.',
        items: [
          { t: 'Rapidité', x: 'En général sous une heure, depuis Saint-Maurice.' },
          { t: 'Prix clair', x: 'Annoncé avant le départ, sur photo.' },
          { t: 'Hauteur', x: 'Perche à 23 mètres, nacelle si besoin.' },
          { t: 'Sécurité', x: 'Zone balisée, tenue intégrale.' },
          { t: 'Attestation', x: 'Espèce, date, méthode.' },
          { t: 'Garantie', x: 'Trois mois sur le nid traité.' },
        ],
      },
      attente: {
        titre: 'En attendant notre technicien à Champigny-sur-Marne',
        faire: [
          'Fermer les **fenêtres** du côté du nid.',
          'Rentrer **enfants et animaux**.',
          'Prendre une **photo de loin** pour le prix.',
          'Repérer l’**entrée du nid** sans s’en approcher.',
          'Prévenir les **voisins** si le nid est en limite de propriété.',
        ],
        eviter: [
          'Le **jet d’eau**, les pierres, le feu.',
          'Les **bombes** insecticides du commerce.',
          'Tondre, tailler la haie ou **élaguer** près du nid.',
          '**Boucher** l’entrée d’un nid dans un mur.',
          'Monter sur une **échelle**.',
        ],
        note: 'Les bons réflexes en cas de piqûre : [piqûre de guêpe ou de frelon, que faire ?](/blog/piqure-guepe-frelon-que-faire).',
      },
      tarifsIntro: 'À Champigny-sur-Marne, le prix dépend de la hauteur et de l’accès au nid ; il est annoncé avant notre venue, sur photo.',
      garantie: {
        titre: 'Nid traité à Champigny-sur-Marne : notre garantie de 3 mois',
        paras: [
          'Après le traitement, les ouvrières encore dehors rentrent au nid et sont touchées à leur tour : l’activité baisse dans les heures qui suivent.',
          'Si le va-et-vient reprend au **même nid**, nous revenons sans frais pendant **3 mois**. Un nouveau nid, ailleurs dans le jardin ou sur un autre toit, est une nouvelle colonie, fondée par une autre reine.',
          'Gardez l’attestation : elle indique l’espèce, la date et la méthode, utile pour un syndic, un bailleur ou un signalement.',
        ],
      },
      pros: {
        titre: 'Professionnels à Champigny-sur-Marne : bailleurs, syndics, écoles, commerces',
        intro: 'Bailleurs, syndics, établissements et commerces : intervention planifiée, zone balisée, attestation.',
        items: [
          { t: 'Bailleurs et syndics', x: 'Arbres, façades et toitures des résidences : intervention sans fermer les accès. Voir [nos contrats professionnels](/professionnels).' },
          { t: 'Écoles et crèches', x: 'Intervention hors présence des enfants, compte rendu écrit.' },
          { t: 'Commerces et terrasses', x: 'Guêpes autour des terrasses en fin d’été : recherche du nid voisin et traitement.' },
        ],
      },
      prevention: {
        titre: 'Six réflexes campinois contre les nids de guêpes et de frelons',
        intro: 'Du printemps à l’automne, les gestes qui évitent les nids et les piqûres.',
        liste: [
          '**Au printemps**, inspecter abris de jardin, avant-toits et coffres de volets : un petit nid se traite vite.',
          '**Ramasser les fruits tombés** des pruniers et figuiers.',
          '**Fermer les poubelles** et rincer les bouteilles sucrées.',
          '**Moustiquaires** aux fenêtres des chambres.',
          '**Regarder où l’on tond** : un trou au ras du sol, avec va-et-vient, est un nid.',
          '**À l’automne**, lever les yeux vers les cimes qui se dégarnissent.',
        ],
        note: 'Tout comprendre : [nid de guêpes, que faire ?](/blog/nid-de-guepes-que-faire).',
      },
      urgence: {
        titre: 'Urgence nid de frelons à Champigny-sur-Marne : un exterminateur sous une heure',
        intro: 'Nid au-dessus d’une porte, guêpes dans une chambre, enfant allergique : nous partons tout de suite, 7j/7, sans supplément.',
        items: [
          { t: 'Une photo, un prix', x: 'Le cliché du nid, même pris de loin, suffit pour le tarif.' },
          { t: 'Une société de désinsectisation à Saint-Maurice', x: 'À quelques minutes de Champigny par les bords de Marne.' },
          { t: 'Un exterminateur de frelons équipé', x: 'Perche de 23 mètres, tenue intégrale, nacelle si besoin.' },
          { t: 'Une entreprise de désinsectisation qui revient', x: 'Activité au-delà de 48 heures : nous repassons, garantie 3 mois.' },
        ],
      },
      mairieNote: 'À Champigny-sur-Marne, la mairie traite les nids de l’espace public (rues, écoles, squares) ; dans les parcs départementaux, adressez-vous au gestionnaire du parc. Chez vous, propriétaire, occupant ou syndic fait appel à une entreprise de désinsectisation.',
    },
  },
}

export const refonteFrelons = (slug: string): RefontePun | undefined => REFONTE_FRELONS[slug]
