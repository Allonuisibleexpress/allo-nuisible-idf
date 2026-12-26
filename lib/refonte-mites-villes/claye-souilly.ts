// Mites à Claye-Souilly (25/12/2026). Angle : ne pas s’enliser. Une version populaire tire le nom de la ville des claies, raquettes d’osier avec lesquelles on traversait les marais ; contre les mites aussi on s’enfonce (lavages sans fin, achats, doutes), et la page montre les appuis solides sur lesquels poser le pied.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/claye-souilly.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('77118', 'Claye-Souilly')
const INSEE = { label: 'Insee, dossier complet, Claye-Souilly (77118) : logements par type, taille et époque de construction, statut d’occupation, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77118' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Une tradition populaire explique le nom de Claye par les « claies », ces raquettes d’osier que l’on chaussait pour traverser les marais sans s’enfoncer. Avec les mites, on s’enfonce vite aussi : un lavage de plus, un aérosol de plus, une armoire vidée de plus. Voici de quoi garder les pieds au sec, et une équipe pour vous sortir de là si vous êtes déjà embourbé.',
  societe: {
    titre: 'Société de désinsectisation à Claye-Souilly (77410) : sortir du bourbier des mites',
    paras: [
      'On ne s’enlise pas par paresse. On s’enlise en se débattant. Beau ménage le samedi, papillon le lundi, nouveau ménage le week-end suivant : chaque effort est sincère, aucun ne porte sur le bon endroit. Notre **société de désinsectisation** vous apporte ce qui manque dans ces moments-là, un **appui ferme** : le nom de l’insecte, l’emplacement du foyer, et une suite d’actions limitée.',
      'Premier appui : il existe deux mites, qui n’ont pas le même terrain. La **mite alimentaire** a besoin de denrées sèches, farine, riz, noix, chocolat, graines, croquettes. La **mite des vêtements** a besoin de matières animales, laine, soie, plume, fourrure, feutre, cuir. Si vous avez lavé tous vos pulls pour un papillon né dans les céréales, vous n’avez pas échoué : vous marchiez à côté du chemin.',
      'La commune s’étend sur **15,07 km²** pour **13 353 habitants** (Insee), entre bois, champs et canal. Nos techniciens **Certibiocide** arrivent de Saint-Maurice par l’A104 et la RN 3, sans exclure le samedi ni le dimanche. Pour des piqûres nocturnes, lisez [punaises de lit à Claye-Souilly](/punaises-de-lit/claye-souilly). Pour un sac de graines rongé au garage, c’est la page [dératisation à Claye-Souilly](/deratisation/claye-souilly) qu’il vous faut.',
    ],
  },
  chiffres: [
    { valeur: '35,9 %', texte: 'des résidences principales de Claye-Souilly ont cinq pièces ou plus : sans méthode, une recherche de mites peut s’y perdre pendant des semaines.', source: INSEE },
    { valeur: '53,4 %', texte: 'des logements sont des maisons (3 201 en 2023), avec des annexes où l’on ne pense pas toujours à chercher.', source: INSEE },
    { valeur: '25 jours', texte: 'suffisent, au plus court, à la mite alimentaire pour refaire une génération : piétiner un mois, c’est lui laisser une longueur d’avance.', source: UKY_612 },
    { valeur: '1,3 cm', texte: 'environ, pour la larve de la mite des vêtements en fin de croissance : elle est visible, à condition de retourner le tissu.', source: UKY_609 },
  ],
  quartiers: {
    titre: 'Mites à Claye-Souilly : le sol ferme et le sol mouvant de chaque quartier',
    intro: 'Claye, Souilly, Voisins, Mauperthuis, Bois-Fleuri : le bâti y va de la maison à cour au lotissement. Pour chacun, l’endroit où l’on risque de tourner en rond, et l’appui qui en sort.',
    zones: [
      {
        nom: 'Claye, autour de la mairie',
        texte: 'Le quartier principal mêle maisons, commerces et immeubles, non loin du **château des Tourelles**, devenu hôtel de ville. Terrain mouvant : **le voisinage**. On discute pendant des semaines de l’origine des papillons, le commerce du bas, l’étage du dessus. L’appui est chez vous : ouvrez vos denrées, fermez-les en bocal, posez un piège. Si vos réserves sont saines, vous parlerez au voisin avec un fait, pas avec un soupçon.',
        photo: photoVille('claye-souilly', 'tourelles.jpg', 'Le château des Tourelles, qui abrite la mairie de Claye-Souilly', 'Le **château des Tourelles**, mairie de Claye-Souilly : dans les immeubles du centre, on contrôle ses propres denrées avant d’accuser l’étage du dessus.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:H%C3%B4tel_Ville_-_Claye-Souilly_(FR77)_-_2022-10-16_-_1.jpg'),
      },
      {
        nom: 'Souilly et les bords de la Beuvronne',
        texte: 'La rivière file entre les murs, et l’humidité sert vite d’explication à tout. Terrain mouvant : **accuser l’eau**. Les mites ne se nourrissent pas d’humidité ; elles mangent une denrée ou une fibre animale. L’appui consiste à chercher cette matière, dans le cellier, sous l’escalier, dans la malle. Assécher un mur est une bonne chose pour le mur, mais cela ne supprimera pas une réserve de farine infestée.',
        photo: photoVille('claye-souilly', 'beuvronne.jpg', 'La Beuvronne entre deux rangées de murs et de maisons à Claye-Souilly', 'La **Beuvronne** à Claye-Souilly : l’humidité d’une maison riveraine n’explique pas les mites, une matière à manger, si.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rivi%C3%A8re_Beuvronne_-_Claye-Souilly_(FR77)_-_2022-10-16_-_1.jpg'),
      },
      {
        nom: 'Voisins et Mauperthuis, deux âges de maisons',
        texte: 'À **Voisins**, l’un des plus vieux quartiers, les rues sont étroites et les maisons s’ouvrent sur une cour. À **Mauperthuis**, les pavillons datent des années 1970. Terrain mouvant commun : **le nombre de pièces**. On inspecte la cuisine, puis la chambre, puis on renonce avant la remise ou le garage. L’appui est une liste courte, faite avant de commencer, avec les seuls lieux où se trouvent des denrées sèches ou des lainages.',
        photo: photoVille('claye-souilly', 'borne.jpg', 'Une ancienne borne à fleur de lys, près du canal de l’Ourcq à Claye-Souilly', 'Une **borne du canal de l’Ourcq** : dans une grande maison aussi, on avance de repère en repère pour trouver les mites.', 'VVVCFFrance', 'CC0', 'https://commons.wikimedia.org/wiki/File:Borne_fleur_de_lys%C3%A9e_au_bord_du_canal_de_l%27Ourcq_%C3%A0_Claye-Souilly.jpg'),
      },
      {
        nom: 'Les maisons proches du canal de l’Ourcq',
        texte: 'Jardins, abris, vélos, chiens qui reviennent du chemin de halage. Terrain mouvant : **la cuisine seule**. Le sac de croquettes et le bidon de graines restent dans l’abri, et personne ne les compte parmi les aliments. L’appui est une question simple : que mange-t-on ici, animaux compris ? La réponse désigne deux ou trois contenants. S’ils sont fermés par un couvercle à joint, vous pouvez les rayer de la liste.',
        photo: photoVille('claye-souilly', 'ourcq.jpg', 'Le canal de l’Ourcq et ses berges à Claye-Souilly', 'Le **canal de l’Ourcq** : dans les maisons avec jardin, les croquettes et les graines rangées dehors comptent parmi les aliments à contrôler.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Canal_Ourcq_-_Claye-Souilly_(FR77)_-_2022-10-16_-_2.jpg'),
      },
      {
        nom: 'Bois-Fleuri, gagné sur le marécage',
        texte: 'Le hameau fut d’abord jugé **trop marécageux** pour qu’on y bâtisse ; il a fallu des années de travaux pour en faire un lotissement. Terrain mouvant : **vouloir finir en un jour**. Un cycle de mite ne se plie pas au calendrier d’un week-end. L’appui tient en trois temps : retirer la source, traiter les fentes, surveiller. On assainit un logement comme on a assaini ce sol, par étapes, sans revenir en arrière.',
      },
    ],
  },
  especes: {
    titre: 'Mites à Claye-Souilly : quatre photos pour poser le pied au bon endroit',
    intro: 'Avant le premier geste, une certitude. Mettez votre insecte ou votre tissu à côté de ces images ; à la moindre hésitation, envoyez-nous la vôtre.',
    items: [
      {
        nom: 'Celle qui vole autour de la hotte',
        texte: 'Deux tons nets, le gris pâle puis le brun cuivré : c’est la **pyrale des fruits secs**. La pourchasser est l’exemple même de l’effort perdu, puisque l’adulte ne fait que se reproduire. Une femelle laisse entre 100 et 300 œufs. Votre énergie sera mieux employée à ouvrir les paquets qu’à surveiller la lampe.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : la poursuivre fatigue, ouvrir les paquets fait avancer.' },
      },
      {
        nom: 'Celle que l’on balaie sans la regarder',
        texte: 'Sèche, ternie, au fond d’une étagère. Avant le coup de balai, prenez-la en photo : la limite entre les deux couleurs est encore lisible. Puis inspectez ce qui l’entoure. Des **filaments** dans le muesli, une farine qui fait des paquets, une larve blanc sale ou rosée : voilà un sol ferme, on peut agir.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : un cliché avant le balai, et l’identification est faite.' },
      },
      {
        nom: 'Celle qui disparaît dans la laine',
        texte: 'Uniformément **dorée**, longue de 7 à 10 mm, elle glisse entre deux pulls dès que la lumière entre. Il n’y a rien à écraser et rien à attirer vers une ampoule. L’appui, ici, est la **matière** : listez ce que vous possédez en laine, soie, plume, feutre et cuir. La liste d’une armoire est moins longue qu’on ne le croit.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : elle fuit la lumière, c’est donc la matière qu’il faut suivre, pas l’insecte.' },
      },
      {
        nom: 'Le trou qui fait douter de tout',
        texte: 'Une perforation seule peut venir d’un accroc. Cherchez des preuves qui ne trompent pas : **fourreaux soyeux**, crottes assorties au tissu, surface rongée près d’une couture. Deux de ces signes réunis valent certitude. De petites enveloppes poilues sans soie, en revanche, indiquent un anthrène, amateur des mêmes lainages.',
        photo: { ...PH_DEGATS, legende: 'Un **lainage attaqué par les mites** : la soie et les crottes confirment ce qu’un simple trou ne prouve pas.' },
      },
    ],
  },
  local: {
    titre: 'Quatre façons de s’enliser face aux mites dans une maison de Claye-Souilly',
    paras: [
      '**Le ménage sans fin.** Vous lavez les étagères à chaque papillon. Le bois est propre, la cuisine sent bon, et rien ne change, parce que la larve est dans un sachet et le cocon dans un perçage. Le lavage ne touche ni l’un ni l’autre. Un sol plus ferme : une seule séance, denrée par denrée, puis l’aspirateur dans les trous et les angles, là où l’éponge ne passe pas.',
      '**L’achat de trop.** Un aérosol, puis des plaquettes, puis un bois parfumé, puis un second piège. Chacun donne l’impression d’agir. Mais l’aérosol reste à la surface, le piège ne prend que les mâles, et l’université du Kentucky juge le cèdre rarement efficace. L’appui, c’est de s’arrêter : aucun de ces objets ne remplace la recherche de la source, et l’argent dépensé ne revient pas.',
      '**La grande lessive permanente.** Laver à chaud ou nettoyer à sec protège bel et bien un lainage. Encore faut-il qu’il ne retourne pas dans une armoire où des larves attendent dans la rainure du fond, ni sur un tapis infesté. Le bon ordre est simple : vider, aspirer, traiter le meuble, et ne remettre que du propre. Une fois suffit, si tout est fait dans la même période.',
      '**Le doute.** Trois semaines sans rien, puis un papillon : on ne sait plus si l’on avance. C’est normal, un cocon peut éclore tard, et le cycle de la mite alimentaire s’étale de 30 à 300 jours. Pour ne pas revenir à la case départ, notez le nombre plutôt que l’impression. Un insecte isolé n’est pas une rechute. Cinq en deux jours, avec une larve, en sont une, et c’est le moment de nous appeler.',
    ],
  },
  intervention: {
    titre: 'Traitement des mites à Claye-Souilly (77410) : quatre appuis, posés l’un après l’autre',
    etapes: [
      { t: 'Un nom', x: 'Vous envoyez une photo, nous donnons l’espèce, sans frais. Vous nous dites aussi ce que vous avez déjà tenté : cela nous évite de repasser par le même endroit. Le prix suit, **dès 120 € TTC** pour une pièce, ou un devis pour une maison ou un local ([tarifs mites](/tarifs/mites)).' },
      { t: 'Un lieu', x: 'Le technicien cherche la soie, les larves et les crottes, avec une lampe et de la patience. Placards, buffet, garage, remise, tapis, malle : les pièces sans denrée ni matière animale sont écartées d’emblée. On ne quitte cette étape qu’avec une source identifiée ou un secteur bien réduit.' },
      { t: 'Un traitement adapté', x: 'Retrait de ce qui est perdu, **aspiration** des fentes, **vapeur sèche** sur les meubles et les tapis qui la tolèrent, **froid** pour les lainages délicats. Si des larves restent cachées, un **insecticide professionnel** est appliqué dans les interstices, jamais sur ce que vous mangez, portez ou utilisez pour dormir.' },
      { t: 'Une preuve', x: 'Un piège reste en place pour suivre les mâles. Tant qu’il se remplit, on surveille de près ; quand il demeure vide, on respire. L’attestation est remise sur demande, et la **garantie d’un an** prévoit un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Claye-Souilly (77410) : cinq bourbiers types, cinq sorties',
    cas: [
      { t: 'Quatre lavages de placards en un mois', x: 'Situation type : plus une miette, et des papillons quand même. Les denrées ont été remises dans leurs sachets d’origine, contrôlées à l’œil et non ouvertes. Un paquet d’amandes, intact en apparence, contenait la soie. Il sort, les perçages sont aspirés et traités, le reste passe en bocal.' },
      { t: 'La grande maison où l’on ne sait plus où chercher', x: 'Imaginons six pièces, un sous-sol, deux greniers et un pull troué. On fait la liste des matières animales au lieu de faire le tour des pièces : neuf objets. Le septième, un tapis berbère roulé derrière la chaudière, est le bon. Il est isolé, aspiré, puis soigné selon sa matière.' },
      { t: 'La remise au fond de la cour', x: 'Des graines pour les poules, un vieux manteau suspendu, une porte jamais ouverte l’hiver. Les deux mites peuvent s’y installer, chacune de son côté. On vide la remise avant la maison, puis on contrôle la cuisine et l’entrée par sécurité.' },
      { t: 'Le conflit entre deux étages', x: 'Cas imaginé dans un petit immeuble : chacun accuse l’autre. Un piège identique chez les deux occupants, relevé le même jour, départage. Le traitement vise ensuite le logement où se trouve la source, et l’autre est surveillé.' },
      { t: 'Le commerce qui jette, rachète, jette', x: 'Un lot de fruits secs atteint, remplacé, atteint de nouveau. La livraison n’y est pour rien : des cocons occupaient les supports du rayon. On vide la gondole, on aspire, on traite les fentes, et l’on réapprovisionne seulement après.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Claye-Souilly : ne pas s’enliser non plus dans la question de la facture',
    paras: [
      'La règle générale est claire. L’**occupant** paie quand les mites viennent de ses provisions, de ses vêtements ou de ses tapis. À Claye-Souilly, 60,9 % des ménages possèdent leur logement (Insee) : pour eux, la question ne se pose guère. Un locataire dans la même situation règle lui aussi le traitement.',
      'Le terrain se complique quand l’insecte **précédait** le locataire. L’article 6 de la loi du 6 juillet 1989 impose au bailleur de fournir un logement décent, sans infestation d’espèces nuisibles et parasites. L’appui est la preuve : photos datées prises à l’arrivée, mention sur l’état des lieux, courrier. Sans elle, chacun campe sur sa position et les mites, elles, avancent.',
      'Dans un immeuble, enfin, les caves, couloirs et combles communs sont l’affaire du **syndic** ou du bailleur. Leur désinsectisation compte parmi les charges que l’on peut récupérer auprès des locataires. Pour une situation intermédiaire, voyez notre article [nuisibles en location ou en copropriété, qui paie ?](/blog/nuisibles-location-copropriete-qui-paie), et demandez-nous une attestation.',
    ],
  },
  faq: [
    { q: 'Combien coûte un traitement anti-mites à Claye-Souilly ?', a: 'Il démarre à **120 € TTC** pour une pièce. Une grande maison ou un commerce reçoit un devis gratuit, établi d’après photos et description. Vous connaissez donc la dépense avant de vous engager ([tarifs](/tarifs/mites)).' },
    { q: 'J’ai déjà tout essayé : par quoi recommencer ?', a: 'Par ne rien faire pendant une heure, sinon une liste. Écrivez toutes les denrées sèches, ou toutes les matières animales, selon l’espèce. Cochez ce que vous avez réellement **ouvert ou retourné**. La source se trouve, en général, dans ce qui n’est pas coché.' },
    { q: 'La Beuvronne et l’humidité favorisent-elles les mites chez moi ?', a: 'On ne peut pas l’affirmer. Ce qui les retient est une nourriture : denrée sèche pour l’une, fibre animale pour l’autre. Une maison riveraine sans foyer n’aura pas de mites, et une maison très sèche avec un sac de semoule infesté en aura.' },
    { q: 'Je garde du grain pour mes poules dans une remise de Voisins : que faire ?', a: 'Versez-le dans un bidon à fermeture étanche et vérifiez l’ancien sac, surtout les plis du fond. La mite alimentaire apprécie les graines destinées aux oiseaux. Tout sac où l’on voit des fils ou des amas sort de la remise, fermé.' },
    { q: 'Mon pavillon de Mauperthuis a un garage relié à la cuisine : faut-il traiter les deux ?', a: 'Seulement si l’inspection y trouve des signes. Le garage est contrôlé d’office s’il sert de réserve pour les croquettes ou les graines. S’il est sain, on se contente de garder la porte fermée et de surveiller avec un piège.' },
    { q: 'Les champs et les bois autour de la ville sont-ils une source ?', a: 'Rien ne permet de le dire. Les mites que l’on voit à répétition dans une maison s’y sont très probablement développées. Le lien possible avec l’extérieur est plus concret : un nid d’oiseau abandonné, un sac de graines, un objet rapporté.' },
    { q: 'Nous avons des boiseries anciennes : la vapeur sèche va-t-elle les abîmer ?', a: 'Le technicien regarde la finition avant de décider. Une cire, un vernis ou un placage fragile peuvent mal réagir à la chaleur. Il choisit alors l’aspiration, et réserve un éventuel insecticide ciblé aux fentes, sans toucher les surfaces visibles.' },
    { q: 'Comment éviter de jeter la moitié de mes provisions ?', a: 'En jugeant chaque contenant séparément. Un bocal fermé et sans soie se garde, une conserve aussi. Partent les denrées avec fils, grumeaux ou larves, et celles, mal closes, qui les touchaient. C’est moins que ce que l’on craint en ouvrant le placard.' },
    { q: 'Les larves peuvent-elles vraiment monter jusqu’au plafond ?', a: 'Oui, c’est même leur habitude quand elles ont fini de manger. Elles s’éloignent de la denrée et s’installent dans l’angle du mur et du plafond pour filer leur cocon. Si vous en retirez trois là-haut, cherchez le sachet en bas.' },
    { q: 'Pourquoi mes papillons sont-ils tous morts au bout de quelques jours, puis de retour ?', a: 'Parce que vous observez des générations qui se suivent. Les adultes s’éteignent, les œufs éclosent en 2 à 14 jours, les larves mangent hors de vue, et de nouveaux papillons sortent. Entre deux vagues, le calme n’est qu’apparent.' },
    { q: 'Un édredon en plume peut-il contenir des larves ?', a: 'Oui, les plumes font partie de leur alimentation. Examinez les coutures et les angles, à la recherche de soie ou de petits grains. Selon l’étiquette : lavage à chaud, nettoyage à sec, ou deux semaines au moins entre −18 et −20 °C, sous emballage étanche.' },
    { q: 'J’ai repéré des mites dans une armoire et une autre est intacte : que faire de la seconde ?', a: 'La laisser fermée et ne rien y transférer. Contrôlez seulement ses lainages les plus anciens et le bas du meuble. Le pire réflexe serait de désengorger la première armoire en remplissant la seconde.' },
    { q: 'Y a-t-il un produit à acheter qui règle tout ?', a: 'Non. Les bombes n’atteignent pas l’intérieur des paquets ni l’envers d’un tapis, et les pièges ne capturent que des mâles. Quant aux boules au paradichlorobenzène, elles ne sont plus autorisées comme biocide dans l’Union européenne depuis 2008.' },
    { q: 'Quand faut-il cesser d’agir seul et vous appeler ?', a: 'Quand un tri complet n’a rien changé au bout de quelques semaines, quand plusieurs pièces sont touchées, quand un objet de valeur est menacé, ou tout simplement quand vous en avez assez. L’avis sur photo est gratuit : rien n’oblige à attendre.' },
    { q: 'Vos techniciens déplacent-ils les gros meubles ?', a: 'Ils accèdent à ce qui peut l’être raisonnablement et vous signalent le reste. Prévenez-nous d’une armoire très lourde ou d’un meuble fixé : nous prévoyons le matériel pour passer dessous et derrière plutôt que de le bouger.' },
    { q: 'Y a-t-il un délai pour ranger mes affaires après le traitement ?', a: 'Après aspiration ou vapeur, vous rangez dès que les surfaces sont sèches. Si un insecticide a été posé dans les fentes, le technicien vous donne le temps d’attente exact. Dans tous les cas, seules des denrées en boîte et des lainages propres retrouvent leur place.' },
    { q: 'Ces mites sont-elles dangereuses pour ma famille ?', a: 'Elles ne piquent pas et ne sont pas connues pour transmettre une maladie. Certaines personnes peuvent réagir par une allergie à la mite des vêtements. Les aliments souillés se jettent ; en cas de symptôme, voyez un médecin.' },
    { q: 'Comment la garantie d’un an fonctionne-t-elle ?', a: 'Vous nous signalez la reprise, photo à l’appui, et nous revenons si besoin. Nous repartons des notes de la première visite : la source trouvée, les pièces écartées, les fentes traitées. On ne recommence donc pas de zéro.' },
    { q: 'Couvrez-vous les communes à côté de Claye-Souilly ?', a: 'Oui, dont [Mitry-Mory](/mites/mitry-mory) et [Villeparisis](/mites/villeparisis), qui la bordent. Toutes les autres villes d’Île-de-France sont desservies également : consultez la page [service mites](/services/mites).' },
    { q: 'Comment prendre rendez-vous sans perdre de temps ?', a: 'Un message WhatsApp avec deux photos, l’insecte et l’endroit, ou un appel au **07 68 07 72 19**. Ajoutez une phrase sur ce que vous avez déjà fait. L’**exterminateur** vous rappelle avec un prix et une date.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Claye-Souilly', 'étymologie de Claye, quartiers, canal de l’Ourcq, Beuvronne, Bois-Fleuri'),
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
      titre: 'Se débarrasser des mites à Claye-Souilly (77410) : 7 appuis solides',
      points: [
        '**Une espèce** nommée d’après photo, avant tout nettoyage.',
        '**Une liste** : denrées sèches ou matières animales, jamais les deux à la fois.',
        '**Une source** retirée, faute de quoi tout le reste s’enfonce.',
        '**Une séance** complète, plutôt que dix ménages partiels.',
        '**Un prix** connu d’avance : 120 € TTC pour commencer, une pièce ([détails](/tarifs/mites)).',
        '**Un traitement ciblé**, loin des aliments, des vêtements et des lits.',
        '**Un numéro** pour l’urgence, 7j/7 sans majoration, et un an de garantie.',
      ],
    },
    barometre: 'Les sources des chiffres cités figurent à la fin de cette page. Envie de comprendre avant d’agir ? Voyez [comment vivent les mites alimentaires](/blog/mites-alimentaires-cuisine) et [d’où viennent les mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Si vous hésitez encore sur l’insecte, ne bougez rien et passez par [identifier un nuisible](/identifier-nuisible) : le mauvais nom mène au mauvais placard.',
    methodes: {
      titre: 'Élimination des mites : ce qui porte, ce qui s’enfonce',
      intro: 'Chaque méthode de traitement a son appui et sa limite. Nous vous disons les deux, puis nous choisissons avec vous celle qui convient à la maison.',
      items: [
        { t: 'Le tri', x: 'Appui : il atteint la source. Limite : il ignore les cocons déjà tissés ailleurs. On le complète donc par une recherche dans les angles et les perçages.' },
        { t: 'L’aspiration', x: 'Appui : elle retire l’insecte sans produit, à tous ses stades. Limite : elle n’empêche pas un retour si la source reste. Un passage soigné dans les fentes vaut mieux que cinq passages rapides au milieu de la pièce.' },
        { t: 'La vapeur sèche', x: 'Appui : la chaleur traite les étagères, les plinthes, les tapis robustes. Limite : elle ne convient pas à toutes les matières, et n’a plus d’effet une fois refroidie.' },
        { t: 'Le froid', x: 'Appui : il épargne les textiles fragiles. Limite : il lui faut du temps, deux semaines au moins entre −18 et −20 °C, et il ne traite que l’objet congelé.' },
        { t: 'L’insecticide ciblé et le piège', x: 'Appui du premier : il atteint les interstices profonds. Appui du second : il renseigne. Leur limite est commune, puisqu’aucun ne fait disparaître un paquet infesté resté en place.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que notre société de désinsectisation vous évite à Claye-Souilly',
      items: [
        { t: 'Les achats inutiles', x: 'Avant de dépenser dans des produits, demandez-nous un avis. L’identification sur photo ne coûte rien.' },
        { t: 'Les fausses certitudes', x: 'Humidité, voisin, forêt : nous partons de ce qui se voit, soie, larves et crottes, et non d’une hypothèse.' },
        { t: 'Le chantier permanent', x: 'Une maison sens dessus dessous fatigue tout le monde. Nous limitons la zone de traitement et vous disons quand vous pouvez ranger.' },
        { t: 'Le traitement hors sujet', x: 'Mite de cuisine, mite de penderie, anthrène : trois recherches distinctes. Le bon traitement dépend de la bonne réponse.' },
        { t: 'Les surprises de prix', x: 'Le montant vous est donné avant le déplacement et vaut aussi le dimanche. Il n’y a pas de ligne ajoutée sur place.' },
        { t: 'La solitude après la visite', x: 'Un an de garantie, un numéro qui répond, une attestation si le bailleur, le syndic ou l’hygiène la demandent.' },
      ],
    },
    attente: {
      titre: 'En attendant le rendez-vous à Claye-Souilly : s’arrêter, puis cinq gestes utiles',
      faire: [
        'Écrire la **liste** des denrées sèches ou des lainages de la maison.',
        'Garder un insecte dans un **petit pot**, ou sa photo.',
        'Mettre le paquet infesté dans un **sac noué**, directement dehors.',
        'Fermer les aliments sains dans des **boîtes à joint**.',
        'Laisser les **portes de l’armoire touchée** fermées.',
      ],
      eviter: [
        'Recommencer un **ménage complet** la veille de notre visite.',
        'Multiplier les **pièges** : un par pièce concernée renseigne déjà.',
        'Descendre un tapis atteint au **sous-sol** pour ne plus le voir.',
        'Traiter un vêtement avec un **aérosol** insecticide.',
        'Croire que tout est à **jeter** : cela se décide pièce par pièce.',
      ],
      note: 'Vous avez trouvé des larves velues dans un lainage ? Ce sont peut-être des anthrènes ; leur [origine et leur traitement](/blog/anthrenes-origine-traitement) diffèrent de ceux des mites.',
    },
    tarifsIntro: 'Le prix d’un traitement contre les mites à Claye-Souilly ne dépend pas de la taille de la maison, mais du nombre de pièces réellement atteintes. Plus la recherche est précise, plus le devis l’est aussi.',
    garantie: {
      titre: 'Un an de garantie à Claye-Souilly : votre appui après le traitement des mites',
      paras: [
        'Les premières semaines sont celles du doute. Un papillon passe, et l’on se voit déjà revenu au point de départ. Rappelez-vous que les cocons formés avant notre visite s’ouvrent à leur rythme. Comptez, ne craignez pas : un, puis zéro, puis zéro, c’est un terrain qui sèche.',
        'Si le compte remonte ou qu’une larve apparaît dans une denrée neuve, n’attendez pas et n’achetez rien. La garantie d’**un an** est là pour cela : nous revenons si besoin, nous relisons la liste et nous traitons ce qui a pu nous échapper.',
      ],
    },
    pros: {
      titre: 'Professionnels de Claye-Souilly : arrêter la série des lots perdus',
      intro: 'Zone commerciale, commerces du bourg, restaurants, hôtel : quand un stock est atteint deux fois, le problème n’est plus la marchandise. Voir nos [interventions pour les professionnels](/professionnels).',
      items: [
        { t: 'Grandes surfaces et épiceries', x: 'Gondoles, supports, dessous de rayonnage : nous cherchons les cocons qui réinfestent les nouveaux lots. Passage hors ouverture, rayon vidé au préalable.' },
        { t: 'Restaurants et boulangeries', x: 'Une réserve sèche remise à plat, denrée par denrée. L’attestation documente la lutte contre les nuisibles exigée par le règlement (CE) n° 852/2004.' },
        { t: 'Animaleries et jardineries', x: 'Graines en vrac et croquettes figurent parmi les denrées sensibles. Inspection des bacs, isolement des sacs percés, traitement des fentes autour des présentoirs.' },
        { t: 'Hôtels et gîtes', x: 'Couvertures, tapis et rideaux de laine sont vérifiés par matière. La chambre concernée est neutralisée le temps du traitement, les autres restent louables.' },
      ],
    },
    prevention: {
      titre: 'Rester sur la terre ferme : cinq habitudes légères contre les mites',
      items: [
        { t: 'Un inventaire qui tient sur une page', x: 'Où sont les denrées sèches ? Où sont les lainages ? Si la réponse prend plus d’une page, il est temps de regrouper.' },
        { t: 'Des contenants qui ferment vraiment', x: 'Pour la farine comme pour les graines des poules. L’étanchéité remplace dix nettoyages.' },
        { t: 'Un lavage au bon moment', x: 'À la fin de l’hiver, avant de ranger, et non à l’automne, quand le mal est fait. Un lainage propre et sec intéresse moins les larves.' },
        { t: 'Un regard derrière la chaudière', x: 'Et sous l’escalier, dans la remise, au fond du coffre. Les objets de laine y dorment sans témoin.' },
        { t: 'Un avis demandé tôt', x: 'Dès le premier papillon bicolore, une photo. Traiter un paquet et une étagère reste plus simple que traiter une maison.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Claye-Souilly (77410) : tendez-nous la perche',
      paras: [
        'Un rayon entier compromis, un baptême dans trois jours et la robe attaquée, une cuisine où l’on n’ose plus rien préparer : l’**urgence** se juge aussi à ce que vous ressentez. Nous prenons les appels sept jours sur sept, y compris les soirs, les week-ends et les jours fériés, au tarif normal.',
        'Le **07 68 07 72 19**, ou WhatsApp avec une image. Un **exterminateur de mites** vous donne d’abord un geste, un seul, à faire tout de suite, puis un prix et une date pour Claye-Souilly.',
      ],
    },
    mairieNote: 'Aux Tourelles, la **mairie de Claye-Souilly** ne prend pas en charge les mites d’un logement privé. Votre **propriétaire** ou votre **syndic** est le premier contact. La commune peut intervenir auprès du responsable d’un logement insalubre qui entretiendrait des insectes chez les voisins.',
  },
}

export default fiche
