// Fourmis à Sceaux (92330) : refonte de la page fourmis par ville (23/12/2026), texte écrit pour la ville.
// Angle : traiter les fourmis en respectant le logement (parquet, pierre, boiserie, façade protégée) : le moins de traces possible, le bon ordre,
// des retouches réversibles, dans une ville dont six secteurs sont classés « site patrimonial remarquable ».
// Faits sur la ville : geo.api.gouv.fr (92071 : 20 884 habitants, 3,60 km², 5 805 hab/km²) ; Insee RP 2023 (types, pièces, construction,
// statut, ménages, hôtel) ; Wikipédia (six secteurs protégés, meulière et immeubles anciens, maisons d’architectes, étymologie « petites
// chambres », rue piétonne de 1974, coulée verte, ru des Blagis, parc de 181 ha dont 120 sur la commune, opération d’amélioration de l’habitat).
// Photos ouvertes et vérifiées : rue des Imbergères, immeuble d’angle de la rue Houdan, halle du marché, sentier de la Fontaine-du-Moulin,
// gare de Robinson.
// Écartés par prudence : règles d’urbanisme précises (renvoi au service de l’urbanisme), date et durée de l’opération d’amélioration de
// l’habitat, offices et noms de personnes, lycées nommés, valeurs de climat manquantes, dates de construction des bâtiments en photo.
// Page département fourmis absente : aucun lien.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('92071', 'Sceaux')
const WIKI_SCX = wiki('Sceaux (Hauts-de-Seine)', 'sites patrimoniaux remarquables, types d’habitat, maisons d’architectes, étymologie, rue piétonne, coulée verte, ru des Blagis, parc')
const INSEE_SCX = { label: 'Insee, dossier complet, Sceaux (92071) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92071' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Un parquet ciré, une cheminée de marbre, une façade en meulière que l’on ne modifie pas à sa guise : à Sceaux, la crainte du remède égale parfois celle des fourmis. Bonne nouvelle, un traitement par appât tient en quelques points de gel. Voici comment viser la reine sans abîmer la maison, et ce qu’il vaut mieux ne jamais verser, percer ou reboucher.',
  societe: {
    titre: 'Société de désinsectisation à Sceaux (92330) : traiter les fourmis, ménager la maison',
    paras: [
      'Le nom de Sceaux vient d’un mot latin qui signifie « petites chambres », rapporte Wikipédia. On ne saurait mieux décrire une fourmilière. La commune, elle, réunit **20 884 habitants** sur **3,60 km²** (geo.api.gouv.fr) dans des logements de tous les âges : maisons en meulière, immeubles anciens, villas dessinées par des architectes, résidences récentes. Six secteurs y sont classés « site patrimonial remarquable », du centre ancien au lotissement du Parc de Sceaux.',
      'Dans ce cadre, une **société de désinsectisation** ne peut pas raisonner uniquement en produit. Il faut penser au support : que devient ce bois si on l’inonde d’insecticide ? Ce joint de façade, peut-on le combler avec n’importe quel mastic ? Cette plinthe moulurée supportera-t-elle d’être déposée ? Notre règle tient en une phrase : intervenir le moins possible sur le bâti, le plus précisément possible sur la colonie, et ne réparer qu’après.',
      'L’équipe part de **Saint-Maurice**, sept jours sur sept, en soirée aussi. Elle s’occupe également à Sceaux des [punaises de lit](/punaises-de-lit/sceaux), des [rats et souris](/deratisation/sceaux), des [nids de guêpes](/destruction-nid-guepes/sceaux) et des [chenilles processionnaires](/chenilles-processionnaires/sceaux). Si vous découvrez un grand nid en boule sous un avant-toit, ne touchez pas à la charpente et lisez la page [nid de frelons à Sceaux](/destruction-nid-frelon/sceaux).',
    ],
  },
  chiffres: [
    { valeur: '2 507 logements', texte: 'scéens comptent cinq pièces ou plus, soit 27,5 % des résidences principales en 2023. Dans un grand logement, traiter partout serait un gâchis : on cherche la pièce concernée et l’on laisse les autres tranquilles.', source: INSEE_SCX },
    { valeur: '1 234', texte: 'résidences principales datent d’avant 1946 : 379 d’avant 1919 et 855 de l’entre-deux-guerres. Moulures, parquets et carreaux de ciment y demandent des gestes mesurés, avant, pendant et après le traitement.', source: INSEE_SCX },
    { valeur: '7 à 15 mm', texte: 'pour l’ouvrière charpentière, la seule des quatre fourmis de cette page à creuser le bois. Un artisan minuscule, mais qui choisit des pièces humides ou déjà abîmées : c’est l’eau qui lui ouvre la porte.', source: WIKI_CAMPONOTUS },
    { valeur: '5 à 10 jours', texte: 'avec un appât, et l’université de Californie constate déjà nettement moins de fourmis. Un délai modeste au regard de l’âge d’un parquet, que rien n’oblige donc à décaper dans la panique.', source: UC_IPM_FOURMIS },
  ],
  quartiers: {
    titre: 'Fourmis à Sceaux : cinq bâtis, cinq façons de ne pas faire de dégâts',
    intro: 'Centre ancien, tissu pavillonnaire, lotissement du Parc de Sceaux, résidence des Bas-Coudrais, allée d’Honneur, grands lycées : tels sont les six ensembles protégés que cite Wikipédia. Les cinq vues qui suivent ne s’y trouvent pas toutes et n’ont pas été choisies parce que des fourmis y seraient connues. Elles posent chacune une question de méthode : à quoi faut-il faire attention avant de sortir le moindre produit ?',
    zones: [
      {
        nom: 'La rue des Imbergères, meulière et volets blancs',
        texte: 'À droite, un mur de meulière encadré de brique, des volets clairs, un vieux mur de clôture. À gauche, une façade rose à chaînes de pierre et un portail de ferronnerie. Dans une maison de ce type, la tentation est de boucher tous les joints qui s’ouvrent. Mauvais calcul : il y en a des dizaines, et un mastic du commerce dans une façade de pierre se voit pendant des années. On repère d’abord **le seul joint emprunté** par les ouvrières, on éteint la colonie, puis un maçon le reprend avec un mortier adapté.',
        photo: photoVille('sceaux', 'rue-des-imbergeres.jpg', 'Maisons en brique et pierre, façade de meulière à volets et grand arbre dans la rue des Imbergères à Sceaux', 'La **rue des Imbergères** : sur une meulière, on cherche le joint utilisé par les fourmis avant de toucher aux autres.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Imberg%C3%A8res_-_Sceaux_(FR92)_-_2023-08-06_-_1.jpg'),
      },
      {
        nom: 'Un immeuble d’angle, rue Houdan',
        texte: 'Brique claire rayée de rouge, garde-corps ouvragés, lucarnes, boutiques au pied : voilà un immeuble qui a gardé son allure. À l’intérieur d’un bâtiment comparable, les surprises se cachent derrière des coffrages, des moulures et des planchers. Nous ne démontons pas pour chercher. Une file se suit de l’extérieur, à la lampe, et le gel fait le trajet que la main ne peut pas faire. Déposer une plinthe d’origine pour apercevoir trois ouvrières coûte plus cher que les fourmis elles-mêmes.',
        photo: photoVille('sceaux', 'immeuble-rue-houdan.jpg', 'Un immeuble d’angle en brique et pierre, avec lucarnes et garde-corps ouvragés, rue Houdan à Sceaux', 'Un **immeuble de la rue Houdan** : derrière une moulure ancienne, c’est l’appât qui voyage, pas le pied-de-biche.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Immeuble_112_Rue_Houdan_-_Sceaux_(FR92)_-_2023-03-19_-_1.jpg'),
      },
      {
        nom: 'La halle du marché, brique et verrières',
        texte: 'De hautes baies cintrées, une ossature de métal sombre, des panneaux de brique décorés : la halle est un bel objet, et un lieu où l’on vend à manger. Le commerçant qui trouve une file près de son étal a deux soucis à concilier, protéger les denrées et ne pas dégrader le local qu’il occupe. Aucune pulvérisation sur les plans, donc, et aucun trou dans un mur qui n’est pas à lui. On déplace la marchandise, on nettoie le sol, on signale au gestionnaire du lieu.',
        photo: photoVille('sceaux', 'halles-du-marche.jpg', 'La halle du marché de Sceaux, en briques rouges avec de grandes verrières cintrées', 'La **halle du marché** : là où l’on vend des aliments, l’appât se place à l’écart des étals et rien ne se vaporise.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Halles_March%C3%A9_-_Sceaux_(FR92)_-_2023-03-19_-_1.jpg'),
      },
      {
        nom: 'Le sentier de la Fontaine-du-Moulin, côté neuf',
        texte: 'Deux murets blancs coiffés d’une pierre plate, des grilles, un brise-vue de brindilles, des balcons contemporains : le passage porte le même nom que l’ancien ru de la Fontaine du Moulin. Le neuf n’est pas moins fragile que l’ancien, il l’est autrement. Percer un enduit isolant, arracher une bande d’étanchéité de balcon ou siliconer un drain peut créer une infiltration. Devant une file sur une façade récente, prévenez le syndic avant de reboucher et consultez vos garanties de construction, si elles courent encore.',
        photo: photoVille('sceaux', 'sentier-fontaine-du-moulin.jpg', 'Le sentier de la Fontaine-du-Moulin à Sceaux entre deux murets surmontés de grilles et de canisses, avec un figuier', 'Le **sentier de la Fontaine-du-Moulin** : sur une façade récente, un trou rebouché au hasard peut coûter plus qu’une file de fourmis.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Fontaine_Moulin_-_Sceaux_(FR92)_-_2023-08-06_-_1.jpg'),
      },
      {
        nom: 'La gare de Robinson et ses hautes portes vitrées',
        texte: 'Toit d’ardoise, deux cheminées, trois arches garnies de portes à petits carreaux : la gare de Robinson, au terminus du RER B, a l’air d’une villégiature. Regardez les menuiseries. Sur une porte ancienne, le bas du vantail reçoit la pluie, puis le sel et la serpillière. Chez vous, un bois ainsi malmené peut intéresser la fourmi charpentière. Une couche de peinture par-dessus la sciure masquerait l’indice sans rien résoudre : on examine, on traite, on répare, et **la peinture vient en dernier**.',
        photo: photoVille('sceaux', 'gare-de-robinson.jpg', 'Le bâtiment de la gare de Robinson à Sceaux, toit d’ardoise, lucarnes et cheminées', 'La **gare de Robinson** : sur des portes de bois comme celles-ci, c’est le bas, exposé à l’eau, qu’il faut regarder chez soi.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Robinson_-_Sceaux_(FR92)_-_2023-08-06_-_4.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Fourmis à Sceaux : laquelle s’en prend au logement, laquelle ne fait qu’y passer ?',
    intro: 'Une seule des quatre fourmis ci-dessous creuse le bois. Les trois autres empruntent les défauts existants, sans les avoir créés. Cette différence décide de tout : dans un cas, on protège une structure ; dans les autres, on évite surtout que le traitement ne laisse plus de marques que l’insecte.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: '**Elle utilise vos fissures.** Brun-noir, longue de 3 à 5 mm, elle vit au jardin et se glisse par un joint, un seuil ou une grille. Sa colonie rassemble 5 000 à 15 000 individus selon la saison. Lui fermer toutes les fentes d’une maison ancienne serait sans fin ; atteindre la reine règle la question d’un seul côté, le bon.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : dans une maison scéenne, elle profite d’un joint creusé, elle ne l’a pas creusé.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: '**Elle se cache derrière vos finitions.** Jaune pâle, de 1,5 à 2,5 mm, elle vit toute l’année dans les bâtiments chauffés, immeubles, résidences ou hôpitaux. Coffrages et plinthes lui conviennent très bien. Tout démonter ne servirait qu’à abîmer le décor : un appât qu’elle accepte entre là où l’on ne peut pas entrer.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : dans une résidence de Sceaux, un coffrage intact et un bon appât valent mieux qu’une cloison ouverte.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: '**Elle touche à la matière.** De 7 à 15 mm pour l’ouvrière, environ 19 mm pour la reine. Elle fore ses galeries dans un bois humide ou abîmé et rejette une sciure que l’on retrouve au pied des boiseries. Fenêtre à petits bois, balcon, linteau, escalier de cave : dans une maison de caractère, chaque pièce compte, et il vaut mieux sauver tôt que remplacer tard.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : dans une menuiserie ancienne de Sceaux, sa sciure est un avis de réparation.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: '**Elle reste au pied des ouvrages.** Petite, brun foncé, elle affectionne pelouses, dalles et pavés. Une allée pavée ancienne n’a pas à être déposée pour elle. Si la file passe le seuil, un traitement à cet endroit, puis un joint soigné sous la porte, suffisent en général à la ramener de l’autre côté.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : sous les pavés d’une allée scéenne, elle ne justifie pas de les soulever.' },
      },
    ],
  },
  local: {
    titre: 'Se débarrasser des fourmis à Sceaux sans tacher, percer ni décaper : le guide des surfaces',
    paras: [
      '**Le parquet et les boiseries cirées.** Un aérosol projeté à dix centimètres d’une plinthe peut laisser une auréole, et l’eau qui sert à la faire partir gonfle le bois. Le gel, au contraire, se pose en points très réduits, dans une fente ou un angle, pas au milieu d’une lame. Signalez au technicien un vernis ancien ou une cire récente : il choisira un emplacement où le support ne risque rien, quitte à travailler quelques centimètres plus loin.',
      '**Le marbre, la pierre et les carreaux de ciment.** On lit partout qu’il faut verser du vinaigre sur la piste. Sur un marbre ou une pierre calcaire, l’acide ternit la surface, parfois pour de bon. Les carreaux de ciment ne l’aiment pas davantage. Une éponge à peine humide et un savon doux suffisent à nettoyer les miettes. Quant à la file, laissez-la visible jusqu’à la visite : l’université du Kentucky conseille justement de la remonter pour trouver l’entrée.',
      '**Les façades protégées.** À Sceaux, six secteurs portent le titre de site patrimonial remarquable, et des aides à la réhabilitation ont visé le centre ancien, selon Wikipédia. Avant de changer une porte, de refaire un enduit ou de poser une grille visible de la rue, renseignez-vous auprès du service de l’urbanisme. Un appât ne modifie pas la façade ; la réparation qui suit, parfois si. Mieux vaut se poser la question avant de commander le menuisier.',
      '**Les pièces que l’on n’ouvre jamais.** Combles, cave, débarras sous l’escalier : c’est là qu’une fuite travaille en silence. L’hiver est froid et le printemps peu arrosé dans la région climatique de Sceaux, d’après la typologie de Météo-France citée par Wikipédia, ce qui n’empêche ni une gouttière bouchée ni un tuyau qui goutte. Une boiserie noircie, une poudre claire au sol, une fourmi bien plus grande que les autres : prenez une photo et ne grattez pas. Pour les ailées qui sortiraient d’un plancher, voyez [ce que disent les fourmis volantes](/blog/fourmis-volantes-maison).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Sceaux (92330) : quatre étapes, un minimum de traces',
    etapes: [
      { t: 'Parler de l’insecte et du support', x: 'Envoyez deux photos sur WhatsApp : la fourmi, puis l’endroit où elle circule. Précisez s’il s’agit d’un parquet ancien, d’une pierre ou d’un enduit neuf. Le devis est gratuit ; un appartement se traite dès **120 € TTC**, une maison ou un local sur devis ([grille des tarifs fourmis](/tarifs/fourmis)).' },
      { t: 'Chercher sans démonter', x: 'Sur place, le technicien identifie l’espèce et suit la file du regard et de la lampe. Il examine les bords : bas de porte, angle de cheminée, passage de tuyau, dessous de fenêtre. Rien n’est ouvert ni déposé sans votre accord, et bien des réponses se lisent en surface.' },
      { t: 'Déposer peu, au bon endroit', x: 'Quelques points de **gel appât professionnel**, adapté à l’espèce, sont placés près du trajet, dans un interstice discret. Les ouvrières se chargent du transport jusqu’à la reine. Un nid accessible, au jardin ou dans une boiserie atteinte, reçoit un traitement ciblé. Le technicien détient le **Certibiocide**.' },
      { t: 'Réparer juste, et à la fin', x: 'L’effet se remarque en général sous **48 h**, et la colonie peut mettre plusieurs semaines à disparaître. Vient ensuite un contrôle, avec un second passage si besoin. Nous colmatons les entrées repérées et vous indiquons ce qui demande un artisan. Attestation remise, zones traitées garanties **un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Sceaux (92330) : cinq cas types où l’on sauve aussi le décor',
    cas: [
      { t: 'La cheminée de marbre', x: 'Cas type : une file sort du joint entre l’âtre et le parquet, au salon. Le propriétaire s’apprête à vaporiser. On l’arrête : le traitement se limite à un peu de gel glissé dans l’ouverture même d’où sortent les ouvrières, le marbre reste sec, et le joint sera repris quand plus rien ne bougera.' },
      { t: 'La fenêtre à petits carreaux', x: 'Cas type : une poudre blonde s’accumule sur la tablette d’une fenêtre ancienne, dont l’appui garde l’eau. L’exterminateur traite les galeries. Un menuisier remplace ensuite la traverse atteinte plutôt que la fenêtre entière, et refait l’appui pour que la pluie s’écoule.' },
      { t: 'La cuisine toute neuve', x: 'Cas type : meubles posés depuis un mois, et des fourmis noires sous le socle. Personne ne veut voir démonter l’ensemble. Le socle amovible est retiré, le passage du tuyau apparaît, l’appât y est déposé. Une collerette viendra ensuite le fermer.' },
      { t: 'La terrasse en pierre du jardin', x: 'Cas type : des cônes de sable fin entre les dalles d’une terrasse ancienne. Les fourmis ne vont pas vers la maison. On ne soulève rien, on ne verse rien : un coup de balai et un sable de jointoiement remis en place au printemps.' },
      { t: 'La salle d’eau d’une résidence d’après-guerre', x: 'Cas type : de minuscules fourmis claires le long d’une faïence impeccable. Casser le carrelage serait inutile. Le gel est placé au bord de la trappe de la baignoire, et le gestionnaire est invité à interroger les logements du dessus, du dessous et d’à côté.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis et dégâts dans un logement loué à Sceaux : qui répond de quoi ?',
    paras: [
      'Deux factures sont à distinguer : celle du traitement et celle de la réparation. Pour la première, l’article 6 de la loi du 6 juillet 1989 sert de base : le bailleur doit un logement décent, notion qui comprend l’absence de nuisibles selon service-public.fr. Des fourmis arrivées avec un défaut du bâti, ou présentes à la remise des clés, ont donc de bons motifs de relever du propriétaire. Une file attirée par la nourriture de l’occupant se rattache plutôt à l’entretien courant.',
      'Pour la seconde, ne laissez pas un aérosol créer un litige. Une plinthe tachée, un joint arraché ou un trou rebouché au silicone peuvent se retrouver dans l’état des lieux de sortie. Avant d’agir sur le bâti, demandez un accord écrit et photographiez le support tel qu’il est. À Sceaux, 48,1 % des ménages sont locataires en 2023, d’après l’Insee. En cas de désaccord, l’**ADIL** informe gratuitement, puis un conciliateur de justice peut être saisi.',
      'En copropriété, façade, gaines et cages d’escalier sont en règle générale l’affaire du syndic. Un copropriétaire ne modifie pas seul un élément commun, même pour chasser des fourmis. La désinsectisation des parties communes compte parmi les charges récupérables auprès des locataires. Pour savoir à qui écrire en premier, lisez notre article [nuisibles, location et copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Le gel contre les fourmis risque-t-il de tacher mon parquet ancien ?', a: 'Ce risque se prévient en choisissant l’emplacement. Le gel est déposé en très petits points, dans une fente ou un angle, et non étalé sur les lames. Signalez une cire ou un vernis fragile avant la pose : le technicien peut se placer sur un autre support, le long du même trajet.' },
    { q: 'Combien faut-il prévoir pour un traitement des fourmis à Sceaux ?', a: 'À partir de **120 € TTC** pour un appartement. Pour une maison, un jardin ou un commerce, le devis est gratuit et tient compte des pièces concernées, de l’espèce et des boiseries à traiter. Les réparations confiées à un artisan ne sont pas comprises dans ce tarif.' },
    { q: 'Ma maison est dans un secteur protégé : ai-je besoin d’une autorisation pour traiter ?', a: 'Pas pour un appât posé à l’intérieur, qui ne change rien à l’aspect du bâtiment. La question se pose pour les travaux qui suivraient : porte, fenêtre, enduit ou grille visibles de l’extérieur. Adressez-vous alors au service de l’urbanisme avant de signer un devis de menuiserie ou de façade.' },
    { q: 'Puis-je verser du vinaigre sur la piste, comme on le conseille partout ?', a: 'Mieux vaut l’éviter, surtout sur du marbre, une pierre calcaire ou des carreaux de ciment, que l’acide peut ternir. En outre, une piste effacée est plus difficile à suivre. Essuyez les miettes avec une éponge peu mouillée et laissez la file visible jusqu’au diagnostic.' },
    { q: 'Les fourmis abîment-elles la meulière de ma façade ?', a: 'Non, elles se servent des joints déjà creusés. La fourmi noire des jardins peut s’y loger ou y passer, sans s’attaquer à la pierre. Faites reprendre le joint emprunté une fois la colonie éteinte, par un maçon qui connaît ce type de mur, plutôt que de le combler au mastic.' },
    { q: 'Faut-il démonter les plinthes ou ouvrir une cloison pour trouver le nid ?', a: 'En général, non. L’intérêt de l’appât est de confier le trajet aux ouvrières, qui vont là où nous n’allons pas. Si une dépose devenait utile, par exemple sur une boiserie attaquée par la charpentière, elle serait discutée avec vous et confiée à un menuisier si la pièce est délicate.' },
    { q: 'J’habite près du parc de Sceaux : dois-je traiter mon jardin par précaution ?', a: 'Non. Le parc couvre 181 hectares, dont 120 sur la commune, et les fourmis y font partie du sol, qu’elles aèrent. Il en va de même dans votre massif. Un traitement ne se justifie que si elles entrent dans la maison ou s’installent dans un bois qui en fait partie.' },
    { q: 'Des fourmis dans une boutique de la rue Houdan : comment traiter sans abîmer la vitrine ?', a: 'En travaillant au ras du sol et dans la réserve, hors des heures d’ouverture. Le gel se cache derrière un meuble ou près d’un passage de tuyau. Un commerce alimentaire doit en outre maîtriser les nuisibles, selon le règlement (CE) 852/2004 : l’appât reste loin des denrées, et l’attestation se conserve avec vos documents d’hygiène.' },
    { q: 'Mon appartement date des années 1960 : y a-t-il des précautions particulières ?', a: 'Oui, sur les percements. Certains matériaux de cette époque ne doivent pas être percés ni poncés sans vérification préalable. Raison de plus pour préférer un appât à un trou. À Sceaux, 40,3 % des résidences principales recensées ont été achevées entre 1946 et 1970, selon l’Insee.' },
    { q: 'La coulée verte longe ma résidence : les fourmis viennent-elles de là ?', a: 'Rien ne le prouve, et il n’est pas nécessaire de le savoir. Le nid est parfois bien plus proche : une bordure, un bac, le dessous d’une dalle. Nous partons de ce que l’on voit dans le logement et remontons la file, sans supposer une origine lointaine.' },
    { q: 'Une fourmi charpentière dans une poutre apparente : peut-on sauver la poutre ?', a: 'Seul un professionnel du bois peut le dire après examen. Notre rôle est de traiter la colonie et de localiser les galeries visibles ; le sien, de mesurer ce qu’il reste de bois sain. Dans l’intervalle, n’injectez rien, ne poncez pas, et cherchez d’où vient l’humidité.' },
    { q: 'Quel joint utiliser pour fermer le passage des fourmis ?', a: 'Cela dépend du support : souple autour d’un tuyau ou d’un cadre de fenêtre, au mortier dans une maçonnerie, invisible ou démontable près d’un meuble de cuisine. L’université du Kentucky recommande de calfeutrer seuils, fenêtres, passages de tuyaux et de câbles. Attendez toutefois que la file ait disparu.' },
    { q: 'Après une bombe insecticide, comment nettoyer sans aggraver les choses ?', a: 'Aérez, suivez la notice du produit et n’ajoutez pas un second nettoyant par-dessus. Sur un support fragile, faites un essai dans un coin caché. Dites-nous où vous avez vaporisé : la bombe a tué des ouvrières sans atteindre le nid, et l’appât devra être posé ailleurs.' },
    { q: 'Un fumigène est-il plus propre pour un intérieur ancien ?', a: 'Non. Le brouillard se dépose sur les textiles, les livres et les meubles, et l’université du Kentucky indique que ces diffuseurs n’atteignent pas les insectes cachés. Vous auriez donc le nettoyage sans le résultat. Quelques points de gel bien placés sollicitent bien moins votre intérieur.' },
    { q: 'Mon enfant ou mon chat peut-il toucher les points de gel ?', a: 'Ils sont placés pour que cela n’arrive pas : fentes, angles, dessous d’éléments fixes. Parlez-nous des habitudes de la maison dès le premier appel. Le technicien vous montre ensuite chaque emplacement, et vous évitez d’y passer l’aspirateur ou la serpillière.' },
    { q: 'Que faire de la sciure trouvée au pied d’un meuble ou d’une boiserie ?', a: 'Photographiez-la, puis recueillez-en un peu dans un sachet. Elle peut venir d’une fourmi charpentière, mais d’autres insectes du bois en produisent. Cherchez si de grandes fourmis sombres circulent à proximité et comparez avec notre outil [identifier un nuisible](/identifier-nuisible).' },
    { q: 'Que couvre la garantie, le traitement ou la réparation ?', a: 'Elle couvre le traitement des fourmis dans les zones concernées, pendant un an. Le joint du maçon ou la traverse du menuisier suivent les conditions de ces artisans. Si la file reparaît au même endroit dans l’année, vous nous prévenez et nous revenons.' },
    { q: 'Est-il possible de vous joindre en urgence le week-end à Sceaux ?', a: 'Oui, au **07 68 07 72 19**, sept jours sur sept et en soirée. Annoncez la pièce touchée, le support et ce que vous voyez. Si vous tenez déjà l’aérosol, reposez-le le temps de l’appel : dix minutes de conversation peuvent épargner un parquet.' },
    { q: 'Allez-vous aussi dans les communes qui entourent Sceaux ?', a: 'Oui, nous y traitons également les fourmis. [Bourg-la-Reine](/fourmis/bourg-la-reine) à l’est, [Antony](/fourmis/antony) au sud, [Châtenay-Malabry](/fourmis/chatenay-malabry) à l’ouest, [Fontenay-aux-Roses](/fourmis/fontenay-aux-roses) et [Bagneux](/fourmis/bagneux) au nord. La méthode reste la même, seuls les murs changent.' },
    { q: 'Où voir à quoi ressemblent les quatre fourmis avant de vous écrire ?', a: 'Sur notre page [fourmis d’Île-de-France](/fourmis), avec des portraits de profil agrandis. Regardez surtout la taille et la couleur. Pour comprendre leur organisation, l’article [vie et reproduction des fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction) complète utilement ces images.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_SCX,
    WIKI_SCX,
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
      titre: 'Fourmis à Sceaux (92330) : protéger son logement en 7 principes',
      points: [
        '**Regarder avant de toucher** : l’espèce et le trajet décident du traitement.',
        '**Aucun aérosol** sur un bois ciré, un papier peint ou une pierre : il peut tacher et laisse le nid en place.',
        '**Pas de vinaigre** sur le marbre ni sur les carreaux de ciment.',
        '**Quelques points de gel** suffisent, car les ouvrières les portent à la reine.',
        '**Rien n’est démonté** sans votre accord, et les réparations viennent après.',
        '**Dès 120 € TTC** en appartement, devis gratuit pour une maison ou un local ([tarifs fourmis](/tarifs/fourmis)).',
        '**Un an de garantie** sur les zones traitées, avec une attestation à conserver.',
      ],
    },
    barometre: 'Un bâtiment ancien se documente, une fourmi aussi. Pour Sceaux, nous nous appuyons sur le recensement de l’Insee, geo.api.gouv.fr et Wikipédia ; pour les insectes, sur des pages d’universités et d’encyclopédie. Vous retrouverez l’ensemble des références sous les questions.',
    interventionNote: 'Vous cherchez surtout à remettre de l’ordre dans la cuisine, sans produit ? Commencez par [se débarrasser des fourmis dans la cuisine](/blog/fourmis-dans-la-cuisine-se-debarrasser). Le détail de notre protocole est présenté sur la page [traitement des fourmis](/services/fourmis).',
    methodes: {
      titre: 'Traitement anti-fourmis à Sceaux : cinq méthodes classées par effet sur votre intérieur',
      intro: 'De la plus légère à la plus engageante pour le bâti. Nous montons d’un degré seulement lorsque le précédent ne suffit pas.',
      items: [
        { t: 'Observer : aucun effet', x: 'Une lampe, une photo, un quart d’heure. C’est l’étape la moins coûteuse et celle dont dépendent toutes les autres.' },
        { t: 'Appâter : quelques points', x: 'Le gel est choisi pour l’espèce et déposé à couvert. Il mène à l’élimination de la colonie sans que vous ayez à déplacer la bibliothèque.' },
        { t: 'Calfeutrer : un joint', x: 'Après l’arrêt du passage, on ferme l’accès avec un matériau qui convient au support et que l’on pourra reprendre plus tard.' },
        { t: 'Traiter un nid : une zone', x: 'Bordure de jardin, muret, boiserie attaquée : si la fourmilière est accessible, l’action se limite à elle et à ses abords immédiats.' },
        { t: 'Remplacer : une pièce', x: 'Réservé au bois que la charpentière et l’eau ont trop fragilisé. Cette décision appartient au menuisier ou au charpentier, une fois la colonie traitée.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi confier vos fourmis à notre société de désinsectisation quand on aime sa maison de Sceaux',
      items: [
        { t: 'La main légère', x: 'Un traitement par appât, bien placé, remplace avantageusement une pulvérisation générale.' },
        { t: 'Votre accord d’abord', x: 'Déplacer un meuble ancien, retirer un socle : rien ne se fait sans vous l’avoir demandé.' },
        { t: 'Un technicien Certibiocide', x: 'Il connaît les produits professionnels, leurs conditions d’emploi et les endroits à éviter.' },
        { t: 'Des limites assumées', x: 'Maçonnerie, charpente, restauration de boiseries : nous vous orientons vers le bon corps de métier au lieu d’improviser.' },
        { t: 'Un prix connu à l’avance', x: 'Devis gratuit d’après photo, à partir de 120 € TTC pour un appartement.' },
        { t: 'Une arrivée sobre', x: 'Sur demande, le véhicule ne porte aucune inscription.' },
      ],
    },
    attente: {
      titre: 'Avant le technicien à Sceaux : protéger les surfaces, garder la piste',
      faire: [
        'Photographier **le support** autant que la fourmi.',
        'Rouler **un tapis** ou écarter un rideau posé sur le trajet.',
        'Retrouver **la date des travaux** : cire, peinture, cuisine, joints.',
        'Recueillir **un peu de sciure** dans un sachet, si vous en voyez.',
        'Ranger **fruits, miel et sirops** dans un placard fermé.',
      ],
      eviter: [
        'Laver **le parquet à grande eau** pour chasser la file.',
        'Verser **un acide** ou de la javel sur une pierre.',
        'Combler **un joint de façade** au silicone.',
        'Repeindre **une boiserie** d’où tombe de la poudre.',
        'Décoller **un papier peint** pour suivre les ouvrières.',
      ],
      note: 'Vous hésitez entre protéger un meuble et garder la file intacte ? Déplacez le meuble avec précaution et laissez la file où elle est. Une trace de passage nous apprend plus qu’un sol parfaitement propre.',
    },
    tarifsIntro: 'Pour un logement scéen, le devis tient compte de l’espèce, de l’étendue de la file et des supports à ménager. L’appartement démarre à 120 € TTC. Une grande maison, un jardin ou un commerce se chiffrent gratuitement, sur photos, avant tout déplacement.',
    garantie: {
      titre: 'Garantie d’un an à Sceaux : si les fourmis reviennent, on ne casse toujours rien',
      paras: [
        'Pendant **un an**, une réapparition dans une zone traitée nous fait revenir. Nous repartons de la même méthode : regarder, identifier, vérifier le premier accès. Il se peut qu’une autre fente ait pris le relais à trente centimètres de là, ce qui est assez banal dans une maison qui en compte des dizaines.',
        'Gardez l’attestation et deux ou trois photos de la première file. Elles permettent de comparer l’endroit exact et la taille des insectes. Prévenez-nous avant de refaire un parquet, de poncer une fenêtre ou de changer un plan de travail dans une zone traitée, afin de savoir où se trouve encore l’appât.',
      ],
    },
    pros: {
      titre: 'Commerces, hôtel, bureaux et copropriétés de Sceaux : discrétion du traitement, respect des lieux',
      intro: 'Wikipédia rappelle que Sceaux a créé une rue piétonne dès 1974. Un centre où l’on flâne ne se prête guère aux façades bâchées et aux odeurs d’insecticide : l’intervention doit passer inaperçue.',
      items: [
        { t: 'Boutiques et restaurants', x: 'Passage en dehors du service, appât loin des zones de préparation, vitrine intacte. L’attestation complète vos pièces d’hygiène, au titre du règlement (CE) 852/2004.' },
        { t: 'Hôtel', x: 'L’Insee en recense un, de 49 chambres. Dans une chambre, moquette, tête de lit et salle d’eau s’inspectent sans rien déposer, entre deux occupations.' },
        { t: 'Bureaux et cabinets', x: 'Archives, câbles et faux planchers n’aiment ni l’eau ni le brouillard. Le gel se place à l’écart, et chacun sait où il ne faut pas nettoyer.' },
        { t: 'Syndics et bailleurs', x: 'Halls anciens, boiseries d’escalier, façades : un état photographique avant l’intervention évite les discussions, et les parties communes sont traitées en même temps que les logements concernés.' },
      ],
    },
    prevention: {
      titre: 'Entretenir sa maison de Sceaux pour ne plus y voir de fourmis',
      items: [
        { t: 'L’eau, avant tout', x: 'Gouttières curées, appuis de fenêtre qui s’écoulent, fuite réparée dans la semaine : un bois sec n’attire pas la charpentière.' },
        { t: 'La peinture extérieure', x: 'Une menuiserie entretenue résiste à la pluie. Inspectez surtout le bas des portes et les pièces d’appui.' },
        { t: 'Le lierre tenu en respect', x: 'Beau sur une clôture, il est de trop autour d’une fenêtre. Écarter la végétation des murs est un conseil de l’université de Californie.' },
        { t: 'Des joints revus au bon moment', x: 'Un tour en fin d’hiver, un relevé des fissures, et un seul passage du maçon pour toutes.' },
        { t: 'Des miettes en moins', x: 'Passez l’aspirateur sous les meubles bas et dans les rainures du parquet, là où le balai oublie toujours quelque chose.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Sceaux (92330) : agir vite sans faire de casse',
      paras: [
        'Une **urgence** se reconnaît à ce qu’elle menace : une boiserie qui cède, un commerce alimentaire envahi, une chambre où des insectes ailés sortent du plancher. Composez le **07 68 07 72 19**, chaque jour de la semaine et le soir. Notre **exterminateur** vous dira d’abord ce qu’il ne faut pas faire, car c’est dans la première heure que l’on abîme le plus.',
        'Si une poutre ou un balcon paraît fragilisé, n’allez pas dessus et faites venir un professionnel de la charpente sans attendre notre passage. Pour le reste, fermez la porte de la pièce, mettez la nourriture à l’abri et gardez la bombe insecticide au placard.',
      ],
    },
    mairieNote: 'Pour des fourmis à domicile, votre interlocuteur est le propriétaire, le syndic ou le bailleur. La mairie de Sceaux intervient sur un autre terrain : son service de l’urbanisme renseigne sur les travaux visibles de l’extérieur, notamment dans les secteurs protégés, et elle peut vous orienter si un logement se dégrade.',
  },
}

export default fiche
