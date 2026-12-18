// Puces à Ivry-sur-Seine : refonte des pages puces par ville (18/12/2026).
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/ivry-sur-seine.txt et infos.py ; faits sur les puces : lib/refonte-puces-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('94041', 'Ivry-sur-Seine')
const WIKI_I = wiki('Ivry-sur-Seine', 'limites, Seine et crues, carrières, logement en 2019, logements sociaux, Ivry Confluences, transports, ponts')

const fiche: RefontePun = {
  maj: '2026-12-18',
  accroche: 'Ville de locataires et d’appartements, Ivry-sur-Seine change vite : immeubles neufs d’Ivry Confluences, HBM de brique, centre en gradins, pavillons des sentiers. Logement repris derrière un occupant qui avait un chat, rongeurs délogés par un chantier, chien promené sur les talus du fort : nous cherchons l’origine des puces, puis nous traitons l’appartement pièce par pièce.',
  societe: {
    titre: 'Société de désinsectisation à Ivry-sur-Seine (94200) : les puces d’une ville qui déménage',
    paras: [
      'Ivry compte **65 064 habitants** sur **6,11 km²** (Insee), soit plus de 10 600 habitants au kilomètre carré, entre le boulevard périphérique au nord, la Seine à l’est et l’ancienne route nationale 7 à l’ouest. D’après Wikipédia, **87,9 %** des logements y étaient des appartements en 2019, et **30,6 %** seulement des habitants étaient propriétaires de leur logement, contre 45,1 % dans le Val-de-Marne.',
      'Ce mouvement compte pour les puces. Quand un occupant part avec son animal, il laisse derrière lui l’essentiel de l’infestation : dans un foyer touché, environ **95 %** des puces vivent dans le logement (œufs, larves, cocons), **5 %** seulement sur l’animal (Wikipédia, puce du chat). Notre **société de désinsectisation** traite ce réservoir caché dans les sols et les textiles, en lien avec le vétérinaire quand un animal vit sur place.',
      'Notre base de **Saint-Maurice** se trouve de l’autre côté de la Seine, à quelques ponts d’Ivry : nos techniciens **Certibiocide** interviennent 7 jours sur 7, le soir et le week-end compris. Quand les puces viennent de rongeurs installés au sous-sol, nous nous en chargeons aussi ([souris à Ivry-sur-Seine](/souris/ivry-sur-seine), [dératisation à Ivry-sur-Seine](/deratisation/ivry-sur-seine)). Et si les boutons évoquent plutôt des [punaises de lit à Ivry-sur-Seine](/punaises-de-lit/ivry-sur-seine), nous vous le dirons dès la photo.',
    ],
  },
  chiffres: [
    { valeur: '87,9 %', texte: 'des logements ivryens étaient des appartements en 2019, d’après Wikipédia : caves, coursives et parties communes relient les logements, et les chats vivent sur des sols chauffés.', source: WIKI_I },
    { valeur: '30,6 %', texte: 'des habitants seulement étaient propriétaires de leur logement en 2019 (Wikipédia) : les changements de locataires multiplient les logements repris derrière un occupant et son animal.', source: WIKI_I },
    { valeur: '90 %', texte: 'et plus des puces trouvées sur les chiens et les chats sont des puces du chat : sur un chien ivryen qui se gratte, c’est elle que l’on trouve neuf fois sur dix au moins.', source: WIKI_CATFLEA },
    { valeur: '1 000 à 2 000', texte: 'œufs pondus par une femelle de puce du chat au cours de sa vie, à raison d’environ 25 par jour : ils tombent du pelage et s’accumulent dans le logement.', source: WIKI_FELIS },
  ],
  quartiers: {
    titre: 'Puces à Ivry-sur-Seine : cinq visages de la ville, du fort aux quais',
    intro: 'Ivry se partage entre le **Centre-ville**, **Ivry-Port**, **Louis-Bertrand-Mirabeau-Sémard**, **Marat-Parmentier**, **Monmousseau-Vérollot** et le **Petit-Ivry**, du plateau jusqu’à la vallée de la Seine. D’un décor à l’autre, les sources de puces changent : voici les cinq que nous gardons en tête.',
    zones: [
      {
        nom: 'Autour de la mairie : terrasses plantées et coursives',
        texte: 'Le centre d’Ivry est marqué par une rénovation des années 1970 au style brutaliste, avec des immeubles anguleux, des terrasses plantées, des coursives, des parkings et des locaux techniques, autour de l’hôtel de ville et de la station **Mairie d’Ivry** de la ligne 7. Dans ces ensembles, un scénario revient : le nouveau locataire est piqué parce que le chat de l’occupant précédent a laissé des cocons dans les sols. Les parties communes, elles, se traitent avec le bailleur ou le syndic si des rongeurs y circulent.',
        photo: photoVille('ivry-sur-seine', 'centre-ville-renaudie.jpg', 'Hôtel de ville d’Ivry et immeubles à angles vifs du centre', 'L’**hôtel de ville** et les immeubles en gradins du centre : dans un logement repris, les puces de l’ancien occupant peuvent attendre dans le sol.', 'H4stings', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Mairie_d%27Ivry_et_centre_ville.jpg'),
      },
      {
        nom: 'Ivry-Port : la brique des HBM et les chantiers de la Confluence',
        texte: 'Entre les voies ferrées et la Seine, **Ivry-Port** est le plus peuplé des quartiers prioritaires de la ville. On y trouve les habitations à bon marché de l’**Insurrection**, en brique, et le grand projet **Ivry Confluences**, lancé en 2008 autour de la place Gambetta sur environ un cinquième du territoire communal. Démolitions et terrassements dérangent les colonies de rongeurs, qui se replient vers les caves et les locaux voisins, avec leurs puces. Un rez-de-chaussée piqué sans animal près d’un chantier nous fait regarder vers le sous-sol.',
        photo: photoVille('ivry-sur-seine', 'hbm-insurrection.jpg', 'Grille d’entrée entre deux immeubles de brique des HBM de l’Insurrection', 'Les **HBM de l’Insurrection**, à Ivry-Port : caves et cours de ces immeubles de brique sont à inspecter quand un chantier voisin déloge les rongeurs.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Habitations_Bon_March%C3%A9_Insurrection_-_Ivry-sur-Seine_(FR94)_-_2021-01-17_-_9.jpg'),
      },
      {
        nom: 'Le parc des Cormailles, pelouses et bosquets',
        texte: 'Parc départemental, les **Cormailles** offrent aux chiens ivryens un lieu de promenade entre arbres et espaces verts. Les surfaces dégagées et ensoleillées conviennent mal aux puces, car le soleil dessèche les plus jeunes ; sous les massifs et dans les coins humides, d’autres animaux peuvent en laisser (NPIC). Si l’antiparasitaire a pris du retard, les œufs finissent dans le panier et sur le canapé.',
        photo: photoVille('ivry-sur-seine', 'parc-des-cormailles.jpg', 'Vue du parc départemental des Cormailles, à Ivry', 'Le **parc des Cormailles** : au soleil, la pelouse est peu favorable aux puces ; à l’ombre des massifs, un chien peut en ramasser.', 'Pascal3012', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Parc_des_Cormailles1.JPG'),
      },
      {
        nom: 'Au sud, les talus du fort d’Ivry',
        texte: 'Au sud, la commune s’arrête en partie au glacis du **fort d’Ivry**, avec ses talus et ses pelouses, prolongés par la **promenade du Fort**. Sur le plateau, le sous-sol a été creusé de carrières de calcaire grossier, exploitées jusqu’au début du XXe siècle. Talus enherbés, caves profondes et vieux murs peuvent servir de refuges aux rongeurs et aux petits animaux qui transportent des puces.',
        photo: photoVille('ivry-sur-seine', 'fort-d-ivry.jpg', 'Talus herbeux et bâtiments du fort d’Ivry', 'Les **talus du fort d’Ivry** : pentes enherbées et recoins à l’ombre peuvent abriter des animaux porteurs de puces, à surveiller lors des promenades.', 'Formaloi', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Fort_d%27Ivry.jpg'),
      },
      {
        nom: 'Les Petits-Bois, les sentiers et l’Ivry des pavillons',
        texte: 'Les maisons ne forment que **6,4 %** des logements, mais Ivry garde des sentiers pavés entre murs et pavillons, comme celui des **Herbeuses** ou des **Œillets**, et des chemins verts comme la **promenade des Petits-Bois**, entre fourrés et vieux murs. Petites cours, jardinets, appentis : les chats du voisinage y passent et s’y couchent à l’ombre, en laissant des œufs. Pour une maison, notre visite inclut la cour, la cave et les abords, en plus des pièces où vit l’animal.',
        photo: photoVille('ivry-sur-seine', 'promenade-des-petits-bois.jpg', 'Chemin entre fourrés et murs anciens, promenade des Petits-Bois', 'La **promenade des Petits-Bois**, entre fourrés et vieux murs : ombre et humidité, exactement ce que recherchent les jeunes puces.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Promenade_Petits_Bois_-_Ivry-sur-Seine_(FR94)_-_2021-01-19_-_3.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Ivry-sur-Seine : quatre photos pour reconnaître l’insecte et ses traces',
    intro: 'Les puces se font remarquer par leurs effets avant de se montrer : chat qui se gratte, boutons aux chevilles. Ces quatre images vous aident à trancher. Envoyez-nous votre photo sur WhatsApp, nous confirmons gratuitement.',
    items: [
      {
        nom: 'L’adulte : un insecte brun de 1 à 3 mm',
        texte: 'Sans ailes, **aplatie latéralement**, brun foncé, la puce adulte se déplace dans le pelage et saute jusqu’à **18 cm** de haut pour **33 cm** de long. Sur les chiens comme sur les chats, plus de **90 %** des puces appartiennent à la même espèce, la **puce du chat**. Les adultes visibles ne forment que **5 %** de la population : le reste se trouve au sol, sous forme d’œufs (**50 %**), de larves (**35 %**) et de cocons (**10 %**).',
        photo: { ...PH_PUCE, legende: 'Une **puce du chat** adulte : l’espèce que portent les chats d’appartement ivryens comme les chiens promenés aux Cormailles.' },
      },
      {
        nom: 'La larve : au ras du sol',
        texte: 'Blanche, allongée, **sans pattes**, la larve ne monte pas sur l’animal. Elle vit dans la moquette, les rainures du parquet, le fond du panier, sous les meubles. L’aspirateur la retire mal : **15 à 27 %** des larves seulement, contre environ **90 %** des œufs dans une moquette. C’est elle que vise le régulateur de croissance déposé sur les sols, qui l’empêche d’atteindre l’âge adulte.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : dans un appartement d’Ivry, elle se cache dans la moquette ou sous le lit, loin des regards.' },
      },
      {
        nom: 'Le cocon : le stade de l’attente',
        texte: 'La larve se transforme dans un **cocon** collé le long des plinthes, dans les angles ou sous les meubles. Au frais, la puce formée peut y attendre **jusqu’à 12 mois** (université de Californie), et dans un logement vide, sa sortie peut être retardée jusqu’à l’arrivée d’occupants (université du Kentucky). C’est le stade qui piège les nouveaux locataires.',
        photo: { ...PH_COCONS, legende: 'Des **cocons de puces** contre une plinthe : dans un appartement ivryen entre deux locataires, ils attendent les nouveaux arrivants.' },
      },
      {
        nom: 'Les piqûres : des boutons groupés en bas des jambes',
        texte: 'Rouges, petits, regroupés, ils démangent et apparaissent surtout aux chevilles et aux mollets, la hauteur d’un saut de puce. Comparez avec les marques de punaises de lit et de moustiques dans notre article [piqûre de puce, de punaise ou de moustique](/blog/piqures-punaise-puce-ou-moustique-difference). Si une piqûre vous inquiète, consultez un médecin ou un pharmacien.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** en grappe sur la jambe : à Ivry, elles signalent un logement infesté plus qu’un animal seul.' },
      },
    ],
  },
  local: {
    titre: 'Ivry-sur-Seine au quotidien : emménagements, chantiers, parcs et appartements chauffés',
    paras: [
      'Première piste, la plus ivryenne : le logement repris. Dans une ville où moins d’un habitant sur trois est propriétaire et où les logements sociaux représentaient **30,6 %** des résidences principales en 2019 (Wikipédia), les états des lieux s’enchaînent. L’ancien occupant avait un chat, il part, le logement reste vide le temps des travaux ou de l’attribution, et les cocons patientent dans les sols. Les piqûres commencent quand le nouveau locataire pose ses cartons ([puces dans un logement vide](/blog/puces-retour-de-vacances-logement-vide)).',
      'Deuxième piste : les chantiers. Ivry Confluences transforme Ivry-Port depuis 2008, et chaque démolition ou terrassement déplace des colonies de rongeurs vers les immeubles voisins. Rats et souris peuvent apporter des puces (NPIC) : des piqûres dans un logement bas, sans animal, à proximité d’un chantier, orientent vers les caves et les locaux communs. Nous traitons l’appartement et signalons au bailleur ou au syndic ce qui relève d’une [dératisation à Ivry-sur-Seine](/deratisation/ivry-sur-seine).',
      'Troisième piste : la promenade. Parc des Cormailles, parc Monmousseau, talus du fort, promenade des Petits-Bois, Prairie des Géants : les chiens ivryens ne manquent pas d’espaces verts. Le risque se situe à l’ombre, dans les fourrés et l’herbe humide, plus que sur les pelouses au soleil. Un antiparasitaire renouvelé à temps protège l’animal ; s’il est en retard, les œufs s’accumulent à la maison, et il faut traiter le logement pour se débarrasser des puces ([les puces, tout savoir](/blog/puces-tout-savoir)).',
      'Dernière piste, le chauffage. Le cycle de la puce, de l’œuf à l’adulte, prend de **12 à 174 jours** selon la température et l’humidité. Dans un appartement chauffé, il continue tout l’hiver : une infestation de janvier se traite comme une infestation d’août. Et un logement laissé fermé pendant les vacances peut piquer dès le retour, les puces déjà formées étant restées au cocon pendant l’absence.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Ivry-sur-Seine (94200) : notre méthode en quatre étapes',
    etapes: [
      { t: 'Comprendre avant de chiffrer', x: 'Vivez-vous avec un chien ou un chat ? Venez-vous d’emménager, et l’ancien occupant avait-il un animal ? Un chantier a-t-il démarré près de chez vous ? Avez-vous rapporté un meuble d’occasion ? Un cliché de l’insecte ou des boutons nous permet de confirmer le diagnostic et d’annoncer le tarif : **dès 120 € TTC** pour un appartement, et un devis gratuit pour une maison ou un local ([prix d’un traitement anti-puces](/tarifs/puces)).' },
      { t: 'Inspecter le logement et ses abords', x: 'Le technicien part du couchage de l’animal, puis passe en revue canapé, tapis, chambres, rainures du parquet, plinthes et seuils. Dans un immeuble ancien d’Ivry-Port ou une maison d’un sentier, il examine la cave et la cour si vous y avez accès ; dans un logement repris, il cherche les zones où vivait l’animal de l’occupant précédent.' },
      { t: 'Traiter sols et textiles', x: 'Nous appliquons un **insecticide professionnel associé à un régulateur de croissance** sur les sols, les plinthes et les textiles d’ameublement, puis la **vapeur sèche** sur le canapé, les coussins et le panier. Nous ne touchons pas à l’animal : votre vétérinaire s’en occupe, et nous fixons notre passage en fonction de son rendez-vous.' },
      { t: 'Accompagner la suite', x: 'Des puces sortent encore des cocons pendant environ **deux semaines** : l’aspirateur doit passer quotidiennement, ou un jour sur deux au minimum, avec le sac jeté hors du logement ; la serpillière attendra. Si les piqûres continuent **au-delà de 4 semaines**, un nouveau traitement peut être nécessaire, et nous revenons **si besoin** dans le cadre de la **garantie 1 an**. Vous recevez un document écrit à transmettre au bailleur ou au syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Ivry-sur-Seine (94200) : cinq cas tirés de la vie ivryenne',
    cas: [
      { t: 'Le logement social attribué derrière un locataire et son chat', x: 'Nouvelle attribution, logement remis en état, et des piqûres aux chevilles dès la première semaine. Le locataire précédent vivait avec un chat ; les cocons étaient restés dans le revêtement de sol. Nous traitons le logement et remettons une attestation au locataire, qui la transmet à son bailleur : c’est à ce dernier de livrer un logement exempt de parasites.' },
      { t: 'L’immeuble neuf d’Ivry Confluences', x: 'Un appartement flambant neuf, et des puces quelques semaines après l’emménagement. Le neuf ne protège pas de ce que l’on apporte : un chat déjà porteur, un canapé ou un panier venus d’un ancien logement infesté. Le vétérinaire soigne l’animal ; nous traitons le nouvel appartement avant que les larves ne s’installent dans les sols.' },
      { t: 'Le rez-de-chaussée à côté d’un chantier', x: 'Aucun animal, mais des piqûres depuis que le terrain voisin a été démoli. Les rongeurs délogés se sont repliés dans les caves de l’immeuble, avec leurs puces. Nous traitons le logement et transmettons nos constats au gestionnaire pour une intervention contre les [souris à Ivry-sur-Seine](/souris/ivry-sur-seine) ou les rats dans les parties communes.' },
      { t: 'Le chien des talus du fort', x: 'Promenade quotidienne sur les talus et la promenade du Fort, antiparasitaire oublié depuis le printemps, et un chien qui se gratte de plus en plus. Les maîtres sont piqués à leur tour. Le vétérinaire traite le chien ; nous traitons l’entrée, le panier, le canapé et toutes les pièces où il se couche.' },
      { t: 'La maison d’un sentier, avec sa petite cour', x: 'Les chats du quartier traversent la cour et dorment sous l’appentis. Le chat de la maison y passe ses journées et ramène des puces à l’intérieur. Nous traitons la maison, cave comprise, et indiquons comment rendre la cour moins accueillante : dégager, laisser entrer la lumière, rentrer les vieux coussins.' },
    ],
  },
  quiPaie: {
    titre: 'Puces à Ivry-sur-Seine : bailleur social, propriétaire, syndic ou locataire, qui paie ?',
    paras: [
      'Le texte de référence est l’article 6 de la loi du 6 juillet 1989 : il impose un logement libre de **toute infestation d’espèces nuisibles et de parasites**, et les critères de décence rappelés par service-public.fr écartent tout animal nuisible. La règle vaut pour un bailleur social comme pour un propriétaire privé. Si les piqûres commencent dès l’entrée dans les lieux, la prise en charge revient en principe au **bailleur** : écrivez-lui sans attendre, photos et date d’emménagement à l’appui.',
      'Quand votre propre animal a apporté les puces en cours de bail, le traitement est généralement à votre charge. Si la source est commune (rongeurs dans les caves, chat installé dans une cour ou un local), le traitement des parties communes incombe au **bailleur** ou au **syndic**, qui peut ensuite en répercuter le coût au titre des **charges récupérables**.',
      'Wikipédia relève qu’à Ivry plus d’une vingtaine d’arrêtés d’insalubrité sont pris chaque année par les services municipaux : un logement infesté que le bailleur refuse de traiter peut relever de la décence, voire de la salubrité. Le document que nous remettons après le passage décrit les pièces traitées et la source présumée, de quoi appuyer votre demande ([qui paie en location ou en copropriété ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Combien coûte le traitement des puces dans un appartement à Ivry ?', a: 'Le traitement d’un appartement commence à **120 € TTC**, devis gratuit avant notre déplacement. Maison avec cour, logement très infesté, local professionnel : le prix est établi sur devis ([tarif des puces](/tarifs/puces)).' },
    { q: 'Venez-vous en urgence à Ivry, de l’autre côté de la Seine ?', a: 'Oui : depuis Saint-Maurice, nous traversons la Seine 7 jours sur 7, soirées et week-ends compris. Un nourrisson piqué, une personne âgée qui ne dort plus, un déménagement prévu le lendemain : signalez-le en appelant, nous en tenons compte pour l’horaire.' },
    { q: 'Je viens d’emménager dans un logement social à Ivry et je suis piqué : à qui m’adresser ?', a: 'À votre bailleur, par écrit, avec photos des piqûres et date d’entrée dans les lieux. Si l’occupant précédent avait un animal, des cocons restés dans les sols sont la cause probable, et le traitement relève en principe du bailleur, tenu de livrer un logement exempt de parasites.' },
    { q: 'Des puces dans un immeuble neuf d’Ivry Confluences, est-ce possible ?', a: 'Oui, si elles ont été apportées : un animal déjà porteur, un canapé, un tapis ou un panier venus d’un logement infesté. Le bâtiment neuf n’y est pour rien. Faites soigner l’animal par le vétérinaire et traitez l’appartement avant que les larves ne s’installent dans les sols.' },
    { q: 'Un chantier vient de démarrer près de chez nous et nous sommes piqués, sans animal : y a-t-il un lien ?', a: 'C’est une piste sérieuse : les démolitions et terrassements délogent les rongeurs, qui se replient vers les caves voisines avec leurs puces. Prévenez le bailleur ou le syndic, et envoyez-nous une photo ; une [dératisation à Ivry-sur-Seine](/deratisation/ivry-sur-seine) des parties communes peut être nécessaire.' },
    { q: 'Mon chien court tous les jours au parc des Cormailles : risque-t-il des puces ?', a: 'Le risque se situe surtout sous les massifs et dans les zones ombragées et humides, plus que sur les pelouses au soleil. Un antiparasitaire choisi avec le vétérinaire, et renouvelé à la date prévue, reste la meilleure parade. Lavez son couchage à 60 °C de temps en temps.' },
    { q: 'Les talus du fort d’Ivry et la promenade des Petits-Bois sont-ils des endroits à puces ?', a: 'Ce sont des milieux plus favorables que les pelouses dégagées : talus enherbés, fourrés, ombre et humidité, avec des animaux qui y passent. Raison de plus pour tenir l’antiparasitaire du chien à jour.' },
    { q: 'J’habite une maison le long d’un sentier, avec une petite cour : comment éviter les puces des chats du voisinage ?', a: 'Dégagez les recoins où ils se couchent (dessous d’appentis, tas de bois, vieux coussins), laissez entrer la lumière, qui dessèche les jeunes puces, et gardez votre propre animal protégé. Si des piqûres apparaissent, faites traiter la maison et la cave.' },
    { q: 'Mon chat va sur la terrasse plantée de notre immeuble du centre : peut-il y attraper des puces ?', a: 'Oui, si d’autres animaux, chats ou petits rongeurs, passent dans ces jardinières et y laissent des œufs. Le soleil dessèche les jeunes puces, mais l’ombre des plantes leur convient. Un antiparasitaire à jour protège le chat, et donc l’appartement.' },
    { q: 'Mon immeuble de brique à Ivry-Port a de vieilles caves : peuvent-elles expliquer nos puces ?', a: 'Elles peuvent abriter des souris ou des rats, qui portent des puces, surtout près des quais et des chantiers. Si vous êtes au rez-de-chaussée ou au premier étage sans animal, demandez au bailleur une inspection des caves ; nous traitons votre logement de notre côté.' },
    { q: 'Nous partons un mois en vacances avec le chat : faut-il prévoir quelque chose ?', a: 'Si le chat avait des puces avant le départ, les cocons restés dans l’appartement attendront votre retour, puisqu’une puce formée peut patienter au frais jusqu’à 12 mois. Aspirez tout le logement le jour du retour et appelez-nous si les piqûres commencent.' },
    { q: 'Faut-il jeter le canapé ou le matelas du chien ?', a: 'Non. Le canapé passe à la vapeur sèche pendant notre intervention, le couchage va en machine à 60 °C ou reçoit lui aussi la vapeur. Jeter un meuble n’élimine pas les larves et cocons restés dans le parquet.' },
    { q: 'Mon chat ne sort jamais de l’appartement : comment a-t-il pu attraper des puces ?', a: 'Par un ancien occupant, un meuble d’occasion, un autre animal en visite, ou des rongeurs dans l’immeuble. Notre article [des puces sans animal à la maison](/blog/puces-maison-sans-animal) passe ces pistes en revue. Le vétérinaire soigne le chat, nous traitons le logement.' },
    { q: 'Doit-on quitter l’appartement pendant le traitement ?', a: 'Oui, occupants et animaux sortent pendant l’application, et ne rentrent qu’après séchage complet, à l’horaire que vous indique le technicien. Couvrez l’aquarium et coupez sa pompe à air avant de partir.' },
    { q: 'Pourquoi voit-on encore des puces une semaine après votre passage ?', a: 'Parce que des adultes sortent de cocons formés avant le traitement pendant environ deux semaines (université de Californie). C’est attendu. Gardez le rythme d’aspiration, sans serpillière mouillée, et rappelez-nous si cela dure plus de 4 semaines.' },
    { q: 'Les puces peuvent-elles rendre mon chien malade ?', a: 'Elles peuvent lui transmettre le ténia **Dipylidium caninum** s’il avale une puce en se léchant ; l’enfant est plus rarement touché. Votre vétérinaire, ou un médecin pour l’enfant, vous conseillera. Traiter les puces du logement supprime la source.' },
    { q: 'Les appartements ivryens ont-ils des puces même en hiver ?', a: 'Oui. Dehors, le froid ralentit le cycle ; dans un appartement chauffé, il continue, en 12 à 174 jours selon la température et l’humidité. Une infestation découverte en janvier se traite donc sans attendre le printemps.' },
    { q: 'Que mettre dans la machine avant votre venue ?', a: 'Couchage de l’animal, plaids, draps, housses de coussins, tapis lavables : tout ce qui supporte 60 °C. Le reste (canapé, gros coussins, matelas) sera traité à la vapeur sèche. Évitez de stocker ces textiles à la cave en attendant.' },
    { q: 'Intervenez-vous contre les puces dans les villes voisines d’Ivry ?', a: 'Oui, dans toutes les communes qui touchent Ivry : [Vitry-sur-Seine](/puces/vitry-sur-seine), [Alfortville](/puces/alfortville), [Charenton-le-Pont](/puces/charenton-le-pont), [Le Kremlin-Bicêtre](/puces/le-kremlin-bicetre), [Villejuif](/puces/villejuif) et le [13e arrondissement de Paris](/puces/paris-13). Le reste du département est couvert depuis notre page [Val-de-Marne](/puces/val-de-marne).' },
    { q: 'Comment obtenir un prix sans attendre la visite ?', a: 'Envoyez sur WhatsApp une photo de la puce ou des piqûres, du couchage de l’animal et du sol, avec la surface du logement et l’étage. Notre **exterminateur** vous répond avec le prix ou un devis ; le **07 68 07 72 19** prend aussi les appels.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_I,
    WIKI_FELIS,
    WIKI_FLEA,
    WIKI_CATFLEA,
    UC_IPM_PUCES,
    KENTUCKY_602,
    NPIC_PUCES,
    WIKI_DIPY,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des puces à Ivry-sur-Seine (94200) : l’essentiel en 7 lignes',
      points: [
        '**Prix** : appartement à partir de 120 € TTC, maison ou local sur devis gratuit ([tarifs](/tarifs/puces)).',
        '**Le logement d’abord** : l’animal ne porte qu’environ 5 % des puces du foyer ; les 95 % restants sont au sol.',
        '**La source identifiée** : ancien occupant, animal promené, chantier voisin et rongeurs, meuble d’occasion.',
        '**Traitement des sols et des textiles** avec un insecticide professionnel à régulateur de croissance, vapeur sèche sur le canapé et le couchage.',
        '**Le vétérinaire** traite l’animal au même moment ; nous ne le traitons pas.',
        '**Ensuite** : deux semaines d’aspiration quotidienne, nouveau passage si besoin, garantie 1 an.',
        '**Urgence** : 7j/7, soirées et week-ends, depuis Saint-Maurice ; véhicule banalisé sur demande.',
      ],
    },
    barometre: 'Taille, saut, ponte, durée du cycle, part des œufs et des larves : toutes les données de cette page proviennent de sources publiques listées en bas. Notre méthode complète est détaillée sur la page [traitement contre les puces en Île-de-France](/services/puces).',
    interventionNote: 'Chaque étape du traitement vise un stade précis : retrouvez-les dans [le cycle de vie de la puce](/blog/cycle-de-vie-puce). Vous hésitez sur l’insecte ? Essayez notre outil [identifier un nuisible](/identifier-nuisible).',
    methodes: {
      titre: 'Élimination des puces à Ivry-sur-Seine : nos outils, stade par stade',
      intro: 'Adultes sur l’animal, œufs et larves au sol, cocons contre les plinthes : à chaque stade son outil. Dans un appartement ivryen, nous les associons ainsi.',
      items: [
        { t: 'Le produit professionnel avec régulateur de croissance', x: 'Nos techniciens Certibiocide le pulvérisent au sol, contre les plinthes et sur les tissus : l’insecticide abat les adultes, le régulateur bloque la croissance des œufs et des larves, jusque dans les rainures que l’aspirateur n’atteint pas.' },
        { t: 'La vapeur sèche', x: 'Pour les tissus que l’on ne lave pas en machine : canapé, fauteuils, coussins, matelas de l’animal. Très chaude, peu humide, elle complète le produit.' },
        { t: 'L’aspiration régulière', x: 'Environ 90 % des œufs d’une moquette partent à l’aspiration, mais seulement 15 à 27 % des larves : un geste indispensable pendant deux semaines, qui accompagne le traitement sans le remplacer.' },
        { t: 'Le lavage à 60 °C', x: 'Ce qui supporte la machine (panier, plaids, draps, housses) passe à 60 °C avant notre venue, pour ne pas réintroduire d’œufs.' },
        { t: 'Ni fumigène ni bombe', x: 'L’université du Kentucky ne recommande pas les fumigènes contre les puces. Nous ciblons les sols et les textiles, là où vivent larves et cocons.' },
      ],
    },
    pourquoi: {
      titre: 'Puces à Ivry : ce que notre société de désinsectisation vous apporte',
      items: [
        { t: 'À quelques ponts', x: 'Notre base de Saint-Maurice est de l’autre côté de la Seine : nous connaissons les immeubles, les caves et les quais d’Ivry.' },
        { t: 'Un tarif clair', x: 'Dès 120 € TTC pour un appartement, devis gratuit sur photo pour une maison ou un local, avant tout déplacement.' },
        { t: 'L’origine cherchée', x: 'Ancien occupant, chantier, rongeurs, animal promené, meuble d’occasion : nous trouvons d’où viennent les puces pour éviter la rechute.' },
        { t: 'Tout le logement', x: 'Chaque pièce où passe l’animal, les textiles et le couchage, pas seulement celle où l’on se fait piquer.' },
        { t: 'Des techniciens Certibiocide', x: 'Des produits professionnels autorisés, appliqués par du personnel certifié, avec des consignes précises pour enfants et animaux.' },
        { t: 'Attestation et garantie', x: 'Un an de garantie, un retour si les puces persistent, et un document écrit à présenter au bailleur social, au propriétaire ou au syndic.' },
      ],
    },
    attente: {
      titre: 'Avant notre passage à Ivry-sur-Seine : préparer le logement contre les puces',
      faire: [
        'Passer l’**aspirateur** partout, plinthes et dessous des meubles compris, puis jeter le sac fermé dehors.',
        'Mettre en machine à **60 °C** panier, plaids, draps et housses.',
        'Prendre rendez-vous chez le **vétérinaire** pour l’animal, à la même période.',
        'Libérer les **sols** : cartons, chaussures, jouets, vêtements.',
        'Garder sous la main l’**état des lieux** et vos photos si vous venez d’emménager.',
      ],
      eviter: [
        'Les **fumigènes** et sprays du commerce.',
        'La **serpillière** à grande eau juste avant le traitement.',
        'Changer le panier de **pièce** avant notre venue.',
        'Négliger le **traitement de l’animal** chez le vétérinaire.',
        'Descendre les textiles infestés à la **cave** : les puces y patienteront.',
      ],
      note: 'Vous n’avez ni chien ni chat ? Notre article [des puces à la maison sans animal](/blog/puces-maison-sans-animal) recense les autres origines possibles ; une photo suffit ensuite pour un avis gratuit.',
    },
    tarifsIntro: 'À Ivry-sur-Seine, trois éléments font le prix d’un traitement anti-puces : la surface, le nombre de pièces où vit l’animal et la nature des sols. Nous le fixons à partir de vos photos ou d’un échange téléphonique, et vous le connaissez avant que le technicien ne se mette en route.',
    garantie: {
      titre: 'Encore des puces après le traitement à Ivry-sur-Seine ? Notre garantie d’un an',
      paras: [
        'Les premières semaines, quelques puces peuvent encore apparaître : les cocons libèrent des adultes pendant environ deux semaines, et l’université du Kentucky précise qu’il est normal d’en voir quelques-unes pendant plusieurs semaines. Continuez d’aspirer, le produit fait son œuvre.',
        'Si les piqûres persistent **au-delà de 4 semaines**, un nouveau traitement peut être nécessaire. La **garantie d’un an** couvre alors notre retour, précédé d’une recherche de ce qui a relancé l’infestation : animal non traité, rongeurs dans l’immeuble, pièce oubliée, meuble rapporté.',
      ],
    },
    pros: {
      titre: 'Bailleurs sociaux, syndics et professionnels d’Ivry-sur-Seine : traiter les puces à l’échelle d’une résidence',
      intro: 'Dans une ville où les logements sociaux pèsent près d’un tiers des résidences principales, une source commune peut toucher plusieurs logements. Compte rendu et attestation à chaque intervention.',
      items: [
        { t: 'Bailleurs sociaux', x: 'Traitement des logements entre deux attributions quand l’occupant précédent avait un animal, et des logements signalés en cours de bail, avec un compte rendu par logement.' },
        { t: 'Syndics de copropriété', x: 'Caves, locaux et cours : recherche de la source (rongeurs, chat installé), traitement des parties communes, coordination avec la dératisation.' },
        { t: 'Maîtres d’ouvrage et gestionnaires près des chantiers', x: 'Lorsque des travaux délogent des rongeurs, traitement des logements voisins touchés par les puces, en lien avec la dératisation.' },
        { t: 'Locaux qui reçoivent des animaux', x: 'Toilettage, cabinet vétérinaire, pension : suivi régulier des sols et des textiles, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder les puces hors de votre logement à Ivry',
      items: [
        { t: 'L’antiparasitaire à jour', x: 'Renouvelé à la date prévue avec le vétérinaire, il protège l’animal et le logement, surtout pour un chien promené dans les parcs.' },
        { t: 'L’aspirateur, chaque semaine', x: 'Un passage hebdomadaire sur les sols, les plinthes et le canapé emporte les œufs pondus depuis la dernière fois.' },
        { t: 'Le couchage au propre', x: 'Panier et plaids passent régulièrement à 60 °C.' },
        { t: 'Les meubles d’occasion inspectés', x: 'Un canapé ou un tapis récupéré se vérifie et se nettoie avant d’entrer dans le logement.' },
        { t: 'Les caves signalées', x: 'Toute trace de rongeur en cave ou dans un local se signale au bailleur ou au syndic : un rongeur installé peut ramener des puces.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Ivry-sur-Seine (94200) : une société de désinsectisation disponible 7j/7',
      paras: [
        'Bébé piqué, nouveau logement où l’on ne peut plus dormir, personne âgée couverte de boutons : ce sont des **urgences**, et nous leur réservons les premiers créneaux, soir et week-end compris.',
        'Par WhatsApp (avec une photo) ou au **07 68 07 72 19**, vous connaissez le tarif et l’heure d’arrivée avant de raccrocher. Notre **exterminateur de puces** traverse la Seine depuis Saint-Maurice avec pulvérisateur et générateur de vapeur sèche, et traite le logement entier lors de sa venue.',
      ],
    },
    mairieNote: 'À Ivry-sur-Seine, des puces liées à des rongeurs ou à des chats dans les caves et les cours se déclarent en premier au **bailleur** ou au **syndic**, par courrier ou par courriel. Sans réponse, et lorsque la salubrité est en cause, les services municipaux peuvent être sollicités.',
  },
}

export default fiche
