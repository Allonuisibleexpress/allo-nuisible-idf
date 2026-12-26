// Mites à Lieusaint (25/12/2026). Angle : les échelles. Une borne marque ici le départ d’une ligne mesurée en 1798 pour établir le mètre ; on regarde l’infestation à quatre échelles, le millimètre (la fente), le centimètre (l’insecte), le mètre (le meuble) et la dizaine de mètres (le logement, l’immeuble), car chaque erreur vient d’une échelle oubliée.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/lieusaint.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('77251', 'Lieusaint')
const INSEE = { label: 'Insee, dossier complet, Lieusaint (77251) : logements par type et époque de construction, composition des ménages, capacité hôtelière, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77251' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Une petite pyramide de pierre rappelle, à Lieusaint, l’une des mesures qui ont servi à établir le mètre. Gardons cet instrument en main. Un cocon de mite se loge dans quelques millimètres, l’insecte tient sur un centimètre, le foyer dans un mètre de placard, et la recherche s’étend parfois à tout l’immeuble. Regarder à une seule de ces échelles, c’est manquer les trois autres.',
  societe: {
    titre: 'Société de désinsectisation à Lieusaint (77127) : les mites, du millimètre au logement entier',
    paras: [
      'On nous montre un papillon : c’est l’échelle du **centimètre**. On nous montre une étagère : c’est celle du **mètre**. Entre les deux et au-delà, il manque encore l’essentiel. La rainure où le cocon est tissé échappe au regard parce qu’elle est trop petite ; le sac de graines du garage, parce qu’il est trop loin. Le travail de notre **société de désinsectisation** consiste à changer d’échelle au bon moment.',
      'Deux insectes portent le même nom. La **mite alimentaire** se développe dans la farine, le riz, les fruits secs, le chocolat ou les croquettes. La **mite des vêtements** vit de laine, de soie, de fourrure, de feutre et de plumes. La différence se voit au centimètre, sur l’aile : bicolore pour la première, dorée et unie pour la seconde. Une photo nette, prise de près, nous permet de vous répondre avant toute visite.',
      'Lieusaint étend ses **14 017 habitants** sur près de **12 km²** (Insee), du vieux bourg aux immeubles de Carré Sénart. Nos techniciens **Certibiocide** y viennent depuis Saint-Maurice par la Francilienne, sept jours sur sept. Vous cherchez un insecte qui vous pique la nuit ? Il ne s’agit pas d’une mite : consultez [punaises de lit à Lieusaint](/punaises-de-lit/lieusaint). Pour un sac rongé avec des crottes autour, voyez [dératisation à Lieusaint](/deratisation/lieusaint).',
    ],
  },
  chiffres: [
    { valeur: '12 à 14 mm', texte: 'c’est la taille d’une larve de mite alimentaire. Assez pour être vue sur un plafond clair, trop peu pour être remarquée dans un paquet de flocons.', source: WIKI_PLODIA },
    { valeur: '7 à 10 mm', texte: 'pour la mite des vêtements adulte : à cette échelle, il faut s’approcher, déplier les manches et retourner le col.', source: WIKI_TINEOLA },
    { valeur: '70,6 %', texte: 'des résidences principales de Lieusaint ont été achevées entre 1991 et 2020 : des logements récents, avec placards intégrés et cuisines à fixer au mur.', source: INSEE },
    { valeur: '36,4 %', texte: 'des ménages comptent une seule personne : un kilo de farine y dure longtemps, et un paquet qui dure se surveille.', source: INSEE },
  ],
  quartiers: {
    titre: 'Mites à Lieusaint : à chaque secteur son échelle de recherche',
    intro: 'Entre la rue de Paris, la gare et les canaux, les logements n’ont ni le même âge ni la même taille. Nous n’y sortons pas la même loupe.',
    zones: [
      {
        nom: 'Le vieux bourg, l’échelle du millimètre',
        texte: 'Le long de la **rue de Paris**, l’ancienne route nationale, on trouve des maisons de pierre et leurs caves. Lames de parquet disjointes, plinthes décollées, placard bâti dans l’épaisseur d’un mur : c’est par la **fente** que l’on commence. Poussières de laine et poils peuvent s’y accumuler, à l’abri de la lumière. L’embout fin de l’aspirateur passe avant tout produit, sinon celui-ci se dépose sur la poussière au lieu d’atteindre les larves.',
      },
      {
        nom: 'La gare de Lieusaint-Moissy, l’échelle de l’immeuble',
        texte: 'Autour du **RER D** et du T Zen, les résidences partagent des couloirs, des gaines et des caves. Une mite alimentaire en vol ne connaît pas les numéros de porte. Quand vos bocaux sont clos et vos étagères nettes, il faut reculer de dix mètres et regarder le palier. Deux cuisines infestées de part et d’autre d’une cloison forment un seul foyer, et un passage coordonné vaut mieux que deux passages espacés.',
        photo: photoVille('lieusaint', 'gare.jpg', 'La gare de Lieusaint-Moissy vue du côté de Lieusaint', 'La **gare de Lieusaint-Moissy** : dans les résidences proches, la recherche des mites alimentaires peut s’étendre au palier et aux gaines.', 'Poudou99', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:TZEN-L1-Gare-Lieusaint-Moissy_IMG_8816.JPG'),
      },
      {
        nom: 'Les canaux de Carré Sénart, l’échelle du meuble',
        texte: 'Au bord de l’eau, des appartements récents, avec cuisine équipée et rangement à portes coulissantes. Les murs sont lisses ; ce sont les **meubles** qui offrent des cachettes. Perçage de taquet, dos de caisson, rail de penderie, charnière invisible : sur un mètre linéaire de placard, un technicien vérifie une dizaine de points. On voit le meuble, il regarde ce qui le fait tenir.',
        photo: photoVille('lieusaint', 'canal.jpg', 'Des immeubles au bord du canal central de Carré Sénart, à Lieusaint', 'Le **canal central de Carré Sénart** : dans les cuisines équipées des immeubles récents, les cocons de mites se logent dans les perçages des meubles.', 'Poudou99', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Canaux_de_Carr%C3%A9_S%C3%A9nart_-_Canal_Sud_et_canal_central_Sud_-_IMG_0102.jpg'),
      },
      {
        nom: 'Le pôle de Carré Sénart, l’échelle du local',
        texte: 'Bureaux, école d’ingénieurs, théâtre, centre commercial : les surfaces s’agrandissent, pas les insectes. Dans une réserve de restaurant ou un vestiaire, chercher au hasard prendrait la journée. On découpe donc le local en zones, on place des **pièges à phéromones** à intervalles réguliers, et les captures montrent où resserrer. Les mâles désignent un secteur ; la lampe et les mains font le reste.',
        photo: photoVille('lieusaint', 'carre-senart.jpg', 'Un immeuble de bureaux à Carré Sénart, sur la commune de Lieusaint', 'Les bureaux de **Carré Sénart** : dans un grand local, des pièges répartis par zones aident à localiser les mites avant le traitement.', 'Poudou99', 'CC BY 4.0', 'https://commons.wikimedia.org/wiki/File:Carr%C3%A9-S%C3%A9nart_-_2019-04-30_-_IMG_0209.jpg'),
      },
      {
        nom: 'La borne et les maisons côté plaine',
        texte: 'Les terres cultivées couvrent encore **39 %** de la commune, d’après Wikipédia. Dans un pavillon, l’échelle utile est celle de la **parcelle** : cuisine, garage, abri, combles. Les réserves pour les poules, les oiseaux ou le chien peuvent attendre à vingt mètres de l’évier et fournir pourtant les papillons que l’on y voit. Le grain dans le champ n’est pas en cause ; celui que l’on a mis en sac l’est peut-être.',
        photo: photoVille('lieusaint', 'borne.jpg', 'La borne en pierre du terme boréal, à Lieusaint', 'Le **terme boréal** de Lieusaint, repère d’une mesure de 1798 : dans une maison, la distance entre le papillon et le foyer peut surprendre.', 'Parisette', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Base_lieusaint.JPG'),
      },
    ],
  },
  especes: {
    titre: 'Reconnaître les mites à Lieusaint : quatre photos, un centimètre',
    intro: 'Posez une pièce de monnaie à côté de l’insecte avant de le photographier : la taille devient lisible. Ces quatre images vous disent ensuite quels détails comparer.',
    items: [
      {
        nom: 'Deux couleurs sur une aile',
        texte: 'Le premier tiers est **gris clair**, le reste tire sur le **cuivre**. Cette coupure nette est sa signature. Il s’agit de la **pyrale des fruits secs**, ou mite alimentaire. Une femelle pond de 100 à 300 œufs : à partir d’un seul centimètre d’insecte, on peut perdre un mètre de provisions.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : la limite entre le gris et le cuivre se voit à l’œil nu, même sur un insecte aussi petit.' },
      },
      {
        nom: 'Un corps sec sur la tablette',
        texte: 'Mort, l’insecte paraît plus petit et plus terne. La coupure des ailes, elle, résiste. Passez alors au millimètre : un fil tendu entre deux grains, une poudre agglomérée, un pointillé sombre dans la semoule. Ces signes disent si la tablette est un **lieu de vie** ou un simple point de chute.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** en gros plan : la soie et les grumeaux alentour comptent plus que l’insecte.' },
      },
      {
        nom: 'Un reflet blond qui s’échappe',
        texte: 'Plus menue, sans aucun dessin, la **mite des vêtements** trotte vers l’ombre dès que l’on ouvre l’armoire. Elle ne vient pas à la lampe. Elle ne mange pas non plus : ses larves, blanc crème, atteignent environ **1,3 cm** et se chargent de tout. Notez le vêtement d’où elle est partie, il servira de point de départ.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements**, un centimètre au plus : uniforme, dorée, elle fuit la lumière au lieu de s’en approcher.' },
      },
      {
        nom: 'Une étoffe vue de très près',
        texte: 'À un mètre, le manteau semble intact. À dix centimètres, la surface est râpée ; à un centimètre, on distingue des **grains de la couleur du fil** et des bouts de fourreau en soie. Regardez le revers, le col et la couture d’épaule en lumière rasante. Une petite dépouille velue, sans soie, fait penser à l’anthrène.',
        photo: { ...PH_DEGATS, legende: 'Une **laine abîmée par les mites** : les crottes, minuscules, prennent la couleur du tissu et passent inaperçues.' },
      },
    ],
  },
  local: {
    titre: 'Où naissent les mites à Lieusaint, et pourquoi on cherche à la mauvaise échelle',
    paras: [
      'Première erreur : regarder **trop grand**. On décide de nettoyer toute la maison en un week-end. On vide, on lave, on déplace, et le vrai foyer, une boîte de noix de cinq cents grammes, traverse l’opération sans être ouvert. Une infestation de cuisine tient d’abord dans un contenant. Tant que chaque paquet n’a pas été ouvert et examiné, le reste du ménage n’a pas d’effet sur le cycle.',
      'Deuxième erreur : regarder **trop petit**. On trouve la farine infestée, on la jette, on se croit quitte. Mais la larve repue ne reste pas dans la farine. Elle marche jusqu’à l’angle du mur et du plafond, y file son cocon et en sort ailée. La distance se compte alors en mètres. C’est pourquoi l’inspection suit toujours deux cercles : le meuble, puis le volume de la pièce, plafond compris.',
      'Troisième erreur : oublier l’échelle du **temps**. Le cycle de la mite alimentaire peut se boucler en 25 jours si la pièce est chaude, durer 50 jours dans un cas typique et s’étirer jusqu’à 300. Celui de la mite des vêtements va d’un mois à deux ans. Une semaine sans papillon ne prouve donc rien. À l’inverse, un papillon trois semaines après un traitement n’annonce pas un échec : il peut venir d’un cocon antérieur.',
      'Lieusaint a connu un autre changement de taille : **200 résidences principales en 1982, 5 470 en 2023** (Insee). Dans une ville qui a grandi ainsi, on emménage dans du neuf avec des affaires qui, elles, ont une histoire. La cuisine peut avoir cinq ans, et le tapis quarante. Une mite des vêtements vient du second, jamais de la première. Regardez l’âge des **objets** plutôt que celui des murs.',
    ],
  },
  intervention: {
    titre: 'Notre traitement contre les mites à Lieusaint (77127), une mesure après l’autre',
    etapes: [
      { t: 'Le centimètre : nommer l’insecte', x: 'Une photo de près, avec un repère de taille, suffit pour commencer. L’espèce connue, nous vous annonçons un prix, **dès 120 € TTC** pour une pièce, et un devis gratuit si plusieurs pièces ou un local professionnel sont concernés ([le détail des prix](/tarifs/mites)).' },
      { t: 'Le mètre : délimiter le foyer', x: 'Le technicien ouvre le meuble suspect et ses voisins immédiats, paquet par paquet ou cintre par cintre. Il s’éloigne ensuite, par étapes, jusqu’à ne plus trouver ni soie, ni larve, ni crotte. Cette limite fixe la surface du traitement.' },
      { t: 'Le millimètre : traiter les fentes', x: '**Aspiration** des rainures et des perçages, **vapeur sèche** sur les étagères, les plinthes et les textiles qui la tolèrent, **insecticide professionnel** dans les interstices si nécessaire. Les denrées, les habits et la literie n’en reçoivent jamais. Les pièces fragiles sont orientées vers le **froid**.' },
      { t: 'Le logement : mesurer le résultat', x: 'Les pièges à phéromones comptent les mâles restants. Nous vous laissons les règles de rangement et, sur demande, une attestation. Si l’activité reprend dans l’année, la **garantie** prévoit un nouveau passage si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Lieusaint (77127) : cinq erreurs d’échelle, en situations types',
    cas: [
      { t: 'Trop près : la même étagère, encore et encore', x: 'Situation type : l’étagère des farines a été lavée quatre fois, elle est irréprochable. Le foyer se trouve à deux mètres, dans le tiroir des tisanes et des épices. Nous élargissons au reste de la cuisine, puis nous traitons les angles du plafond au-dessus des deux meubles.' },
      { t: 'Trop loin : tout l’appartement vidé', x: 'Imaginons un salon encombré de sacs, des placards nus et une famille épuisée. Dans ce tas, presque rien n’avait de rapport avec les mites. On remet de l’ordre par matière : ce qui se mange, ce qui vient d’un animal, le reste. Seuls les deux premiers tas méritent l’examen.' },
      { t: 'La poussière sous le parquet', x: 'Dans une maison ancienne, des larves apparaissent au ras des lames, alors que les lainages sont propres. Des poils et des fibres de laine se sont tassés dans les joints. L’aspiration lente, suivie d’un traitement ciblé des fentes, vise l’échelle que le balai ne touche pas.' },
      { t: 'Le garage à vingt mètres', x: 'Cas imaginé côté plaine : un bidon de graines mal fermé, une porte qui donne sur la cuisine. Les papillons entrent le soir et l’on accuse les céréales des enfants. Le sac est évacué, le garage inspecté, la cuisine surveillée par un piège.' },
      { t: 'Le stock d’un commerce', x: 'Une centaine de références, trois papillons, et la tentation de tout fermer. On procède par zones : pièges répartis, lots les plus anciens ouverts en premier, périmètre resserré autour des captures. Le traitement porte sur les rayonnages vides, hors présence du public.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Lieusaint : la facture se règle à quelle échelle, le logement ou l’immeuble ?',
    paras: [
      'À l’échelle du **placard et de la penderie**, c’est l’occupant qui paie. Les mites y arrivent avec des courses, un vêtement, un tapis, c’est-à-dire avec ce qui lui appartient. Cela vaut pour le locataire comme pour le propriétaire, et l’ancienneté du bail n’y change rien.',
      'À l’échelle du **logement remis en location**, la loi du 6 juillet 1989 (article 6) fixe une obligation au bailleur : un logement décent, sans infestation d’espèces nuisibles et parasites. Si les mites étaient là le jour des clés, faites-le constater par écrit, photos datées à l’appui. À Lieusaint, **53 %** des ménages sont locataires (Insee), et c’est au moment d’emménager que la preuve est la plus simple à réunir.',
      'À l’échelle de l’**immeuble**, enfin, les parties communes dépendent du syndic ou du bailleur. Le passage d’une entreprise de désinsectisation y compte parmi les charges récupérables. Pour savoir où s’arrête l’une et où commence l’autre, lisez [qui paie contre les nuisibles en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien faut-il prévoir pour un traitement anti-mites à Lieusaint ?', a: 'Le prix débute à **120 € TTC** pour une seule pièce. Au-delà, une maison entière, un commerce ou plusieurs foyers font l’objet d’un devis gratuit. Il est établi sur photo et ne bouge pas le week-end ([tarifs mites](/tarifs/mites)).' },
    { q: 'Comment photographier un insecte aussi petit ?', a: 'Posez-le sur une feuille blanche, avec une pièce de monnaie à côté, et approchez-vous sans utiliser le zoom. Deux images valent mieux qu’une : l’aile de près, puis l’endroit où il se trouvait. Un petit film de l’insecte en mouvement aide aussi.' },
    { q: 'Mon appartement de Carré Sénart est récent : comment des mites ont-elles pu entrer ?', a: 'Avec un achat ou un carton. La construction n’y est pour rien. Une denrée peut être infestée avant d’arriver en rayon, et un lainage ancien peut voyager avec des œufs. Regardez en priorité ce qui est entré chez vous au cours des derniers mois.' },
    { q: 'J’habite une maison du vieux bourg : dois-je faire traiter le parquet ?', a: 'Seulement si l’inspection y trouve des larves, de la soie ou des crottes. Des joints ouverts remplis de poussière de laine peuvent nourrir quelques larves. Une aspiration minutieuse vient en premier ; le traitement des fentes suit si elle ne suffit pas.' },
    { q: 'Les champs autour de Lieusaint envoient-ils des mites dans les maisons ?', a: 'Rien ne permet de l’affirmer. La mite alimentaire qui vole chez vous s’est très probablement développée dans une denrée stockée. Contrôlez les sacs de graines et de nourriture animale avant de soupçonner la plaine.' },
    { q: 'Je suis locataire près de la gare et mon voisin a des mites : que faire ?', a: 'Fermez vos denrées en bocal, posez un piège pour savoir si des mâles circulent chez vous, puis prévenez ensemble le gestionnaire par écrit. Un traitement des deux logements dans la même période est plus logique que deux interventions sans lien.' },
    { q: 'Nous sommes seuls ou à deux : faut-il vraiment tout transvaser ?', a: 'Oui, surtout dans ce cas. Moins on est à table, plus un paquet reste ouvert longtemps. Préférez de petits conditionnements et versez-les dès l’achat dans un contenant à joint. Un kilo oublié pendant un an est un terrain idéal.' },
    { q: 'À quelle distance du foyer peut-on trouver des cocons ?', a: 'Il n’existe pas de chiffre fiable à vous donner. La larve de mite alimentaire quitte sa nourriture et monte vers un angle, parfois plusieurs meubles plus loin que prévu. Nous examinons par principe tout le plafond de la pièce, et pas seulement la partie située au-dessus du placard.' },
    { q: 'Un paquet neuf et scellé peut-il contenir des mites ?', a: 'Oui. L’infestation peut précéder l’achat. Regardez à travers l’emballage quand il est transparent, et surtout au moment d’ouvrir : des fils, des grains collés ou une larve suffisent à condamner le paquet. Mettez-le dans un sac noué et sortez-le.' },
    { q: 'Les trous de 2 mm dans mon tee-shirt sont-ils dus aux mites ?', a: 'Tout dépend de la fibre. Les larves recherchent des matières **animales** : laine, soie, fourrure, plume, feutre, cuir. Si l’étiquette n’en mentionne aucune, cherchez une autre cause, accroc, frottement ou lavage. Envoyez-nous une photo en cas de doute.' },
    { q: 'Quelle taille fait une larve de mite des vêtements ?', a: 'Elle grandit jusqu’à environ **1,3 cm**. Elle est blanc crème et se tient sous un voile ou dans un petit tube de soie, contre la fibre. On la remarque moins que ses traces : tissu râpé, grains colorés, fils collés dans une couture.' },
    { q: 'Le froid peut-il remplacer votre visite ?', a: 'Pour un objet, oui ; pour une pièce, non. Un lainage passe **deux semaines ou plus entre −18 et −20 °C**, en sac étanche. Un petit sachet de graines demande quatre jours à −18 °C. Le congélateur n’a aucune action sur la penderie ni sur les cocons du plafond.' },
    { q: 'Combien de temps attendre avant de dire que c’est fini ?', a: 'Au moins la durée d’un cycle. Pour la mite alimentaire, on compte **30 à 300 jours** selon la chaleur, avec une valeur typique de 50. Pour celle des vêtements, il faut rester attentif plusieurs mois. Les pièges donnent une réponse plus sûre que l’impression.' },
    { q: 'La mite des vêtements vit-elle aussi dans les tapis ?', a: 'Oui, dès qu’ils contiennent de la laine. Les bords et la face cachée sous un meuble sont touchés avant le centre, où l’on marche. Un ancien tapis roulé à la cave peut entretenir le problème pendant longtemps.' },
    { q: 'Vos produits touchent-ils ma vaisselle et mes aliments ?', a: 'Non. Les placards sont vidés avant, et l’application se limite aux fentes. Nous vous précisons quand remettre vos affaires en place. Si l’aspiration et la vapeur sèche suffisent, aucun insecticide n’est employé.' },
    { q: 'Les bombes insecticides du commerce règlent-elles le problème ?', a: 'Non. Elles tuent des papillons, à l’échelle où on les voit, et laissent les larves dans le paquet ou sous le tapis. Les employer dans un placard à provisions pose en plus un problème d’hygiène. L’université du Kentucky recommande de rechercher l’aliment infesté.' },
    { q: 'Les mites sont-elles un signe de saleté ?', a: 'Non. Un paquet infesté avant l’achat ou une écharpe oubliée peuvent concerner un intérieur très soigné. Le ménage rend la recherche plus facile, c’est tout. Nous pouvons d’ailleurs venir avec un véhicule banalisé si vous le demandez.' },
    { q: 'Y a-t-il un danger pour les enfants ?', a: 'Ces insectes ne piquent pas et ne sont pas connus pour transmettre une maladie. On jette néanmoins tout aliment souillé. La mite des vêtements peut provoquer des réactions allergiques chez certaines personnes ; si vous en suspectez une, parlez-en à un médecin.' },
    { q: 'Quelles communes voisines de Lieusaint couvrez-vous ?', a: 'Nos techniciens vont aussi à [Combs-la-Ville](/mites/combs-la-ville), à [Moissy-Cramayel](/mites/moissy-cramayel) et à [Savigny-le-Temple](/mites/savigny-le-temple). La page [service mites](/services/mites) présente la méthode et l’ensemble des villes.' },
    { q: 'Comment obtenir un rendez-vous ?', a: 'Par téléphone au **07 68 07 72 19** ou sur WhatsApp, avec une photo. Dites-nous la pièce touchée, sa taille approximative et depuis quand vous voyez les insectes. Un **exterminateur** de l’équipe vous répond avec un prix et une date.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Lieusaint', 'terme boréal, quartiers, canaux de Carré Sénart, rue de Paris, transports, occupation des sols'),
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
      titre: 'Se débarrasser des mites à Lieusaint (77127) : l’essentiel en 7 mesures',
      points: [
        '**1 cm** : la taille de l’insecte ; sa couleur dit s’il vise la cuisine ou la penderie.',
        '**1 paquet ou 1 lainage** : c’est là que tout commence, et là qu’il faut remonter.',
        '**Quelques millimètres** : la place que demande un cocon dans une rainure ou un perçage.',
        '**1 pièce** : dès 120 € TTC ; plusieurs pièces ou un local, sur devis ([prix](/tarifs/mites)).',
        '**0 insecticide** sur les denrées, les vêtements et la literie.',
        '**7 jours sur 7**, sans majoration le soir ou le week-end, y compris en urgence.',
        '**1 an** de garantie après le traitement, avec nouveau passage si besoin.',
      ],
    },
    barometre: 'Tailles, durées, températures : chaque mesure citée ici renvoie à une source publique, listée au bas de la page. Nos articles vont plus loin sur [la mite de cuisine](/blog/mites-alimentaires-cuisine) et sur [la mite des lainages](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'La taille ou l’allure ne correspond pas ? Votre insecte n’est peut-être pas une mite. Comparez-le sur notre page [identifier un nuisible](/identifier-nuisible).',
    methodes: {
      titre: 'Quelle méthode à quelle échelle ? L’élimination des mites, outil par outil',
      intro: 'Chaque technique a une taille de cible. Employée hors de cette taille, elle déçoit. Voici comment nous les répartissons.',
      items: [
        { t: 'L’objet : le froid ou le lavage', x: 'Un pull, un bonnet, une peluche en laine se soignent un par un. Lavage à chaud, sèche-linge ou nettoyage à sec si l’étiquette le permet, congélation prolongée dans le cas contraire.' },
        { t: 'La surface : la vapeur sèche', x: 'Étagère, sommier, bordure de moquette, envers d’un tapis solide : la chaleur traite ce qu’elle touche, centimètre après centimètre. Le geste doit être lent et couvrir toute la zone.' },
        { t: 'La fente : l’aspirateur, puis l’insecticide ciblé', x: 'L’embout plat retire d’abord ce qui vit et ce qui nourrit. Si des larves restent hors d’atteinte, le technicien applique un produit professionnel dans l’interstice, et nulle part ailleurs.' },
        { t: 'Le volume : les pièges de surveillance', x: 'Une phéromone se diffuse dans l’air d’une pièce et attire les mâles. Utile pour savoir, insuffisant pour éliminer : les femelles et les larves ne sont pas concernées.' },
        { t: 'Le contenant : le tri', x: 'La méthode la plus simple agit sur le cœur du foyer. Ouvrir, contrôler, jeter ce qui est atteint, enfermer ce qui est sain. Tout le reste du traitement s’appuie dessus.' },
      ],
    },
    pourquoi: {
      titre: 'Ce que notre société de désinsectisation mesure pour vous à Lieusaint',
      items: [
        { t: 'L’étendue réelle', x: 'Ni l’alarme, ni l’optimisme : une limite tracée à partir des larves, de la soie et des crottes que nous trouvons. Vous payez pour la surface touchée.' },
        { t: 'L’espèce exacte', x: 'Mite de cuisine, mite de penderie ou anthrène : trois insectes de quelques millimètres, trois recherches différentes.' },
        { t: 'Le juste niveau de traitement', x: 'Une denrée isolée demande peu, une maison entière demande davantage. Nous vous disons quand la vapeur suffit et quand un insecticide est nécessaire.' },
        { t: 'Le prix avant le trajet', x: 'Le montant est donné à partir de vos photos. Il reste identique un mardi matin et un dimanche soir.' },
        { t: 'La compétence', x: 'Les techniciens détiennent le Certibiocide, certificat exigé pour l’usage professionnel de ces produits.' },
        { t: 'La durée', x: 'Un an de garantie, des consignes claires et une attestation si votre bailleur, votre syndic ou un contrôle la réclame.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Lieusaint : dix repères pour ne pas agrandir le problème',
      faire: [
        'Photographier l’insecte avec un **repère de taille**.',
        'Ouvrir les denrées **une à une**, au-dessus d’un plateau clair.',
        'Enfermer ce qui est touché dans un **sac solide**, sorti du logement.',
        'Mesurer à peu près la **longueur de placard** ou de penderie concernée.',
        'Noter les pièces où vous n’avez **rien** vu : l’information compte.',
      ],
      eviter: [
        'Vider **toutes les pièces** avant d’avoir identifié l’espèce.',
        'Garder un paquet douteux « **pour voir** » sur la même étagère.',
        'Pulvériser un produit sur un **vêtement** ou un matelas.',
        'Percer, déplacer ou démonter un **meuble fixé** : nous le ferons si besoin.',
        'Congeler un lainage une **seule nuit** en pensant l’avoir assaini.',
      ],
      note: 'Votre laine est trouée et vous trouvez de minuscules dépouilles poilues ? Ce n’est probablement pas une mite : lisez [anthrènes, origine et traitement](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'Le prix d’un traitement contre les mites à Lieusaint suit l’étendue du foyer : une pièce, plusieurs, ou un local professionnel. Donnez-nous des dimensions approximatives et une photo, nous vous donnons un montant.',
    garantie: {
      titre: 'Garantie d’un an contre les mites à Lieusaint : quand rappeler ?',
      paras: [
        'Un papillon isolé dans les premières semaines s’explique : son cocon existait déjà. Deux ou trois captures, puis plus rien, voilà une courbe rassurante. Laissez le piège en place et regardez-le une fois par semaine, sans chercher à interpréter chaque jour.',
        'Appelez-nous si les captures **augmentent**, si une larve apparaît dans une denrée achetée après le passage ou si un lainage propre porte un nouveau trou. Nous revenons si besoin pendant **un an**, en reprenant la recherche une échelle plus large que la première fois.',
      ],
    },
    pros: {
      titre: 'Professionnels de Lieusaint : traiter les mites dans de grandes surfaces',
      intro: 'De Carré Sénart aux commerces de la rue de Paris, un local ne s’inspecte pas comme une cuisine. Notre offre complète figure sur la page [professionnels](/professionnels).',
      items: [
        { t: 'Restaurants du pôle commercial', x: 'Réserve sèche découpée en zones, denrées contrôlées par lot, traitement des bas de rayonnage. L’attestation s’ajoute aux documents demandés au titre du règlement (CE) n° 852/2004.' },
        { t: 'Boutiques de textile', x: 'Un rayon de lainages, une réserve à l’étage, des cabines moquettées : nous isolons la série touchée et traitons les lieux en dehors des heures de vente.' },
        { t: 'Salles et vestiaires', x: 'Costumes, tentures et sièges garnis peuvent contenir laine, feutre ou plume. L’inspection se fait par matière, et le froid ou la vapeur sèche sont choisis pièce par pièce.' },
        { t: 'Hôtels', x: 'Contrôle de la chambre signalée, des chambres mitoyennes et du stock de couvertures. Intervention possible entre deux séjours, sur devis, avec discrétion.' },
      ],
    },
    prevention: {
      titre: 'Cinq gestes à la bonne mesure pour éviter le retour des mites',
      items: [
        { t: 'Acheter à sa mesure', x: 'La quantité que l’on termine vaut mieux que la promotion que l’on stocke. Un paquet vite fini n’a pas le temps d’abriter un cycle complet.' },
        { t: 'Fermer au millimètre', x: 'Un couvercle à joint, vraiment clos. Un élastique, une pince ou un rabat de carton laissent assez de place pour passer.' },
        { t: 'Aspirer là où l’éponge glisse', x: 'Perçages, rails, dessous de tablette, rainures du parquet : une fois par trimestre, avec l’embout plat.' },
        { t: 'Laver avant la housse', x: 'La sueur attire les larves dans les cols et sous les bras. Un lainage se range propre, sec, dans un emballage fermé.' },
        { t: 'Faire le tour, une fois l’an', x: 'Garage, combles, cave, coffre du lit : le tour complet de la maison révèle le tapis ou le sac de graines que l’on avait cessé de voir.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Lieusaint (77127) : dites-nous l’étendue, nous fixons la date',
      paras: [
        'Certaines situations n’attendent pas : des larves dans la nourriture d’un bébé, une réserve de cuisine à remettre en service, une pièce de laine irremplaçable. Dans ces cas d’**urgence**, nous intervenons aussi le soir, le week-end et les jours fériés, au tarif habituel.',
        'Joignez-nous au **07 68 07 72 19**. En quelques questions, votre **exterminateur de mites** situe l’échelle du problème, vous indique ce qu’il faut isoler et fixe un passage à Lieusaint.',
      ],
    },
    mairieNote: 'La **mairie de Lieusaint** n’intervient pas pour des mites dans un appartement ou une maison. Le **bailleur** ou le **syndic** sont vos interlocuteurs. Signalez en revanche à la commune un logement insalubre ou laissé vide d’où viendraient des insectes en nombre.',
  },
}

export default fiche
