// Puces à Paris 15e (75015) : page refondue le 24/12/2026. Angle : grands immeubles et copropriétés, gardien, syndic, parties
// communes et caves. Faits : geo.api.gouv.fr, dossier complet Insee (RP 2023), Wikipédia (dossier paris-15.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('75115', 'Paris 15e arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 15e Arrondissement (75115) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75115' }
const WIKI_P15 = wiki('15e arrondissement de Paris', 'quartiers administratifs, limites, Front de Seine, Petite Ceinture, parcs et squares, gare Montparnasse')

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'Imaginez : au quatrième, une locataire se gratte ; au rez-de-chaussée, le gardien a vu un chat filer vers les caves ; entre les deux, tout un escalier d’avis contraires. Dans le 15e, où presque tout le monde vit en immeuble, nous aidons chacun à répondre à la même question : les puces viennent-elles de l’appartement ou du bâtiment ?',
  societe: {
    titre: 'Société de désinsectisation à Paris 15e (75015) : une puce, cent boîtes aux lettres et un seul plan d’action',
    paras: [
      'L’arrondissement le plus peuplé de la capitale rassemble **229 713 habitants**, et l’appartement y règne : **97,8 %** des logements. On partage donc un hall, une cage d’escalier, un ascenseur, parfois un parking et une rangée de caves. Quand des puces apparaissent dans un tel ensemble, la tentation est grande de désigner le chien du troisième. C’est aller trop vite. Un traitement réussi commence par une carte de l’immeuble, pas par une rumeur d’escalier.',
      'Le partage des rôles est simple. Le vétérinaire soigne l’animal, l’occupant prépare son logement, le syndic ouvre les parties communes. Notre **société de désinsectisation** inspecte, relie les indices entre eux et traite les lieux où l’insecte se développe. Cela peut se limiter à un deux-pièces, et c’est tant mieux. Cela peut aussi concerner un appartement et la cave qui va avec, ou un palier entier si plusieurs portes sont touchées.',
      'Nous venons de **Saint-Maurice**, tous les jours, soirée et week-end inclus, avec des intervenants titulaires du **Certibiocide**. Les gestionnaires qui suivent plusieurs dossiers dans le même bâtiment peuvent consulter nos autres pages de l’arrondissement : [rats et souris](/deratisation/paris-15), [cafards](/cafards/paris-15), [punaises de lit](/punaises-de-lit/paris-15) et [remise en état d’un logement Diogène](/nettoyage-diogene/paris-15).',
    ],
  },
  chiffres: [
    { valeur: '149 389', texte: 'appartements dans le 15e, contre 831 maisons. La question du voisin, du palier et de la cave se pose donc dans presque chaque dossier de puces.', source: INSEE },
    { valeur: '50,1 %', texte: 'des résidences principales achevées avant 2021 datent de 1946 à 1990 (62 416 logements). Des immeubles collectifs aux locaux partagés, que l’on inspecte avec le même soin que les chambres.', source: INSEE },
    { valeur: '5 %', texte: 'environ : la part des adultes dans une population de puces. Les 95 % restants, œufs, larves et cocons, ne se voient pas depuis l’ascenseur.', source: WIKI_FLEA },
    { valeur: '4 semaines', texte: 'c’est le repère donné par l’université du Kentucky : si des puces sont toujours là passé ce délai, un nouveau traitement peut être nécessaire.', source: KENTUCKY_602 },
  ],
  quartiers: {
    titre: 'Puces à Paris 15e : cinq types d’immeubles, cinq manières de mener l’enquête',
    intro: 'Saint-Lambert, Necker, Grenelle et Javel composent l’arrondissement, de la Seine au périphérique. Plutôt que de classer ces quartiers, nous partons de la forme des bâtiments : elle dit quelles portes il faut faire ouvrir, et par qui.',
    zones: [
      {
        nom: 'Le Front de Seine : l’appartement en hauteur, la dalle en dessous',
        texte: 'Au vingtième étage, on se croit hors d’atteinte. Une puce n’y monte pas seule, en effet : elle prend l’ascenseur avec un chien, un tapis roulé ou un carton. Dans une tour, nous séparons donc deux enquêtes. En haut, le logement, son occupant et ses habitudes. En bas, les locaux sous la dalle, si un animal ou des rongeurs peuvent s’y abriter. Le gestionnaire du site nous indique à qui appartient chaque niveau, car la dalle, le parking et la tour n’ont pas toujours le même responsable.',
        photo: photoVille('paris-15', 'front-de-seine.jpg', 'Les tours du Front de Seine au bord de la Seine, avec la tour Eiffel au loin', 'Les tours du **Front de Seine** : à ces hauteurs, une puce n’arrive jamais par ses propres moyens, elle a été portée.', 'Jean-Christophe Benoist', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Front_de_Seine_-_Paris_15.jpg'),
      },
      {
        nom: 'Autour du square des Périchaux : la longue barre et ses cages d’escalier',
        texte: 'Dans un immeuble tout en longueur, deux voisins peuvent partager une cloison sans jamais se croiser, parce qu’ils n’entrent pas par la même porte. Une liste par étage ne suffit alors pas : il faut aussi noter la cage. Si trois signalements viennent de la même entrée, nous examinons le hall, le local à poussettes et la descente de cave correspondante. S’ils sont dispersés, l’hypothèse d’origines séparées reprend l’avantage. Le gardien, qui connaît les habitudes de chacun, nous fait gagner un temps précieux.',
        photo: photoVille('paris-15', 'square-des-perichaux.jpg', 'Des allées qui se séparent entre des massifs d’arbustes, devant une longue barre d’immeubles à balcons et stores orange, au square des Périchaux', 'Devant le **square des Périchaux**, une longue façade : on y repère les signalements par cage d’escalier, pas seulement par étage.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Square_P%C3%A9richaux_-_Paris_XV_(FR75)_-_2026-07-11_-_1.jpg'),
      },
      {
        nom: 'Côté Montparnasse : bureaux, hôtels et logements de passage',
        texte: 'Près d’une gare, les bâtiments changent de fonction d’un étage à l’autre. Un plateau de bureaux moquetté, une résidence hôtelière et des appartements peuvent se superposer. Une moquette offre aux larves un abri que le carrelage leur refuse, et un local vide le week-end retarde la découverte des piqûres. Nous demandons quand le lieu est occupé, qui y vient avec un animal, et si un aménagement ou du mobilier de réemploi vient d’être installé. L’intervention se place en dehors des heures de travail.',
        photo: photoVille('paris-15', 'jardin-atlantique.jpg', 'La pelouse, les passerelles métalliques et un arbre aux couleurs d’automne du jardin Atlantique, entre des immeubles vitrés', 'Le **jardin Atlantique**, cerné d’immeubles vitrés : dans des bureaux, c’est la moquette que nous examinons en premier.', 'jean-louis Zimmermann', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Jardin_Atlantique,_Paris_Montparnasse,_October_2010_001.jpg'),
      },
      {
        nom: 'Grenelle et la rue du Commerce : la cour, la boutique et l’escalier de service',
        texte: 'Un immeuble ancien avec un commerce au pied possède deux vies. Côté rue, des livraisons ; côté cour, des habitants, un local à vélos, des caves. Si des souris passent d’un monde à l’autre, elles peuvent emporter des puces avec elles. Des piqûres au premier étage, sans aucun animal, nous conduisent donc à descendre. Le commerçant, le syndic et les occupants reçoivent alors les mêmes explications. Rien n’alimente mieux un conflit de voisinage que trois versions d’un même constat.',
        photo: photoVille('paris-15', 'square-violet.jpg', 'La pergola de métal vert du square Violet, couverte de plantes grimpantes, au-dessus d’une allée', 'La pergola du **square Violet** : dehors, l’ombre d’une treille est agréable ; dans une cour, un coin sombre et encombré mérite un contrôle.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Square_Violet_@_Paris_(30574061564).jpg'),
      },
      {
        nom: 'Le long de la Petite Ceinture : les immeubles adossés aux anciennes voies',
        texte: 'Les rails sont restés, les trains non ; une partie du tracé se parcourt à pied depuis 2013. Entre le ballast, les murs et la végétation, la petite faune circule, chats et rongeurs compris. Pour une copropriété voisine, l’important est de savoir si quelque chose entre. Nous regardons les soupiraux, les grilles d’aération, la porte qui donne sur l’arrière. Un accès fermé vaut mieux qu’un traitement répété. Avant toute fermeture, on vérifie qu’aucun animal n’est resté derrière.',
        photo: photoVille('paris-15', 'petite-ceinture.jpg', 'Les rails de la Petite Ceinture devenue promenade, au pied des immeubles du 15e', 'La **Petite Ceinture** au pied des immeubles : côté bâtiment, ce sont les grilles et les soupiraux que nous contrôlons.', 'Myrabella', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Paris_15e_Petite_Ceinture_promenade.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mettre tout l’immeuble d’accord : les quatre preuves de la présence de puces',
    intro: 'Dans une copropriété, « il y a des bêtes » ne suffit pas à déclencher une décision. Une photo nette, un lieu et une date, si. Voici les quatre éléments qui nous permettent de confirmer l’insecte, avec l’endroit où le chercher.',
    items: [
      {
        nom: 'Preuve n° 1 : l’adulte capturé',
        texte: 'Posez un morceau de ruban adhésif transparent sur l’insecte, puis collez-le sur une fiche avec l’étage et la date. La puce est brun foncé, longue de **1 à 3 millimètres**, dépourvue d’ailes et très étroite vue de face. Sur les chiens comme sur les chats, plus de **90 %** des spécimens appartiennent à la même espèce, la puce du chat. Le nom ne désigne donc pas le propriétaire du chat comme responsable, détail utile à rappeler en réunion.',
        photo: { ...PH_PUCE, legende: 'La **puce du chat** : fixée sous un ruban adhésif, elle met fin aux hypothèses dans la cage d’escalier.' },
      },
      {
        nom: 'Preuve n° 2 : la larve dans la poussière',
        texte: 'On la découvre rarement par hasard. Il faut soulever un tapis de palier, balayer un angle de cave ou vider un sac d’aspirateur sur un plastique. Pâle, mince et dénuée de pattes, elle évoque un bout de fil qui bougerait. Sa présence en dit long : un adulte peut n’être que de passage, des larves indiquent que l’insecte **se développe sur place**. C’est ce qui nous décide à inclure ou non un local dans le traitement.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : trouvée dans un local commun, elle change la discussion, car le foyer est alors dans le bâtiment.' },
      },
      {
        nom: 'Preuve n° 3 : le cocon au ras du mur',
        texte: 'Soyeux, minuscule, enrobé de poussière, il échappe au balai et aux regards. Un box fermé, une loge inoccupée ou un logement en travaux peuvent en conserver longtemps : au frais, l’attente va jusqu’à douze mois. Lorsque quelqu’un revient, des adultes sortent en peu de temps. Les ouvriers piqués le premier matin d’un chantier de rénovation peuvent vivre exactement cela. Signaler les locaux vides fait donc partie du dossier.',
        photo: { ...PH_COCONS, legende: 'Des **cocons** contre une plinthe : dans un logement en attente de travaux, on les cherche avant la venue des artisans.' },
      },
      {
        nom: 'Preuve n° 4 : les piqûres, avec prudence',
        texte: 'De petits boutons rouges regroupés près de la cheville orientent vers la puce, sans la démontrer. Le moustique et la punaise de lit donnent aussi des lésions qui démangent. Nous recommandons de noter où et quand elles surviennent : au local à vélos, au réveil, devant la télévision. Pour la peau elle-même, seul un professionnel de santé peut se prononcer. L’article [reconnaître une piqûre](/blog/piqures-punaise-puce-ou-moustique-difference) complète ce premier tri.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** : un indice à noter avec l’heure et le lieu, jamais une preuve à lui seul.' },
      },
    ],
  },
  local: {
    titre: 'Un immeuble de Paris 15e en coupe : ce que chaque niveau peut cacher',
    paras: [
      '**Le hall et la loge.** Tout passe par là : chiens, poussettes, meubles d’un nouvel arrivant. Un sol dur lavé régulièrement ne plaît guère aux larves ; un grand tapis-brosse encastré, oui, car la poussière tombe dessous et personne ne la voit. Demandez quand il a été soulevé pour la dernière fois. Le gardien peut tenir un simple cahier des signalements, avec la date, l’étage et la cage, sans y inscrire de commentaire sur la personne. Au troisième signalement, un dessin apparaît.',
      '**Les étages.** Chaque appartement a son histoire. Dans l’arrondissement, 20 013 ménages habitaient leur logement depuis moins de deux ans en 2023, et 51 748 depuis dix ans ou plus. Le nouvel arrivant peut réveiller les cocons du précédent ; l’habitant installé depuis dix ans peut accueillir le chien d’un petit-fils. Entre eux, une puce ne traverse ni plancher ni porte palière bien jointe. Elle voyage sur un animal, dans un textile ou avec un rongeur. Cherchez le lien, pas la proximité.',
      '**Les caves.** Un matelas mis de côté « au cas où », un panier de chien, une moquette en rouleau : voilà ce qui nous intéresse dans un box. Un sous-sol nu et sec donne peu à manger à une larve. Un sous-sol encombré, où dort un chat ou passent des souris, lui offre tout. Les box étant privatifs, il faut l’accord de chaque occupant pour les ouvrir. Une date commune, annoncée à l’avance par le syndic, évite de traiter une allée et de laisser intact l’unique local concerné.',
      '**Le parking, les locaux techniques, l’étage vide.** Ils ferment la visite, et servent aussi à écarter des pistes. L’Insee dénombre 14 415 logements vacants dans le 15e ; un appartement vide depuis des mois, au milieu d’une colonne occupée, mérite la même attention qu’un local technique. Le propriétaire doit pouvoir être joint et la clé retrouvée. Notre dossier [puces, vacances et logement vide](/blog/puces-retour-de-vacances-logement-vide) explique pourquoi l’absence d’habitants n’élimine pas l’insecte.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Paris 15e (75015) : de l’appel au syndic à la fin du traitement',
    etapes: [
      { t: 'Trier l’appel', x: 'Occupant, gardien, gestionnaire : nous posons à chacun des questions différentes. Quel logement, quelle cage, quel animal, quelles parties communes, quel accès ? Pour un particulier, une photo sur WhatsApp suffit au devis gratuit, **dès 120 € TTC** l’appartement. Pour un immeuble, une cave ou un local, le chiffrage se fait sur devis, après échange avec le donneur d’ordre ([nos tarifs puces](/tarifs/puces)).' },
      { t: 'Remonter la piste', x: 'La visite part du lieu des piqûres et s’élargit par cercles : la pièce, le logement, le palier, la descente de cave. Lampe rasante, tapis relevés, plinthes, joints du sol, couchages d’animaux. Nous nous arrêtons quand les traces s’arrêtent. Si rien ne justifie de traiter les parties communes, nous le disons au syndic, même s’il nous avait appelés pour cela.' },
      { t: 'Appliquer le traitement', x: 'L’**insecticide professionnel** est associé à un **régulateur de croissance**, qui interrompt le passage de l’œuf et de la larve au stade adulte. Il est réservé aux sols, plinthes et textiles retenus lors de l’inspection. La **vapeur sèche** prend en charge canapés et couchages. Dans un hall ou un escalier, un horaire creux est choisi avec le gardien et l’accès est fermé le temps nécessaire.' },
      { t: 'Refermer le dossier', x: 'Chaque occupant connaît l’heure de retour et la consigne principale : aspirer tous les jours ou tous les deux jours. Des adultes peuvent encore émerger pendant environ deux semaines. Un second passage a lieu **si besoin**. L’attestation est remise au demandeur, bailleur, syndic ou particulier, et la **garantie d’un an** commence.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Paris 15e (75015) : cinq dossiers types de copropriété',
    cas: [
      { t: 'Dossier type A : trois étages d’écart, une seule niche', x: 'Le deuxième et le cinquième se plaignent la même semaine. On soupçonne une invasion. En remontant les emplois du temps, un point commun apparaît : le même petit chien, gardé en journée chez l’un et le soir chez l’autre. Deux appartements sont traités, le vétérinaire est consulté, l’escalier reste en dehors du périmètre.' },
      { t: 'Dossier type B : le box du sous-sol', x: 'Un résident est piqué chaque fois qu’il descend chercher son vélo, jamais chez lui. Un vieux canapé occupe le box d’à côté, dont le locataire est parti. Le syndic retrouve l’ayant droit, le meuble est emballé puis évacué, l’allée est nettoyée et traitée. L’appartement du plaignant, contrôlé par précaution, n’a pas besoin de produit.' },
      { t: 'Dossier type C : la loge entre deux gardiens', x: 'La loge est restée vide quelques mois après un départ. Le nouveau gardien pose ses valises et ses chevilles le regrettent aussitôt. L’employeur ou le syndic est prévenu par écrit, la pièce est traitée avant l’installation des meubles. Le chat du prédécesseur, disparu avec lui, reste l’explication la plus probable de cet exemple.' },
      { t: 'Dossier type D : le bureau du lundi', x: 'Une entreprise retrouve ses salariés piqués au retour d’un pont. Moquette, canapé d’accueil, chien autorisé à venir : trois sujets, une seule visite. L’inspection a lieu un soir, le traitement un vendredi après le départ des équipes, et l’aspiration est confiée à la société de ménage avec une consigne écrite.' },
      { t: 'Dossier type E : la vente en cours', x: 'Un acheteur visite un appartement fermé et repart avec des boutons. Vendeur et agence veulent savoir. Nous vérifions qu’il s’agit bien de puces, puis nous établissons un devis pour le logement vide. Le contenu de l’acte, les clauses et la répartition des frais sont l’affaire du notaire, pas la nôtre.' },
    ],
  },
  quiPaie: {
    titre: 'Syndic, bailleur, occupant : le partage des frais de puces dans un immeuble du 15e',
    paras: [
      'Avant le montant, cherchez l’endroit. Un foyer limité à votre appartement, apporté par votre animal, se règle en principe à vos frais. Un foyer présent avant votre arrivée ramène à l’article 6 de la loi du 6 juillet 1989 : le bailleur doit louer un logement décent, exempt de toute infestation par des nuisibles ou des parasites. Avec **63,3 %** de ménages locataires dans l’arrondissement, la distinction mérite d’être établie dès le premier courrier.',
      'Un foyer situé dans une cave commune, un hall ou une cour appelle une décision du **syndic**. La désinsectisation de ces espaces entre dans la liste des charges récupérables, si bien que le bailleur peut en reporter le coût sur le locataire selon les règles applicables. Adressez-vous au gestionnaire par courriel, avec les photos, la cage concernée et le nom d’une personne à joindre pour l’accès. Le conseil syndical, lui, peut faire le lien avec les habitants qui n’ont rien dit.',
      'Et quand tout se mélange ? Un logement, une cave et un chat sans maître peuvent être en cause au même moment. Signalez-le dès la demande de devis, en précisant ce qui relève de chez vous et ce qui relève de l’immeuble : la discussion avec le syndic en sera plus simple. En cas de désaccord, l’ADIL de Paris informe et un conciliateur de justice peut intervenir. L’article [location ou copropriété, qui paie les nuisibles ?](/blog/nuisibles-location-copropriete-qui-paie) donne d’autres repères.',
    ],
  },
  faq: [
    { q: 'Je suis gardien d’immeuble dans le 15e et deux résidents parlent de puces : que faire ?', a: 'Notez la date, l’étage, la cage et la présence ou non d’un animal, puis transmettez au syndic. Demandez une photo ou un insecte sous ruban adhésif. N’appliquez aucun produit dans l’escalier. Si vous connaissez un accès par lequel un chat ou des souris entrent, mentionnez-le : cette information vaut une heure d’inspection.' },
    { q: 'Les puces peuvent-elles se propager par l’ascenseur ou les couloirs ?', a: 'Elles s’y déplacent surtout transportées, sur un animal ou un textile. Une cabine propre au sol dur n’est pas un lieu où elles s’installent. Un couloir moquetté ou un tapis encastré demande plus d’attention. Avant de faire traiter dix étages, il faut établir que des larves ou des puces s’y trouvent réellement.' },
    { q: 'Le syndic peut-il m’obliger à laisser entrer un technicien chez moi ?', a: 'Votre appartement est privé et votre accord reste la voie normale. Un refus peut toutefois compliquer le traitement de tout l’immeuble et ouvrir un litige. Parlez de l’horaire, demandez quelles pièces seront vues et ce que vous devez préparer. En cas de blocage, l’ADIL de Paris vous renseignera sur vos droits et vos devoirs.' },
    { q: 'Quel est le prix d’un traitement contre les puces à Paris 15e ?', a: 'Un appartement est traité **à partir de 120 € TTC**. Pour une cave, un hall, plusieurs logements ou un bureau, il faut un devis : l’accès, la surface et l’encombrement varient trop pour un montant unique. L’estimation est gratuite dans tous les cas ([page des tarifs](/tarifs/puces)).' },
    { q: 'J’habite une tour du Front de Seine : les puces peuvent-elles monter jusqu’au vingtième étage ?', a: 'Oui, si quelqu’un ou quelque chose les y porte. Un chien, un tapis d’occasion ou un visiteur suffisent. Elles ne grimpent pas la façade. En hauteur, l’enquête se concentre donc sur l’appartement lui-même et son histoire, puis sur les logements où l’animal se rend.' },
    { q: 'Un locataire est parti avec ses chats et le logement est vide : faut-il traiter avant de relouer ?', a: 'Faites d’abord inspecter. Des cocons peuvent être présents sans qu’aucune puce ne se montre, puisque l’arrivée d’occupants favorise leur sortie. Si la visite confirme un foyer, un logement vide est plus simple à traiter qu’un logement meublé. Remettez l’attestation au locataire suivant : elle établit que vous avez agi.' },
    { q: 'Mon immeuble longe la Petite Ceinture : dois-je m’inquiéter des chats qui y circulent ?', a: 'Ne tirez pas de conclusion de leur seule présence. Regardez s’ils entrent dans la cave ou dorment sous un balcon. Si oui, signalez-le au syndic. Fermer un soupirail après vérification et débarrasser les vieux textiles protège mieux qu’un produit répandu dehors, où il n’a pas sa place.' },
    { q: 'Faut-il traiter tous les appartements d’un palier quand un seul est touché ?', a: 'Pas systématiquement. Nous proposons aux voisins de vérifier leurs textiles et leurs animaux, puis d’accepter une inspection s’ils ont un indice. Traiter sans raison des logements sains n’améliore pas le résultat chez vous. En revanche, un seul foyer oublié peut tout relancer, d’où l’intérêt de poser la question à chaque porte.' },
    { q: 'Quel message afficher dans le hall sans accuser personne ?', a: 'Restez factuel : « Des puces ont été signalées dans l’immeuble. Si vous avez constaté des piqûres ou des insectes, merci de prévenir la loge avant vendredi. Pensez à vérifier vos animaux auprès de votre vétérinaire. » Ni étage, ni nom, ni race de chien. Un ton neutre encourage les personnes gênées à se manifester.' },
    { q: 'J’ai un matelas à la cave et des puces chez moi : lien possible ?', a: 'Possible, si un animal a dormi dessus ou si le matelas venait d’un logement infesté. Ne le remontez surtout pas. Photographiez-le, emballez-le sur place si vous pouvez le faire sans le secouer, et montrez-le au technicien. Nous vous dirons s’il peut être traité ou s’il vaut mieux l’évacuer.' },
    { q: 'Pouvez-vous intervenir en urgence dans une copropriété du 15e un samedi ?', a: 'Oui, nous travaillons aussi le week-end et en soirée. Pour les parties communes, il nous faut l’accord du syndic ou d’une personne autorisée, et des clés. Pour votre appartement, votre feu vert suffit. Appelez le **07 68 07 72 19** en précisant l’étage, le code et la situation des occupants fragiles.' },
    { q: 'Comment vivent les puces sous une moquette de bureau ?', a: 'Dans l’épaisseur, au sec et à l’abri de la lumière. L’aspirateur y ramasse à peu près 90 % des œufs, mais de 15 à 27 % des larves seulement. Un nettoyage de moquette ne règle donc pas tout. Le traitement se fait bureaux fermés, câbles relevés et caissons déplacés.' },
    { q: 'Mon chien d’assistance m’accompagne partout dans la résidence : comment le protéger ?', a: 'Avec un vétérinaire, qui choisira une protection adaptée à son travail et à sa santé. Lavez son tapis et son harnais selon l’étiquette. Si des puces sont signalées dans l’immeuble, demandez au gardien quels locaux éviter. L’animal n’a pas à être tenu pour responsable du signalement d’un voisin.' },
    { q: 'Je travaille la nuit : pouvez-vous adapter l’heure de la visite ?', a: 'Dites-nous vos heures de sommeil et de départ. Nous cherchons un créneau en journée, le soir ou le week-end qui vous permette de quitter le logement pendant l’application et d’y rentrer une fois l’heure passée. L’accès doit être prévu : nous ne traitons pas un appartement où quelqu’un dort.' },
    { q: 'Des ouvriers ont été piqués dans un appartement en rénovation : que faire du chantier ?', a: 'Suspendez les travaux dans la pièce concernée et photographiez les insectes. Déposer une vieille moquette sans précaution disperse la poussière et ce qu’elle contient. Nous inspectons avant la dépose, puis nous convenons de l’ordre : traitement, attente, évacuation dans des sacs fermés, reprise du chantier.' },
    { q: 'Le traitement laisse-t-il une odeur dans l’escalier ?', a: 'Normalement non : l’application concerne votre logement, porte fermée, et pas la cage. Le technicien vous indique comment aérer et quand revenir. Si un voisin souffre d’asthme ou d’une allergie, prévenez-nous à l’avance et invitez-le à interroger son médecin.' },
    { q: 'Ma fille a trouvé une puce dans son lit : est-ce une punaise ?', a: 'Regardez comment l’insecte bouge. La puce saute et son corps est étroit ; la punaise marche et paraît aplatie comme une graine posée à plat. Capturez-le sous un ruban, inspectez les coutures du matelas et envoyez deux photos nettes. Le traitement n’est pas le même, l’identification passe donc avant.' },
    { q: 'Peut-on attraper un ver à cause d’une puce ?', a: 'Un ténia appelé **Dipylidium caninum** passe par la puce lorsque celle-ci est avalée. Le chien et le chat sont les premiers concernés, l’enfant bien plus rarement. Un doute se règle chez le vétérinaire ou le médecin. Notre travail consiste à faire baisser le nombre de puces dans le logement.' },
    { q: 'Après le passage, puis-je relancer le chauffage normalement ?', a: 'Oui, vivez à votre température habituelle, sauf consigne contraire. La chaleur accélère le cycle, qui peut durer de 12 à 174 jours selon les conditions, mais nous ne vous demandons ni de surchauffer ni de geler. Marchez, aspirez, habitez les pièces : les puces tardives doivent rencontrer le sol traité.' },
    { q: 'Intervenez-vous autour du 15e, à Issy ou dans le 14e ?', a: 'Oui. Nous nous rendons à [Issy-les-Moulineaux](/puces/issy-les-moulineaux), au sud-ouest, dans le [14e](/puces/paris-14), derrière les voies de Montparnasse, et dans le [16e](/puces/paris-16), sur l’autre rive de la Seine. Un syndic qui gère plusieurs adresses peut nous les transmettre ensemble ; pour la capitale entière, voyez [puces à Paris](/puces/paris).' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE, WIKI_P15, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, NPIC_PUCES, UC_IPM_PUCES, KENTUCKY_602, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Puces à Paris 15e (75015) : la fiche à transmettre au voisin, au gardien et au syndic',
      points: [
        '**Localiser** : noter l’étage, la cage, la date et le lieu exact des piqûres.',
        '**Identifier** : une photo ou un insecte sous ruban adhésif avant toute décision.',
        '**Séparer** : l’appartement dépend de son occupant ou du bailleur, les parties communes du syndic.',
        '**Soigner** : l’animal voit son vétérinaire, nous traitons les sols et les textiles.',
        '**Chiffrer** : dès 120 € TTC pour un appartement, sur devis pour une cave ou un immeuble ([tarifs](/tarifs/puces)).',
        '**Patienter** : des sorties d’adultes restent possibles pendant deux semaines environ après le traitement.',
        '**Conserver** : l’attestation et la garantie d’un an, utiles à la prochaine location ou en assemblée.',
      ],
    },
    barometre: 'Les pourcentages sur l’insecte sont tirés des sources indiquées en fin de page. Ceux qui décrivent les logements viennent du recensement et ne mesurent aucune infestation. Pour préparer une réponse aux habitants, l’article [tout savoir sur les puces](/blog/puces-tout-savoir) rassemble les notions de base.',
    interventionNote: 'Un occupant sans animal se dit piqué ? Avant de douter de lui, lisez [des puces sans chien ni chat](/blog/puces-maison-sans-animal). Pour la méthode appliquée partout en Île-de-France, voyez [notre service puces](/services/puces).',
    methodes: {
      titre: 'Élimination des puces à Paris 15e : une méthode pour chaque niveau de l’immeuble',
      intro: 'On ne traite pas une cave en terre battue comme un salon, ni une moquette de bureau comme un matelas. L’inspection fixe le périmètre ; les moyens viennent après.',
      items: [
        { t: 'Dans l’appartement : sol et plinthes', x: 'Le mélange d’un insecticide et d’un régulateur de croissance vise les adultes et l’avenir de leurs œufs. Il est posé pièce par pièce, meubles écartés, selon la notice du produit.' },
        { t: 'Sur les tissus : la vapeur sèche', x: 'Banquette de loge, canapé, coussin d’animal : la buse travaille lentement et de près. Un essai discret est effectué sur les étoffes délicates.' },
        { t: 'Dans la cave : débarrasser avant tout', x: 'Tant qu’un vieux matelas reste contre le mur, le traitement du sol est incomplet. Les occupants trient, le syndic fixe une date d’enlèvement, nous passons ensuite dans l’allée dégagée.' },
        { t: 'Contre les porteurs : fermer les accès', x: 'Si des rongeurs sont confirmés, la [dératisation à Paris 15e](/deratisation/paris-15) et le rebouchage des passages accompagnent la désinsectisation. Sans cela, le nettoyage serait à refaire.' },
        { t: 'Entre les visites : aspirer', x: 'L’agent de ménage s’occupe des tapis communs, chaque occupant de son logement. Les sacs partent fermés, sans séjour au local technique.' },
      ],
    },
    pourquoi: {
      titre: 'Ce qu’une copropriété du 15e peut attendre de notre société de désinsectisation',
      items: [
        { t: 'Un périmètre justifié', x: 'Nous traitons ce que l’inspection désigne. Une cage saine n’est pas ajoutée au devis pour faire nombre.' },
        { t: 'Un langage compréhensible', x: 'Le même constat est expliqué à l’occupant, au gardien et au gestionnaire, sans jargon ni accusation.' },
        { t: 'Un devis lisible', x: 'Appartement, cave, hall : les zones à traiter sont nommées, pour que chacun sache ce qui est prévu et où.' },
        { t: 'Des intervenants certifiés', x: 'Le **Certibiocide** est obligatoire pour employer ces produits à titre professionnel ; nos techniciens le possèdent.' },
        { t: 'Une venue discrète', x: 'Sur demande, le véhicule ne porte aucune inscription. Les voisins n’apprennent que ce que vous leur dites.' },
        { t: 'Un document pour vos archives', x: 'L’attestation et la garantie d’un an trouvent leur place dans le carnet de l’immeuble ou le dossier du bail.' },
      ],
    },
    attente: {
      titre: 'Préparer l’intervention dans un immeuble du 15e : qui fait quoi',
      faire: [
        'L’**occupant** aspire, libère les sols, lave les textiles à 60 °C et prévoit l’absence de l’animal.',
        'Le **gardien** rassemble les clés, vérifie l’éclairage des caves et réserve un horaire calme.',
        'Le **syndic** autorise l’accès aux parties communes et prévient les résidents par écrit.',
        'Les **voisins** examinent leurs animaux et leurs tapis, et signalent tout indice à la loge.',
        'L’**agent de ménage** laisse les tapis en place jusqu’à la visite, afin que les traces soient visibles.',
      ],
      eviter: [
        'Vaporiser un **aérosol** dans la cage d’escalier, où il ne traiterait rien d’utile.',
        'Descendre des coussins infestés au **local à vélos** en attendant les encombrants.',
        'Écrire le **nom d’un résident** ou de son animal sur l’affiche du hall.',
        'Boucher un soupirail **sans vérifier** qu’aucun chat ne se trouve à l’intérieur.',
        'Attendre l’**assemblée générale** pour traiter un logement où l’on se fait piquer.',
      ],
      note: 'Insecte non identifié ? Commencez par l’outil [identifier un nuisible](/identifier-nuisible), puis joignez le résultat et votre photo au message envoyé au gestionnaire.',
    },
    tarifsIntro: 'Un studio à Grenelle, une loge, dix caves sous une résidence : ces trois demandes n’ont pas le même prix. Nous distinguons toujours ce qui est privatif de ce qui est commun. Le devis est gratuit et peut être adressé directement au gestionnaire.',
    garantie: {
      titre: 'Garantie anti-puces à Paris 15e : vérifier avant de rouvrir le dossier',
      paras: [
        'Un appel au dixième jour est normal. Un résident a revu une puce, l’inquiétude remonte par l’escalier. Nous demandons alors où, combien, et si l’aspirateur a bien fonctionné chaque jour. Dans ce délai, l’insecte sort presque sûrement d’un cocon plus ancien. Le gardien peut rassurer avec une phrase simple : « C’est prévu, continuez d’aspirer. »',
        'Une présence qui se maintient appelle une nouvelle inspection. La **garantie d’un an** permet de vérifier l’appartement, de reprendre la liste des signalements et de chercher ce qui a changé : un box rouvert, un animal arrivé, un passage de rongeurs. Un traitement est renouvelé si nécessaire. Un lieu qui n’avait pas été inclus au départ fait l’objet d’un échange avec son responsable avant toute action.',
      ],
    },
    pros: {
      titre: 'Syndics, bailleurs, hôtels et bureaux du 15e : organiser un traitement anti-puces à plusieurs',
      intro: 'Plus un bâtiment compte de clés, plus la préparation pèse dans le résultat. Pour les professionnels, nous travaillons sur devis, avec un interlocuteur désigné de chaque côté.',
      items: [
        { t: 'Syndics et conseils syndicaux', x: 'Envoyez un plan sommaire des cages et des sous-sols avec les signalements reportés dessus. La visite est plus courte et le devis plus juste.' },
        { t: 'Bailleurs d’un parc de logements', x: 'Avant une remise en location, une vérification du sol et des plinthes complète l’état des lieux, surtout si le départ d’un animal est connu.' },
        { t: 'Hôtels et résidences de tourisme', x: 'L’Insee recense 107 hôtels dans l’arrondissement. Une chambre signalée est isolée du planning, puis inspectée avec les espaces où passent les bagages.' },
        { t: 'Bureaux et commerces', x: 'Le passage est fixé après la fermeture. Prévoyez une personne pour l’alarme, l’accès aux réserves et la réouverture à l’heure convenue.' },
      ],
    },
    prevention: {
      titre: 'Un immeuble sans puces : la routine que gardien et habitants peuvent partager',
      items: [
        { t: 'Un cahier à la loge', x: 'Dates, étages, cages : trois colonnes suffisent. Il aide à voir si les signalements se rapprochent ou restent isolés.' },
        { t: 'Des caves rangées', x: 'Une journée de tri par an fait sortir les matelas, les tapis et les vieux paniers. Le sol visible est un sol que l’on peut surveiller.' },
        { t: 'Le tapis du hall soulevé', x: 'La poussière qui s’accumule sous un tapis encastré doit être aspirée, pas seulement cachée. Ajoutez cette ligne au contrat de ménage.' },
        { t: 'Des animaux protégés', x: 'Chaque propriétaire voit avec son vétérinaire le produit et le rythme adaptés. Un rappel aimable au printemps, sans viser personne, est bien reçu.' },
        { t: 'Des accès entretenus', x: 'Grille de soupirail, bas de porte, trappe technique : une réparation simple limite les entrées de rongeurs et de chats dans les sous-sols.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Paris 15e (75015) : protéger un logement sans attendre tout l’immeuble',
      paras: [
        'Une décision collective prend du temps ; une nuit de piqûres, non. Si votre appartement est touché, vous pouvez organiser son traitement dès maintenant et laisser l’enquête sur les communs suivre son cours. Pour cette **urgence**, joignez-nous chaque jour, soir et week-end compris, au **07 68 07 72 19** ou sur WhatsApp.',
        'Gardez les textiles propres à l’écart, aspirez les pièces où vous marchez, prévenez la loge et notez l’heure des piqûres. L’**exterminateur** apportera son matériel et ses consignes. Une personne âgée ou un enfant dont la peau réagit fortement doit être vu par un médecin ; un pharmacien peut déjà vous orienter.',
      ],
    },
    mairieNote: 'La Ville de Paris s’occupe des parcs, des squares et de la voie publique du 15e : un signalement passe par l’application DansMaRue. Les halls, caves, cours et parkings privés relèvent de la copropriété et de son syndic, et les logements de leur occupant ou de leur bailleur.',
  },
}

export default fiche
