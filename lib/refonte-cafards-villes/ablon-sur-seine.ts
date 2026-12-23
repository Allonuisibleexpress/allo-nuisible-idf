// Cafards à Ablon-sur-Seine (94480), page écrite le 18/12/2026, relue et corrigée le 23/12/2026 (chiffres Insee RP 2023 ajoutés).
// Faits sur la ville : geo.api.gouv.fr (94001), extraits Wikipédia du dossier maquettes/outils/derat-blocs/dossiers/ablon-sur-seine.txt
// (rive gauche de la Seine, écluse, gare du RER C, châtel), Insee RP 2023 (logements, ménages) et descriptions des photos Wikimedia de la ville.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, KENTUCKY_614, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'

const GEO = geo('94001', 'Ablon-sur-Seine')
const WIKI_ABLON = wiki('Ablon-sur-Seine', 'géographie, écluse, gare du RER C, châtel')
const INSEE = { label: 'Insee, dossier complet, Ablon-sur-Seine (94001) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94001' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Maisons anciennes du quai Magne, rues de pavillons en retrait du fleuve, appartements proches de la gare du RER C : à Ablon-sur-Seine, on rencontre aussi bien le gros cafard sombre des sous-sols que la petite blatte brune des cuisines. Nous reconnaissons d’abord l’espèce, puis nous traitons là où elle se reproduit.',
  societe: {
    titre: 'Société de désinsectisation à Ablon-sur-Seine (94480) : une petite ville serrée contre la Seine',
    paras: [
      'Ablon-sur-Seine tient sur **1,14 km²** pour **5 988 habitants** (Insee), soit environ **5 245 habitants au km²** : une commune minuscule par la surface, mais habitée de près, posée sur la **rive gauche de la Seine**. Son image est celle d’une commune de pavillons, mais l’Insee y compte **1 767 appartements** en 2023 (**66,6 %** des logements) pour **851 maisons** (**32,1 %**). Pour une affaire de cafards, ce double visage compte : on ne cherche pas au même endroit dans une maison avec sous-sol et dans un appartement.',
      'Côté maisons, on pense d’abord à la **blatte orientale**, un insecte massif, sombre et brillant : elle remonte des **regards**, des **canalisations** et des pièces enterrées. Dans les cuisines des appartements, on a plutôt affaire à la **blatte germanique**, plus menue et brun clair, cachée derrière les appareils ménagers. Notre **société de désinsectisation** vous demande donc toujours une photo avant de venir : selon la réponse, le traitement ne vise ni les mêmes pièces ni les mêmes recoins.',
      'Nos techniciens viennent de **Saint-Maurice**, dans le même département, et interviennent à Ablon du lundi au dimanche, en soirée comprise, sans changer de tarif. Dans la commune, nos autres pages concernent : [dératisation à Ablon-sur-Seine](/deratisation/ablon-sur-seine), [souris à Ablon-sur-Seine](/souris/ablon-sur-seine), [punaises de lit à Ablon-sur-Seine](/punaises-de-lit/ablon-sur-seine), [fourmis à Ablon-sur-Seine](/fourmis/ablon-sur-seine).',
    ],
  },
  chiffres: [
    { valeur: '66,6 %', texte: 'des logements d’Ablon-sur-Seine sont des appartements en 2023, et 32,1 % des maisons (Insee). Deux types d’habitat, et deux façons de chercher : la cuisine et ses tuyaux d’un côté, la maison entière de l’autre.', source: INSEE },
    { valeur: '43,6 %', texte: 'des résidences principales d’Ablon ont été achevées entre 1946 et 1970 (1 007 sur 2 310, Insee 2023). L’âge du bâti ne dit rien du nombre de cafards ; il indique que des tuyaux ont pu être repris plusieurs fois, et qu’il faut regarder autour.', source: INSEE },
    { valeur: '18 à 29 mm', texte: 'c’est la taille de la blatte orientale, le gros cafard sombre des caves et des canalisations, que l’on rencontre davantage dans une maison avec sous-sol qu’en étage.', source: WIKI_ORIENTALE },
    { valeur: '15 °C', texte: 'c’est le seuil sous lequel la blatte germanique cesse de devenir adulte, d’après l’université Rutgers. Une chaufferie de pavillon qui reste tiède en hiver peut donc lui servir d’abri.', source: RUTGERS_1322 },
  ],
  quartiers: {
    titre: 'Cafards à Ablon-sur-Seine : du quai Magne à la gare, secteur par secteur',
    intro: 'Ablon est petite, mais ses rues ne se ressemblent pas : maisons anciennes alignées sur les **quais**, abords de l’**écluse**, rues de **pavillons**, appartements autour de la **gare du RER C**, et la **route de Longjumeau** d’où l’on voit les voies de la Grande Ceinture. Voici, pour chacun de ces secteurs, ce que nous contrôlons en premier.',
    zones: [
      {
        nom: 'Le quai Magne et le vieux village au bord de l’eau',
        texte: 'D’après Wikipédia, le hameau d’origine ne comptait qu’une trentaine de foyers alignés sur la rive gauche, autour du **châtel** dont subsiste la tour face à la Seine, à l’angle d’une grande bâtisse du **quai Magne**. Dans une maison ancienne, une cave fraîche, des évacuations d’un autre âge et un siphon de sol peu utilisé suffisent à attirer la **blatte orientale**. Notre ordre : regards ouverts, siphons vérifiés, jours autour des tuyaux repérés, puis traitement du niveau inférieur avant de monter.',
        photo: photoVille('ablon-sur-seine', 'quai-magne.jpg', 'Le quai Magne et ses maisons anciennes à Ablon-sur-Seine', 'Le **quai Magne** : dans une maison ancienne près du fleuve, le gros cafard sombre se cherche au plus bas, côté canalisations.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Quai_Magne_-_Ablon-sur-Seine_(FR94)_-_2022-06-05_-_1.jpg'),
      },
      {
        nom: 'L’écluse, la passerelle et les berges',
        texte: 'À hauteur de la **Saussaie des Gobelins**, l’écluse d’Ablon aligne deux sas latéraux, un barrage central surmonté d’une passerelle et une station de mesure du débit (Wikipédia). Sur les berges, du **quai Pasteur** au **quai de la Baronnie**, les maisons regardent l’eau derrière leurs murs de jardin. Quand un gros cafard noir sort d’une buanderie ou des toilettes du rez-de-chaussée, nous remontons son chemin probable : siphon sec, regard mal fermé, jour autour d’une évacuation.',
        photo: photoVille('ablon-sur-seine', 'ecluse.jpg', 'L’écluse d’Ablon sur la Seine', 'L’**écluse d’Ablon** : près des berges, les pièces du rez-de-chaussée et leurs siphons sont les premiers points à vérifier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89cluses_Ablon_-_Ablon-sur-Seine_(FR94)_-_2022-06-05_-_1.jpg'),
      },
      {
        nom: 'La gare du RER C et les appartements',
        texte: 'La commune est desservie par la **gare d’Ablon**, sur la ligne C du RER. Deux logements ablonais sur trois sont des appartements (66,6 % en 2023, Insee). En étage, c’est la **blatte germanique** que nous cherchons, installée au chaud sous l’évier, dans le moteur du réfrigérateur ou contre le lave-vaisselle. Quand votre logement partage des canalisations avec d’autres, nous traitons chez vous et nous notons les passages que le syndic ou le propriétaire devra faire vérifier.',
        photo: photoVille('ablon-sur-seine', 'gare-rer-c.jpg', 'La gare d’Ablon sur la ligne C du RER', 'La **gare d’Ablon**, sur le RER C : en appartement, la petite blatte brun clair se loge surtout dans la cuisine.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Ablon_-_Ablon-sur-Seine_(FR94)_-_2022-06-05_-_4.jpg'),
      },
      {
        nom: 'Les rues de pavillons, de la rue Simon à la rue du Bac',
        texte: 'Maisons à pignons de pierre et de brique **rue Simon**, façades à persiennes **rue du Bac**, jardins fermés de haies : l’Insee compte **851 maisons** à Ablon. Une colonie peut y commencer dans un **sous-sol**, un **vide sanitaire**, une chaufferie tiède ou un garage où s’entassent cartons et packs de boissons. Le technicien visite la maison étage par étage, du bas vers le haut, puis nous concentrons le traitement sur les pièces d’eau et le niveau enterré.',
        photo: photoVille('ablon-sur-seine', 'maison-rue-simon.jpg', 'Maison à pignons de pierre et de brique, toits de tuiles et haie, rue Simon à Ablon-sur-Seine', 'Une maison de la **rue Simon** : en pavillon, le sous-sol et la chaufferie sont les premières pièces que nous inspectons.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_25-27_Rue_Simon_-_Ablon-sur-Seine_(FR94)_-_2022-06-05_-_1.jpg'),
      },
      {
        nom: 'La route de Longjumeau et la Grande Ceinture',
        texte: 'Depuis la **route de Longjumeau**, on aperçoit les voies de la **Grande Ceinture** en courbe entre talus herbeux et arbres. Loin des quais, une maison garde les mêmes points faibles qu’ailleurs : siphon de buanderie oublié, regard extérieur au couvercle mal ajusté, fente au pied d’un mur où passe un tuyau. Un traitement qui tient dans la durée passe autant par ces bouchages que par le produit posé.',
        photo: photoVille('ablon-sur-seine', 'voie-grande-ceinture.jpg', 'Voies ferrées en courbe entre talus herbeux et arbres, vues depuis la route de Longjumeau à Ablon-sur-Seine', 'La **Grande Ceinture** vue de la route de Longjumeau : loin du fleuve aussi, les blattes entrent surtout par des canalisations mal protégées.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ligne_Ferroviaire_Grande_Ceinture_vue_depuis_Route_Longjumeau_-_Ablon-sur-Seine_(FR94)_-_2022-06-05_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quel cafard avez-vous à Ablon-sur-Seine ? Les 4 photos pour trancher',
    intro: 'Le sous-sol d’une maison du bord de Seine et la cuisine d’un appartement près de la gare n’abritent pas forcément la même blatte. Regardez ces quatre images, puis votre insecte : c’est son nom qui décide du traitement. Un doute ? Votre photo nous suffit.',
    items: [
      {
        nom: 'La blatte germanique, la petite brune des cuisines',
        texte: 'Brun clair, **13 à 16 mm** une fois adulte, marquée de **deux bandes sombres** sur le bouclier qui suit la tête. Jamais dehors : il lui faut une pièce chaude et humide, comme une cuisine, une salle de bains ou le dessous d’un appareil ménager. À Ablon, elle peut se loger dans un appartement comme dans la chaufferie d’un pavillon. Le **gel appât** est notre premier outil contre elle.',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** : brun clair, deux bandes sombres, l’espèce des cuisines d’appartement à Ablon.' },
      },
      {
        nom: 'La blatte orientale, le gros cafard noir des sous-sols',
        texte: 'Plus grande (**18 à 29 mm**), presque noire et brillante, elle avance sans hâte et ne s’envole jamais. Son domaine : **caves**, **égouts**, **canalisations**. Elle débouche dans la maison par un siphon desséché ou par l’espace laissé autour d’une évacuation. Dans une maison des quais ou d’une rue de pavillons, un gros insecte noir croisé la nuit en bas de l’escalier fait penser à elle ([le cafard noir dans la maison](/blog/cafard-noir-maison)).',
        photo: { ...PH_ORIENTALE, legende: 'Plusieurs **blattes orientales** de tailles différentes : une espèce de sous-sols et de canalisations.' },
      },
      {
        nom: 'L’oothèque, l’étui qui protège les œufs',
        texte: 'C’est une petite capsule brune. Chez la blatte germanique, elle fait **environ 6 mm**, abrite **une trentaine d’œufs** et reste accrochée à la femelle jusqu’à peu avant l’éclosion. La blatte orientale, elle, abandonne la sienne (**12 à 18 œufs**) à proximité de quoi manger. Une capsule trouvée derrière un meuble ou au sous-sol signifie que les cafards pondent chez vous ([reconnaître une oothèque](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'Une **oothèque** encore portée par sa mère, une blatte germanique : signe que la ponte a lieu dans le logement.' },
      },
      {
        nom: 'Les jeunes, que l’on prend pour autre chose',
        texte: 'Au sortir de l’œuf, une jeune blatte germanique mesure **environ 3 mm**, elle est **sombre** et **sans ailes**. On la prend facilement pour une fourmi, une punaise ou un petit coléoptère. Plusieurs tailles visibles en même temps signalent plusieurs générations : la colonie a déjà pris ses quartiers ([les insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards)).',
        photo: { ...PH_JEUNES, legende: 'Des **nymphes de blatte germanique** : couleur foncée, pas d’ailes, quelques millimètres à peine.' },
      },
    ],
  },
  local: {
    titre: 'Ablon-sur-Seine au quotidien : chaufferies, fleuve, logements vides et péniches',
    paras: [
      'Dans une maison d’Ablon, une des pièces les plus chaudes l’hiver peut être la **chaufferie** ou la buanderie, là où tournent la chaudière, le chauffe-eau ou le lave-linge. Or la blatte germanique ne termine plus son développement sous **15 °C** (université Rutgers) : une pièce technique tiède et humide lui convient très bien, un garage froid bien moins. C’est pourquoi nous inspectons ces pièces même quand les cafards ont été vus dans la cuisine ([cycle de vie du cafard](/blog/cycle-de-vie-cafard)).',
      'Vivre près de la **Seine** ne veut pas dire que les blattes viennent du fleuve : ce sont les **réseaux d’eaux usées** et les pièces enterrées qui leur servent d’abri. La blatte orientale aime ces milieux frais et humides, et elle remonte par un siphon sec ou par un jour autour d’une canalisation. Quand une petite salle d’eau en bas de la maison ne sert presque jamais, faire couler l’eau chaque semaine coupe déjà une voie d’accès ([cafards et canalisations](/blog/cafards-salle-de-bain-canalisations)).',
      'L’Insee recense **180 logements vacants** à Ablon en 2023, sur **2 652**. Un logement fermé pendant des mois, aux siphons à sec, peut réserver une mauvaise surprise à celui qui y entre. En arrivant, remplissez les siphons, regardez derrière les appareils laissés sur place et allumez la cuisine le soir pour voir si quelque chose détale. Si des blattes étaient là avant vous, écrivez tout de suite au propriétaire.',
      'Autre trait local, le fleuve : nous traitons aussi les **péniches habitées**. À bord, une cuisine étroite, un moteur de réfrigérateur et des cloisons rapprochées laissent peu de place, et le gel posé en points minuscules y trouve tout son intérêt. À terre comme sur l’eau, prudence avec le **frigo d’occasion** ou les **cartons** d’un déménagement : un coup de lampe sur l’arrière de l’appareil avant de le brancher évite d’importer une colonie.',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Ablon-sur-Seine (94480) : de la photo au contrôle, en 4 étapes',
    etapes: [
      { t: 'Identifier sur photo', x: 'Un cafard, des déjections en petits grains noirs ou une capsule brune suffisent : sur WhatsApp, nous reconnaissons la blatte germanique ou orientale et nous chiffrons l’intervention. Pour un appartement d’une ou deux pièces, le tarif part de **120 € TTC** ; une maison fait l’objet d’un devis ([tarifs cafards](/tarifs/cafards)).' },
      { t: 'Inspecter du sous-sol à la cuisine', x: 'Chez un particulier en pavillon, l’inspection part du niveau le plus bas : cave, vide sanitaire s’il est accessible, chaufferie, regards. Viennent ensuite la cuisine et la salle de bains, lampe en main, derrière les appareils, sous les éviers, dans les charnières et les plinthes. En immeuble, le technicien longe les tuyaux communs jusqu’aux passages vers les voisins.' },
      { t: 'Traiter les refuges', x: 'D’abord un gel appât professionnel, placé par petites touches là où passent les blattes. Face à un foyer étendu, le technicien **Certibiocide** ajoute un **insecticide professionnel** projeté dans les fissures et le long des plinthes, en évitant toute zone de préparation des repas. La **vapeur sèche** complète le traitement là où vous préférez éviter tout produit.' },
      { t: 'Contrôler et garantir', x: 'L’oothèque protège les œufs pendant le premier passage : une nouvelle vague de jeunes est donc attendue. La visite de contrôle a lieu dans les conditions écrites au devis ; la **garantie 1 an** porte sur les pièces traitées, et une attestation vous est laissée pour votre bailleur, votre syndic ou l’inspecteur d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Ablon-sur-Seine (94480) : cinq situations types',
    cas: [
      { t: 'Un gros cafard noir au sous-sol d’une maison', x: 'Imaginons un insecte vu un soir près de la chaudière ou du siphon de la buanderie, puis un deuxième, puis d’autres. S’il est sombre, luisant et lent, tout fait penser à une **blatte orientale** remontée du réseau. Nous intervenons au sous-sol puis dans les pièces humides, nous listons les évacuations à sec et les trous à reboucher, et nous vous expliquons comment fermer la route.' },
      { t: 'Des blattes brunes dans la cuisine d’un appartement', x: 'Exemple type : petites, rapides, elles fuient la lumière quand on allume. Le foyer se trouve en général dans le **moteur du réfrigérateur**, sous l’évier ou derrière le four. Appâts sur leurs pistes, dessous d’appareils nettoyés, puis contrôle selon le devis : avec le gel seul, vous restez chez vous.' },
      { t: 'Un cafard qui sort des toilettes du rez-de-chaussée', x: 'Dans une maison où les toilettes du bas servent peu, l’eau du siphon s’évapore et la canalisation reste ouverte. Le gros cafard sombre remonte par là. Nous traitons la pièce, nous vérifions les joints et nous vous conseillons un geste simple : tirer la chasse et faire couler l’eau chaque semaine ([cafards et canalisations](/blog/cafards-salle-de-bain-canalisations)).' },
      { t: 'Une maison achetée ou louée où les cafards étaient déjà là', x: 'Situation type : dès les premiers jours, des blattes dans un placard de cuisine ou au sous-sol. Locataire ? Faites des photos datées et adressez un courrier au bailleur, tenu de louer un bien sans nuisibles. Si vous avez acheté, nous traitons toute la maison d’un coup, sous-sol compris, plutôt que pièce par pièce.' },
      { t: 'Un commerce de bouche ou un restaurant', x: 'Réserve, plonge, dessous des fours, moteurs des vitrines réfrigérées : un local alimentaire réunit chaleur, eau et nourriture. Nos passages se calent sur la fermeture du commerce ; le règlement européen demande des procédures écrites, et nous fournissons plan, registre et attestations ([plan de lutte en restaurant](/blog/restaurant-plan-lutte-nuisibles)).' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Ablon-sur-Seine : propriétaire, locataire ou copropriété, qui règle la facture ?',
    paras: [
      'À Ablon, l’Insee compte **58,6 %** de propriétaires parmi les résidences principales en 2023, et **39,5 %** de locataires. Le propriétaire qui habite sa maison commande et règle le traitement. Pour un **locataire**, le texte de référence est l’article 6 de la loi du 6 juillet 1989, qui demande au bailleur un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Des blattes visibles dès la remise des clés sont donc, en principe, l’affaire du **propriétaire**.',
      'Après plusieurs mois d’occupation, si un seul logement est concerné et que l’entretien est en cause, la note peut revenir à l’occupant. Lorsque l’immeuble entier est touché, ou que les blattes vivent dans les **parties communes** (sous-sol, local des bacs, gaines), le **syndic** ou le bailleur doit faire traiter l’ensemble ; d’après service-public.fr, cette désinsectisation des espaces communs peut être refacturée aux locataires dans les **charges récupérables**.',
      'Dans tous les cas, prévenez par un écrit daté avant de commander quoi que ce soit, et gardez-en la trace : photos datées, message au propriétaire ou au syndic, copie de notre attestation. Nous y inscrivons l’espèce, chaque pièce traitée et les accès relevés (siphon, passage de tuyau, regard), ce qui permet de savoir si le problème vient de chez vous ou d’ailleurs ([location, copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie)). Si le désaccord persiste, l’**ADIL** renseigne sur vos droits, et un **conciliateur de justice** aide à trouver un accord, sans trancher à votre place.',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour se débarrasser des cafards à Ablon-sur-Seine ?', a: 'Un studio, un T1 ou un T2 se traite à partir de **120 € TTC**. Une maison avec sous-sol, un grand appartement ou un local commercial passent par un devis gratuit, établi sur photo ou au téléphone avant que nous nous déplacions ([nos prix cafards](/tarifs/cafards)).' },
    { q: 'Pouvez-vous venir en urgence à Ablon-sur-Seine, le soir ou le week-end ?', a: 'Oui. Nous travaillons tous les jours de la semaine, dimanche inclus, et le tarif ne change pas le soir. L’équipe part de Saint-Maurice. Pour une boutique ou un restaurant, le passage se fait en dehors des heures où vous recevez la clientèle.' },
    { q: 'J’habite près des quais : la Seine fait-elle venir les cafards ?', a: 'Le fleuve en lui-même, non : aucune blatte n’en sort. Ce sont les **canalisations**, les regards et les pièces enterrées qui les abritent. Une maison des quais avec une cave humide et un siphon peu utilisé peut convenir à la **blatte orientale**, mais un siphon toujours en eau et des passages de tuyaux bouchés lui ferment déjà deux accès.' },
    { q: 'Un gros cafard noir au sous-sol de ma maison : de quelle espèce s’agit-il ?', a: 'S’il mesure **18 à 29 mm**, qu’il est sombre, luisant et lent, il s’agit probablement d’une **blatte orientale**. Elle vit dans les caves et les canalisations et ne vole pas. Elle se traite au sous-sol et dans les pièces d’eau, en fermant ses passages, plutôt que dans les placards de la cuisine ([cafard noir dans la maison](/blog/cafard-noir-maison)).' },
    { q: 'Ma maison est ancienne, près du quai Magne : quelle est la voie d’entrée des blattes ?', a: 'On commence par le niveau inférieur : regard mal fermé, siphon de sol qui a séché, fente autour d’une évacuation, soupirail sans grille fine. S’il s’agit de petites blattes claires, la piste est plutôt un carton ou un appareil apporté. Nous contrôlons ces passages avant de traiter, puis nous vous indiquons lesquels boucher.' },
    { q: 'J’ai traité mon appartement près de la gare et les cafards reviennent : pourquoi ?', a: 'Parce qu’une colonie voisine peut recoloniser votre cuisine par les **colonnes d’eau** et les passages de tuyaux, ou parce que les oothèques ont éclos après votre traitement. Il faut traiter le foyer, attendre l’éclosion puis contrôler, et signaler au syndic les logements voisins touchés.' },
    { q: 'Les cafards peuvent-ils passer d’une maison mitoyenne à la mienne ?', a: 'Oui, quand les maisons partagent un mur, un vide sanitaire ou des canalisations. Les blattes suivent les tuyaux et les fentes. Si votre voisin a le même problème, mieux vaut traiter les deux maisons à la même période.' },
    { q: 'J’emménage dans un logement resté vide longtemps et je vois des cafards : que faire ?', a: 'Dans un logement inoccupé, l’eau des siphons peut s’évaporer, et les blattes orientales remonter par là. Remettez-en, photographiez les insectes avec la date et, si vous louez, informez le bailleur par courrier : il doit fournir un logement exempt de nuisibles. Le traitement vient ensuite, une fois l’espèce identifiée.' },
    { q: 'J’ai vu des cafards dans ma chaufferie : faut-il traiter toute la maison ?', a: 'Pas nécessairement. Une chaufferie ou une buanderie tiède attire les blattes, mais l’important est de savoir si elles circulent aussi vers la cuisine et la salle de bains. Le technicien fait le tour complet, puis traite les pièces où il trouve des traces : déjections, oothèques, mues.' },
    { q: 'J’ai un commerce alimentaire à Ablon-sur-Seine : que dois-je prévoir ?', a: 'Le règlement (CE) n° 852/2004 oblige chaque professionnel de l’alimentaire à organiser la lutte contre les nuisibles. Dans les faits, cela veut dire un plan écrit, des visites à intervalles réguliers, un registre et des attestations à montrer à l’inspecteur. Nous l’adaptons à la taille du local et à l’activité.' },
    { q: 'Je suis propriétaire de ma maison : dois-je traiter aussi le jardin ?', a: 'Non, les blattes qui posent problème vivent à l’intérieur ou dans les réseaux. En revanche, nous regardons les **regards extérieurs**, les entrées de canalisations et le pied des murs où passent des tuyaux : ce sont des portes d’entrée vers le sous-sol.' },
    { q: 'Dois-je quitter la maison le temps de l’intervention ?', a: 'Si seul le gel est utilisé, vous pouvez rester : il est déposé en points minuscules, là où personne ne met la main. Quand une pulvérisation est nécessaire, mieux vaut s’absenter quelques heures puis ouvrir grand les fenêtres en rentrant, en particulier si la maison abrite un nourrisson, une grossesse ou des animaux. La durée exacte dépend du produit, le technicien vous la précise.' },
    { q: 'Quand vais-je cesser de voir des cafards après le passage ?', a: 'L’université de Californie indique qu’un appât en gel met **7 jours ou plus** à réduire franchement les populations visibles. Le reste suit en général sur les semaines suivantes. Croiser encore quelques blattes au début n’a rien d’inquiétant : elles sortent justement pour se nourrir du gel.' },
    { q: 'Une bombe du supermarché peut-elle aider avant votre venue ?', a: 'Non, elle complique la suite. Aérosols et fumigènes repoussent les blattes au fond des cloisons ou chez le voisin, et un gel souillé par ces produits ne les attire plus. Prévenez-nous si vous en avez déjà vaporisé, nous ajusterons la méthode ([pourquoi éviter le fumigène](/blog/fumigene-anti-cafard)).' },
    { q: 'J’ai trouvé une petite capsule brune derrière un meuble : qu’est-ce que c’est ?', a: 'Sans doute une **oothèque**, l’étui des œufs de blatte : une trentaine d’œufs chez la germanique, 12 à 18 chez l’orientale. Glissez-la dans un sac que vous fermez avant de la jeter, et photographiez-la d’abord pour nous : sa présence montre que la ponte se fait sous votre toit.' },
    { q: 'Quels problèmes de santé les cafards posent-ils ?', a: 'Une blatte qui sort d’une évacuation puis traverse un plan de travail peut y déposer ce qu’elle a touché. S’y ajoutent des **allergènes** qui peuvent aggraver un asthme (Wikipédia). Dans une cuisine, mieux vaut ne pas laisser durer.' },
    { q: 'Un traitement sans insecticide est-il possible ?', a: 'Oui pour les zones que l’on peut atteindre : la **vapeur sèche** détruit blattes et capsules d’œufs dans les joints de faïence et derrière les appareils, sans aucun produit. Pour un foyer logé dans un sous-sol ou derrière un doublage, elle montre ses limites, et nous préférons l’annoncer avant de commencer.' },
    { q: 'Que couvre votre garantie à Ablon-sur-Seine ?', a: 'Elle dure **un an** et porte sur les pièces traitées : si les blattes y reviennent, nous repassons vérifier puis traiter à nouveau. En contrepartie, quelques consignes sont à tenir, comme garder les siphons en eau, ranger la nourriture et ne pas vaporiser d’insecticide sur le gel. L’attestation est remise en fin de visite.' },
    { q: 'Intervenez-vous dans les communes voisines d’Ablon-sur-Seine ?', a: 'Oui, à [Villeneuve-le-Roi](/cafards/villeneuve-le-roi), sa voisine dans le Val-de-Marne, à [Athis-Mons](/cafards/athis-mons) côté Essonne, et à [Vigneux-sur-Seine](/cafards/vigneux-sur-seine), sur l’autre rive. Nous couvrons aussi tout le [Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Quelle est la marche à suivre pour un devis à Ablon-sur-Seine ?', a: 'Une photo par WhatsApp, ou un appel au **07 68 07 72 19**. L’image d’un insecte, de ses crottes ou d’une capsule d’œufs nous permet de savoir à quelle blatte vous avez affaire et d’évaluer le chantier. Vous recevez un devis écrit, gratuit, qui ne vous engage à rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_ABLON,
    RUTGERS_1322,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    KENTUCKY_614,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Traitement des cafards à Ablon-sur-Seine (94480) : 7 points à retenir',
      points: [
        '**Combien ?** 120 € TTC minimum en appartement d’une ou deux pièces ; maison et local commercial sur devis gratuit ([tarifs](/tarifs/cafards)).',
        '**Deux espèces, deux traitements** : la blatte orientale dans les sous-sols et les canalisations des maisons, la blatte germanique dans les cuisines d’appartement.',
        '**Inspection de bas en haut** : cave, vide sanitaire, chaufferie et regards avant la cuisine et la salle de bains.',
        '**Gel appât** d’abord, **pulvérisation ciblée** si le foyer est important, **vapeur sèche** sans produit dans les recoins.',
        '**Siphons et passages de tuyaux** contrôlés et signalés : une porte d’entrée possible pour les gros cafards noirs.',
        '**Garantie 1 an** et attestation pour un propriétaire, un syndic ou un contrôle d’hygiène.',
        '**Une équipe joignable tous les jours**, y compris le soir et le dimanche, sans supplément, pour une urgence comme pour une visite programmée.',
      ],
    },
    barometre: 'Les chiffres cités ici (logements d’Ablon, tailles, œufs, température, efficacité du gel) viennent de l’Insee, de Wikipédia, d’universités et de textes officiels ; ceux de l’Insee décrivent les logements, pas les cafards. Notre page [cafards et blattes en Île-de-France](/services/cafards-blattes) et l’article sur le [cycle de vie du cafard](/blog/cycle-de-vie-cafard) détaillent la biologie de l’insecte.',
    interventionNote: 'Des photos de nos chantiers en cuisine figurent un peu plus loin. Un doute sur un gros insecte sombre ? Consultez [le cafard noir dans la maison](/blog/cafard-noir-maison) et [les insectes qui ressemblent aux cafards](/blog/insectes-qui-ressemblent-aux-cafards).',
    methodes: {
      titre: 'Gel, pulvérisation, vapeur ou bouchage : quel traitement des cafards à Ablon-sur-Seine ?',
      intro: 'Le sous-sol d’une maison du quai Magne, la cuisine d’un appartement près de la gare et la réserve d’un commerce n’appellent pas la même réponse. Le technicien choisit avec vous et vous explique pourquoi.',
      items: [
        { t: 'Le gel appât professionnel', x: 'Les blattes le mangent sur leur passage, regagnent leur cachette et y meurent, en transmettant le produit aux autres. D’après l’université de Californie, les appâts donnent de meilleurs résultats que les pulvérisations ([pourquoi le gel du commerce déçoit](/blog/gel-anti-cafard-ne-marche-pas)).' },
        { t: 'La pulvérisation ciblée', x: 'Réservée aux foyers importants, notamment dans un sous-sol, elle est appliquée par un technicien **Certibiocide** avec un insecticide professionnel à effet rémanent : fentes, plinthes, passages de tuyaux, jamais les plans de travail. Le gel prend ensuite le relais.' },
        { t: 'La vapeur sèche', x: 'Sa chaleur, avec très peu d’eau, tue insectes et capsules d’œufs dans les angles, les joints et l’arrière des appareils, sans le moindre produit : l’outil idéal à côté des denrées.' },
        { t: 'Le bouchage des passages', x: 'Contre la blatte orientale, c’est une étape clé : siphons remis en eau, regards refermés, jours autour des évacuations comblés. Nous vous montrons les points à traiter, ou nous les traitons pendant la visite.' },
        { t: 'Ce que nous déconseillons', x: 'Les aérosols et fumigènes vendus en magasin font fuir les adultes vers les cloisons et la maison d’à côté, et laissent les œufs intacts. Le problème change de pièce sans être réglé.' },
      ],
    },
    pourquoi: {
      titre: 'Pourquoi choisir notre société de désinsectisation à Ablon-sur-Seine : six raisons',
      items: [
        { t: 'Un prix connu avant la visite', x: 'Le montant est annoncé sur photo : 120 € TTC pour un petit appartement, devis gratuit pour une maison. Vous l’avez par écrit avant de décider.' },
        { t: 'Une vraie identification', x: 'Blatte orientale du sous-sol ou blatte germanique de la cuisine : l’espèce décide des pièces traitées et du produit choisi.' },
        { t: 'Un exterminateur qui inspecte', x: 'Cave, chaufferie, regards, siphons, moteurs d’appareils : nous cherchons le refuge avant de poser quoi que ce soit.' },
        { t: 'Des techniciens certifiés', x: 'Chaque technicien est titulaire du Certibiocide et n’emploie que des produits autorisés, posés là où enfants et animaux n’ont pas accès.' },
        { t: 'Un écrit qui sert', x: 'L’attestation nomme la blatte, liste les pièces et les accès repérés : de quoi répondre à un bailleur, à un syndic ou à un inspecteur.' },
        { t: 'Une base dans le département', x: 'Depuis Saint-Maurice, revenir à Ablon pour la visite de contrôle inscrite au devis ne pose aucune difficulté.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Ablon-sur-Seine : quoi faire, quoi éviter',
      faire: [
        'Verser un seau d’**eau dans chaque siphon** oublié : sous-sol, buanderie, toilettes du bas.',
        'Fermer les **aliments** (céréales, farine, croquettes) dans des boîtes hermétiques.',
        'Faire la **vaisselle** le soir et ne rien laisser traîner sur le plan de travail.',
        'Dégager l’accès au **sous-sol**, à la chaufferie et aux regards pour le technicien.',
        'Photographier un **cafard**, des déjections ou une oothèque pour le devis.',
      ],
      eviter: [
        'Tout **aérosol** ou **fumigène** : les blattes s’enfoncent dans les murs.',
        'Un grand lessivage des plinthes **juste avant** notre arrivée, qui efface les traces utiles.',
        'Laisser au sol la **capsule d’œufs** d’une femelle que l’on vient d’écraser.',
        'Descendre au sous-sol un **appareil infesté** pour s’en débarrasser plus tard.',
        'Compter sur **l’hiver** : une chaufferie peut rester tiède toute la saison.',
      ],
      note: 'Pour comprendre d’où viennent les gros cafards des pièces d’eau : [cafards, salle de bains et canalisations](/blog/cafards-salle-de-bain-canalisations).',
    },
    tarifsIntro: 'À Ablon-sur-Seine, un appartement et une maison avec sous-sol ne demandent pas le même temps : le montant tient compte de la surface, de la blatte en cause et des pièces atteintes, et nous l’annonçons par écrit avant de venir.',
    garantie: {
      titre: 'Cafards revenus à Ablon-sur-Seine ? Ce que prévoit notre garantie',
      paras: [
        'Un retour de blattes a toujours une explication, et nous la cherchons avant tout. Dans une maison d’Ablon, il peut s’agir d’un **siphon redevenu sec** ou d’un passage de tuyau resté ouvert ; en appartement, d’un logement voisin non traité ; partout, d’oothèques écloses après la visite ou d’une bombe pulvérisée sur le gel.',
        'La garantie court sur **douze mois** : nouvelle visite, constat et second traitement des pièces concernées si les cafards reviennent. Quand la source est chez un voisin ou dans un espace commun, notre compte rendu vous sert à demander au syndic ou au propriétaire une intervention groupée.',
      ],
    },
    pros: {
      titre: 'Commerces, copropriétés et bureaux d’Ablon-sur-Seine : un suivi anti-cafards',
      intro: 'Restaurateurs et commerçants de l’alimentaire sont tenus, par le règlement (CE) n° 852/2004, d’avoir des procédures contre les nuisibles ; nous les mettons en place et les tenons à jour.',
      items: [
        { t: 'Restaurants et cuisines', x: 'Plonge, fours, groupes froids : passages après le service, plan écrit, registre tenu à jour pour l’inspection.' },
        { t: 'Commerces de bouche', x: 'Réserve et arrivages contrôlés, appâts près des moteurs, rythme de visite fixé selon le volume de marchandises.' },
        { t: 'Copropriétés', x: 'Sous-sols, local des bacs et colonnes d’eau traités en même temps que les logements atteints, bilan logement par logement pour le syndic.' },
        { t: 'Bureaux et foyers', x: 'Coin repas, office, cuisine partagée : visites programmées aux heures creuses, avec un compte rendu pour le gestionnaire.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder les cafards hors de votre logement à Ablon-sur-Seine',
      items: [
        { t: 'Les siphons', x: 'Une fois par semaine, un peu d’eau dans les évacuations rarement utilisées du sous-sol, de la buanderie et des toilettes du bas : la garde d’eau du siphon arrête la blatte orientale.' },
        { t: 'Les passages', x: 'Comblez les jours autour des tuyaux et des évacuations avec un mastic adapté, et posez une grille fine sur les soupiraux.' },
        { t: 'Les regards', x: 'Vérifiez que les regards extérieurs et intérieurs ferment bien ; un couvercle fendu est une porte ouverte.' },
        { t: 'Les cartons', x: 'Évitez les piles de cartons au sous-sol ou au garage : le carton retient la chaleur et l’humidité, et les capsules d’œufs s’y accrochent.' },
        { t: 'La surveillance', x: 'Deux plaques engluées, l’une au pied de la chaudière, l’autre sous l’évier, trahissent vite le moindre retour.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Ablon-sur-Seine (94480) : un exterminateur disponible 7j/7',
      paras: [
        'Blattes visibles en pleine journée, inspection sanitaire annoncée pour le lendemain, bébé dans le logement : nous traitons ces **urgences** avant le reste, dimanche et soirée compris.',
        'Une photo par WhatsApp ou un appel au **07 68 07 72 19** suffit pour connaître le prix et l’heure de passage. Notre **exterminateur** vient de Saint-Maurice équipé pour toutes les méthodes (appâts, pulvérisateur, vapeur) et commence le traitement dès sa première visite.',
      ],
    },
    mairieNote: 'À Ablon-sur-Seine, des blattes dans les espaces communs d’un immeuble se signalent d’abord par écrit au **syndic** ou au bailleur. Sans réponse, et si la salubrité du bâtiment est en jeu, vous pouvez alerter la mairie. Dans une maison individuelle, c’est au propriétaire ou à l’occupant d’agir.',
  },
}

export default fiche
