// Mites à Ville-d’Avray (25/12/2026). Angle : le tableau. Dans la commune des étangs qui attira les peintres, on lit une pièce comme un paysage : premier plan (le papillon), second plan (le meuble), arrière-plan (murs et fentes), hors-cadre (cave, combles, garage).
// Pas de dossier dératisation : faits repris des pages déjà en ligne (lib/refonte-punaises.ts, refonte-guepes.ts, refonte-frelons.ts, refonte-diogene.ts ; Insee et Wikipédia) ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('92077', 'Ville-d’Avray')
const INSEE = { label: 'Insee, dossier complet, Ville-d’Avray (92077) : types, tailles et époques des logements, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92077' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Au premier plan, un petit papillon. Au second, un placard ou une penderie. À l’arrière-plan, une fente, un angle, le dessous d’un tapis. À Ville-d’Avray, dont les étangs ont attiré les peintres, nous regardons une pièce infestée de mites comme un paysage : l’essentiel n’est jamais devant.',
  societe: {
    titre: 'Société de désinsectisation à Ville-d’Avray (92410) : les mites se lisent en profondeur',
    paras: [
      'Le regard s’arrête sur ce qui bouge. Un papillon traverse la cuisine, on le chasse, et le tableau semble de nouveau paisible. Pourtant, il n’en était que le **premier plan**. Derrière lui se trouvent un paquet de farine ou un manteau de laine, puis, plus loin encore, les cachettes où les larves se transforment. Notre **société de désinsectisation** travaille dans cet ordre, du visible vers le fond.',
      'Deux paysages différents, d’ailleurs. La **mite alimentaire** habite une nature morte : pain, noix, chocolat, croquettes. La **mite des vêtements** préfère un portrait : col de laine, étole de soie, chapeau de feutre, coussin de plumes. Même taille ou presque, mêmes dégâts silencieux, mais aucune ne quitte vraiment son sujet. Dire laquelle pose chez vous, c’est la première touche du traitement.',
      'Ville-d’Avray rassemble **11 089 habitants** sur **3,69 km²** (Insee), autour d’un relief en fer à cheval. Nos techniciens **Certibiocide** s’y rendent depuis Saint-Maurice sept jours sur sept, sans supplément le soir ni le dimanche. Si l’insecte que vous guettez sort la nuit d’une couture de matelas, changez de cadre : voyez [punaises de lit à Ville-d’Avray](/punaises-de-lit/ville-d-avray).',
    ],
  },
  chiffres: [
    { valeur: '6,4 pièces', texte: 'en moyenne dans une maison dagovéranienne, et 3,4 dans un appartement : le hors-cadre y est vaste, avec cave, combles ou garage.', source: INSEE },
    { valeur: '3 004', texte: 'habitants par km² à Ville-d’Avray, pour une population de 11 089 personnes : des logements plus espacés que chez ses voisines de la vallée.', source: GEO },
    { valeur: '12 à 14 mm', texte: 'la taille de la larve de mite alimentaire, blanc sale à rosée : plus grande que l’on ne croit, et bien plus utile à trouver que le papillon.', source: WIKI_PLODIA },
    { valeur: '7 à 10 mm', texte: 'pour la mite des vêtements adulte, dorée, qui ne prend aucun repas et disparaît dans l’ombre.', source: WIKI_TINEOLA },
  ],
  quartiers: {
    titre: 'Ville-d’Avray en cinq tableaux : où se cachent les mites, secteur par secteur',
    intro: 'La commune compte six secteurs statistiques, de la forêt de Fausses-Reposes au secteur Thierry-Saint-Cloud. Pour chacun de ces cinq lieux, nous indiquons ce que l’œil voit et ce que le technicien va chercher derrière.',
    zones: [
      {
        nom: 'La Ronce et la Prairie : la cuisine des années 1960',
        texte: 'Ces deux ensembles ont fait doubler la population entre **1960 et 1970** (Wikipédia), et **49,9 %** des résidences principales de la commune datent de 1946 à 1970 (Insee, 2023). Premier plan : un papillon au-dessus de l’évier. Second plan : le placard haut. Arrière-plan : une niche, une gaine, un caisson peut-être remanié au fil des occupants. C’est là que les cocons échappent au ménage. Le traitement se fait tablette par tablette, une fois le meuble vide.',
        photo: photoVille('ville-d-avray', 'acces-groupe-scolaire-ronce.jpg', 'Une voie étroite entre un haut mur de pierres et une haie, dans le secteur de la Ronce à Ville-d’Avray', 'Le secteur de **la Ronce** : dans un appartement des années 1960, l’arrière-plan se trouve derrière les tablettes du placard.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Voie_Acc%C3%A8s_Groupe_Scolaire_Ronce_-_Ville-d%27Avray_(FR92)_-_2023-08-29_-_1.jpg'),
      },
      {
        nom: 'Les étangs : ce qui se passe hors du cadre',
        texte: 'L’**étang Neuf**, trois hectares, fut aménagé en **1690** pour alimenter les jeux d’eau de Saint-Cloud (Wikipédia). Les maisons voisines possèdent une cave ou un sous-sol. Quand des papillons traversent le salon et que la cuisine paraît irréprochable, sortez du cadre : le sac de **graines** remisé en bas, la malle de lainages, le tapis roulé contre un mur. Le traitement commence parfois par une pièce où personne n’a rien remarqué.',
        photo: photoVille('ville-d-avray', 'etang-neuf.jpg', 'L’étang Neuf de Ville-d’Avray, ses roseaux et la forêt au fond', 'L’**étang Neuf** : l’eau attire l’œil, comme le papillon ; la source des mites se trouve derrière.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:%C3%89tang_Neuf_Corot_-_Ville-d%27Avray_(FR92)_-_2023-08-26_-_1.jpg'),
      },
      {
        nom: 'La Côte d’Argent : le portrait en manteau',
        texte: 'Ruelles étroites, murets blancs, haies taillées : la **Côte d’Argent** partage un secteur statistique avec deux autres rues du coteau. Dans une maison à étages, la penderie reçoit les vêtements d’une saison pendant que ceux de l’autre dorment ailleurs. Regardez ce second groupe. Les larves de la mite des vêtements délaissent ce que l’on porte régulièrement et préfèrent la pièce accrochée dans l’ombre, au col encore marqué par la transpiration.',
        photo: photoVille('ville-d-avray', 'rue-de-la-cote-d-argent.jpg', 'Une ruelle de la Côte d’Argent à Ville-d’Avray, entre haies taillées et murets blancs', 'La **Côte d’Argent** : derrière les haies, des maisons où les manteaux d’hiver passent l’été loin des regards.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_C%C3%B4te_Argent_-_Ville-d%27Avray_(FR92)_-_2023-08-26_-_1.jpg'),
      },
      {
        nom: 'La Fontaine du Roy et le vieux village',
        texte: 'La **Fontaine du Roy**, réputée pour son eau, a été peinte en **1817** ; elle est classée depuis **1942**. Le bâti d’avant 1919 ne représente que **5,7 %** des logements habités, mais compte **199 maisons** (Insee, 2023). Dans une telle demeure, le fond du tableau est riche : lames de parquet, plinthes hautes, placard sous l’escalier, grenier. Les fibres de tapis et de laine s’y déposent, et le balai passe devant sans les atteindre.',
        photo: photoVille('ville-d-avray', 'fontaine-du-roy-1817.jpg', 'Tableau de 1817 représentant la Fontaine du Roy et des promeneurs sous les arbres à Ville-d’Avray', 'La **Fontaine du Roy** sur un tableau de 1817 : comme sur la toile, les détails du fond racontent l’histoire.', 'Jean-Baptiste-Gabriel Langlacé', 'Domaine public', 'https://commons.wikimedia.org/wiki/File:La_Fontaine_du_Roy_JBG_Langlac%C3%A9_1817.jpg'),
      },
      {
        nom: 'Le secteur Thierry-Saint-Cloud et ses résidences dans la verdure',
        texte: 'Autour du **château de Thierry**, qui abrite le conservatoire, d’anciennes grandes propriétés ont reçu des résidences à partir de la fin des années 1960. Un instrument dort dans son étui garni, un tapis de salon court sous un piano : si c’est votre cas, voilà deux coins que l’aspirateur évite. **Feutre et laine** intéressent les larves. Nous demandons à soulever, ouvrir, écarter, avec votre accord et vos précautions.',
        photo: photoVille('ville-d-avray', 'chateau-thierry.jpg', 'La façade blanche du château de Thierry à Ville-d’Avray', 'Le **château de Thierry**, qui abrite le conservatoire : sous un meuble lourd, le bord d’un tapis reste hors de vue.', 'Lionel Allorge', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Thierry_%C3%A0_Ville-d%27Avray_le_16_septembre_2014_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Ville-d’Avray : regardez les couleurs, puis le décor',
    intro: 'Un peintre commencerait par la teinte et la lumière. C’est aussi le meilleur moyen de séparer nos deux insectes. Quatre images, à comparer avec la vôtre avant de nous l’envoyer.',
    items: [
      {
        nom: 'Gris perle et cuivre : la mite de la nature morte',
        texte: 'L’aile de la **mite alimentaire** semble peinte en deux fois, **gris clair** d’abord, **cuivre** ensuite. Son décor : une cuisine, un cellier, une étagère où attendent farine, noix, thé ou épices. La femelle confie **100 à 300 œufs** à ces provisions. Le papillon compte peu ; c’est l’aliment qu’il faut retirer de la scène.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : deux teintes nettes, à chercher dans une cuisine ou un cellier.' },
      },
      {
        nom: 'Le même sujet, couleurs passées',
        texte: 'Tombée derrière un bocal, la mite perd son éclat mais garde sa **frontière entre clair et sombre**. Élargissez alors le cadre. Des fils sur le riz, des grains soudés, une chenille **rosée** le long du carrelage composent la vraie scène. Si la chenille se dirige vers le plafond, elle va tisser son cocon.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire** ternie : le détail compte moins que ce qui se trouve autour d’elle.' },
      },
      {
        nom: 'Or mat sur fond noir : la mite du portrait',
        texte: 'La **mite des vêtements** porte une seule couleur, un **doré** discret, et fuit la lumière qui la révélerait. On la surprend sur un revers, au creux d’un pli, au bord d’un tapis. Elle ne mange pas. Ses larves s’en chargent, à partir des **40 à 50 œufs** pondus sur la laine, la soie ou les plumes.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : un or uni, sans dessin, qui se fond dans l’ombre d’une penderie.' },
      },
      {
        nom: 'La toile abîmée',
        texte: 'Sur un lainage, les larves effacent d’abord la surface, puis percent. Elles déposent des **tubes ou des plaques de soie** et des crottes **de la même teinte que le tissu**, ce qui les rend faciles à manquer. Penchez l’étoffe à contre-jour. Des mues velues sans soie signent plutôt l’**anthrène**.',
        photo: { ...PH_DEGATS, legende: 'Une **étoffe rongée** : à contre-jour, les zones amincies apparaissent avant les trous.' },
      },
    ],
  },
  local: {
    titre: 'Premier plan, second plan, fond, hors-cadre : lire une infestation de mites à Ville-d’Avray',
    paras: [
      '**Le premier plan trompe.** Les papillons volent le soir, on en écrase deux, et l’on pense avoir agi. Or l’université du Kentucky est nette : supprimer les adultes ne règle rien si la denrée infestée reste. À Ville-d’Avray, où **60,3 %** du territoire échappe à la construction (Wikipédia, données 2017), un papillon de forêt peut en outre entrer par une fenêtre. Avant tout traitement, il faut donc savoir si le sujet du tableau est bien le bon.',
      '**Le second plan nourrit.** C’est le meuble : placard, commode, bibliothèque où un sachet de thé décoratif prend la poussière. Dans les **801 logements d’une pièce** que compte la commune (Insee, 2023), cuisine et vêtements partagent ce plan, à quelques pas l’un de l’autre. Dans une villa, au contraire, il se répète d’étage en étage. Nous ouvrons, nous comparons, nous mettons à l’écart, puis nous refermons ce qui est sain.',
      '**Le fond abrite.** Perforations des tablettes, angle du mur et du plafond, plinthe, envers du tapis : la larve y tisse son cocon à l’abri des regards. Le cycle de la mite alimentaire peut se boucler en **25 jours**, celui de la mite des vêtements prend d’un mois à deux ans. Un arrière-plan négligé suffit donc à relancer la scène, même quand le meuble paraît impeccable.',
      '**Le hors-cadre surprend.** **46,3 %** des ménages vivent à la même adresse depuis au moins dix ans (Insee, 2023). Si vous êtes du nombre, une cave, un grenier ou une chambre inoccupée peut garder un vieux tapis, une couverture ou un nid d’oiseau vide sous les tuiles. L’université du Kentucky range précisément le vieux tapis et le nid abandonné parmi les départs d’infestation. Nous demandons toujours : « que ne voyons-nous pas d’ici ? »',
    ],
  },
  intervention: {
    titre: 'Un traitement des mites en quatre plans à Ville-d’Avray (92410)',
    etapes: [
      { t: 'Le cadrage', x: 'Vous nous envoyez une vue large de la pièce, puis l’insecte de près. Nous nommons l’espèce, délimitons les lieux à inspecter et fixons le prix : **120 € TTC** pour une pièce au minimum, devis gratuit pour une maison ou une activité professionnelle ([tarifs du traitement](/tarifs/mites)).' },
      { t: 'La lecture du décor', x: 'Sur place, le technicien avance du papillon vers le mur. Paquets, tiroirs, doublures, dessous de canapé, puis cave et combles si l’accès le permet. La source trouvée, il vous la montre et la sépare du reste.' },
      { t: 'Les retouches du fond', x: '**Aspiration** des angles et des trous de tablette. **Vapeur sèche** sur les bois et les tapis qui la supportent. **Froid** pour la soie, la fourrure ou un lainage délicat. Un **insecticide professionnel** complète au besoin, limité aux fentes et aux plinthes, à distance des provisions, des tenues et du lit.' },
      { t: 'Le regard d’après', x: 'Des **pièges à phéromones** restent en place comme témoins : ils prennent des mâles et montrent si la scène se vide. **Garantie d’un an**, retour du technicien si besoin, attestation à remettre au propriétaire ou au syndic.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Ville-d’Avray (92410) : cinq scènes imaginées',
    cas: [
      { t: 'Nature morte aux épis', x: 'Un bouquet d’épis et de fleurs séchées sur un buffet, des papillons dans la salle à manger. Dans cette situation type, la cuisine est propre et l’on n’y comprend rien. La décoration elle-même nourrit les larves. Elle sort de la maison, puis nous traitons le buffet et l’angle au-dessus.' },
      { t: 'Portrait au manteau de fourrure', x: 'Imaginons un vêtement transmis, sorti une fois par décennie. Des touffes se détachent au toucher. Le technicien l’emballe, conseille le froid ou un nettoyage spécialisé, puis inspecte la penderie entière : une fourrure infestée partage rarement son placard sans conséquence.' },
      { t: 'Intérieur avec piano', x: 'Un tapis de laine passe sous l’instrument et personne n’y touche. Au retour du printemps, un pull posé sur le tabouret montre deux trous. Le dégât visible est mineur, le foyer se trouve au sol. Vapeur sèche ou froid pour le tapis, aspiration des lames, contrôle des lainages.' },
      { t: 'La chambre d’étudiant', x: 'Un studio imaginé près de l’IUT, un placard hérité du locataire précédent, un paquet de semoule derrière les casseroles. Le nouvel occupant n’a rien acheté de suspect. Photo datée pour le propriétaire, élimination du paquet, traitement du meuble vide avant de le remplir.' },
      { t: 'Maison fermée, volets clos', x: 'Un cas type de maison en attente de vente. Un tapis roulé, des rideaux de laine, des semaines sans passage : les larves ont le temps pour elles. Nous intervenons avant les visites, pièce par pièce, et remettons un compte rendu utile au vendeur comme à l’agence.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Ville-d’Avray : le propriétaire, le locataire, le syndic, à chacun son plan',
    paras: [
      '**57,9 %** des résidences principales sont occupées par leur propriétaire, **37,9 %** par un locataire (Insee, 2023). Dans le premier cas, le devis vous est adressé et l’affaire est simple. Dans le second, on cherche qui a apporté le sujet du tableau.',
      'Une denrée, un vêtement, un tapis vous appartiennent : leur traitement aussi, selon l’usage. Mais le décor doit vous être livré intact. L’article 6 de la loi du 6 juillet 1989 impose au bailleur un logement libre d’espèces nuisibles et de parasites, et un logement où les nuisibles prolifèrent ne répond pas aux critères de décence présentés sur service-public.fr. Cocons au plafond dès l’entrée dans les lieux ? Cliché, date, courrier recommandé.',
      'Le hors-cadre collectif, cave, local, toiture, revient au **syndic**. Sachez que la désinsectisation des parties communes compte parmi les charges que l’on peut récupérer auprès des locataires. Notre article [nuisibles : qui règle en copropriété ou en location ?](/blog/nuisibles-location-copropriete-qui-paie) développe chaque situation.',
    ],
  },
  faq: [
    { q: 'La forêt et les étangs de Ville-d’Avray amènent-ils des mites dans les maisons ?', a: 'Ils amènent des papillons, pas ceux qui mangent vos provisions ou vos pulls. La mite alimentaire et la mite des vêtements se développent à l’intérieur, dans une denrée ou une fibre animale. Une photo de l’aile posée permet de séparer l’hôte de passage du véritable suspect.' },
    { q: 'Quel est votre tarif contre les mites à Ville-d’Avray ?', a: 'Comptez **120 € TTC** pour une seule pièce, cuisine ou penderie. Une villa, plusieurs chambres ou un local d’activité demandent un devis, gratuit et établi d’après photos. La page [tarifs mites](/tarifs/mites) en donne les bases.' },
    { q: 'J’ai un appartement à la Prairie : faut-il démonter la cuisine ?', a: 'Non. Nous retirons les tablettes, parfois une plinthe amovible, pour atteindre les trous et les joints. L’électroménager se déplace si les raccords le permettent. Le meuble reste en place.' },
    { q: 'Ma cave près de l’étang est humide : protège-t-elle les tapis des mites ?', a: 'Ne comptez pas dessus. Un vieux tapis entreposé à la cave fait partie des sources classiques citées par l’université du Kentucky. Nettoyez-le, emballez-le hermétiquement et contrôlez-le. S’il montre des fourreaux de soie, laissez-le où il est et appelez-nous.' },
    { q: 'Comment protéger un étui d’instrument doublé de feutre ?', a: 'Aspirez la doublure et les angles, regardez sous les pièces mobiles, puis refermez. Le feutre de laine figure au menu des larves. Un instrument joué chaque semaine ouvre l’étui à la lumière ; celui que l’on a remisé mérite un contrôle à chaque saison.' },
    { q: 'Pourquoi les papillons sont-ils plus visibles le soir ?', a: 'La mite alimentaire se remarque alors autour des lampes et sur les murs clairs. La mite des vêtements fait l’inverse : elle fuit la lumière. Observer ce comportement aide déjà à trancher entre les deux.' },
    { q: 'Je vends ma maison et des mites sont apparues : que faire avant les visites ?', a: 'Isolez les lainages, retirez les denrées, puis faites traiter. Une maison en partie vidée s’inspecte mieux. L’attestation indique l’espèce, les pièces concernées et la date, ce qui permet de répondre clairement à un acheteur.' },
    { q: 'Les coussins et plaids du salon sont-ils concernés ?', a: 'Oui dès qu’ils contiennent de la laine, de la soie ou des plumes. Ouvrez la fermeture d’une housse et regardez les coutures. Un plaid utilisé chaque soir est peu exposé ; celui qui décore le dossier du fauteuil depuis des années l’est davantage.' },
    { q: 'Peut-on sauver une robe ancienne attaquée par des larves ?', a: 'Dans bien des cas, l’attaque peut être arrêtée ; les trous, eux, demandent une reprise. Le froid convient aux étoffes fragiles : sac étanche, au moins deux semaines entre −18 et −20 °C. Le nettoyage à sec est une autre voie si l’étiquette l’admet.' },
    { q: 'Quels aliments vérifier quand tout est rangé dans des boîtes ?', a: 'Ce qui n’y est pas : croquettes, graines, thé, chocolat, tisanes, épices, fleurs séchées, apéritif ouvert dans le salon. Vérifiez aussi l’intérieur des boîtes : un aliment déjà porteur d’œufs y poursuit son histoire.' },
    { q: 'Où les larves de cuisine vont-elles après avoir mangé ?', a: 'Vers le haut. Elles quittent la denrée et rejoignent l’angle du mur et du plafond, ou une fente, pour tisser leur cocon. Voilà pourquoi un placard vidé ne suffit pas toujours, et pourquoi notre traitement va jusqu’en haut de la pièce.' },
    { q: 'Un aspirateur puissant peut-il régler le problème à lui seul ?', a: 'Il retire ce qu’il atteint : larves, œufs, cocons visibles. Il ne trouve pas la source et ne passe pas derrière un caisson. Videz-le dehors après usage. Si les insectes persistent, c’est que l’arrière-plan reste occupé.' },
    { q: 'Le congélateur de la maison convient-il pour des textiles ?', a: 'S’il descend au moins à **−18 °C** et si le vêtement est emballé dans un sac étanche, oui, pendant deux semaines minimum. Évitez de l’ouvrir sans cesse. Pour des volumes importants, demandez-nous comment procéder.' },
    { q: 'Que penser des anneaux de cèdre et des sprays parfumés ?', a: 'Qu’ils décorent l’armoire. Le cèdre agit rarement, d’après l’université du Kentucky, et un parfum ne touche pas des larves déjà nourries. Une penderie propre, claire et peu remplie donne de meilleurs résultats.' },
    { q: 'Je retrouve des boules antimites dans un grenier : est-ce encore autorisé ?', a: 'Pas si elles contiennent du paradichlorobenzène, que l’Union européenne interdit comme biocide depuis **2008**. Ne les remettez pas près de vos vêtements. Nous vous dirons comment traiter le foyer autrement.' },
    { q: 'Mes trous viennent-ils des mites ou des anthrènes ?', a: 'Regardez le décor. Fils, tubes et crottes colorées : mites. Mues velues, aucune soie : anthrènes. Les deux aiment la laine et peuvent se croiser. [Origine et traitement de l’anthrène](/blog/anthrenes-origine-traitement) vous aidera à comparer.' },
    { q: 'Une allergie dans la famille change-t-elle votre façon de traiter ?', a: 'Oui. Des réactions allergiques sont possibles avec la mite des vêtements, qui ne pique pas et ne transmet pas de maladie connue. Prévenez-nous : nous donnons la priorité à l’aspiration, à la vapeur et au froid, et nous organisons l’aération.' },
    { q: 'Faut-il traiter toutes les pièces d’une grande maison ?', a: 'Toutes celles qui ont des lainages, des tapis ou des denrées se regardent. Seules celles qui montrent un indice se traitent, avec leurs abords. Le devis distingue les deux, pour que vous sachiez ce que vous payez.' },
    { q: 'Traitez-vous aussi les mites à Sèvres, Versailles ou Marnes-la-Coquette ?', a: 'Oui, ainsi que dans les autres communes limitrophes : [Sèvres](/mites/sevres), [Versailles](/mites/versailles), [Marnes-la-Coquette](/mites/marnes-la-coquette), [Chaville](/mites/chaville), [Saint-Cloud](/mites/saint-cloud) et [Viroflay](/mites/viroflay). Ailleurs, consultez [l’ensemble des villes](/services/mites).' },
    { q: 'Quelles photos vous envoyer depuis Ville-d’Avray ?', a: 'Trois plans : l’insecte ou le trou, le meuble ouvert, la pièce entière. Ajoutez une ligne sur ce qui se trouve au-dessus et au-dessous. Par WhatsApp ou au **07 68 07 72 19**, vous obtenez un avis et un devis gratuit.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Ville-d’Avray', 'étangs, Fontaine du Roy, château de Thierry, la Ronce et la Prairie, occupation des sols'),
    UKY_612,
    UKY_609,
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    WIKI_TINEOLA,
    EH_FROID,
    WIKI_PDB,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Ville-d’Avray (92410) : le tableau résumé en 7 touches',
      points: [
        '**Au premier plan**, le papillon : il alerte, il ne mange pas.',
        '**Au second plan**, la source : denrée sèche, lainage, plume ou tapis.',
        '**Au fond**, les cocons : trous de tablette, plinthes, angle du plafond.',
        '**Hors cadre**, l’oublié : cave, grenier, garage, nid vide sous les tuiles.',
        '**Le prix** : à partir de 120 € TTC, sur devis pour une maison ou un local ([tarifs](/tarifs/mites)).',
        '**Les moyens** : tri, aspiration, vapeur sèche, froid, insecticide limité aux fentes.',
        '**Le contact** : 7j/7, sans surcoût d’horaire, même en urgence ; garantie d’un an.',
      ],
    },
    barometre: 'Nos chiffres ne sont pas peints de mémoire : leurs sources sont affichées plus bas. Pour un portrait complet de chaque espèce, lisez [les mites alimentaires dans la cuisine](/blog/mites-alimentaires-cuisine) puis [les mites des vêtements, origine et traitement](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'L’image de votre insecte ne correspond à rien de tout cela ? Essayez [notre identification en photos](/identifier-nuisible) : mites, anthrènes et autres petites bêtes y sont présentées côte à côte.',
    methodes: {
      titre: 'Les outils de l’élimination des mites, du plus léger au plus appuyé',
      intro: 'On ne retouche pas une soie comme un meuble de cuisine. Le technicien choisit selon la matière et selon la profondeur à atteindre, puis vous explique son choix.',
      items: [
        { t: 'La main et l’œil', x: 'Ouvrir, trier, secouer, comparer. Ce travail lent retire du tableau l’aliment ou l’étoffe qui faisait vivre les larves. Sans lui, les autres outils ne font que passer.' },
        { t: 'L’aspirateur à embout fin', x: 'Pour les détails : rainure, charnière, dos de tiroir, bordure de tapis, angle haut. Il précède toujours la chaleur, afin qu’elle touche la surface et non la poussière.' },
        { t: 'La vapeur sèche', x: 'Un aplat de chaleur posé lentement sur les bois, les joints et les tapis résistants. Rien ne reste après son passage, ni humidité notable ni produit.' },
        { t: 'Le froid', x: 'Pour les matières fines. La pièce est enveloppée, maintenue à basse température deux semaines ou plus, puis ramenée doucement à la chaleur ambiante.' },
        { t: 'L’insecticide, au trait fin', x: 'Une application précise dans les fissures quand des larves se sont dispersées. Il est manié par un technicien Certibiocide et vous connaissez à l’avance le temps d’attente avant de revenir.' },
      ],
    },
    pourquoi: {
      titre: 'Ce qu’apporte notre société de désinsectisation à Ville-d’Avray',
      items: [
        { t: 'Une vue d’ensemble', x: 'Le technicien ne s’arrête pas à la pièce où l’insecte a été vu. Il demande ce qui se trouve derrière, dessous et au-dessus.' },
        { t: 'Le respect des matières', x: 'Parquet ancien, tapis noué, fourrure, soie : chaque support a sa méthode, et certaines pièces relèvent d’un nettoyeur spécialisé.' },
        { t: 'Un montant connu', x: 'Il est fixé avant le déplacement et ne bouge pas avec l’heure ou le jour.' },
        { t: 'Un technicien qualifié', x: 'Certibiocide en poche, il évite l’insecticide quand la chaleur ou le froid conviennent.' },
        { t: 'De la retenue', x: 'Véhicule banalisé sur demande, échanges directs avec vous, aucun commentaire sur votre intérieur.' },
        { t: 'Un travail suivi', x: 'Attestation, pièges témoins, garantie d’un an avec nouveau passage si besoin.' },
      ],
    },
    attente: {
      titre: 'Avant le passage à Ville-d’Avray : ne touchez pas trop au tableau',
      faire: [
        'Prendre une **vue d’ensemble** de la pièce avant de déplacer les meubles.',
        'Garder la **denrée suspecte** dans un sac noué, hors de la cuisine.',
        'Glisser l’**étoffe trouée** dans un sac étanche, à part.',
        'Éclairer l’**angle du plafond** à la lampe et noter ce qui s’y trouve.',
        'Rouvrir une fois la **cave ou le grenier** pour repérer tapis et plumes.',
      ],
      eviter: [
        'Repeindre ou **reboucher** un trou d’étagère où logent des cocons.',
        'Asperger la penderie d’un **produit du commerce**.',
        'Battre un **tapis atteint** sur le balcon, au-dessus des voisins.',
        'Suspendre un **manteau retrouvé** parmi les vêtements propres.',
        'Garder un **bouquet d’épis** parce qu’il paraît intact.',
      ],
      note: 'Une aile, deux couleurs ou une seule ? [Mites de cuisine et mites de penderie : les différences](/blog/mites-alimentaires-ou-mites-des-vetements-difference) vous aide à choisir le bon tableau avant d’appeler.',
    },
    tarifsIntro: 'À Ville-d’Avray, le devis suit les quatre plans : ce qui est visible, le mobilier à reprendre, les fentes à traiter, les annexes à contrôler. Il est gratuit et se fait en général d’après vos images.',
    garantie: {
      titre: 'Et si des mites reviennent dans le tableau ? La garantie à Ville-d’Avray',
      paras: [
        'Un dernier papillon peut traverser la scène après le traitement : son cocon était déjà tissé. Laissez les pièges témoins où ils sont et notez sa venue. Seule une suite, avec larves ou dégâts neufs, change l’analyse.',
        'La garantie couvre **un an**. Le technicien revient si besoin, reprend le fond et le hors-cadre, et corrige ce qui doit l’être. Elle repose aussi sur vos gestes : provisions en bocaux étanches, lainages rangés propres et secs.',
      ],
    },
    pros: {
      titre: 'Ville-d’Avray côté métiers : protéger réserves et textiles des mites',
      intro: 'Commerces du centre, établissements d’accueil, salles et écoles : dans un local professionnel, l’arrière-plan s’appelle réserve, vestiaire ou lingerie.',
      items: [
        { t: 'Traiteurs, boulangers, restaurateurs', x: 'Le règlement (CE) n° 852/2004 encadre l’hygiène des denrées et demande de lutter contre les organismes nuisibles. Contrôle des stocks secs, traitement des fissures, suivi par pièges et compte rendu.' },
        { t: 'Résidences pour aînés', x: 'Couvertures, gilets, fauteuils : nous privilégions la vapeur et le froid, nous intervenons chambre par chambre et nous prévenons l’équipe des consignes à tenir.' },
        { t: 'Lieux de musique et de scène', x: 'Étuis, housses, costumes et tentures se vérifient hors période d’utilisation. Le feutre et la laine y sont nos premiers points d’attention.' },
        { t: 'Agences et gestionnaires', x: 'Logement entre deux occupants, maison mise en vente : inspection rapide, traitement ciblé si un indice apparaît, attestation datée au dossier.' },
      ],
    },
    prevention: {
      titre: 'Garder un intérieur sans mites à Ville-d’Avray : cinq coups d’œil réguliers',
      items: [
        { t: 'L’œil sur les couvercles', x: 'Chaque denrée sèche dans un récipient qui se visse ou se clipse. Le reste du sachet compris.' },
        { t: 'L’œil sur les cols', x: 'Avant de ranger une saison, regardez cols, poignets et revers. Lavez, même sans tache apparente.' },
        { t: 'L’œil sous les meubles', x: 'Décalez canapé, lit et buffet plusieurs fois dans l’année pour aspirer ce que l’on ne voit jamais.' },
        { t: 'L’œil sur le décor', x: 'Fleurs séchées, épis, plumes, chapeaux accrochés au mur : ces objets se dépoussièrent et se contrôlent.' },
        { t: 'L’œil vers le toit', x: 'Une fois la saison des nids terminée, faites retirer celui qui est abandonné. Moins de plumes, moins de larves.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Ville-d’Avray (92410) : un gros plan, un appel',
      paras: [
        'Un trousseau de fête percé la veille d’une cérémonie, des larves dans la réserve d’un commerce, un tapis de famille qui se défait : envoyez le gros plan sur WhatsApp, puis appelez. En **urgence**, nous vous donnons d’abord les gestes qui limitent la perte.',
        'Le **07 68 07 72 19** fonctionne tous les jours de la semaine. Un **exterminateur de mites** étudie vos images, donne le prix du traitement et prévoit sa venue à Ville-d’Avray, dimanche compris.',
      ],
    },
    mairieNote: 'La **mairie** de Ville-d’Avray n’a pas à intervenir dans un logement privé touché par les mites. Votre interlocuteur est le **syndic** en résidence, le **bailleur** en location. Pour un bâtiment insalubre ou abandonné, un signalement au service d’hygiène garde tout son sens.',
  },
}

export default fiche
