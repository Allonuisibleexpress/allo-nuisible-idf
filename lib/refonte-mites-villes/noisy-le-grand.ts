// Mites à Noisy-le-Grand (25/12/2026). Angle : la visite du logement de haut en bas, des combles au garage ; maisons et grands ensembles.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/noisy-le-grand.txt ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('93051', 'Noisy-le-Grand')
const WIKI_VILLE = wiki('Noisy-le-Grand', 'quartiers, Pavé-Neuf, Espaces d’Abraxas, habitat et logement, toponymie')

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Une maison peut avoir des combles, un garage, un abri au fond du jardin. Un appartement du Mont d’Est concentre tout dans ses placards. À Noisy-le-Grand, les mites profitent des deux, là où l’on oublie de regarder. Nous visitons votre logement de haut en bas, nous trouvons où vivent les larves et nous les éliminons.',
  societe: {
    titre: 'Mites à Noisy-le-Grand (93160) : une société de désinsectisation qui part du toit et finit au garage',
    paras: [
      'Chercher des mites dans le seul placard où on les a vues, c’est lire la dernière page d’un livre. Notre **société de désinsectisation** suit un parcours fixe : la toiture et ses éventuels nids, les chambres, la cuisine, puis le garage et le jardin. Chaque niveau correspond à un risque. En haut, les plumes et les vêtements gardés pour la **mite des vêtements**. En bas, les graines et les croquettes pour la **mite alimentaire**.',
      'Ce parcours convient à une ville qui a deux visages. Noisy-le-Grand compte **72 978 habitants** sur **13,13 km²** (Insee), et Wikipédia y recensait **23,3 % de maisons** pour **74,6 % d’appartements** en 2021. D’un côté, un centre à dominante pavillonnaire et des maisons près de la **Marne** ; de l’autre, les ensembles bâtis avec la ville nouvelle de **Marne-la-Vallée**. Un petit clin d’œil au passage : l’une des formes anciennes du nom, « Nucetum », pourrait venir de la noix, un des aliments de la mite de la cuisine.',
      'Nos techniciens **Certibiocide** arrivent de **Saint-Maurice** par l’A4, tous les jours, week-end compris. Pendant la visite des combles ou de l’abri, ils peuvent repérer autre chose, par exemple un nid de papier gris sous une tuile. Ce n’est plus une affaire de mites, et nous vous orientons vers la [destruction de nid de guêpes à Noisy-le-Grand](/destruction-nid-guepes/noisy-le-grand).',
    ],
  },
  chiffres: [
    { valeur: '23,3 %', texte: 'de maisons dans le parc de logements noiséen en 2021 : des toits, des garages et des jardins à inclure dans la recherche des mites.', source: WIKI_VILLE },
    { valeur: '72 978', texte: 'habitants sur 13,13 km², soit 5 558 par km² : une ville aérée, où le foyer se trouve plutôt chez soi que derrière la cloison.', source: GEO },
    { valeur: '1,3 cm', texte: 'environ, la taille maximale d’une larve de mite des vêtements : assez petite pour vivre inaperçue dans la couture d’un manteau.', source: UKY_609 },
    { valeur: '300 jours', texte: 'la durée la plus longue relevée pour un cycle de mite alimentaire : au frais dans un garage, elle prend son temps.', source: WIKI_EN_PLODIA },
  ],
  quartiers: {
    titre: 'Combles, tours, loggias, garages : où se cachent les mites à Noisy-le-Grand',
    intro: 'Voici comment notre visite s’adapte à cinq secteurs de la commune. Nous commençons chaque fois par la pièce que les occupants nous citent en dernier.',
    zones: [
      {
        nom: 'Le centre et Saint-Sulpice : commencer par le toit',
        texte: 'Autour de l’**église Saint-Sulpice**, le centre historique garde ses maisons anciennes, auxquelles se sont ajoutés de petits immeubles. Nous montons d’abord. Sous la charpente, un **nid abandonné**, une malle ou un matelas de laine peuvent entretenir des larves de mites des vêtements pendant plus d’un an. Si la chambre du dessous a des lainages troués, le lien se vérifie vite. Nous éclairons les chevrons, retirons ce qui doit l’être hors période de nidification et traitons ensuite l’étage habité.',
        photo: photoVille('noisy-le-grand', 'saint-sulpice-2.jpg', 'L’église Saint-Sulpice de Noisy-le-Grand, son porche de bois et son clocher', 'L’**église Saint-Sulpice** : dans les maisons du centre ancien, la recherche des mites commence sous la charpente.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89glise_Saint_Sulpice_-_Noisy-le-Grand_(FR93)_-_2023-10-13_-_1.jpg'),
      },
      {
        nom: 'Le Mont d’Est et Abraxas : les placards encastrés',
        texte: 'Au-dessus du **RER A**, les **Espaces d’Abraxas** réunissent trois bâtiments, dont le **Palacio** et ses dix-huit étages, construits entre 1978 et 1983. Dans une tour, tout se range dans l’appartement. Si vous avez un placard encastré, le fond touche une cloison et le haut disparaît dans l’ombre. Nous vidons ces deux zones en premier. Une couverture de laine pliée sur la dernière tablette, un sachet d’amandes glissé derrière les conserves, et chaque espèce de mite a trouvé son étage.',
        photo: photoVille('noisy-le-grand', 'gare.jpg', 'Le quai de la gare RER A de Noisy-le-Grand-Mont d’Est', 'La gare du **Mont d’Est** : dans les immeubles du quartier, le haut des placards encastrés est le premier endroit à vider.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Noisy_Grand_Mont_Est_Ligne_A_RER_IdF_-_Noisy-le-Grand_(FR93)_-_2023-02-14_-_2.jpg'),
      },
      {
        nom: 'Le Pavé-Neuf : cuisine d’un côté, loggia de l’autre',
        texte: 'Avec ses deux grands cylindres, le **Pavé-Neuf** compte **540 appartements** livrés en 1985. Si votre logement a une loggia ou un cellier, dites-le-nous : ces petits espaces servent parfois de seconde réserve, avec des packs, des croquettes ou du riz en sac. L’été, la chaleur y accélère le développement de la **mite alimentaire**. Notre visite va de la réserve au plan de travail, en suivant les angles du plafond. Les cocons fixés le long du trajet racontent d’où viennent les larves.',
        photo: photoVille('noisy-le-grand', 'pave-neuf.jpg', 'Le grand cylindre de l’ensemble du Pavé-Neuf à Noisy-le-Grand', 'Le **Pavé-Neuf** et son cylindre : une loggia transformée en réserve peut alimenter les mites de la cuisine.', 'Arthur Weidmann', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ar%C3%A8nes_de_Picasso_1.jpg'),
      },
      {
        nom: 'Rive-Charmante et la Marne : le garage et le sous-sol',
        texte: 'Le long de la **Marne**, de larges zones pavillonnaires s’étirent vers le quai de **Rive-Charmante**. Nous descendons donc au garage. Un tapis roulé contre le mur, un sac de graines pour les oiseaux du jardin, une vieille veste de laine accrochée à un clou : trois objets ordinaires, deux espèces possibles. Comme la température y est plus basse que dans la maison, les larves y grandissent lentement, puis s’activent quand on rapporte l’objet au chaud. Rien ne remonte sans avoir été examiné.',
        photo: photoVille('noisy-le-grand', 'quai-rive-charmante.jpg', 'Ponton de bois au bord de la Marne, quai de Rive-Charmante à Noisy-le-Grand', 'Le **quai de Rive-Charmante** : dans une maison des bords de Marne, tapis et graines stockés au garage se contrôlent en priorité.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rivi%C3%A8re_Marne_pr%C3%A8s_Quai_Rive_Charmante_-_Noisy-le-Grand_(FR93)_-_2021-10-04_-_1.jpg'),
      },
      {
        nom: 'Les Yvris et les Richardets : finir par le jardin',
        texte: 'Au sud, près du **bois Saint-Martin** et de la gare des **Yvris**, la visite se termine dehors. Si vous avez un poulailler, un clapier ou une mangeoire, vous gardez sans doute des sacs de grains. L’abri de jardin rejoint la liste des suspects, tout comme le couloir par lequel vous rapportez la gamelle. Nous regardons les coutures des sacs, le couvercle des bidons et le plafond de l’abri. Dans la maison, le traitement vient ensuite, pour ne pas lutter contre des papillons renouvelés chaque semaine.',
        photo: photoVille('noisy-le-grand', 'parc-yvris.jpg', 'Un sentier dans l’herbe entre des bouleaux au parc des Yvris à Noisy-le-Grand', 'Le **parc des Yvris** : dans les maisons voisines, un sac de grains gardé à l’abri de jardin peut héberger des mites alimentaires.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Yvris_-_Noisy-le-Grand_(FR93)_-_2021-10-02_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'À quel étage l’avez-vous vue ? Reconnaître les mites dans une maison noiséenne',
    intro: 'La pièce où l’insecte apparaît oriente déjà le diagnostic, la photo le confirme. Voici ce que l’on rencontre entre le garage et la chambre, avec le niveau à inspecter en priorité.',
    items: [
      {
        nom: 'Rez-de-chaussée : la mite aux ailes bicolores',
        texte: 'Cuisine, cellier, buanderie : c’est le territoire de la **mite alimentaire**. Son aile claire se termine par une large bande **rouille à reflets de cuivre**. Une femelle fécondée cherche une réserve sèche et y laisse **de cent à trois cents œufs**. Si vous en trouvez dans deux pièces, dessinez le trajet entre elles : la réserve se situe à une extrémité, parfois au garage.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : au rez-de-chaussée, elle mène à une réserve de cuisine, de cellier ou de garage.' },
      },
      {
        nom: 'Sous la lampe du garage : la mite sans vie',
        texte: 'Un cache de néon, un rebord de fenêtre ou une étagère à outils conservent des papillons desséchés. **La séparation des deux teintes** se lit toujours. Leur présence indique que des larves se sont développées dans la pièce ou tout près. Ouvrez les bidons de graines, regardez sous la tablette, puis cherchez au plafond une petite **gaine de soie blanche**.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : trouvée au garage, elle invite à vérifier graines et croquettes.' },
      },
      {
        nom: 'À l’étage : la mite dorée des chambres',
        texte: 'Dans une chambre ou un dressing, un papillon **beige brillant** de moins d’un centimètre qui rampe vers l’ombre est une **mite des vêtements**. L’adulte jeûne, ses **quarante à cinquante œufs** feront le reste. Contrôlez l’armoire, le dessous du lit et la descente de lit en laine, puis levez les yeux : la trappe des combles est à quelques pas.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : à l’étage, elle fait regarder l’armoire, puis les combles.' },
      },
      {
        nom: 'Dans la malle : les traces sur la laine',
        texte: 'On ouvre une malle ou une housse et l’étoffe a changé : **sillons, trous, poils coupés**. Des poussières rondes, de la même couleur que le vêtement, tombent quand on le soulève. Un **tube soyeux** accroché à l’ourlet abrite peut-être encore une larve claire. Refermez l’ensemble dans un sac et montrez-le-nous avant de le déplacer dans la maison.',
        photo: { ...PH_DEGATS, legende: 'Des **traces de larves de mites sur la laine** : la malle entière doit être contrôlée, pas une seule pièce.' },
      },
    ],
  },
  local: {
    titre: 'Une maison, deux circuits : comment les mites circulent chez les Noiséens',
    paras: [
      '**Le circuit d’en bas** commence dans un sac. Graines, croquettes, noix de l’automne, farine achetée en quantité : l’aliment peut attendre des mois au cellier ou au garage si vous avez la place. Une larve n’a pas besoin de lumière et mange à son rythme. Une fois repue, elle grimpe et se loge entre deux planches. Le papillon passe ensuite sous la porte de communication, et la cuisine se croit attaquée alors qu’elle n’est que **la pièce d’arrivée**.',
      '**Le circuit d’en haut** commence dans une fibre. Nid sous une tuile, chapeau de feutre, plaid oublié : les larves de la mite des vêtements y trouvent de quoi tenir longtemps, jusqu’à **deux ans** pour les cycles les plus lents. Elles gagnent la chambre du dessous et s’attaquent aux cols, là où la **transpiration** les attire. Nettoyer l’armoire sans ouvrir la trappe laisse le réservoir en place.',
      '**En appartement, les circuits se croisent.** Dans les tours du Mont d’Est ou au Pavé-Neuf, une entrée de quelques mètres carrés peut contenir manteaux, provisions et litière du chat. Nous distinguons les espèces, puis nous donnons à chaque réserve sa propre place. Ce simple partage, une étagère pour le sec, une housse pour la laine, évite qu’un **traitement** soit à refaire.',
      '**Les saisons** aident à comprendre. En hiver, la cuisine chauffée garde ses mites actives tandis que le garage les ralentit. Si vous rangez au printemps les couvertures à l’étage et les graines au garage, les objets changent de place, et les insectes avec eux. Un contrôle des textiles et des sacs avant ce grand mouvement peut vous épargner un automne de pulls troués.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Noisy-le-Grand (93160) : la visite, niveau par niveau',
    etapes: [
      { t: 'Le plan de votre logement', x: 'Maison ou appartement, combles accessibles ou non, garage, abri : un court échange au téléphone suffit pour dessiner la visite. Vos photos complètent. Vous recevez le prix, **dès 120 € TTC** pour une seule pièce, et un devis quand la maison entière est concernée ([prix contre les mites](/tarifs/mites)).' },
      { t: 'La descente, étage après étage', x: 'Trappe des combles, chambres, dressing, cuisine, cellier, garage. À chaque niveau, le technicien note ce qu’il trouve : adultes, larves, cocons, matière mangée. L’endroit le plus chargé en indices est presque sûrement celui du départ.' },
      { t: 'Le traitement, de la source vers les pièces', x: 'Nous retirons d’abord la réserve infestée. Aspiration des fentes, **vapeur sèche** sur tapis et étagères compatibles, **froid** pour les lainages fragiles. Un insecticide professionnel est placé dans les interstices si des larves s’y sont enfoncées, à l’écart des provisions, du linge et des lits.' },
      { t: 'La remontée de contrôle', x: 'Avant de partir, nous plaçons des **pièges à phéromones** au niveau de la source et au niveau habité. Leur comparaison montre si le circuit est coupé. Conseils de rangement, attestation à la demande, **garantie 1 an** avec nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Noisy-le-Grand (93160) : cinq pièces, cinq surprises',
    cas: [
      { t: 'Les combles : un nid et trois manteaux', x: 'Imaginons une maison du centre où des manteaux sont suspendus sous la charpente, à côté d’un nid déserté. Les deux ont nourri des larves. Nous retirons le nid, isolons les vêtements et traitons les fentes du plancher. La chambre du dessous est contrôlée dans la foulée, même sans trou visible.' },
      { t: 'La chambre d’amis : le tapis sous le lit', x: 'Situation type d’une pièce occupée quatre fois par an. Le tapis de laine n’a jamais été retourné et des larves mangent la partie cachée. Lit déplacé, deux faces aspirées, vapeur sèche ou froid selon la qualité, traitement de la plinthe. Le matelas, lui, est inspecté mais ne reçoit aucun produit.' },
      { t: 'La cuisine : les noix du jardin', x: 'Dans ce scénario, un panier de noix séchées trône depuis des mois sur un buffet. Des fils relient les coquilles, un papillon se pose sur le rideau. Le panier part dans un sac noué, le buffet est vidé, ses tiroirs aspirés, ses angles traités. Les noix suivantes iront dans un bocal.' },
      { t: 'Le garage : le bidon qui ferme mal', x: 'Le couvercle du bidon de graines est voilé. Les adultes en sortent, passent la porte et se posent dans la cuisine, triée trois fois pour rien. Une fois le bidon évacué et les murs du garage aspirés, le traitement de la cuisine tient enfin. Il fallait simplement ouvrir une porte de plus.' },
      { t: 'Le commerce sur dalle : la réserve partagée', x: 'Une boutique et un restaurant du Mont d’Est se partagent un couloir de stockage. Laine chez l’un, farine chez l’autre, et des papillons chez les deux. Nous identifions les espèces séparément, délimitons les zones et proposons un devis à chacun, avec des passages en dehors des horaires d’ouverture.' },
    ],
  },
  quiPaie: {
    titre: 'Propriétaire de sa maison ou locataire d’une tour à Noisy-le-Grand : qui paie contre les mites ?',
    paras: [
      'Près d’un ménage noiséen sur deux possède son logement (Insee, 2023). Pour un **propriétaire occupant**, la réponse est directe : combles, garage, jardin et armoires sont à sa charge. Le bénéfice existe aussi, vous décidez seul de la date et de la méthode, sans attendre l’accord de personne.',
      'Pour un **locataire**, l’origine tranche. Des mites venues avec ses courses ou ses textiles restent à sa charge. Des mites présentes à la remise des clés relèvent du bailleur, à qui la **loi du 6 juillet 1989** (article 6) impose un logement exempt de nuisibles et de parasites. Le service public en fait un critère de décence. Dans une maison louée, faites noter l’état des combles et du garage dès l’entrée.',
      'Dans une **résidence**, le local commun et la toiture dépendent du syndic ou de l’organisme bailleur, qui peut répercuter la désinsectisation de ces parties dans les charges. Votre appartement reste votre affaire, sauf s’il subit un foyer extérieur. Le détail des cas se trouve dans notre article [location, copropriété et nuisibles](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Ma maison de Noisy-le-Grand a un garage attenant : les mites peuvent-elles passer dans la cuisine ?', a: 'Oui, par la porte de communication ou en suivant un sac que l’on rentre. Commencez par les graines, les croquettes et les noix stockées au garage. Tant que cette réserve existe, le tri de la cuisine ne donne qu’un répit. Nous contrôlons les deux pièces au cours de la même visite.' },
    { q: 'Je ramasse des noix en automne : comment les garder sans mites ?', a: 'Triez-les, écartez les coquilles percées ou tissées de fils, puis conservez-les dans un contenant hermétique. Un panier ouvert décore bien, mais nourrit les larves tout l’hiver. Regardez le fond du bocal une fois par mois.' },
    { q: 'Au Palacio, je n’ai ni cave ni grenier : où chercher des mites des vêtements ?', a: 'En haut et au fond du placard encastré, sous le lit, dans la valise rangée, au revers du tapis. Dans un logement sans annexe, la laine se concentre à peu d’endroits, ce qui rend la recherche plus rapide. Posez à plat les pièces que vous ne portez plus.' },
    { q: 'J’ai une mangeoire et des mésanges au jardin : dois-je arrêter ?', a: 'Non. Gardez simplement les graines dehors ou dans l’abri, dans un récipient bien étanche, et achetez de petites quantités. Quatre jours à −18 °C conviennent pour un petit sac douteux. Surveillez aussi les nids vides autour de la toiture, une fois la saison terminée.' },
    { q: 'Près du bois Saint-Martin, les papillons du soir sont-ils des mites ?', a: 'Pas nécessairement. Des papillons de nuit de toutes tailles entrent par une fenêtre ouverte, sans s’intéresser à vos placards ni à vos pulls. Méfiez-vous plutôt de ceux que vous voyez fenêtres fermées, en hiver. Prenez-en un en photo, ailes repliées, nous vous répondrons.' },
    { q: 'Je loue une maison avec des combles pleins d’affaires du propriétaire : qui traite ?', a: 'Si les larves viennent de ses affaires ou d’un nid sous le toit, c’est à lui d’agir. Prévenez-le par écrit avec des images, sans jeter ses cartons. Nous pouvons remettre une attestation précisant le lieu d’origine et proposer un devis qui couvre combles et chambres.' },
    { q: 'Intervenez-vous dans les locaux du centre commercial et des bureaux du Mont d’Est ?', a: 'Oui, sur devis, tôt le matin, le soir ou le week-end. Nous nous adaptons aux règles d’accès du site et préparons la liste des zones à ouvrir. Réserve alimentaire, vestiaire, moquette de laine ou stock textile : chaque local reçoit son propre plan de traitement.' },
    { q: 'Quel est le prix pour traiter une maison entière contre les mites à Noisy-le-Grand ?', a: 'Il se fixe par devis gratuit, selon le nombre de niveaux et ce que l’on y trouve. Le tarif de base est de **120 € TTC** pour une seule pièce, cuisine ou penderie. Envoyez une image par niveau, vous aurez un montant avant la visite ([tarifs](/tarifs/mites)).' },
    { q: 'Faut-il traiter toute la maison si une seule chambre est touchée ?', a: 'Non. Nous inspectons plus large, mais nous traitons ce qui le mérite. Une chambre atteinte par un tapis infesté ne justifie pas un traitement de la cuisine. En revanche, si le foyer est dans les combles, il faut soigner les deux niveaux.' },
    { q: 'Le froid du garage en hiver élimine-t-il les mites ?', a: 'Non, il les ralentit. Pour des textiles, il faut au moins deux semaines entre −18 et −20 °C, ce qu’un garage francilien n’offre pas. Les larves reprennent leur activité au retour de la douceur ou quand l’objet rentre au chaud. Comptez sur un vrai congélateur, sac fermé.' },
    { q: 'Comment reconnaître une armoire infestée sans voir un seul papillon ?', a: 'Passez la main sur le fond et regardez les coutures des lainages à la lampe. Étuis de soie, granules de la couleur du tissu, zones pelées : ces indices suffisent. Des dépouilles velues feraient penser à l’anthrène, décrit dans [notre article](/blog/anthrenes-origine-traitement).' },
    { q: 'Les larves de cuisine percent-elles les emballages ?', a: 'Un carton ou un film mince ne constitue pas une barrière fiable. On retrouve des larves dans des paquets que l’on croyait fermés. Le verre et le plastique rigide à joint tiennent mieux. Transvasez tout le rayon sec, semoule et légumes secs compris.' },
    { q: 'Puis-je laver un manteau de laine troué par des mites ?', a: 'Suivez l’étiquette. Certains lainages supportent le lavage à chaud ou le sèche-linge, un manteau structuré ira plutôt au nettoyage à sec. Transportez-le dans un sac clos et signalez la présence de mites au pressing. Le trou se reprise une fois les larves éliminées.' },
    { q: 'Les fumigènes du commerce sont-ils une solution pour des combles ?', a: 'Non. La fumée se dépose sur les surfaces et n’atteint ni l’intérieur d’un nid, ni les plis d’un manteau, ni une fente de plancher. Elle complique aussi l’inspection. Retirer la matière qui nourrit les larves, puis traiter les interstices, reste la seule voie solide.' },
    { q: 'Combien de temps dure un traitement contre les mites ?', a: 'Cela dépend du nombre de pièces, des objets à manipuler et de l’accès aux combles. Une cuisine seule prend bien moins de temps qu’une maison sur trois niveaux. Le technicien vous donne une estimation après avoir vu vos photos, et la précise à son arrivée.' },
    { q: 'Mon chien peut-il rester dans la maison pendant l’intervention ?', a: 'Pour l’aspiration et la vapeur, installez-le simplement dans une autre pièce. Si un produit est appliqué, le technicien vous indique quand il pourra revenir. Pensez à sortir gamelle, panier et croquettes : ces dernières seront de toute façon contrôlées, car elles attirent les larves.' },
    { q: 'Les mites des vêtements abîment-elles un canapé en cuir ?', a: 'Le cuir fait partie des matières que les larves peuvent consommer. Regardez les coutures, le dessous de l’assise et le feutre éventuel sous les pieds. Un canapé utilisé tous les jours est moins exposé qu’un fauteuil relégué. En cas de trace, une photo suffit pour vous répondre.' },
    { q: 'Que valent les boules antimites trouvées dans les vieilles malles ?', a: 'N’en faites rien. Le paradichlorobenzène qu’elles peuvent contenir n’est plus autorisé comme biocide dans l’Union européenne depuis 2008. Aérez la malle, sortez les textiles dans un sac fermé et contrôlez-les. Une malle vide et aspirée vaut mieux qu’une odeur forte.' },
    { q: 'Traitez-vous aussi les communes autour de Noisy-le-Grand ?', a: 'Oui, des deux côtés de la Marne et des limites du département : [mites à Bry-sur-Marne](/mites/bry-sur-marne), [mites à Villiers-sur-Marne](/mites/villiers-sur-marne), [mites à Champs-sur-Marne](/mites/champs-sur-marne), [mites à Gournay-sur-Marne](/mites/gournay-sur-marne), [mites à Neuilly-Plaisance](/mites/neuilly-plaisance) et [mites au Plessis-Trévise](/mites/le-plessis-trevise).' },
    { q: 'Comment vous joindre pour un devis ?', a: 'Au **07 68 07 72 19** ou par WhatsApp, chaque jour de la semaine. Indiquez votre quartier, maison ou étage, les pièces où vous voyez des mites et la présence éventuelle de combles. Joignez deux ou trois photos. Le devis est gratuit et ne vous engage pas.' },
  ],
  faqComplete: true,
  sources: [GEO, WIKI_VILLE, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Noisy-le-Grand (93160) : le tour du logement en 7 points',
      points: [
        '**Combles** : nid vide, malle, lainages suspendus, à contrôler en premier.',
        '**Chambres** : cols, coutures, dessous de lit et envers des tapis.',
        '**Cuisine** : farine, noix, chocolat, thé, tout ce qui est sec et entamé.',
        '**Garage et abri** : graines pour oiseaux, croquettes, tapis roulés.',
        '**Prix** : dès 120 € TTC pour une pièce, devis gratuit pour une maison ([tarifs mites](/tarifs/mites)).',
        '**Traitement** : aspiration, vapeur sèche, froid, insecticide limité aux fentes.',
        '**Rendez-vous** 7j/7, urgence en soirée ou le week-end sans majoration, garantie 1 an.',
      ],
    },
    barometre: 'Les nombres de cette page sont tous rattachés à une source que vous pouvez ouvrir en bas de page. À lire aussi : [les mites alimentaires dans la cuisine](/blog/mites-alimentaires-cuisine), puis [reconnaître mite alimentaire et mite des vêtements](/blog/mites-alimentaires-ou-mites-des-vetements-difference).',
    interventionNote: 'Dans une maison avec jardin, d’autres insectes entrent aussi. Avant de conclure à une mite, faites un tour par notre outil [identifier un nuisible](/identifier-nuisible), classé par apparence.',
    methodes: {
      titre: 'Maison ou appartement à Noisy-le-Grand : quel traitement anti-mites à quel niveau ?',
      intro: 'Une charpente, une moquette et un placard de cuisine ne se soignent pas avec le même outil. Voici ce que nous utilisons, du haut vers le bas du logement.',
      items: [
        { t: 'Sous le toit : retirer et aspirer', x: 'Le nid vide, les débris de plumes et les textiles atteints partent d’abord. L’aspirateur passe ensuite sur les solives et le pourtour de la trappe.' },
        { t: 'Dans les chambres : vapeur sèche et froid', x: 'La vapeur soigne tapis et sommiers tapissés compatibles. Le froid, sur plusieurs semaines, prend en charge la laine fine, la soie et la fourrure.' },
        { t: 'Dans la cuisine : tri et chaleur', x: 'Les paquets infestés sortent, puis les tablettes, joints et charnières sont aspirés et passés à la vapeur. Aucun produit ne touche une surface où l’on pose un aliment.' },
        { t: 'Au garage : traitement des fentes', x: 'Parpaings, poutrelles, étagères brutes : les cocons s’y dissimulent bien. Un insecticide professionnel peut y être appliqué avec précision, une fois les denrées évacuées.' },
        { t: 'À tous les niveaux : le piège témoin', x: 'Un piège à phéromones par étage montre où circulent encore des mâles. Il renseigne le technicien, il ne remplace pas son travail.' },
      ],
    },
    pourquoi: {
      titre: 'Mites à Noisy-le-Grand : pourquoi choisir notre société de désinsectisation',
      items: [
        { t: 'La visite complète', x: 'Des combles au garage, sans se limiter à la pièce que vous nous montrez en arrivant.' },
        { t: 'L’habitude des deux habitats', x: 'Maison de ville, pavillon ou tour sur dalle : la méthode change, l’exigence reste.' },
        { t: 'Un devis avant de se déplacer', x: 'Photos, réponse, prix : dès 120 € TTC la pièce, y compris le soir et le dimanche.' },
        { t: 'La bonne dose, au bon endroit', x: 'Un technicien Certibiocide n’emploie un produit que si le tri, l’aspiration, la vapeur ou le froid ne suffisent pas.' },
        { t: 'La tranquillité du quartier', x: 'Un véhicule banalisé vient sur simple demande, pratique dans une rue pavillonnaire où tout se voit.' },
        { t: 'Le suivi', x: 'Un an de garantie, des consignes étage par étage et une attestation pour un bailleur ou un acheteur de la maison.' },
      ],
    },
    attente: {
      titre: 'En attendant notre visite à Noisy-le-Grand : préparer chaque niveau contre les mites',
      faire: [
        'Dégager la **trappe** des combles et prévoir l’accès.',
        'Rassembler les sacs de **graines et de croquettes** au même endroit.',
        'Photographier l’**envers des tapis** et les coutures abîmées.',
        'Enfermer chaque **lainage troué** dans un sac, sans le trier sur le lit.',
        'Fermer la **porte de communication** entre garage et cuisine.',
      ],
      eviter: [
        'Descendre une malle infestée dans la **chambre** pour l’examiner.',
        'Retirer un **nid occupé** par des oiseaux.',
        'Allumer un **fumigène** dans les combles ou le garage.',
        'Transvaser des graines suspectes dans un **bidon propre**.',
        'Ranger les pulls lavés dans une armoire **pas encore traitée**.',
      ],
      note: 'Vous vous demandez par où protéger vos lainages ? Notre dossier [mites des vêtements : origine, traitement et prévention](/blog/mites-vetements-origine-traitement-prevention) complète utilement cette préparation.',
    },
    tarifsIntro: 'À Noisy-le-Grand, le nombre de niveaux à visiter pèse sur le prix plus que l’adresse. Un placard de tour et une maison avec combles, garage et abri n’appellent pas le même devis. Envoyez une photo par pièce touchée, vous aurez un montant clair avant le rendez-vous.',
    garantie: {
      titre: 'Un an de garantie : comment surveiller les mites dans une maison de Noisy-le-Grand',
      paras: [
        'Nous vous laissons des repères faciles : un piège au niveau de la source, un autre dans la pièce de vie. Relevez-les ensemble. Si celui du garage se remplit alors que celui de la cuisine reste vide, le circuit est coupé mais une réserve persiste en bas. Cette information vaut mieux qu’un nouveau tri général.',
        'Durant **un an**, toute reprise constatée avec des larves ou des captures en hausse nous ramène chez vous si besoin, avec un traitement du niveau concerné. Prévenez-nous si vous installez entre-temps un poulailler, une nouvelle mangeoire ou un tapis hérité, nous adapterons nos conseils.',
      ],
    },
    pros: {
      titre: 'Commerces, bureaux et résidences de Noisy-le-Grand : un plan anti-mites par local',
      intro: 'Entre le centre commercial régional, les bureaux du Mont d’Est et les commerces du centre, les locaux noiséens n’ont pas les mêmes contraintes. Nous établissons un devis par site.',
      items: [
        { t: 'Restauration et alimentation', x: 'Réserve, chambre à farine, bacs de graines : inspection, isolement des lots et traitement des fentes, avec une attestation pour votre dossier relatif au règlement (CE) n° 852/2004.' },
        { t: 'Magasins de vêtements et de tapis', x: 'Les pièces en laine sont examinées par portant ou par pile, le stock du sous-sol avant la surface de vente. Aucun produit sur la marchandise.' },
        { t: 'Bureaux et hôtels', x: 'Moquette de laine, sièges, coin repas : nous passons en dehors des heures d’occupation et rendons les pièces selon le délai indiqué.' },
        { t: 'Copropriétés et bailleurs', x: 'Toitures avec nids, locaux communs, logements entre deux locataires : un interlocuteur unique et des comptes rendus par adresse ([services aux professionnels](/professionnels)).' },
      ],
    },
    prevention: {
      titre: 'Après l’élimination des mites : cinq règles pour une maison noiséenne',
      items: [
        { t: 'Un niveau, un contrôle', x: 'Chaque saison, choisissez un étage et inspectez-le à fond. En un an, toute la maison aura été vue.' },
        { t: 'Rien d’ouvert au garage', x: 'Graines, croquettes et farine y restent dans des bidons rigides dont le couvercle ferme vraiment.' },
        { t: 'Un toit surveillé', x: 'À l’automne, faites retirer les nids abandonnés et vérifiez que les plumes ne s’accumulent pas près de la trappe.' },
        { t: 'Des lainages lavés avant l’été', x: 'Propres et secs, dans une housse étanche, ils passent la saison sans attirer les larves.' },
        { t: 'Des tapis qui bougent', x: 'Tournez-les, soulevez-les, aspirez dessous. Ce que l’on déplace régulièrement intéresse peu les mites.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Noisy-le-Grand (93160) : un appel, du grenier au garage',
      paras: [
        'Vous vendez la maison et des papillons sortent des combles pendant une visite, un costume de cérémonie se révèle troué, la réserve d’un restaurant est contaminée : ce sont de vraies situations d’**urgence**. Notre téléphone reste ouvert sept jours sur sept et le tarif ne grimpe pas le dimanche.',
        'Le numéro est le **07 68 07 72 19**, également sur WhatsApp. L’**exterminateur** vous fait décrire chaque niveau du logement, vous dit quelle porte garder fermée, puis vous propose un traitement et un rendez-vous à Noisy-le-Grand.',
      ],
    },
    mairieNote: 'La **mairie de Noisy-le-Grand** n’intervient pas contre les mites d’une maison ou d’un appartement privé. Voyez votre **bailleur** ou votre **syndic** pour les parties communes. Le service d’hygiène peut être contacté lorsqu’un bâtiment laissé à l’abandon ou un logement insalubre entretient des insectes chez les voisins.',
  },
}

export default fiche
