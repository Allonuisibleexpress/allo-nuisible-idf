// Mites à Vélizy-Villacoublay (25/12/2026). Angle : le banc d’essai. La ville a grandi autour d’un aérodrome où l’on essayait les avions ; on passe ici à l’essai, sur le papier et sources en main, ce que l’on tente contre les mites (tri, froid, cèdre, piège, bombe, vapeur) : l’hypothèse, le verdict, la limite.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/velizy-villacoublay.txt et insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('78640', 'Vélizy-Villacoublay')
const INSEE = { label: 'Insee, dossier complet, Vélizy-Villacoublay (78640) : logements, ménages, hôtels, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-78640' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'Sur le blason de Vélizy-Villacoublay, des ailes côtoient des épis de blé. Les mites auraient pu signer ce dessin. Dans cette ville où l’on a longtemps mis des avions à l’essai, nous faisons de même avec les remèdes : bombe, cèdre, congélateur, piège, vapeur. Ce qui tient, ce qui décroche, et quand appeler.',
  societe: {
    titre: 'Société de désinsectisation à Vélizy-Villacoublay (78140) : des remèdes contre les mites passés au crible',
    paras: [
      'Un appareil ne décolle pas parce qu’il est beau, il décolle parce qu’il a réussi ses essais. Un remède contre les mites devrait obéir à la même exigence. Or on achète un piège, on suspend un sachet, on vaporise, sans se demander ce que cela atteint : l’adulte, l’œuf ou la **larve**, seule responsable des dégâts. Notre **société de désinsectisation** part de cette question. Tout ce qui laisse la larve à table est recalé.',
      'Deux programmes d’essai sont nécessaires, car il y a deux insectes. La **mite alimentaire** se nourrit de céréales, de farine, de fruits secs, de cacao, d’aliments pour animaux. La **mite des vêtements** se nourrit de laine, de soie, de plumes, de fourrure, de feutre et de cuir. Un réglage qui convient à l’une échoue avec l’autre. À Vélizy, qui réunit **23 011 habitants** et **84 %** d’appartements (Insee, 2023), les deux peuvent se retrouver dans le même studio, à trois pas de distance.',
      'Les techniciens **Certibiocide** que nous envoyons partent de Saint-Maurice et rejoignent le plateau par l’A86, tous les jours, au même tarif en soirée et le week-end. Les insectes qui piquent sortent du programme : direction les [punaises de lit à Vélizy-Villacoublay](/punaises-de-lit/velizy-villacoublay). Les emballages rongés aussi, avec la [dératisation à Vélizy-Villacoublay](/deratisation/velizy-villacoublay).',
    ],
  },
  chiffres: [
    { valeur: '84 %', texte: 'des logements véliziens sont des appartements : la cuisine y jouxte la penderie, et le palier celui d’un voisin.', source: INSEE },
    { valeur: '23 011', texte: 'habitants pour 8,93 km², dont plus d’un tiers de forêt : la partie habitée est plus serrée que la moyenne ne le dit.', source: GEO },
    { valeur: '25 jours', texte: 'au plus court pour un cycle de mite alimentaire : le temps dont dispose un remède pour prouver qu’il fonctionne.', source: UKY_612 },
    { valeur: '−18 °C', texte: 'la température du congélateur domestique, qui réussit l’épreuve à condition de durer deux semaines pour un textile.', source: EH_FROID },
  ],
  quartiers: {
    titre: 'Mites à Vélizy-Villacoublay : cinq terrains d’essai, du Mail à Vélizy-Bas',
    intro: 'La commune compte six quartiers d’habitation, une vaste zone d’emploi et une forêt. Un même geste ne donne pas le même résultat partout. Voici, terrain par terrain, l’essai à mener en premier.',
    zones: [
      {
        nom: 'Le Mail, Mozart et le Clos, le plateau des résidences',
        texte: '**Premier essai : vider un placard suffit-il ?** Dans les résidences du **Mail**, de **Mozart** et du **Clos**, non. La mite alimentaire quitte sa denrée avant de se transformer, et ses cocons se logent dans les perçages des meubles ou au plafond. Le tri supprime la nourriture, pas les insectes déjà partis. L’essai devient concluant quand on ajoute l’aspiration des fentes et leur traitement. Sinon, trois semaines plus tard, on croit à un échec alors qu’il manquait une étape.',
        photo: photoVille('velizy-villacoublay', 'rue-boyer.jpg', 'Des immeubles résidentiels de Vélizy-Villacoublay derrière un grand arbre nu', 'Les **résidences de Vélizy** : dans une cuisine d’immeuble, un placard vidé peut encore libérer des papillons par ses trous d’étagère.', 'Akiry', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Velizy_-_Rue_Boyer_-_Mars_2012.jpg'),
      },
      {
        nom: 'L’avenue de l’Europe, le tramway et les bureaux',
        texte: '**Deuxième essai : le ménage de bureau règle-t-il le problème ?** Le **tramway T6** dessert des sièges, des commerces et des restaurants. Dans une salle de pause, on peut nettoyer toutes les surfaces et oublier l’intérieur des tiroirs, où dorment des biscuits et des sachets de thé. L’essai échoue alors le plus simplement du monde. Il faut une consigne commune, une date où chacun vide sa réserve, puis un passage du technicien sur le mobilier libre.',
        photo: photoVille('velizy-villacoublay', 'tram.jpg', 'Une rame du tramway T6 sur sa voie, avenue de l’Europe à Vélizy-Villacoublay', 'Le **T6 avenue de l’Europe** : dans les bureaux voisins, les tiroirs personnels sont les premiers à contrôler en cas de mites.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rame_Tramway_IdF_Ligne_6_Avenue_Europe_-_V%C3%A9lizy-Villacoublay_(FR78)_-_2021-01-03_-_3.jpg'),
      },
      {
        nom: 'Le Village et ses maisons',
        texte: '**Troisième essai : le sachet parfumé protège-t-il une armoire ?** Dans le **Village**, noyau ancien de la commune, une armoire de famille peut contenir des draps, des costumes, un châle. Un parfum ne traverse pas le fourreau de soie d’une larve et ne nettoie pas un col. L’essai est négatif. Le même châle, lavé ou passé au froid puis enfermé, réussit haut la main. La différence tient à l’état du textile, pas à l’odeur du meuble. Dans une maison, refaites la même épreuve pour le coffre de l’entrée et pour la malle du comble, qui échappent facilement au premier inventaire.',
      },
      {
        nom: 'Les abords de l’aérodrome',
        texte: '**Quatrième essai : le piège attire-t-il toutes les mites ?** Sur le plateau de **Villacoublay**, les pionniers de l’aviation faisaient décoller leurs appareils ; dans votre cuisine, seuls les mâles décollent vers le piège. Les femelles, les œufs et les larves l’ignorent. Il ne faut pourtant pas le jeter : c’est un excellent instrument de bord. Placé après le traitement, il affiche ce qui vole encore, semaine après semaine.',
        photo: photoVille('velizy-villacoublay', 'aerodrome.jpg', 'Vue aérienne de l’aérodrome de Vélizy-Villacoublay et des quartiers voisins dans les années 1960', 'L’**aérodrome dans les années 1960** : un piège à phéromones renseigne comme un instrument de bord, il ne supprime pas les larves.', 'Institut national de l’information géographique et forestière', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:A%C3%A9rodrome_V%C3%A9lizy-Villacoublay_dans_les_ann%C3%A9es_1960.jpg'),
      },
      {
        nom: 'Vélizy-Bas et la lisière de la forêt de Meudon',
        texte: '**Cinquième essai : traiter la chambre suffit-il ?** Au pied du plateau, **Vélizy-Bas** rassemble des pavillons près de l’Ursine et de la forêt. Sous un toit, un nid vide garde des plumes que les larves de la mite des vêtements peuvent manger. On traite la chambre, le résultat est bon, puis il se dégrade. La source était au-dessus. L’essai réussit quand on inclut le comble et l’abri du jardin, avec ses graines et son vieux tapis.',
        photo: photoVille('velizy-villacoublay', 'foret.jpg', 'Une allée dégagée de la forêt de Meudon à Vélizy-Villacoublay, sous un ciel d’hiver', 'La **forêt de Meudon** à Vélizy : dans un pavillon de lisière, le comble et l’abri doivent faire partie de la recherche.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:For%C3%AAt_Meudon_-_V%C3%A9lizy-Villacoublay_(FR78)_-_2023-02-05_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Vélizy-Villacoublay : quatre fiches d’observation avant tout essai',
    intro: 'Tester un remède sur le mauvais insecte fausse le résultat. Commencez donc par la reconnaissance : l’aile, la taille, le lieu. Une image par WhatsApp suffit pour une réponse gratuite.',
    items: [
      {
        nom: 'Fiche A : papillon de cuisine, voilure bicolore',
        texte: 'Au repos, l’aile présente une base **gris crème**, puis une surface **brun cuivré**. C’est la pyrale des fruits secs. Elle vole mal droit, le soir, entre le plan de travail et la lampe. Son autonomie ne passe pas par vos réserves : seule sa descendance s’y ravitaille, issue de **100 à 300 œufs**.',
        photo: { ...PH_PYRALE, legende: 'Fiche A : la **mite alimentaire**, voilure en deux couleurs. Le remède se cherche dans le garde-manger.' },
      },
      {
        nom: 'Fiche B : appareil au sol',
        texte: 'Un spécimen mort se trouve sur un appui de fenêtre ou au fond d’un meuble haut. Ses couleurs ont pâli, la **séparation** entre les deux zones subsiste. Ne passez pas l’aspirateur avant la photo. Puis cherchez les autres pièces : fils tendus dans les flocons, larve **pâle à reflet rose** de 12 à 14 mm, cocon à la jonction du mur et du plafond.',
        photo: { ...PH_PLODIA, legende: 'Fiche B : une **mite alimentaire morte**. Même immobile, elle permet d’identifier l’espèce.' },
      },
      {
        nom: 'Fiche C : papillon de penderie, robe dorée',
        texte: 'Entre **7 et 10 mm**, un doré continu, aucune tache. La **mite des vêtements** craint la clarté : ouvrez l’armoire, elle rentre dans les plis. L’adulte vit sans manger. Un piège conçu pour la cuisine ne la verra jamais passer, ce qui explique bien des essais jugés décevants.',
        photo: { ...PH_TINEOLA, legende: 'Fiche C : la **mite des vêtements**, dorée et sans motif. Elle évite la lampe que l’autre recherche.' },
      },
      {
        nom: 'Fiche D : relevé de dégâts',
        texte: 'Tissu aminci, trous sans forme, grains **de la nuance du lainage**, fourreaux ou voiles de **soie** : la larve est passée. Relevez la zone, car elle préfère le col, le revers et les coutures. Un relevé sans soie mais avec des dépouilles couvertes de poils conduit vers l’anthrène, et vers un autre protocole.',
        photo: { ...PH_DEGATS, legende: 'Fiche D : un **lainage abîmé**. Les grains sombres et les fibres coupées signent le passage des larves.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi des essais faits à la maison échouent dans un appartement vélizien',
    paras: [
      '**L’essai est trop court.** On traite un samedi, on ne voit rien le dimanche, on conclut. La mite alimentaire boucle son cycle en vingt-cinq jours au mieux, en une cinquantaine le plus couramment, et jusqu’à trois cents. Un résultat ne vaut donc rien avant plusieurs semaines d’observation. Pour la mite des vêtements, dont le développement peut durer deux ans, il faut compter en saisons. Tenez un relevé simple, la date, la pièce, ce que vous avez vu, et comparez les semaines entre elles plutôt que les soirées.',
      '**L’essai est trop petit.** Plus de quatre ménages véliziens sur dix sont composés d’une seule personne (Insee), et un logement sur sept n’a qu’une pièce. Dans si peu d’espace, provisions, couvertures et manteaux se touchent. On s’occupe du placard en oubliant le carton posé dessus. Or une denrée ou un lainage laissé de côté suffit à annuler tout le reste. La bonne échelle n’est pas l’étagère, c’est la pièce entière, plafond, dessous de lit et dessus d’armoire compris. Dans un logement plus grand, ajoutez la cave et le local où vous gardez les affaires de l’hiver.',
      '**L’essai vise la mauvaise cible.** Une bombe touche ce qui vole. Un piège retient des mâles. Une boule parfume. Pendant ce temps, la larve mange. L’université du Kentucky le résume bien pour les denrées : c’est l’aliment infesté qu’il faut localiser et détruire. Pour les textiles, elle ajoute qu’on ne pulvérise ni les vêtements ni la literie.',
      '**L’essai oublie une condition.** Un immeuble chauffé ignore l’hiver, une gaine relie deux cuisines, un voisin a le même problème. Si votre protocole est complet et que les papillons continuent d’arriver, la source est peut-être hors de chez vous. À ce stade, un **traitement anti-mites** conduit avec le voisinage et le gestionnaire vaut mieux qu’un cinquième essai en solitaire.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Vélizy-Villacoublay (78140) : le protocole en quatre étapes',
    etapes: [
      { t: 'Les données de départ', x: 'Photo de l’insecte ou du dégât, type de logement, remèdes déjà tentés : ce sont nos paramètres. Nous annonçons alors l’espèce et le prix, **dès 120 € TTC** pour une pièce. Logement entier, bureaux ou commerce : devis gratuit ([tarif d’un traitement anti-mites](/tarifs/mites)).' },
      { t: 'La recherche de la cause', x: 'Lampe en main, le technicien examine denrées, meubles, angles hauts, tapis, penderie, cave. Il vérifie chaque hypothèse au lieu de tout pulvériser. Le foyer trouvé vous est montré, et vous comprenez pourquoi les tentatives précédentes ont tourné court.' },
      { t: 'La combinaison retenue', x: 'Un seul moyen ne passe pas toutes les épreuves. Nous associons donc élimination des denrées touchées, **aspiration**, **vapeur sèche**, lavage ou **froid** pour les étoffes, et **insecticide localisé** dans les fentes occupées. Aliments, vêtements et literie restent hors du champ d’application.' },
      { t: 'La mesure du résultat', x: 'Un piège à phéromones enregistre les vols de mâles après notre passage. La courbe doit baisser puis rester à zéro. Vous disposez d’une **garantie d’un an** : si la mesure se dégrade, un nouveau passage est organisé si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Vélizy-Villacoublay (78140) : cinq essais types, cinq verdicts',
    cas: [
      { t: 'Essai : trois pièges dans une même cuisine', x: 'Imaginons un occupant du Clos qui multiplie les pièges. Ils se remplissent, il s’en réjouit, les papillons restent. Verdict : bon diagnostic, aucun effet sur la ponte. La source se trouvait dans un bouquet d’épis séchés posé sur le réfrigérateur.' },
      { t: 'Essai : le manteau passé une nuit au congélateur', x: 'Une nuit ne suffit pas, il faut deux semaines au minimum. Dans ce cas type, le manteau est revenu dans une armoire non traitée, double erreur. Nous reprenons les deux : durée correcte pour le vêtement, vapeur et aspiration pour le meuble.' },
      { t: 'Essai : la bombe dans le placard à céréales', x: 'Les adultes tombent, les larves sont protégées dans leurs paquets, les tablettes sont souillées par le produit. Verdict : à ne pas refaire. On évacue les denrées exposées, on nettoie, puis l’on traite seulement les interstices.' },
      { t: 'Essai : le grand tri d’un studio', x: 'Un locataire d’une seule pièce vide tout, lave tout, et réussit presque. Il restait un coussin de plumes au pied du lit. Ce genre de détail justifie un regard extérieur : l’exterminateur n’a pas vos habitudes, il voit ce que vous ne voyez plus.' },
      { t: 'Essai : fermer la réserve d’un restaurant pour un service', x: 'Supposons un établissement de l’avenue qui isole ses farines dès la première larve. Verdict favorable, à condition de poursuivre : contrôle de chaque lot, traitement des rayonnages vides, pièges de suivi et compte rendu pour le dossier d’hygiène.' },
    ],
  },
  quiPaie: {
    titre: 'Mites à Vélizy-Villacoublay : qui finance le traitement, selon l’origine établie',
    paras: [
      'Avant de parler d’argent, on établit la cause. Si elle vient de l’**occupant**, par ses achats, ses vêtements ou son animal, le traitement est pour lui. Seuls 42,1 % des ménages véliziens possèdent leur logement (Insee) : pour les autres, la question du bailleur se pose tout de suite.',
      'Si elle **précède le bail**, le bailleur est concerné. L’article 6 de la loi du 6 juillet 1989 lui demande de livrer un logement exempt d’infestation d’espèces nuisibles et parasites, et service-public.fr rattache cette exigence au logement décent. Votre dossier tient en trois pièces : des images datées, la date d’entrée, un courrier.',
      'Si elle est dans un **local commun**, c’est au **syndic** d’agir ; la désinsectisation de ces parties est récupérable dans les charges. Notre attestation consigne les observations et l’origine la plus probable. Pour comparer avec votre situation, lisez [qui paie un traitement en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Combien coûte l’élimination des mites à Vélizy-Villacoublay ?', a: 'Une cuisine ou une penderie se traite à partir de **120 € TTC**. Un appartement complet, un pavillon ou des bureaux sont chiffrés gratuitement d’après vos photos ([tarifs](/tarifs/mites)).' },
    { q: 'J’ai déjà tout essayé dans mon appartement du Mail : que ferez-vous de plus ?', a: 'Nous reprendrons vos essais un à un pour voir lequel s’est arrêté trop tôt. La recherche porte ensuite sur ce qui n’a pas été ouvert : dos des meubles, plafond, décorations végétales, cave. Le matériel professionnel complète ce que le ménage n’atteint pas.' },
    { q: 'Dans une résidence de Mozart, les mites passent-elles d’un logement à l’autre ?', a: 'La mite alimentaire en est capable, par une porte, une fenêtre ou une gaine. Faites d’abord l’épreuve chez vous : réserves sous verre pendant plusieurs semaines. Si des adultes arrivent encore, le voisinage et le gestionnaire doivent être informés.' },
    { q: 'Mon studio réunit cuisine et penderie : quel ordre suivre ?', a: 'La denrée d’abord, car la mite alimentaire est la plus rapide. Sortez-la dans un sac noué. Mettez ensuite les lainages en housse fermée, le temps de l’inspection. Le technicien peut traiter les deux coins au cours d’une seule visite.' },
    { q: 'Je travaille près de l’avenue de l’Europe et j’ai vu des papillons au bureau : est-ce que j’en rapporte chez moi ?', a: 'Un sac où traîne un paquet de biscuits infesté pourrait en transporter. Videz-le, contrôlez votre boîte à déjeuner et prévenez le service qui gère les locaux. Nous intervenons en entreprise en dehors des horaires de présence.' },
    { q: 'Notre maison de Vélizy-Bas touche la forêt : les mites viennent-elles des bois ?', a: 'Aucun élément ne le démontre. La lisière compte pour une autre raison : les oiseaux nichent sous les toitures, et un nid abandonné peut nourrir des larves. Regardez aussi l’abri où vous gardez les graines.' },
    { q: 'Mon logement étudiant a des placards communs : qui doit agir ?', a: 'Le gestionnaire pour le mobilier fourni, chacun pour sa réserve. La méthode qui fonctionne est collective : tout le monde vide son étagère le même jour, et le meuble est traité nu. Demandez une date fixe.' },
    { q: 'Une chambre d’hôtel de Vélizy peut-elle abriter des mites des vêtements ?', a: 'Un tapis, un plaid ou une moquette contenant de la laine peuvent convenir aux larves, comme dans un logement. La commune compte six hôtels (Insee). Nous pouvons inspecter une chambre entre deux clients et traiter à la vapeur sèche.' },
    { q: 'Le congélateur de ma cuisine suffit-il pour un pull ?', a: 'S’il atteint réellement −18 °C et que le pull y reste **deux semaines ou davantage** dans un sac étanche, oui. Laissez le sac se réchauffer fermé. Un compartiment à glaçons, lui, ne remplit pas la condition.' },
    { q: 'Et pour un sachet de graines ?', a: 'L’épreuve est plus courte : **quatre jours à −18 °C** pour une petite quantité, selon l’université du Kentucky. Ce délai ne vaut que pour un petit sac. Un gros volume infesté doit être jeté.' },
    { q: 'La lavande repousse-t-elle les mites ?', a: 'Aucune preuve ne permet de s’y fier pour une armoire infestée. Le cèdre, autre classique, est rarement efficace d’après l’université du Kentucky. Un parfum ne remplace ni le lavage, ni la housse fermée, ni le traitement du foyer.' },
    { q: 'Pourquoi les boules antimites d’autrefois ont-elles disparu ?', a: 'Une partie contenait du **paradichlorobenzène**, dont l’usage biocide est interdit dans l’Union européenne depuis 2008. N’utilisez pas une boîte retrouvée au fond d’un tiroir, même encore odorante.' },
    { q: 'Mon tapis de laine n’a jamais bougé depuis l’emménagement : est-ce un risque ?', a: 'Oui, car les larves s’installent sur les bords et le dessous, là où personne ne passe. Soulevez-le le long du canapé et cherchez des fils de soie ou des zones rases. Une vapeur sèche professionnelle peut le traiter s’il la supporte ; sinon, il reste le froid ou le nettoyage par un spécialiste.' },
    { q: 'J’ai passé l’éponge sur toutes les étagères, pourquoi des papillons sortent-ils encore ?', a: 'Parce qu’une éponge ne retire pas des cocons logés dans des trous de fixation. L’outil utile à cet endroit est un embout fin d’aspirateur. Gardez l’éponge pour les surfaces, une fois les fentes vidées, et vérifiez aussi l’angle du plafond.' },
    { q: 'Peut-on traiter sans aucun insecticide ?', a: 'Oui, si l’infestation est limitée : évacuation, aspiration, vapeur et froid peuvent suffire entre les mains du technicien. Lorsque les larves ont gagné des interstices profonds, un produit ciblé devient utile. Nous vous présentons le choix avant d’agir.' },
    { q: 'Mes enfants ont mangé des céréales infestées : que faire ?', a: 'La mite alimentaire ne transmet pas de maladie connue. Jetez le paquet, contrôlez les voisins et observez-les normalement. Un médecin ou un pharmacien vous répondra en cas d’allergie ou de malaise.' },
    { q: 'Comment savoir si l’essai est réussi après votre passage ?', a: 'Trois mesures : aucune larve neuve, aucun fil dans les bocaux, un piège qui ne se remplit plus. Quelques adultes tardifs restent possibles au début, issus de cocons déjà formés. Tenez le relevé pendant plusieurs semaines.' },
    { q: 'Y a-t-il un insecte que l’on confond avec les mites à Vélizy ?', a: 'Oui, l’**anthrène**, dont la larve velue mange les mêmes lainages mais ne file pas de soie. L’article [anthrènes : origine et traitement](/blog/anthrenes-origine-traitement) montre ses traces. Dans la cuisine, un petit insecte sans ailes visibles relève aussi d’une autre identification.' },
    { q: 'Traitez-vous également les mites dans les communes voisines ?', a: 'Oui : [Viroflay](/mites/viroflay), [Chaville](/mites/chaville), [Meudon](/mites/meudon), [Clamart](/mites/clamart) et [Versailles](/mites/versailles). Pour connaître notre méthode générale, voyez la page [service de traitement des mites](/services/mites).' },
    { q: 'Quelles informations rendent votre réponse plus rapide ?', a: 'La photo, la pièce, l’étage, puis la liste honnête de ce que vous avez déjà tenté. Appelez le **07 68 07 72 19** ou passez par WhatsApp : un **exterminateur** vous dira ce qu’il faut poursuivre et ce qu’il faut arrêter.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Vélizy-Villacoublay', 'armoiries, aérodrome, quartiers, forêt, transports'),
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
      titre: 'Se débarrasser des mites à Vélizy-Villacoublay (78140) : 7 résultats d’essai',
      points: [
        '**Écraser les papillons** : recalé, les larves continuent de manger.',
        '**Trier les denrées** : reçu, si l’on aspire aussi les trous d’étagère.',
        '**Congeler un lainage** : reçu, à partir de deux semaines à −18 °C.',
        '**Compter sur le cèdre** : recalé, rarement efficace.',
        '**Poser un piège** : reçu comme témoin, recalé comme remède.',
        '**Faire traiter le foyer** : dès 120 € TTC la pièce, garantie un an ([voir les tarifs](/tarifs/mites)).',
        '**Attendre en cas d’urgence** : recalé, nous répondons 7j/7 sans majoration.',
      ],
    },
    barometre: 'Nos verdicts s’appuient sur des publications citées en bas de page, pas sur des impressions. Deux dossiers prolongent la démonstration : [mites alimentaires, l’enquête dans la cuisine](/blog/mites-alimentaires-cuisine) et [mites des vêtements, origine et remèdes](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Les fiches A à D ne correspondent pas à votre observation ? Notre [page d’identification](/identifier-nuisible) élargit la comparaison à d’autres insectes d’intérieur.',
    methodes: {
      titre: 'Cinq traitements anti-mites au banc d’essai pour un logement de Vélizy',
      intro: 'Pour chaque méthode, deux questions : qu’atteint-elle, et que manque-t-elle ? La réponse explique pourquoi nous n’en utilisons jamais une seule.',
      items: [
        { t: 'Aspiration', x: 'Atteint les œufs, les larves et les cocons accessibles, sans produit. Manque ce qui est caché derrière un meuble fixé. Note : indispensable, toujours en premier, avec évacuation du contenu dehors.' },
        { t: 'Vapeur sèche', x: 'Atteint les insectes fixés aux surfaces et dans l’épaisseur des tapis résistants. Manque les étoffes fragiles, qu’elle abîmerait. Note : efficace pendant le passage, sans effet prolongé.' },
        { t: 'Froid', x: 'Atteint les larves cachées dans un textile, si la durée est respectée. Manque la pièce elle-même. Note : parfait pour la soie, la fourrure ou les plumes, exigeant en patience.' },
        { t: 'Insecticide localisé', x: 'Atteint les larves dispersées dans une fente. Manque celles qui sont protégées dans un paquet ou un tissu, et n’a rien à y faire. Note : réservé au technicien certifié, après le retrait du foyer.' },
        { t: 'Piège à phéromones', x: 'Atteint les mâles d’une espèce. Manque tout le reste. Note : outil de mesure, utile pour prouver que la population s’est éteinte.' },
      ],
    },
    pourquoi: {
      titre: 'Choisir une société de désinsectisation à Vélizy-Villacoublay : les critères du cahier d’essais',
      items: [
        { t: 'Une identification préalable', x: 'L’espèce est confirmée avant de choisir la méthode. Un essai mal ciblé vous coûterait du temps.' },
        { t: 'Un prix stable', x: 'À partir de 120 € TTC la pièce, y compris un dimanche ou après votre journée de travail.' },
        { t: 'Une panoplie complète', x: 'Vapeur, aspiration, froid, produit ciblé, pièges : aucune technique n’est imposée faute d’avoir les autres.' },
        { t: 'Un raisonnement partagé', x: 'Le technicien vous montre le foyer et explique son choix. Vous savez ensuite quoi surveiller.' },
        { t: 'Une présence sobre', x: 'Véhicule banalisé si vous le demandez, que ce soit au pied d’une résidence ou d’un siège social.' },
        { t: 'Un résultat suivi', x: 'Garantie d’un an, attestation pour le bailleur, le syndic, l’employeur ou un contrôle d’hygiène.' },
      ],
    },
    attente: {
      titre: 'En attendant le traitement à Vélizy : ce qui aide, ce qui fausse les résultats',
      faire: [
        'Noter **tous les remèdes** déjà utilisés et leur date.',
        'Conserver le **piège** avec ses captures, il parle pour vous.',
        'Prendre une image du **plafond** au-dessus des placards.',
        'Fermer dans un **sac** la denrée où l’on voit des fils.',
        'Mettre les **étoffes précieuses** en housse, sans les traiter.',
      ],
      eviter: [
        'Ajouter un **deuxième aérosol** parce que le premier a échoué.',
        'Nettoyer à fond **avant** d’avoir photographié les traces.',
        'Sortir un textile du congélateur **avant la fin** du délai.',
        'Retirer le piège dès la **première soirée** sans capture.',
        'Changer de méthode **tous les deux jours**.',
      ],
      note: 'Un doute sur l’espèce rend tout essai inutile. Le tableau de l’article [mite alimentaire ou mite des vêtements ?](/blog/mites-alimentaires-ou-mites-des-vetements-difference) permet de le lever.',
    },
    tarifsIntro: 'À Vélizy-Villacoublay, le prix du traitement dépend de l’espèce, du nombre de pièces et du type de textile. Vos essais passés comptent aussi : ils nous évitent des recherches et accélèrent le chiffrage, toujours gratuit.',
    garantie: {
      titre: 'Si la mesure se dégrade : la garantie d’un an contre les mites à Vélizy',
      paras: [
        'Tout essai a sa marge. Un ou deux adultes peuvent apparaître après le traitement, sortis de cocons que rien ne signalait. Inscrivez-les sur votre relevé. Sans ponte possible dans une denrée ou une laine, la série s’arrête.',
        'Une série qui repart est une autre affaire : captures en hausse, fil dans un bocal, trou neuf sur un pull contrôlé. Contactez-nous. Pendant **un an** à dater de l’intervention, nous recherchons l’élément qui nous a échappé et traitons de nouveau si besoin.',
      ],
    },
    pros: {
      titre: 'Sièges, hôtels, restaurants de Vélizy : un plan contre les mites pour chaque activité',
      intro: 'Avec ses entreprises, ses centres commerciaux et ses hôtels, la commune compte des professionnels de tous métiers. Nos interventions s’organisent en horaires décalés ([espace professionnels](/professionnels)).',
      items: [
        { t: 'Bureaux et sièges sociaux', x: 'Coin café, distributeur, tiroirs, tapis d’accueil : nous contrôlons les deux familles de mites en une visite et rédigeons une consigne que vous pouvez diffuser.' },
        { t: 'Restauration et métiers de bouche', x: 'La réserve sèche est inspectée paquet par paquet. L’hygiène des denrées relève du règlement (CE) n° 852/2004, qui prévoit la maîtrise des nuisibles ; notre écrit documente ce qui a été fait.' },
        { t: 'Hôtels et résidences', x: 'Avec 788 chambres d’hôtel recensées par l’Insee, une chambre bloquée doit l’être le moins longtemps possible. Vapeur sèche sur moquette et sièges, contrôle des plaids, retour de la clientèle après séchage.' },
        { t: 'Magasins de mode et d’équipement', x: 'Laine, plumes et cuir en réserve se vérifient carton par carton. Nous séparons les articles douteux et traitons les rayonnages en dehors des heures d’ouverture, sur devis.' },
      ],
    },
    prevention: {
      titre: 'Les cinq habitudes qui ont fait leurs preuves après l’élimination des mites',
      items: [
        { t: 'Le verre pour les denrées', x: 'Une paroi que la larve ne franchit pas, un contenu que l’on voit. Farine, riz, noix, épices et graines y gagnent toutes.' },
        { t: 'Le propre pour les lainages', x: 'Lavage ou pressing avant l’été, housse close ensuite. Un vêtement que l’on porte régulièrement est rarement attaqué.' },
        { t: 'Le mouvement pour les tapis', x: 'Tournez-les, soulevez leurs bords, aspirez l’envers. Le calme sous un meuble est ce que les larves apprécient le plus.' },
        { t: 'Le regard pour les nouveautés', x: 'Tapis d’occasion, coussin, manteau prêté, décoration en épis : une minute d’examen à la lumière avant de leur trouver une place.' },
        { t: 'Le relevé pour la mémoire', x: 'Un piège daté, une ligne par semaine. Vous saurez si un papillon est une exception ou le début d’une série.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Vélizy-Villacoublay (78140) : on interrompt les essais, on appelle',
      paras: [
        'Des larves dans le repas d’un tout-petit, une réserve de restaurant contaminée, une fourrure qui se défait : quand l’enjeu est là, l’expérimentation n’a plus sa place. Signalez-nous l’**urgence**, nous vous indiquons ce qu’il faut isoler en attendant.',
        'Téléphone ou WhatsApp, le **07 68 07 72 19** vous met en relation avec un **exterminateur de mites**, semaine et week-end, sans supplément. Il fixe le prix et le créneau pour Vélizy.',
      ],
    },
    mairieNote: 'La **mairie de Vélizy-Villacoublay** n’intervient pas pour des mites chez un particulier. Prévenez votre **bailleur** ou votre **syndic**, et gardez le service d’hygiène pour un immeuble dont l’état général pose problème.',
  },
}

export default fiche
