// Cafards à Villecresnes (94440), page écrite le 23/12/2026 sur le modèle validé de Créteil, texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (94075), Insee RP 2023 (logements, construction, statut, ménages), article Wikipédia de la
// commune (quartiers, Réveillon, Cerçay, Bois d’Auteuil, coulée verte, halles, roses, bus) et descriptions des photos Wikimedia.
// Écartés par prudence : calendrier et nombre de logements de l’écoquartier (projection ancienne), établissements de santé, personnalités.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_GERMANIQUE, PH_ORIENTALE, PH_OOTHEQUE, PH_JEUNES, UC_IPM, WIKI_GERMANIQUE, WIKI_ORIENTALE, LOI_89_CAF, CHARGES_F947, HYGIENE_852, RUTGERS_1322 } from '@/lib/refonte-cafards-commun'

const GEO = geo('94075', 'Villecresnes')
const WIKI_VILLECRESNES = wiki('Villecresnes', 'quartiers, Réveillon, Cerçay, Bois d’Auteuil, coulée verte, halles du marché, roses, transports')
const INSEE = { label: 'Insee, dossier complet, Villecresnes (94075) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-94075' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Villecresnes mélange des pavillons de toutes les époques, un vieux centre aux murs épais et des résidences plus récentes. Les cafards s’y adaptent : la petite blatte blonde choisit la cuisine, la grande noire préfère la cave. Notre travail commence par savoir laquelle est chez vous, et par où elle est entrée.',
  societe: {
    titre: 'Société de désinsectisation à Villecresnes (94440) : pavillons d’abord, résidences ensuite',
    paras: [
      'Avec **11 647 habitants** sur **5,62 km²**, Villecresnes est l’une des communes du **plateau briard**, le long de la RN 19. L’Insee y recense **4 721 logements** en 2023 : **3 066 maisons** et **1 621 appartements**. Les deux mondes se côtoient à quelques rues d’écart, et ils ne posent pas la même question. Dans une maison, on cherche par quel objet ou quel tuyau l’insecte est arrivé. Dans une résidence, on cherche aussi chez qui il vit.',
      'Le bâti villecresnois couvre toutes les périodes : 919 résidences principales achevées de 1946 à 1970, 1 497 de 1971 à 1990, 1 085 de 2006 à 2020. Une **société de désinsectisation** sérieuse ne sort donc pas le même matériel partout. Une cave maçonnée et un coffrage de cuisine posé il y a dix ans se contrôlent autrement, et la **blatte orientale** de la première n’a rien à voir avec la **blatte germanique** du second.',
      'Nos techniciens arrivent de **Saint-Maurice** et passent à Villecresnes tous les jours, week-end compris, au même tarif le matin et le soir. Pour d’autres insectes ou pour des rongeurs, voyez [dératisation à Villecresnes](/deratisation/villecresnes), [punaises de lit à Villecresnes](/punaises-de-lit/villecresnes), [fourmis à Villecresnes](/fourmis/villecresnes), [souris à Villecresnes](/souris/villecresnes) ou [acariens à Villecresnes](/acariens/villecresnes).',
    ],
  },
  chiffres: [
    { valeur: '65,0 %', texte: 'des logements de Villecresnes sont des maisons (3 066 sur 4 721 en 2023). Le contrôle part alors du niveau le plus bas et se termine à la cuisine, à l’inverse d’un appartement.', source: INSEE },
    { valeur: '1 085', texte: 'résidences principales achevées entre 2006 et 2020, soit 24,0 % : des logements récents, où les blattes voyagent surtout par les gaines et par les cartons d’emménagement.', source: INSEE },
    { valeur: '18 à 50 œufs', texte: 'dans une seule capsule de blatte germanique, une trentaine en moyenne. Une femelle manquée au fond d’un meuble peut suffire à relancer la colonie.', source: WIKI_GERMANIQUE },
    { valeur: '7 jours', texte: 'au moins avant que le gel appât ne fasse nettement baisser le nombre de blattes, selon l’université de Californie. Le résultat se juge en semaines, pas au lendemain du passage.', source: UC_IPM },
  ],
  quartiers: {
    titre: 'Cafards à Villecresnes : du Centre à Cerçay, cinq secteurs à la loupe',
    intro: 'La ville distingue plusieurs quartiers (Justice, Cerçay, Gros Bois, Réveillon et Gare, Centre) et le lieu-dit du **Bois d’Auteuil**. Pour nous, la carte utile est celle des bâtiments : leur âge, leurs caves, leurs murs communs. Tour d’horizon.',
    zones: [
      {
        nom: 'Le Centre, de l’église Notre-Dame aux halles',
        texte: 'Autour de l’église et de son **presbytère**, des bâtisses à persiennes et des passages étroits composent le vieux bourg. Des **halles** y abritent le marché, le jeudi et le dimanche matin (Wikipédia). Dans une maison ancienne, nous vérifions les murs partagés, la cave et la jonction entre les vieux tuyaux et les neufs, là où subsiste facilement un vide. Côté commerces, la réserve et l’arrivée des cartons passent avant la salle : c’est par là que la **blatte germanique** peut faire son entrée.',
        photo: photoVille('villecresnes', 'presbytere.jpg', 'Le presbytère de Villecresnes, pignon enduit et persiennes, avec la flèche de l’église derrière', 'Le **presbytère**, près de l’église : dans le vieux bourg, les murs communs et les caves guident la recherche des blattes.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Presbyt%C3%A8re_-_Villecresnes_(FR94)_-_2022-05-22_-_1.jpg'),
      },
      {
        nom: 'Cerçay et la vallée du Réveillon',
        texte: 'De l’ancien château de **Cerçay** restent le pigeonnier et les écuries. La commune descend de ce côté vers le **Réveillon**, son point le plus bas, à la sortie vers Yerres. Un terrain en pente peut se traduire dans une maison par un niveau à demi enterré : garage, buanderie, atelier. C’est à cet étage que se présente la **blatte orientale**, si une évacuation y est sèche ou si un regard ferme mal. Le technicien soulève les couvercles accessibles et contrôle les bondes avant de monter.',
        photo: photoVille('villecresnes', 'pigeonnier-cercay.jpg', 'La tour carrée du pigeonnier de Cerçay à Villecresnes, toit de tuiles et lanternon, derrière un vieux mur de pierre', 'Le **pigeonnier de Cerçay** : dans les maisons en pente vers le Réveillon, le niveau à demi enterré s’inspecte en premier.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Pigeonnier_Cer%C3%A7ay_-_Villecresnes_(FR94)_-_2022-05-22_-_1.jpg'),
      },
      {
        nom: 'Le Bois d’Auteuil et ses constructions récentes',
        texte: 'Ce lieu-dit, qui doit son nom au bois voisin, a été choisi par la commune pour un projet d’écoquartier près de ses équipements sportifs. Le long de la **rue du Bois-d’Auteuil**, on voit des maisons récentes et leurs clôtures. Beau joint, mur droit, isolation neuve : la blatte germanique s’en moque, car elle arrive **dans un objet**. Une fois dans la place, elle choisit le socle du lave-vaisselle ou le coffrage de la hotte. Dans un logement neuf, nous inspectons donc les appareils et leurs emballages avant les murs.',
        photo: photoVille('villecresnes', 'derat-rue-du-bois-d-auteuil.jpg', 'Rue du Bois-d’Auteuil, maisons récentes, clôtures et talus enherbé, à Villecresnes', 'La **rue du Bois-d’Auteuil** : même dans une maison récente, des blattes peuvent débarquer avec un appareil ou un carton.', 'Chabe01 (plaque et tags floutés)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Bois_Auteuil_-_Villecresnes_(FR94)_-_2022-05-22_-_1.jpg'),
      },
      {
        nom: 'Les pavillons, comme rue de la Roseraie',
        texte: 'Le nom de la **rue de la Roseraie** rappelle que la culture des roses a compté dans l’histoire de la commune. Aujourd’hui, on y longe une haute haie et des toits de tuiles. Le pavillon villecresnois est grand : **45,2 %** des résidences principales ont cinq pièces ou plus (Insee, 2023). Deux salles d’eau, une cuisine, un garage, cela fait quatre foyers possibles. Pour ne pas traiter à l’aveugle, nous posons des pièges collants dans les pièces douteuses et nous concentrons l’appât là où ils se remplissent.',
        photo: photoVille('villecresnes', 'rue-de-la-roseraie.jpg', 'Une longue haie persistante et des pavillons à toits de tuiles dans une rue de Villecresnes', 'La **rue de la Roseraie** : en pavillon, quelques pièges collants montrent quelle pièce abrite réellement les cafards.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Roseraie_-_Villecresnes_(FR94)_-_2022-05-22_-_1.jpg'),
      },
      {
        nom: 'Le long de la coulée verte',
        texte: 'Entre le bois de la Grange et le mont Ézard, la **coulée verte** recouvre le tunnel de la ligne à grande vitesse. Les riverains ont un ruban de pelouse et d’arbres au bout du jardin, avec les insectes qui vont avec. Un coléoptère brun posé sur la moustiquaire n’annonce pas une infestation. À l’inverse, un insecte plat aux longues antennes qui fuit la lumière dans la cuisine mérite une photo sans attendre : c’est l’endroit, autant que l’apparence, qui permet de trancher.',
        photo: photoVille('villecresnes', 'tegeval.jpg', 'La coulée verte du Tégéval à Villecresnes, allée bordée d’arbres et de prairie', 'La **coulée verte** : près des talus, un insecte vu dehors est rarement un cafard des cuisines, une photo suffit à le savoir.', 'VVVCFFrance', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:T%C3%A9g%C3%A9val_%C3%A0_Villecresnes_(coul%C3%A9e_verte).jpg'),
      },
    ],
  },
  especes: {
    titre: 'Identifier un cafard à Villecresnes : l’adulte, l’œuf et le jeune en images',
    intro: 'Deux espèces, trois âges de la vie : ces quatre photos couvrent l’essentiel de ce que l’on peut trouver dans un logement villecresnois. Comparez la couleur, puis la taille. Si vous hésitez encore, WhatsApp est fait pour cela, et la réponse ne coûte rien.',
    items: [
      {
        nom: 'La blatte germanique, celle des pièces chauffées',
        texte: 'Fine, brun clair, longue de **13 à 16 mm**, elle porte **deux bandes sombres** parallèles derrière la tête. Une résidence chauffée ou une cuisine de pavillon lui conviennent aussi bien l’une que l’autre. Active la nuit, elle passe le reste du temps tassée dans une fente, près d’un moteur ou d’une arrivée d’eau. Le **gel appât** est l’outil le plus adapté ([le petit cafard marron clair en détail](/blog/petit-cafard-marron-clair)).',
        photo: { ...PH_GERMANIQUE, legende: 'La **blatte germanique** adulte : elle a des ailes, mais on la voit surtout courir.' },
      },
      {
        nom: 'La blatte orientale, celle des niveaux bas',
        texte: 'Presque noire, épaisse, **18 à 29 mm** : elle impressionne davantage qu’elle ne court. Elle ne vole pas. Les égouts, les caves et les canalisations sont ses lieux de vie, et une maison à niveau enterré lui donne accès à la buanderie. La trouver dans une baignoire ne veut pas dire qu’elle est sortie du robinet : elle a pu y tomber pendant la nuit et rester prisonnière ([cafard noir dans la maison](/blog/cafard-noir-maison)).',
        photo: { ...PH_ORIENTALE, legende: 'La **blatte orientale**, adultes noirs et jeunes brun-rouge : un cafard de cave plutôt que de placard.' },
      },
      {
        nom: 'L’oothèque, la capsule à surveiller',
        texte: 'Côté blatte germanique, la capsule mesure environ **6 mm** et voyage avec la femelle durant près d’un mois. Côté blatte orientale, elle est posée dans un coin proche de la nourriture et renferme **12 à 18 œufs**. Dans les deux cas, l’étui protège ce qu’il contient : voilà pourquoi une unique pulvérisation déçoit, et pourquoi un contrôle a du sens ([œufs de cafards](/blog/oeufs-de-cafards-ootheques-reconnaitre)).',
        photo: { ...PH_OOTHEQUE, legende: 'Une **oothèque** en place sous le corps de la femelle : une trentaine de jeunes en attente.' },
      },
      {
        nom: 'Les nymphes, les plus discrètes',
        texte: 'À la naissance, une blatte germanique fait **3 mm environ**. Sans ailes et de teinte foncée, elle se glisse dans une fissure que l’adulte ne peut pas emprunter. Les nymphes s’éloignent peu de leur abri : si vous en trouvez dans un tiroir, le foyer est tout près. Notez l’emplacement précis, c’est l’information la plus utile que vous puissiez nous transmettre.',
        photo: { ...PH_JEUNES, legende: 'Des **nymphes** : leur présence dans un tiroir signale un refuge tout proche.' },
      },
    ],
  },
  local: {
    titre: 'Villecresnes, ses maisons et ses résidences : quatre réalités qui comptent',
    paras: [
      'Le nombre d’appartements a progressé vite : **1 081 en 2012, 1 621 en 2023** (Insee). Pour les blattes, une résidence récente a un atout, ses **gaines** continues d’un étage à l’autre. Un logement bien tenu peut recevoir la visite de la colonie du dessous sans que son occupant y soit pour rien. Inutile donc de chercher un coupable sur le palier : prévenir le gestionnaire et vérifier les cuisines superposées fait gagner du temps à tout le monde.',
      'À l’autre bout du parc, **165 résidences principales** datent d’avant 1919 et 255 de la période 1919 à 1945. Dans ces maisons, les réseaux ont pu être modifiés au fil des propriétaires. Une ancienne souillarde devient une salle d’eau, un puisard est oublié, une canalisation est coupée sans être bouchée. La **blatte orientale** n’a pas besoin de plus. Demander un plan des évacuations à l’artisan qui refait la plomberie est une bonne précaution.',
      'Côté calendrier, **340 ménages** habitaient leur logement depuis moins de deux ans au recensement de 2023. Un emménagement est le moment idéal pour regarder ce que l’on ne verra plus ensuite : l’espace derrière le four encastré, l’intérieur du coffrage, le dessous de l’évier. Passez-y une lampe avant de ranger la vaisselle. Des grains sombres comme du poivre, des mues translucides ou un étui brun se voient bien dans une cuisine vide ([bébé cafard : les signes](/blog/bebe-cafard-reconnaitre)).',
      'Le froid, enfin, ne règle rien chez vous. L’université Rutgers indique que les nymphes de blatte germanique ne deviennent plus adultes sous **15 °C** ; une cuisine habitée ne descend pas si bas. L’hiver, les insectes se rapprochent même des moteurs et des tuyaux chauds. Si vous partez en vacances de neige en laissant quelques cafards derrière vous, vous risquez de les retrouver au retour ([cycle de vie du cafard](/blog/cycle-de-vie-cafard)).',
    ],
  },
  intervention: {
    titre: 'Traitement des cafards à Villecresnes (94440) : quatre temps, une seule méthode de travail',
    etapes: [
      { t: 'Premier échange', x: 'Par téléphone ou sur WhatsApp, vous décrivez le logement et envoyez une photo. Nous répondons par une espèce et par un tarif : **dès 120 € TTC en T1 ou T2**, sur devis gratuit pour un pavillon, une résidence ou un commerce ([voir les tarifs](/tarifs/cafards)). Rien n’est engagé avant votre accord.' },
      { t: 'Enquête sur place', x: 'Dans une maison, l’inspection va du garage à l’étage. Dans un appartement, elle suit le tuyau : évier, lave-vaisselle, salle de bains, gaine. Le technicien éclaire les charnières, le caoutchouc des portes d’appareils et le dessus des meubles hauts, un endroit facile à oublier.' },
      { t: 'Traitement sur mesure', x: 'Le gel vient en premier dans une cuisine. L’**insecticide professionnel** est ajouté en pulvérisation ciblée quand le foyer déborde, par un technicien titulaire du **Certibiocide**. La **vapeur sèche** nettoie les fissures accessibles, puis les passages de tuyaux sont obturés lorsque c’est possible dans la foulée.' },
      { t: 'Suivi et papiers', x: 'Vous recevez une attestation d’intervention et des consignes courtes. Le devis précise si un passage de contrôle est inclus et à quel moment. Les pièces traitées sont garanties **un an** : un message suffit pour déclencher la garantie.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de cafards à Villecresnes (94440) : exemples types, de la maison au commerce',
    cas: [
      { t: 'Imaginons un pavillon où l’on en voit à l’étage', x: 'La cuisine est propre, mais la salle de bains du haut reçoit de la visite. Les deux pièces partagent une descente d’eau. Les blattes suivent ce coffrage vertical : on l’ouvre par la trappe, on place l’appât à l’intérieur, et l’on contrôle les deux extrémités plutôt que de traiter les chambres.' },
      { t: 'Imaginons deux cuisines superposées', x: 'Au premier et au deuxième étage d’une petite résidence, les mêmes insectes blonds. Limiter le traitement à une seule laisserait un foyer actif juste à côté. Nous proposons au gestionnaire un seul rendez-vous pour les deux, avec un contrôle des logements qui touchent la même gaine.' },
      { t: 'Imaginons une cave ancienne dans le Centre', x: 'De gros cafards noirs, visibles la nuit, entre une bonde condamnée et un tas de cagettes. On débarrasse, on obture la bonde, on traite le pied des murs. Tant que les cagettes restent, l’humidité et les restes végétaux entretiennent le problème.' },
      { t: 'Imaginons un commerçant qui reçoit des cartons', x: 'Une blatte aperçue dans la réserve, entre deux livraisons. Avant de tout pulvériser, on déballe hors de la réserve, on place des pièges numérotés et l’on relève pendant une semaine. Les captures désignent la source, et l’appât se pose près des moteurs de froid ([plan de lutte pour les restaurants](/blog/restaurant-plan-lutte-nuisibles)).' },
      { t: 'Imaginons un départ de locataire', x: 'Le logement est vide, l’état des lieux approche et des blattes courent dans la cuisine. C’est le bon moment pour traiter : pas d’occupant à déplacer, pas de vaisselle à protéger. Le propriétaire conserve l’attestation et peut la montrer au prochain locataire.' },
    ],
  },
  quiPaie: {
    titre: 'Cafards à Villecresnes : à qui revient la facture ?',
    paras: [
      'Première situation, la plus répandue ici : vous possédez votre logement. C’est le cas de **3 336 ménages**, soit 73,7 % (Insee, 2023). En maison, la décision et la dépense vous appartiennent. En appartement, distinguez votre cuisine, que vous faites traiter, et la gaine ou le local commun, qui dépendent de la **copropriété**. Un message au syndic avant votre propre rendez-vous permet parfois de grouper les deux.',
      'Deuxième situation : vous louez. L’article 6 de la loi du 6 juillet 1989 impose au bailleur de remettre un logement **exempt de toute infestation d’espèces nuisibles et parasites**. Signalez les cafards par lettre ou par courriel daté, avec photos. Il est possible que votre bailleur discute l’origine du problème, par exemple si l’infestation s’est déclarée bien après l’entrée. Dans ce cas, l’**ADIL** vous informe sur vos droits et le **conciliateur de justice** cherche un terrain d’entente, sans rendre de décision.',
      'Troisième situation : vous habitez un logement social, comme les occupants des **466 logements HLM** loués vides de la commune (Insee, 2023). Adressez-vous au gardien ou au service locataires, toujours par écrit, et demandez que les logements voisins soient vérifiés. La désinsectisation des parties communes compte parmi les dépenses que le bailleur peut répercuter dans les charges, indique service-public.fr ([location, copropriété : la répartition](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel est le tarif d’un traitement anti-cafards à Villecresnes ?', a: 'Le tarif de départ est de **120 € TTC** pour un T1 ou un T2. Pavillon, grand appartement ou commerce : nous établissons un devis gratuit d’après les photos, la surface et le nombre de pièces où vous avez vu des insectes ([tarifs cafards](/tarifs/cafards)).' },
    { q: 'Je vis dans un pavillon de Villecresnes : par où entrent les cafards ?', a: 'Les petits blonds entrent dans vos bras, avec un sac de courses, un colis ou un appareil. Les gros noirs passent par le bas : bonde sèche, regard, jour autour d’un tuyau. La porte d’entrée et les fenêtres sont rarement en cause. Selon l’espèce, nous cherchons donc un objet ou un passage.' },
    { q: 'Ma maison est à Cerçay, avec un garage enterré : que contrôler ?', a: 'La bonde au sol, d’abord : versez-y un litre d’eau. Ensuite le regard, dont le couvercle doit reposer à plat. Enfin les tuyaux qui traversent le mur vers la buanderie. Une lampe rasante, le soir, montre vite si quelque chose circule le long des plinthes.' },
    { q: 'Mon logement du Bois d’Auteuil est récent : pourquoi ai-je des cafards ?', a: 'Parce que l’âge du bâtiment ne joue pas sur ce que l’on y apporte. Un électroménager livré d’un entrepôt, un meuble d’occasion ou des cartons stockés suffisent. Dites-nous ce qui est entré chez vous dans les deux derniers mois : la réponse est peut-être dans cette liste.' },
    { q: 'La coulée verte ou le bois peuvent-ils être la source ?', a: 'Non pour la blatte germanique, qui ne se maintient qu’à l’intérieur. D’autres insectes viennent des talus et des haies, et quelques-uns lui ressemblent de loin. Envoyez une image avant d’acheter quoi que ce soit ([les insectes confondus avec les cafards](/blog/insectes-qui-ressemblent-aux-cafards)).' },
    { q: 'Je tiens un commerce alimentaire près des halles : quelles sont mes obligations ?', a: 'Le règlement (CE) n° 852/2004 impose aux exploitants du secteur alimentaire des procédures pour maîtriser les nuisibles. Il vous faut une surveillance, une réaction prévue et des traces écrites. Nous pouvons mettre en place le plan, poser les pièges et tenir le registre.' },
    { q: 'Mes voisins de résidence ont des cafards, moi pas encore : que faire ?', a: 'Fermez les passages sous l’évier, autour de l’arrivée d’eau et derrière la trappe de gaine. Posez un piège collant près de ces endroits. Prévenez aussi le syndic, même sans insecte chez vous : un contrôle précoce des logements proches limite l’étendue du traitement.' },
    { q: 'Ma maison date d’avant-guerre : faut-il un traitement particulier ?', a: 'Pas un produit particulier, mais une inspection plus longue. Les murs épais peuvent cacher des conduits abandonnés, et la cave communique parfois avec un ancien puisard. Nous fermons ces passages quand ils sont accessibles, puis nous traitons le tour des évacuations.' },
    { q: 'En urgence, sous quel délai puis-je avoir un rendez-vous à Villecresnes ?', a: 'Nous donnons l’heure au téléphone, selon le planning du moment et la situation : un nourrisson, une personne fragile ou un commerce passent en priorité. L’équipe travaille 7 jours sur 7, soirs compris. Composez le **07 68 07 72 19**, c’est plus rapide qu’un message.' },
    { q: 'Je viens d’acheter une maison et je découvre des blattes : quels recours ?', a: 'Commencez par des photos datées et par un constat écrit de l’espèce et des pièces touchées, que notre attestation peut fournir. Pour savoir si une démarche contre le vendeur a un sens, interrogez votre notaire ou l’ADIL : cela dépend de l’acte et de ce qui était connu, nous ne pouvons pas en juger.' },
    { q: 'Combien de jours verrai-je encore des cafards ?', a: 'La baisse devient nette après **7 jours ou plus** avec un gel, d’après l’université de Californie. Des jeunes peuvent encore sortir des capsules pendant les semaines suivantes. Ce qui compte, c’est la tendance : moins d’insectes chaque semaine sur les pièges.' },
    { q: 'Faut-il vider les placards avant votre arrivée ?', a: 'Uniquement le meuble sous l’évier et ceux où vous avez vu des insectes. Vider toute la cuisine la veille disperse les blattes et remplit le salon d’objets à contrôler. Laissez la vaisselle ailleurs en place, et gardez les sols dégagés devant les appareils.' },
    { q: 'Faut-il prendre des précautions pour les animaux de la maison ?', a: 'Oui. Le gel se met dans des fentes où un chien ou un chat n’a pas accès. Pour une pulvérisation, les animaux quittent la pièce jusqu’au séchage et à l’aération ; un aquarium se couvre et sa pompe s’arrête selon les consignes du technicien. Prévenez-nous dès le premier appel.' },
    { q: 'La vapeur seule peut-elle suffire ?', a: 'Sur un petit foyer accessible, oui, à condition de refaire le tour ensuite. La chaleur tue les insectes et les œufs qu’elle atteint, et rien au-delà. Dans un coffrage fermé ou un moteur, elle ne va pas assez loin, et le gel devient nécessaire.' },
    { q: 'J’ai utilisé un fumigène la semaine dernière : est-ce gênant ?', a: 'Oui, un peu, car les blattes se sont éparpillées et peuvent bouder l’appât sur les surfaces touchées. Aérez, essuyez les plans de travail et donnez-nous le nom du produit. Nous placerons le gel dans des zones que la fumée n’a pas atteintes ([fumigène anti-cafard](/blog/fumigene-anti-cafard)).' },
    { q: 'Bicarbonate, laurier, acide borique : est-ce que cela marche ?', a: 'Pas pour éliminer une colonie. Les odeurs n’empêchent pas un insecte affamé de passer, et une poudre répandue au hasard touche peu d’individus. Certaines poudres sont en plus à tenir loin des enfants. Nous faisons le point dans un article sur [les remèdes maison contre les cafards](/blog/cafards-remedes-maison-acide-borique-bicarbonate).' },
    { q: 'Les cafards sont-ils un problème de propreté ?', a: 'Non, pas à l’origine. Ils arrivent chez des gens soigneux par un carton ou par la gaine. La nourriture accessible, elle, décide de la vitesse à laquelle ils s’installent. Nettoyer, fermer les passages et supprimer l’eau stagnante vont donc ensemble.' },
    { q: 'Que couvre la garantie d’un an ?', a: 'Le retour des cafards dans les pièces que nous avons traitées. Nous revenons constater, chercher ce qui a changé, puis reprendre le traitement. Une pièce jamais inspectée ou un logement voisin infesté sortent de ce cadre, mais nous vous aidons à formuler la demande au bon interlocuteur.' },
    { q: 'Dans quelles villes proches de Villecresnes traitez-vous les cafards ?', a: 'Chez ses voisines directes : [Boissy-Saint-Léger](/cafards/boissy-saint-leger) et [Limeil-Brévannes](/cafards/limeil-brevannes) au nord, [Marolles-en-Brie](/cafards/marolles-en-brie) et [Santeny](/cafards/santeny) à l’est, [Mandres-les-Roses](/cafards/mandres-les-roses) au sud. Pour les autres communes, consultez la page du [Val-de-Marne](/cafards/val-de-marne).' },
    { q: 'Quelles informations donner pour recevoir un devis précis ?', a: 'La surface, l’étage ou le nombre de niveaux, les pièces où vous voyez des insectes et une photo nette. Ajoutez les produits déjà utilisés. Avec cela, au **07 68 07 72 19** ou sur WhatsApp, vous obtenez un devis gratuit et écrit, sans visite préalable dans les cas simples.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    WIKI_VILLECRESNES,
    WIKI_GERMANIQUE,
    WIKI_ORIENTALE,
    UC_IPM,
    RUTGERS_1322,
    LOI_89_CAF,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Traitement des cafards à Villecresnes (94440) : ce qu’il faut savoir en 7 points',
      points: [
        '**À partir de 120 € TTC** en T1 ou T2 ; pavillon, résidence et commerce sur devis gratuit ([tarifs](/tarifs/cafards)).',
        '**En maison**, l’inspection commence au garage, à la cave ou à la buanderie.',
        '**En résidence**, on vérifie les cuisines reliées par la même gaine.',
        '**Dans un logement récent**, on suspecte d’abord les cartons et l’électroménager.',
        '**Trois outils** : gel appât, pulvérisation ciblée par un technicien Certibiocide, vapeur sèche.',
        '**Un an de garantie** sur les pièces traitées, avec une attestation pour le bailleur ou le syndic.',
        '**Sept jours sur sept**, au départ de Saint-Maurice, au même tarif le soir et le week-end.',
      ],
    },
    barometre: 'Les pourcentages de cette page décrivent le parc de logements de Villecresnes au recensement ; ils ne mesurent pas une présence de cafards. Les tailles, le nombre d’œufs et les délais viennent de Wikipédia et d’universités. Notre page [cafards et blattes en Île-de-France](/services/cafards-blattes) réunit le reste.',
    interventionNote: 'Envie de voir le résultat ? Des photos prises par des clients après un traitement sont affichées plus bas. Si vous êtes en appartement, l’article [cafards en appartement, causes et solutions](/blog/cafards-appartement-causes-solutions) complète cette page.',
    methodes: {
      titre: 'Gel, vapeur ou insecticide : choisir le traitement des cafards à Villecresnes',
      intro: 'La bonne méthode dépend moins de la surface que du refuge. Un moteur de réfrigérateur, un coffrage et une cave n’ont ni la même température ni le même accès. Voici le rôle de chaque technique.',
      items: [
        { t: 'Le gel, pour aller chercher la colonie', x: 'L’insecte mange, retourne à son abri et y meurt. Les autres se contaminent à son contact. Nous comptons les points déposés et les emplacements, pour savoir au contrôle ce qui a été consommé. L’université de Californie juge les appâts plus efficaces que les pulvérisations.' },
        { t: 'La pulvérisation, pour un foyer étendu', x: 'Fentes, arrière des meubles, pied des murs d’une cave : l’insecticide professionnel est appliqué en bandes étroites et jamais au contact des aliments. Son effet dure, ce qui permet d’atteindre des jeunes sortis plus tard de leur capsule.' },
        { t: 'La vapeur sèche, pour les zones sensibles', x: 'Une chambre de bébé, un plan de travail, un joint de four : la chaleur agit immédiatement et ne laisse aucun résidu. Le technicien avance lentement, centimètre par centimètre, sinon l’insecte a le temps de fuir.' },
        { t: 'Les pièges collants, pour mesurer', x: 'Ils ne règlent pas une infestation, ils la dessinent. Placés dans quatre ou cinq pièces d’un pavillon, ils montrent laquelle est touchée. Après le traitement, ils servent à vérifier que le nombre de captures tombe.' },
        { t: 'Le colmatage, pour tourner la page', x: 'Trappe de gaine disjointe, passage d’évier trop large, bonde inutile : ces ouvertures se ferment avec un mastic, une rosace ou un bouchon. Dans une résidence, c’est la meilleure protection contre le logement d’à côté ([pourquoi le gel seul échoue parfois](/blog/gel-anti-cafard-ne-marche-pas)).' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation à Villecresnes : six engagements concrets',
      items: [
        { t: 'Nommer l’insecte', x: 'Aucun traitement n’est proposé sans avoir identifié la blatte, sur photo ou sur place.' },
        { t: 'Montrer les traces', x: 'Le technicien vous fait voir ce qu’il trouve : grains, mues, capsules. Vous comprenez pourquoi il traite cette pièce et pas une autre.' },
        { t: 'Employer les bons produits', x: 'Insecticides autorisés, appliqués par des titulaires du **Certibiocide**, avec les consignes de sécurité expliquées avant de commencer.' },
        { t: 'Parler au gestionnaire', x: 'En résidence, notre compte rendu décrit les passages communs. Le syndic ou le bailleur dispose d’éléments précis pour décider.' },
        { t: 'Venir discrètement', x: 'Si vous préférez que cela ne se sache pas, dites-le au moment du rendez-vous : nous venons en véhicule discret.' },
        { t: 'Rester joignables', x: 'Une question une semaine plus tard ? Le numéro est le même, et la garantie court pendant un an.' },
      ],
    },
    attente: {
      titre: 'Cafards à Villecresnes : les réflexes utiles d’ici au rendez-vous',
      faire: [
        'Poser un **piège collant** sous l’évier et un autre près du réfrigérateur, avec la date dessus.',
        'Photographier **l’insecte et l’endroit**, même de loin.',
        'Essuyer l’**eau** autour de l’évier et vider la soucoupe des plantes.',
        'Fermer le **sac poubelle** chaque soir et rincer le bac.',
        'Prévenir le **voisin** ou le gestionnaire si vous vivez en résidence.',
      ],
      eviter: [
        'Changer la **poubelle de place** tous les jours : les blattes explorent alors d’autres pièces.',
        'Mélanger **plusieurs produits** achetés en magasin.',
        'Boucher la **trappe de gaine** avant le traitement : les insectes resteraient chez vous.',
        'Donner ou déposer un **appareil infesté** sans le signaler.',
        'Attendre la prochaine **réunion de copropriété** pour en parler au syndic.',
      ],
      note: 'La salle de bains est touchée ? Lisez [cafards, salle de bains et canalisations](/blog/cafards-salle-de-bain-canalisations) en attendant le technicien.',
    },
    tarifsIntro: 'À Villecresnes, le devis tient compte de trois éléments : l’espèce, le nombre de pièces où nous attendons des insectes et l’accès au foyer. Il est rédigé avant le rendez-vous et ne bouge pas parce que nous venons un samedi.',
    garantie: {
      titre: 'La garantie d’un an à Villecresnes : comment elle fonctionne',
      paras: [
        'Après un traitement, surveillez les pièges pendant quelques semaines. Un jeune isolé les premiers temps n’a rien d’alarmant. Des captures qui remontent, en revanche, méritent un appel. Donnez-nous la date, la pièce et le nombre : cela nous aide à savoir si c’est la fin de l’ancienne colonie ou une nouvelle arrivée.',
        'Si les cafards sont de retour dans une pièce traitée, nous repassons dans le cadre de la **garantie 1 an**. En résidence, nous vérifions en plus la gaine et nous vous remettons un écrit pour le gestionnaire lorsque la source se trouve hors de votre logement. En maison, nous reprenons le parcours depuis le garage.',
      ],
    },
    pros: {
      titre: 'Restaurants, commerces et copropriétés de Villecresnes : un suivi anti-cafards',
      intro: 'Un professionnel ne peut pas se contenter d’un passage lorsqu’un insecte traverse la salle. Le règlement (CE) n° 852/2004 attend des exploitants alimentaires une organisation. Nous l’adaptons à la taille de chaque établissement.',
      items: [
        { t: 'Restauration et boulangeries', x: 'Fournil, plonge, vitrines : la chaleur y est constante. Pièges relevés à date fixe, appâts remplacés, intervention quand les machines sont à l’arrêt.' },
        { t: 'Épiceries et primeurs', x: 'Zone de déballage séparée, cartons évacués chaque soir, contrôle des palettes. Le suivi vise la réserve avant la surface de vente.' },
        { t: 'Syndics et bailleurs', x: 'Traitement par gaine, visite des logements reliés, tableau de suivi par appartement et affichette d’information pour les occupants.' },
        { t: 'Bureaux, foyers et Ehpad', x: 'Tisanerie, cuisine centrale, office : horaires fixés avec le responsable du site et choix d’une méthode adaptée aux personnes présentes.' },
      ],
    },
    prevention: {
      titre: 'Garder une maison sans cafards à Villecresnes : les bons plis à prendre',
      items: [
        { t: 'Au retour des courses', x: 'Rangez les produits, pas les cartons. Le bac de recyclage est leur place dès le soir.' },
        { t: 'À la livraison d’un appareil', x: 'Regardez la grille et le dessous avant de l’encastrer. Une fois en place, plus personne n’ira voir.' },
        { t: 'Dans la buanderie', x: 'Gardez la bonde en eau et le bac à linge décollé du mur. L’air circule, l’humidité baisse, les cachettes disparaissent.' },
        { t: 'Pendant des travaux', x: 'Demandez au plombier de reboucher autour de chaque tuyau posé. Cinq minutes de mastic épargnent des semaines de surveillance.' },
        { t: 'Avant de partir en congé', x: 'Réfrigérateur nettoyé, poubelle sortie, gamelles lavées. Laissez un piège en place : il vous dira ce qui s’est passé en votre absence.' },
      ],
    },
    urgence: {
      titre: 'Urgence cafards à Villecresnes (94440) : une équipe à appeler tous les jours',
      paras: [
        'Des blattes en plein après-midi, un biberon à préparer dans une cuisine infestée, une ouverture de commerce au petit matin : dans ces cas d’**urgence**, n’attendez pas la semaine suivante. Une photo et trois lignes suffisent pour que nous préparions le matériel.',
        'Au **07 68 07 72 19**, nous vous disons quand l’**exterminateur** peut être chez vous et à quel tarif. Il commence par le foyer le plus proche des aliments, puis étend l’inspection au reste du logement. Il vous laisse des consignes écrites pour les jours suivants.',
      ],
    },
    mairieNote: 'La mairie de Villecresnes n’est pas chargée de désinsectiser les logements privés. En résidence, passez d’abord par le **syndic** ou le bailleur. Si la situation dure et touche à la salubrité de l’immeuble, un signalement écrit à la mairie devient utile, avec vos photos et la copie de vos courriers.',
  },
}

export default fiche
