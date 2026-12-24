// Puces à Paris 13e (75013) : page refondue le 24/12/2026. Angle : le vrai du faux, idées reçues selon le type d’immeuble (tours,
// HLM de brique, petites maisons). Faits : geo.api.gouv.fr, dossier complet Insee (RP 2023), Wikipédia (dossier paris-13.txt).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('75113', 'Paris 13e arrondissement')
const INSEE = { label: 'Insee, dossier complet, Paris 13e Arrondissement (75113) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-75113' }
const WIKI_P13 = wiki('13e arrondissement de Paris', 'limites, quatre quartiers administratifs, Butte-aux-Cailles, Olympiades, Paris Rive Gauche, espaces verts')

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: '« Au vingtième étage, on ne risque rien. » « C’est l’immeuble qui est sale. » « Dans une maison, ça vient du jardin. » À Paris 13e, chaque type de logement a sa légende sur les puces. Nous les passons au crible, puis nous vous disons ce qu’il faut vraiment traiter chez vous.',
  societe: {
    titre: 'Société de désinsectisation à Paris 13e (75013) : trier les idées reçues avant de traiter les puces',
    paras: [
      'Peu d’arrondissements mélangent autant les façons d’habiter. En une seule promenade, on passe d’une tour des Olympiades à une ruelle pavée de la Butte-aux-Cailles, puis à un immeuble récent au bord de la Seine. Le 13e rassemble **181 271 habitants** sur **7,13 km²**, et chacun a entendu une explication différente sur les puces : la faute du voisin, du vide-ordures, du gazon, du quartier. Or la même puce du chat vit partout, et elle ignore l’architecture.',
      'Ce qui change d’un bâtiment à l’autre, ce n’est pas l’insecte, c’est son **chemin** et ses **cachettes**. Un sol souple en rouleau ne se traite pas comme une vieille descente de cave. Une **société de désinsectisation** utile commence donc par écarter les fausses pistes, parce qu’une fausse piste coûte cher : on désinfecte une gaine, on accuse une famille, on brique l’escalier, et pendant ce temps les larves grandissent sous le tapis de la chambre.',
      'Notre équipe est installée à Saint-Maurice, de l’autre côté de la Seine. Elle intervient dans tout l’arrondissement, chaque jour de la semaine, le soir aussi. Les techniciens sont certifiés **Certibiocide**. Il arrive que l’enquête mène ailleurs : nos pages [punaises de lit à Paris 13e](/punaises-de-lit/paris-13), [cafards](/cafards/paris-13) et [dératisation](/deratisation/paris-13) prennent alors le relais.',
    ],
  },
  chiffres: [
    { valeur: '57,2 %', texte: 'des résidences principales construites avant 2021 datent de 1946 à 1990, soit 53 314 logements. Le 13e des tours et des barres pèse plus lourd que celui des vieilles pierres.', source: INSEE },
    { valeur: '31 073', texte: 'ménages occupent un logement HLM loué vide, c’est-à-dire 33,2 % du total. Ce statut décrit un bail ; il ne dit rien de la présence d’insectes.', source: INSEE },
    { valeur: '95 %', texte: 'environ des puces d’un foyer infesté se trouvent dans le logement, sous forme d’œufs, de larves et de cocons. L’animal n’en porte qu’une infime fraction.', source: WIKI_FELIS },
    { valeur: '18 cm', texte: 'en hauteur : voilà le saut d’une puce. À ce compte, elle franchit une marche, pas un palier, et encore moins une façade.', source: WIKI_FLEA },
  ],
  quartiers: {
    titre: 'Puces à Paris 13e : cinq types d’immeubles, cinq affirmations à vérifier',
    intro: 'Salpêtrière, Gare, Maison-Blanche et Croulebarbe sont les quatre quartiers officiels. Nous avons préféré classer par bâtiments, car c’est là que naissent les malentendus. Aucun des lieux photographiés n’est cité pour une infestation : ils servent de décor à une question.',
    zones: [
      {
        nom: 'Les tours des Olympiades : « trop haut pour les puces »',
        texte: '**Faux.** L’étage ne protège pas, parce que les puces ne montent pas à pied : elles prennent l’ascenseur avec un chien, un sac ou un tapis. En revanche, la hauteur élimine une hypothèse, celle du chat errant qui entrerait par la fenêtre. Dans une tour, nous nous intéressons donc aux allées et venues, aux gardes d’animaux entre voisins et aux meubles échangés, avant d’examiner la moindre gaine.',
        photo: photoVille('paris-13', 'dalle-des-olympiades.jpg', 'La dalle piétonne des Olympiades, ses bacs plantés, une barre et une haute tour d’habitation', 'La **dalle des Olympiades** : entre la dalle et les derniers étages, la puce voyage en ascenseur, sur un animal.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Dalle_Olympiades_-_Paris_XIII_(FR75)_-_2021-06-30_-_1.jpg'),
      },
      {
        nom: 'Les ensembles de brique : « si un logement en a, tous en ont »',
        texte: '**Faux, mais à surveiller.** Un immeuble collectif n’est pas un seul grand appartement. Deux foyers peuvent apparaître la même semaine sans lien entre eux, l’un à cause d’un chat, l’autre à cause d’un déménagement. À l’inverse, une cave ouverte ou un animal nourri par plusieurs étages relie vraiment des logements. La bonne méthode consiste à dater les premiers cas et à les placer sur un plan, cage par cage, avant de décider qui traiter.',
        photo: photoVille('paris-13', 'jardin-charles-trenet.jpg', 'Les pelouses et les jeunes arbres du jardin Charles-Trenet devant des immeubles de brique rouge', 'Le **jardin Charles-Trenet** et ses immeubles de brique : un plan des cas, cage par cage, vaut mieux qu’une rumeur.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jardin_Charles_Trenet_-_Paris_XIII_(FR75)_-_2021-07-21_-_1.jpg'),
      },
      {
        nom: 'La Butte-aux-Cailles : « le charme de l’ancien, donc les puces »',
        texte: '**Faux.** Une rue pavée et une façade patinée n’annoncent rien. L’ancien multiplie seulement les joints, les seuils et les trous de plinthe où une larve peut s’abriter lorsqu’un animal en a amené. Dans un petit immeuble de la Butte, nous sondons ces détails un à un, puis nous regardons si l’accès à la cave ferme bien. L’odeur de vieux bois n’a jamais prouvé une infestation ; un insecte pris au ruban adhésif, oui.',
        photo: photoVille('paris-13', 'butte-aux-cailles.jpg', 'Une rue pavée bordée d’arbres jaunissants, une terrasse de restaurant et des voitures garées à la Butte-aux-Cailles', 'La **Butte-aux-Cailles** : le pavé et les vieilles façades ne prouvent rien, un insecte capturé si.', 'Ordifana75', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Paris_13e_-_Rue_de_la_Butte-aux-Cailles_-_vue_est_4.jpg'),
      },
      {
        nom: 'Rue Dieulafoy et petites maisons : « ça vient forcément du jardin »',
        texte: '**Pas forcément.** Un jardinet de poche peut jouer un rôle, surtout son coin d’ombre humide où un chat du quartier vient dormir. Le reste, exposé au soleil, dessèche les jeunes puces. L’Insee recense 1 361 maisons dans le 13e, face à plus de cent mille appartements. Nous y contrôlons le dessous de l’escalier extérieur, la remise, le garage, mais aussi l’étage : le lit où monte le chat reste le suspect principal.',
        photo: photoVille('paris-13', 'rue-dieulafoy.jpg', 'Une rangée de maisons étroites à toits pointus, aux façades crème et turquoise, derrière des grilles rue Dieulafoy', 'La **rue Dieulafoy** et ses maisons à toits pointus : on y vérifie l’ombre du jardinet, puis le lit du chat.', 'Ordifana75', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Paris_13e_-_rue_Dieulafoy_-_vue_nord.jpg'),
      },
      {
        nom: 'Paris Rive Gauche : « c’est neuf, donc impossible »',
        texte: '**Faux.** Un bâtiment livré récemment n’a pas de passé, ses occupants en ont un. Le canapé de l’ancien logement, le chat et ses coussins emménagent avec eux. Le neuf offre pourtant un avantage réel : des sols lisses, des plinthes bien jointes, peu de fissures. Quand des puces y sont trouvées, l’essentiel se concentre dans les textiles et sous les meubles, ce qui rend l’inspection plus rapide et la préparation plus simple.',
        photo: photoVille('paris-13', 'jardins-grands-moulins.jpg', 'Les jardins des Grands-Moulins, des immeubles récents et la tour à coupole des Grands Moulins de Paris', 'Les **jardins des Grands-Moulins** : dans un immeuble récent, ce sont les meubles emménagés que l’on contrôle.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Jardins_Abb%C3%A9-Pierre_-_Grands-Moulins,_Paris_Rive_Gauche,_Paris_2016_001.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre images pour distinguer une vraie puce d’une rumeur de palier dans le 13e',
    intro: 'Une rumeur circule plus vite qu’un insecte. Avant d’en parler dans l’ascenseur, assurez-vous d’avoir vu au moins l’un de ces quatre indices. Un cliché net, pris de près, met tout le monde d’accord.',
    items: [
      {
        nom: '« J’ai vu un petit truc noir » : l’adulte',
        texte: 'Un petit truc noir peut être une miette, un moucheron du terreau ou un charançon échappé d’un paquet de riz. La puce se distingue par trois traits réunis : corps **aplati sur les côtés**, absence d’ailes, bond soudain. Elle mesure **1 à 3 mm** et tire sur le brun. Marchez dans la pièce avec des chaussettes blanches montantes, restez immobile une minute, puis regardez-les à la lumière. C’est rustique, et cela vaut bien des suppositions.',
        photo: { ...PH_PUCE, legende: 'La **puce du chat** : sans ailes et mince comme une lame, elle n’a rien d’un moucheron de plante verte.' },
      },
      {
        nom: '« Il y a des vers sous le lit » : la larve',
        texte: 'Des vers, vraiment ? Une larve de puce ressemble en effet à un minuscule ver pâle, muni de poils discrets mais dépourvu de pattes. Elle fuit la lampe et se réfugie dans les fibres. Si le vôtre grimpe au plafond de la cuisine, il s’agit plutôt d’une chenille de mite alimentaire. Une population de puces comprend environ **35 %** de larves : en trouver veut dire qu’une ponte a eu lieu ici même, dans cette chambre.',
        photo: { ...PH_LARVE, legende: 'La **larve de puce** reste au ras du sol : un ver qui escalade un mur de cuisine est autre chose.' },
      },
      {
        nom: '« Ce n’est que de la poussière » : le cocon',
        texte: 'Voilà l’erreur inverse, celle qui rassure à tort. Le cocon est enveloppé de débris et passe pour un mouton de ménage. Il garde pourtant une puce prête à sortir. Les fumées et les poudres l’atteignent mal, et c’est pour lui que nous insistons tant sur l’aspiration des bords après le passage. Regardez en priorité derrière la tête de lit, le long de la plinthe, là où aucun pied ne va jamais.',
        photo: { ...PH_COCONS, legende: 'Des **cocons** alignés contre une plinthe : ce que l’on prend pour de la poussière mérite un second regard.' },
      },
      {
        nom: '« Toute la famille est piquée » : les boutons',
        texte: 'Ce serait logique, et c’est rarement ce qui arrive. Dans un même foyer, l’un se gratte, l’autre jure n’avoir rien. Les peaux ne réagissent pas de la même façon, si bien qu’on ne peut ni accuser la chambre du piqué, ni innocenter celle de l’autre. Des points rouges rapprochés autour des chevilles orientent vers la puce. Une allergie, une gale ou un eczéma existent aussi : seul un professionnel de santé peut le dire.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** : une seule personne marquée dans l’appartement n’exclut pas une infestation.' },
      },
    ],
  },
  local: {
    titre: 'Vrai ou faux ? Quatre idées reçues sur les puces, immeuble par immeuble, à Paris 13e',
    paras: [
      '**« Avoir des puces, c’est être sale. » Faux, et c’est la plus blessante.** Une puce cherche du sang et un endroit calme pour pondre. Elle trouve l’un et l’autre dans un trois-pièces astiqué chaque samedi, pourvu qu’un chat y habite. Le ménage joue sur la quantité d’œufs et de poussière, pas sur l’arrivée du premier insecte. Cette honte a une conséquence fâcheuse : on se tait, on attend, et le voisin de palier apprend la chose six semaines trop tard. Parlez-en tôt, sans rougir.',
      '**« Dans un HLM, c’est au bailleur de tout faire. » À moitié vrai.** Le bailleur, social ou privé, doit un logement décent. Il n’est pas pour autant responsable du chat recueilli l’hiver dernier. Dans le 13e, l’ancienneté moyenne dans un logement HLM loué vide atteint **18,8 ans** : après si longtemps, une origine antérieure au bail devient difficile à défendre. Signalez tout de même le problème au gardien ou à l’agence, par écrit. Si plusieurs logements ou une partie commune sont touchés, l’affaire dépasse votre porte.',
      '**« Les puces montent par les gaines et le vide-ordures. » Peu probable pour elles, possible pour d’autres.** Une puce adulte reste près de son hôte ; elle n’explore pas vingt mètres de conduit. Les souris et les rats, eux, empruntent ces passages et peuvent transporter des puces. La question à poser est donc la suivante : y a-t-il des rongeurs dans l’immeuble ? Si la réponse est oui, il faut traiter les deux problèmes, en commençant par repérer les accès.',
      '**« L’hiver les tue. » Discutable dehors, faux au salon.** Une nuit de gel dans un square n’a aucun effet sur un appartement chauffé, où l’insecte trouve de la douceur en toute saison. Le froid peut même entretenir l’illusion : dans une pièce fermée et fraîche, les puces formées attendent sagement dans leur cocon, puis se montrent au retour du chauffage. Le calendrier d’un logement est celui de ses occupants, pas celui de la météo ([le cycle de vie de la puce](/blog/cycle-de-vie-puce) détaille ces durées).',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Paris 13e (75013) : la preuve d’abord, le produit ensuite',
    etapes: [
      { t: 'Écouter, puis douter', x: 'Vous nous racontez ce que vous avez vu et ce que l’on vous a dit. Nous séparons les deux. Présence d’un animal, dates, pièces concernées, étage, état de la cave : quelques réponses et des photos permettent un **devis gratuit**. Le traitement d’un appartement est proposé **dès 120 € TTC** ; une maison fait l’objet d’un chiffrage particulier ([voir les prix](/tarifs/puces)).' },
      { t: 'Vérifier sur place', x: 'Le technicien cherche une preuve : insecte, larve, cocon ou grains sombres laissés par les adultes. Il parcourt les bords des pièces, le dessous des lits, le canapé, le placard de l’entrée et, dans une maison, les annexes. Sans indice, il ne vous vend pas un traitement au hasard et oriente la recherche vers une autre cause.' },
      { t: 'Traiter ce qui est démontré', x: 'Un **insecticide professionnel** accompagné d’un **régulateur de croissance** est appliqué sur les sols et les textiles désignés par l’inspection. La **vapeur sèche** s’ajoute sur les assises et les couchages. En immeuble, les parties communes ne sont traitées qu’avec l’accord de leur gestionnaire, et seulement si elles sont concernées.' },
      { t: 'Suivre les faits, pas les impressions', x: 'Après notre départ, comptez : combien de puces, où, quel jour. Des sorties de cocons sont attendues durant deux semaines environ, et un aspirateur quotidien les accompagne. Selon l’évolution, nous repassons **si besoin**. L’attestation et la **garantie d’un an** remplacent avantageusement les discussions de couloir.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Paris 13e (75013) : cinq cas types où la première explication n’était pas la bonne',
    cas: [
      { t: 'Cas type : « c’est la voisine et ses deux chats »', x: 'Un étage élevé, deux portes face à face. Le locataire piqué accuse. Or sa propre fille a dormi il y a quinze jours chez une amie qui a un chiot, et son sac est resté ouvert au pied du lit. Imaginons que nous trouvions les premières larves à cet endroit : la voisine n’y serait sans doute pour rien. Une question posée avant l’accusation préserve dix ans de bon voisinage.' },
      { t: 'Cas type : « c’est le tapis du hall »', x: 'Plusieurs résidents se plaignent, le tapis d’entrée est montré du doigt. L’examen montre un tissu ras, sec, foulé toute la journée, sans trace. À côté, un local à vélos abrite une vieille couverture couverte de poils. Voilà un meilleur candidat. On identifie l’animal, on retire l’objet, on traite le local avec l’accord du gestionnaire.' },
      { t: 'Cas type : « c’est le gazon du jardinet »', x: 'Une petite maison, un carré d’herbe, un chien. La famille veut traiter dehors. Le gazon est en plein soleil et l’animal n’y reste que quelques minutes ; il passe en revanche ses nuits sur la descente de lit. Nous traitons les pièces, le palier et le couchage, et nous regardons le seul coin ombragé derrière la remise.' },
      { t: 'Cas type : « c’est le logement neuf, on nous l’a mal livré »', x: 'Emménagement dans un immeuble récent près de la Seine, piqûres au bout d’un mois. Le promoteur est mis en cause. Le canapé, lui, vient de l’ancien appartement, où un chat vivait jusqu’au printemps. Le bâtiment est hors de cause. Vapeur sur les assises, traitement du sol voisin, et le courrier peut rester dans son enveloppe.' },
      { t: 'Cas type : « ce sont des puces, j’en suis certain »', x: 'Des taches noires sur la couture du matelas, des boutons sur les bras, aucune bête qui saute : tout indique plutôt la punaise de lit. Changer d’adversaire change la méthode, la préparation et le devis. Ce cas nous rappelle pourquoi nous demandons une photo avant de bloquer une date.' },
    ],
  },
  quiPaie: {
    titre: 'Tour, HLM ou maison à Paris 13e : qui paie la désinsectisation des puces, sans mythe ni raccourci',
    paras: [
      '**Première idée fausse : « le locataire paie toujours ».** Non. La loi du 6 juillet 1989 prévoit, dans son article 6, que le logement loué soit décent et exempt de toute infestation d’espèces nuisibles et parasites. Quand les piqûres commencent juste après l’entrée dans les lieux et qu’aucun animal n’a suivi, le propriétaire doit être saisi. Un courrier daté, trois photos et une demande claire valent mieux que dix appels au standard.',
      '**Seconde idée fausse : « le propriétaire paie toujours ».** Non plus. Si l’infestation vient d’un animal accueilli pendant le bail, le traitement incombe en général à l’occupant. Les **70,3 %** de ménages locataires de l’arrondissement ne se trouvent donc pas tous dans la même position. Lorsque l’origine reste incertaine, notre constat aide à discuter, sans remplacer l’avis d’un juriste : l’ADIL de Paris renseigne locataires et propriétaires.',
      '**Et pour l’immeuble ?** Local à vélos, cave, hall, parking : le gestionnaire organise l’intervention, qu’il s’agisse d’un syndic ou d’un bailleur social. La désinsectisation des parties communes entre dans la liste des charges récupérables. Prévenez sans attendre une réunion, en indiquant l’endroit exact. Quant au propriétaire qui occupe sa petite maison, il règle lui-même la dépense. Pour aller plus loin : [qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Vrai ou faux : les puces ne montent pas dans les étages élevés d’une tour ?', a: 'Faux. Elles y arrivent portées par un animal, un textile ou un meuble, sans effort. Ce qui est vrai, c’est qu’elles ne grimpent pas seules le long d’une façade. Au dernier étage d’une tour du 13e, cherchez donc la visite, l’achat ou la garde d’animal qui a précédé les premières piqûres.' },
    { q: 'Vrai ou faux : un immeuble HLM a plus de puces qu’un autre ?', a: 'Faux, rien ne l’établit. Le statut du bail ne modifie ni le chat, ni le tapis. Un grand ensemble réunit simplement plus de foyers, donc davantage d’occasions d’en entendre parler. Ce qui compte, c’est la vitesse à laquelle un cas est signalé et la capacité à traiter en même temps les logements réellement touchés.' },
    { q: 'Vrai ou faux : pas de moquette, pas de puces ?', a: 'Faux. Une moquette leur convient bien, mais un sol lisse ne les empêche pas d’exister. Elles se replient alors vers les plinthes, le dessous du canapé, la litière de tissu du chat et les rails de placard. La bonne nouvelle est qu’un linoléum ou un carrelage se nettoie plus facilement, ce qui facilite nettement le traitement.' },
    { q: 'Vrai ou faux : les puces de chat ne piquent pas les humains ?', a: 'Faux, vos chevilles le savent déjà. La puce du chat préfère un animal, mais elle pique la personne qui passe à sa portée. Elle ne s’installe pas dans vos cheveux. Son lieu de vie reste l’animal, et surtout le logement où ses œufs sont tombés.' },
    { q: 'Vrai ou faux : quand le chat est traité, le problème est réglé ?', a: 'Faux dans bien des cas. Le vétérinaire agit sur l’animal, qui ne porte que 5 % des puces environ. Les autres stades se trouvent dans la maison et continuent leur développement. Il faut avancer sur les deux plans pendant la même période, sans quoi des adultes tout neufs remonteront sur un pelage propre.' },
    { q: 'Vrai ou faux : un appartement vide se débarrasse seul de ses puces ?', a: 'Faux. L’université du Kentucky indique que l’émergence des adultes peut être retardée dans un logement inoccupé, jusqu’à l’arrivée de quelqu’un. Laisser la porte fermée tout l’été ne remplace pas une désinsectisation. Prévenez-nous avant de remettre le logement en location ou de le réoccuper.' },
    { q: 'Vrai ou faux : on peut traiter les puces à la terre de diatomée ou au vinaigre ?', a: 'Nous ne le conseillons pas. Ces recettes laissent croire que l’on agit pendant que les œufs et les larves poursuivent leur développement dans les fibres. Elles compliquent aussi la lecture du sol au moment de l’inspection. L’aspirateur et le lavage à 60 °C sont, eux, de vrais alliés en attendant le professionnel.' },
    { q: 'Vrai ou faux : si je vois une puce après le traitement, il a échoué ?', a: 'Faux durant les premières semaines. Les cocons formés avant notre passage continuent de s’ouvrir pendant environ quinze jours, parfois un peu plus. Leurs occupants traversent ensuite les surfaces traitées. Un nouveau traitement se discute lorsque des puces persistent au-delà de quatre semaines, ou si leur nombre augmente.' },
    { q: 'Le vide-ordures de ma tour peut-il m’envoyer des puces ?', a: 'Pas directement. En revanche, une colonne mal fermée peut attirer des souris ou des rats, et ces animaux sont capables d’en porter. Regardez s’il y a des crottes près de la trappe et prévenez le gestionnaire. Notre page sur la [dératisation dans le 13e](/deratisation/paris-13) présente le traitement des rongeurs en immeuble.' },
    { q: 'J’habite une petite maison du 13e : faut-il traiter le jardin ?', a: 'Rarement en entier. Un traitement extérieur se justifie seulement si un animal se couche régulièrement au même endroit, à l’ombre et au frais. Nous inspectons ce point précis, la remise et le pas de porte. Ailleurs, tondre court, ramasser les débris et laisser entrer la lumière rend le terrain peu accueillant.' },
    { q: 'Combien coûte un traitement anti-puces à Paris 13e ?', a: 'Pour un appartement, comptez **à partir de 120 € TTC**. Le prix final dépend de l’étendue et du mobilier, jamais d’une rumeur sur l’immeuble. Une maison, une cage d’escalier ou un local professionnel est évalué sur devis. L’estimation est gratuite et se demande avec des photos ([nos explications sur les tarifs](/tarifs/puces)).' },
    { q: 'Le gardien peut-il vous laisser entrer si je travaille ?', a: 'C’est possible si vous l’avez prévu avec lui et avec nous. Il faut que le logement soit préparé, l’animal parti et les consignes comprises. Vous pouvez aussi choisir un soir ou un samedi. Dans tous les cas, nous avons besoin de vous parler auparavant, car le gardien ne sait pas où dort votre chat.' },
    { q: 'Dois-je prévenir tout l’étage que j’ai des puces ?', a: 'Commencez par les personnes directement concernées : celles qui gardent votre animal, partagent une cave ou ont récupéré un meuble. Un mot factuel suffit, avec la date et ce que vous faites. Si le syndic ou le bailleur doit agir, laissez-lui le soin d’informer plus largement, afin d’éviter les déformations.' },
    { q: 'La piscine, le parc ou l’école peuvent-ils transmettre des puces ?', a: 'Un lieu carrelé et rincé comme une piscine, très peu. Un parc ne pose question que par les animaux que l’on y côtoie. Quant aux enfants, ils ne propagent pas ces insectes comme des poux : la puce du chat ne vit pas dans une chevelure. Vérifiez plutôt où le cartable a été posé après la classe.' },
    { q: 'Puces ou punaises de lit : quelle erreur coûte le plus cher ?', a: 'Celle qui retarde le bon traitement. Une punaise prise pour une puce continue de se multiplier dans le sommier pendant que l’on s’occupe du chat. Observez le déplacement : saut pour l’une, marche pour l’autre. Regardez aussi le matelas, car la punaise y laisse des points noirs. En cas d’hésitation, une photo nous permet de trancher.' },
    { q: 'Nous sommes cinq dans un trois-pièces : comment préparer sans tout vider ?', a: 'Avancez pièce par pièce. Libérez les bords des murs, empilez les jouets dans des bacs, montez les chaises sur la table. Le contenu des armoires fermées peut rester en place, sauf si l’animal y dort. Confiez une tâche à chacun, et prévoyez une sortie commune pendant le temps où les pièces doivent rester vides.' },
    { q: 'Peut-on vous appeler en urgence le dimanche pour une tour du 13e ?', a: 'Oui, le dimanche comme les autres jours, au **07 68 07 72 19**. Signalez l’étage, le code, l’accès par la dalle ou par la rue, et la possibilité de stationner : ces détails font gagner du temps le jour venu. Une urgence médicale liée aux piqûres doit, elle, être adressée à un médecin.' },
    { q: 'Mes puces peuvent-elles transmettre quelque chose à mes enfants ?', a: 'Le risque le plus connu est un ver plat, **Dipylidium caninum**, que l’on contracte en avalant une puce infectée. C’est surtout une affaire de chiens et de chats, rarement d’enfants. Se laver les mains, écourter les ongles et consulter en cas de doute sont des précautions raisonnables. Le traitement du logement réduit l’exposition.' },
    { q: 'Mon bailleur envoie une entreprise pour les cafards : cela traitera-t-il aussi les puces ?', a: 'Non, ne le présumez pas. Les cafards se traitent autour de la cuisine et des points d’eau ; les puces, sur les sols, les couchages et les tissus. Les produits, les emplacements et la préparation diffèrent. Demandez au gestionnaire ce qui est prévu, et signalez vos puces par un message distinct.' },
    { q: 'Allez-vous au-delà du périphérique, vers Gentilly ou Ivry ?', a: 'Oui. Au sud, l’arrondissement touche [Gentilly](/puces/gentilly), [Le Kremlin-Bicêtre](/puces/le-kremlin-bicetre) et [Ivry-sur-Seine](/puces/ivry-sur-seine), qui ont chacune leur page. Côté Paris, voyez le [5e](/puces/paris-5), le [14e](/puces/paris-14) ou, sur l’autre rive, le [12e](/puces/paris-12). Le sommaire est la page [puces à Paris](/puces/paris).' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE, WIKI_P13, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, UC_IPM_PUCES, KENTUCKY_602, NPIC_PUCES, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Puces à Paris 13e (75013) : sept phrases vraies à garder en tête',
      points: [
        '**Vrai** : l’étage, l’âge et le statut de l’immeuble ne suffisent jamais à expliquer une infestation.',
        '**Vrai** : un logement très propre peut avoir des puces.',
        '**Vrai** : une puce apportée par un chien est en général une puce du chat.',
        '**Vrai** : l’animal relève du vétérinaire, le logement de l’entreprise, et les deux vont ensemble.',
        '**Vrai** : la chaleur du chauffage permet aux puces de se développer en plein hiver.',
        '**Vrai** : le traitement d’un appartement est accessible dès 120 € TTC, devis gratuit ([grille d’explication](/tarifs/puces)).',
        '**Vrai** : on peut nous joindre en urgence tous les jours au 07 68 07 72 19.',
      ],
    },
    barometre: 'Démêler le vrai du faux suppose de citer ses sources : elles sont toutes en bas de page. Les données de l’Insee portent sur les logements du 13e, celles des universités sur l’insecte, et aucune ne croise les deux. Pour une vue d’ensemble, ouvrez [le guide complet des puces](/blog/puces-tout-savoir).',
    interventionNote: 'Chercher une preuve avant de traiter vous évite des dépenses inutiles. Si vous n’avez ni chien ni chat, lisez [d’où viennent les puces sans animal](/blog/puces-maison-sans-animal). Notre service est présenté en entier sur la page [désinsectisation des puces](/services/puces).',
    methodes: {
      titre: 'Élimination des puces à Paris 13e : ce que chaque technique fait vraiment',
      intro: 'Les promesses miracles circulent autant que les rumeurs. Voici, pour chaque moyen, son utilité et sa limite, énoncées sans détour.',
      items: [
        { t: 'Insecticide professionnel : utile sur les bords', x: 'Il touche les adultes qui traversent les surfaces traitées. Sa limite : il pénètre mal un cocon fermé, d’où l’importance des jours suivants.' },
        { t: 'Régulateur de croissance : utile sur l’avenir', x: 'Il empêche les œufs et les larves d’arriver au bout de leur métamorphose. Sa limite : il ne tue pas l’adulte qui vous pique ce soir. On l’associe donc à l’insecticide.' },
        { t: 'Vapeur sèche : utile sur le tissu', x: 'Canapé, matelas, coussin épais y passent sans être trempés. Sa limite : elle agit là où la buse passe, ce qui demande un geste lent et complet.' },
        { t: 'Aspirateur : utile chaque jour', x: 'Il emporte environ neuf œufs sur dix dans une moquette, mais laisse une grande part des larves. Sa limite est donc connue ; son absence, elle, se paie.' },
        { t: 'Lavage : utile sur le couchage', x: 'Une housse passée à 60 °C ressort assainie. Sa limite : reposée sur un sol infesté, elle ne le reste pas. Lavez, puis rangez en sac jusqu’à notre visite.' },
      ],
    },
    pourquoi: {
      titre: 'Une société de désinsectisation qui préfère les constats aux certitudes',
      items: [
        { t: 'Un avis avant une facture', x: 'Vos photos sont regardées par des personnes qui connaissent les insectes. Si ce n’est pas une puce, vous le savez tout de suite.' },
        { t: 'Aucun coupable désigné', x: 'Notre rôle consiste à trouver une origine, pas à juger un voisin, un locataire ou un quartier.' },
        { t: 'L’expérience des immeubles collectifs', x: 'Tour, barre, petit collectif : nous savons parler au gardien, au syndic et au bailleur, chacun dans son rôle.' },
        { t: 'Une formation attestée', x: 'Nos techniciens détiennent le Certibiocide, exigé pour l’emploi des produits professionnels.' },
        { t: 'Un passage discret', x: 'Une voiture banalisée peut être demandée. Voilà de quoi priver les rumeurs de leur meilleur carburant.' },
        { t: 'Un engagement daté', x: 'Garantie d’un an et attestation : deux documents simples, qui tiennent mieux qu’une promesse faite sur le palier.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Paris 13e : les bons gestes et les fausses bonnes idées',
      faire: [
        '**Capturer** un spécimen avec du ruban adhésif transparent et le coller sur une feuille datée.',
        '**Dégager** le pourtour des pièces, là où les larves et les cocons se tiennent.',
        '**Passer** l’aspirateur sous les lits et le canapé, puis descendre le sac dans un conteneur fermé.',
        '**Mettre** à laver tout ce qui touche le museau ou les pattes de l’animal.',
        '**Écrire** au gardien ou au syndic si une cave, un hall ou un local semble concerné.',
      ],
      eviter: [
        '**Vider** trois produits différents au même endroit : ce cocktail n’aide personne.',
        '**Coller** une affiche accusatrice dans l’ascenseur.',
        '**Baigner** l’animal en croyant traiter l’appartement, ou lui donner un remède sans avis vétérinaire.',
        '**Déplacer** matelas et tapis sur le balcon, chez un proche ou dans le couloir.',
        '**Attendre** l’hiver, les vacances ou le départ du chat pour agir.',
      ],
      note: 'Une bête capturée vaut mieux qu’un long débat. Pour lui donner un nom, essayez [l’identification en ligne](/identifier-nuisible), ou transmettez-nous directement la photo.',
    },
    tarifsIntro: 'On entend de tout sur les prix aussi. Le nôtre se construit à partir d’éléments visibles : surface à traiter, quantité de textiles, nombre de couchages, présence d’annexes, facilité d’accès. Envoyez des photos de chaque pièce concernée, et le devis vous parvient gratuitement, sans que vous ayez à justifier votre adresse ou votre type de logement.',
    garantie: {
      titre: 'Puces à Paris 13e : une garantie d’un an, et ce qu’elle ne veut pas dire',
      paras: [
        'Elle ne veut pas dire qu’aucune puce n’apparaîtra le lendemain. Les cocons déjà formés obéissent à leur propre horloge, et des adultes isolés peuvent se montrer encore. Elle ne dispense pas non plus d’aspirer, ni de faire suivre son animal. Un traitement réussi est une affaire partagée entre le produit, vos gestes et la patience.',
        'Elle signifie ceci : pendant **un an**, si l’infestation reprend, vous avez un interlocuteur. Décrivez-nous les faits, avec des dates et des photos. Nous vérifions s’il s’agit d’une suite du premier épisode ou d’une nouvelle arrivée, puis nous traitons à nouveau les zones actives si l’examen le confirme.',
      ],
    },
    pros: {
      titre: 'Bailleurs, foyers, hôtels et commerces du 13e : répondre à un signalement de puces par des faits',
      intro: 'Parc social important, hôtels, foyers, bureaux et restaurants : l’arrondissement est vaste, et un signalement y remonte par des voies très diverses. Nos interventions professionnelles sont établies sur devis.',
      items: [
        { t: 'Bailleurs et syndics', x: 'Demandez à chaque plaignant la date, la pièce et une photo. Avec ces trois éléments, nous distinguons un foyer isolé d’un problème de cage d’escalier et proposons un périmètre raisonnable.' },
        { t: 'Foyers et Ehpad', x: 'Un animal de compagnie ou un visiteur peut être à l’origine d’un cas. L’intervention se prépare avec l’encadrement, en tenant compte des personnes fragiles et des chambres à libérer.' },
        { t: 'Hôtels', x: 'Le 13e en compte 51. Une chambre mise en attente, un matelas examiné, un sol traité si nécessaire : le client suivant n’a pas à connaître l’histoire.' },
        { t: 'Restaurants, commerces et bureaux', x: 'La cuisine intéresse les cafards, rarement les puces. Celles-ci se cherchent plutôt dans une réserve à textiles, un canapé d’accueil ou un sous-sol où un chat a ses habitudes.' },
      ],
    },
    prevention: {
      titre: 'Prévenir le retour des puces dans le 13e : cinq gestes adaptés à votre immeuble',
      items: [
        { t: 'En tour : surveiller ce qui monte', x: 'Un meuble trouvé, un animal gardé, un tapis prêté : contrôlez-les avant l’ascenseur, pas après.' },
        { t: 'En résidence : fermer ce qui reste ouvert', x: 'Cave, local à vélos, sous-escalier : une porte qui ferme et un sol dégagé enlèvent aux animaux errants l’idée d’y dormir.' },
        { t: 'En maison : éclairer le coin sombre', x: 'Taillez au-dessus de la remise, retirez la vieille bâche, déplacez le tas de planches. L’air et la lumière déplaisent aux jeunes puces.' },
        { t: 'Dans le neuf : aspirer sous les meubles', x: 'Un sol lisse pardonne tout, sauf l’oubli. Le dessous du canapé mérite sa visite hebdomadaire.' },
        { t: 'Partout : suivre l’animal', x: 'Un chien ou un chat protégé selon l’avis du vétérinaire, avec un couchage lavable, reste la meilleure prévention quel que soit l’étage.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Paris 13e (75013) : quand la rumeur a pris de l’avance',
      paras: [
        'Le hall en parle, la famille se gratte, le bailleur demande un document. Appelez le **07 68 07 72 19**, n’importe quel jour, soir compris, ou envoyez une photo sur WhatsApp. La première aide que nous pouvons apporter tient en une réponse : oui, ce sont des puces, ou non, cherchons ailleurs.',
        'Ensuite viennent la date, la préparation et le **traitement**. Gardez l’animal dans une zone facile à nettoyer, prenez rendez-vous avec son vétérinaire et continuez d’aspirer. Un **exterminateur** sérieux vous demandera ces efforts, parce qu’ils changent le résultat. Et si une piqûre s’infecte ou qu’un enfant réagit fortement, voyez d’abord un médecin.',
      ],
    },
    mairieNote: 'Installée place d’Italie, la mairie du 13e ne désinsectise pas les logements privés. Pour un hall, une cave ou un parking, le bon destinataire est le syndic ou le bailleur. Les rats aperçus sur la voie publique se déclarent dans l’application DansMaRue, tandis que les puces d’un appartement se règlent entre l’occupant, le propriétaire et l’entreprise.',
  },
}

export default fiche
