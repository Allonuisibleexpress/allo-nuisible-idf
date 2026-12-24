// Puces à Viry-Châtillon (91170), refonte du 24/12/2026. Fil de la page : ne pas se tromper d’insecte, réunir les preuves.
// Faits : geo.api (91687), Insee RP 2023 (15 053 logements, 10 443 appartements, 4 396 maisons, 49,9 % de ménages installés depuis 10 ans
// ou plus, 52,6 % de propriétaires, 3 hôtels et 166 chambres), Wikipédia (quartiers, Orge, Morte Rivière, lac, Port-Aviation).
// Piqûres et insectes : ARS Île-de-France, université du Kentucky, Assurance maladie (mêmes sources que l’article du blog sur les piqûres).
// Limitrophe avec page puces : Savigny-sur-Orge (Ris-Orangis ne touche pas la commune).
// Écartés : entreprises nommées, marché public de la commune, surface (6,12 ou 6,16 km²), quartier exact de l’allée des Lilas.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('91687', 'Viry-Châtillon')
const WIKI_VILLE = wiki('Viry-Châtillon', 'quartiers, Orge et Morte Rivière, lac, Port-Aviation, relief')
const INSEE_VIR = { label: 'Insee, dossier complet, Viry-Châtillon (91687) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91687' }
const ARS_PIQURES = { label: 'ARS Île-de-France, punaises de lit : prévention, piqûres et traitements (différences entre piqûres de punaise, de puce et de moustique)', url: 'https://www.iledefrance.ars.sante.fr/punaises-de-lit-en-ile-de-france-prevention-piqures-et-traitements' }
const ARS_TIGRE = { label: 'ARS Île-de-France, moustique tigre : se protéger et limiter sa prolifération', url: 'https://www.iledefrance.ars.sante.fr/lutte-contre-le-moustique-tigre-en-ile-de-france-se-proteger-et-limiter-sa-proliferation' }
const AMELI = { label: 'Assurance maladie (ameli.fr), vivre au quotidien avec une allergie (acariens)', url: 'https://www.ameli.fr/assure/sante/themes/allergie/vivre-allergique' }

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'Des boutons, une démangeaison, et déjà quatre suspects : la puce, la punaise de lit, le moustique, l’acarien. À Viry-Châtillon, entre un lac, une rivière, des pavillons et des tours, chacun a sa théorie. Avant de traiter quoi que ce soit, réunissez des preuves : voici lesquelles, où les chercher, et comment les lire.',
  societe: {
    titre: 'Société de désinsectisation à Viry-Châtillon (91170) : d’abord nommer l’insecte, ensuite traiter les puces',
    paras: [
      'Se tromper d’insecte coûte du temps. On vide les soucoupes du balcon alors que le chat héberge des puces. On jette un matelas alors que le foyer est sous le canapé. On soupçonne les acariens, qui ne piquent pas. Pendant ce temps, l’infestation avance. Le premier service que nous puissions rendre à un Castelvirois est donc de l’aider à **répondre à une question** : qui a piqué ?',
      'Cette question se règle avec des indices concrets, pas avec l’impression générale que « ça ressemble à ». L’heure de la piqûre, l’endroit du corps, un point noir sur un drap, un insecte pris au ruban adhésif : quatre éléments modestes qui, ensemble, désignent un coupable. L’Agence régionale de santé et l’université du Kentucky rappellent toutes deux que la peau ne suffit pas ; c’est l’insecte ou ses traces qui permettent de conclure.',
      'Installée à Saint-Maurice, notre **société de désinsectisation** examine gratuitement vos photos pour établir un devis, tous les jours, soirées et week-ends compris. Ses techniciens sont titulaires du **Certibiocide**. Si les preuves mènent au lit plutôt qu’au tapis, vous trouverez l’autre méthode sur la page [punaises de lit à Viry-Châtillon](/punaises-de-lit/viry-chatillon). Si elles mènent au chien ou au chat, restez ici.',
    ],
  },
  chiffres: [
    { valeur: '1 à 3 mm', texte: 'pour une puce adulte (NPIC), contre 4 à 7 mm pour une punaise de lit d’après l’ARS Île-de-France. La taille ne fait pas tout, mais une pièce de monnaie posée à côté de l’insecte, sur la photo, élimine déjà un suspect.', source: NPIC_PUCES },
    { valeur: '30 %', texte: 'environ des personnes ne réagissent pas aux piqûres de punaises de lit, selon l’ARS Île-de-France. Que votre conjoint n’ait aucun bouton ne prouve donc rien : une enquête honnête interroge la maison entière.', source: ARS_PIQURES },
    { valeur: '10 443', texte: 'appartements à Viry-Châtillon en 2023, soit 69,4 % des logements, pour 4 396 maisons (Insee). Cela ne mesure aucun insecte, mais oriente les recherches : un jardin d’un côté, des voisins de palier de l’autre.', source: INSEE_VIR },
    { valeur: '49,9 %', texte: 'des ménages castelvirois vivent au même endroit depuis dix ans ou plus. Pour l’enquête, demandez-vous ce qui a changé récemment : un animal, un meuble, un voyage, des travaux chez le voisin.', source: INSEE_VIR },
  ],
  quartiers: {
    titre: 'Puces à Viry-Châtillon (91170) : cinq décors, cinq erreurs d’identification à éviter',
    intro: 'Près de l’eau, on accuse le moustique. Dans une tour, on craint la punaise. Au jardin, on oublie le chat. Le décor influence le jugement, et c’est ce que nous voulons corriger ici, sans affirmer que ces lieux abritent des puces.',
    zones: [
      {
        nom: 'Autour du lac',
        texte: 'Un vaste plan d’eau, dont un tiers environ appartient à la commune : ici, un bouton reçoit d’office l’étiquette « moustique ». **À vérifier avant de conclure.** Le moustique vole, et ses piqûres sont plutôt isolées. Avez-vous été piqué dehors, sur une peau découverte, à la belle saison ? Il reste crédible. Les marques se regroupent-elles aux chevilles, à l’intérieur, même sous un pantalon et même en hiver ? Regardez plutôt le tapis et le panier du chien. Au bord d’un lac aussi, on peut avoir des puces au salon.',
        photo: photoVille('viry-chatillon', 'lac-5395.jpg', 'Grand plan d’eau gris clair, rive arborée et pavillons étagés sur le coteau d’en face', 'Le **lac** et les maisons du coteau : près de l’eau, on accuse vite le moustique, même quand les piqûres viennent du tapis.', 'Poudou99', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Viry-Chatillon_IMG_5395.jpg'),
      },
      {
        nom: 'Au fil de l’Orge et de la Morte Rivière',
        texte: 'L’Orge se dédouble à hauteur d’un barrage, et son bras, la **Morte Rivière d’Orge**, traverse le centre jusqu’à la Seine. L’erreur classique consiste à croire que l’eau courante apporte tous les insectes de la maison. Pour la puce, la vraie question est animale : un chien, un chat ou un rongeur est-il passé par là ? Des crottes en cave ou des bruits dans une cloison ouvrent une piste que les boutons seuls ne montrent pas. La page [dératisation à Viry-Châtillon](/deratisation/viry-chatillon) explique alors comment la suivre.',
        photo: photoVille('viry-chatillon', 'orge-4.jpg', 'Rivière canalisée entre deux talus de béton moussus, haies et clôtures, structure métallique au premier plan', 'L’**Orge** canalisée : ce n’est pas la rivière qui amène des puces, c’est l’animal, rongeur compris, qui passe sur ses abords.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rivière_Orge_-_Viry-Châtillon_(FR91)_-_2024-04-20_-_4.jpg'),
      },
      {
        nom: 'Port-Aviation et les rues de pavillons',
        texte: 'L’ancien aérodrome a été loti entre les deux guerres et forme aujourd’hui un vaste quartier de maisons. Dans une rue bordée de haies, l’erreur est de chercher l’insecte partout au jardin. Une puce ne saute pas d’un thuya sur un passant comme on le raconte ; elle attend surtout là où un animal s’est couché. Inspectez donc l’ombre du cabanon et le coussin du banc, puis revenez **vers la maison**. Les preuves solides se trouvent au pied du canapé, dans le panier et sur la descente de lit.',
        photo: photoVille('viry-chatillon', 'allee-lilas.jpg', 'Rue en courbe bordée de hautes haies taillées, petite barrière de bois et pavillons à toits de tuiles', 'L’**allée des Lilas** : une haie n’est pas un nid de puces, cherchez l’endroit exact où un animal s’est reposé.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Allée_Lilas_-_Viry-Châtillon_(FR91)_-_2024-04-20_-_1.jpg'),
      },
      {
        nom: 'Le Plateau, du moulin aux grands immeubles',
        texte: 'Le Plateau associe des maisons et des immeubles, dont une partie de la Grande Borne. En étage, sans animal, le premier mot prononcé est « punaise ». C’est parfois juste, et parfois faux : un chat accueilli quelques jours, un fauteuil récupéré ou l’animal de l’ancien locataire peuvent expliquer des puces en étage. L’épreuve des **deux lieux** aide à décider. Examinez les coutures du matelas à la lampe, puis marchez en chaussettes blanches dans le salon. Le résultat compte plus que l’étage.',
        photo: photoVille('viry-chatillon', 'moulin-2023.jpg', 'Tour ronde d’un ancien moulin à vent, toit conique de tuiles et quatre ailes de bois, arbustes au premier plan', 'Le **moulin de Viry** : sur le Plateau, en maison comme en tour, on inspecte le matelas et le tapis avant de choisir un coupable.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Moulin_Mathurins_-_Viry-Ch%C3%A2tillon_%28FR91%29_-_2023-10-21_-_1.jpg'),
      },
      {
        nom: 'Le long de l’aqueduc, pendant la promenade',
        texte: 'Un mur de pierre, un chemin, des herbes hautes : au retour d’une balade, des boutons aux jambes peuvent avoir plusieurs auteurs, et tous ne vivent pas chez vous. Ne traitez pas la maison à cause d’une seule sortie. **Observez la suite.** Si aucune nouvelle marque n’apparaît les jours suivants, l’affaire est sans doute classée. Si de nouveaux boutons arrivent alors que vous restez chez vous, passez au peigne le chien qui vous accompagnait et commencez le relevé expliqué plus bas.',
        photo: photoVille('viry-chatillon', 'aqueduc-3.jpg', 'Haut mur de pierre couvert de lierre par endroits, herbes hautes à son pied et chemin sablé à gauche', 'Le mur de l’**aqueduc de la Vanne** : après une promenade, la question utile est de savoir si les piqûres continuent à la maison.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Aqueduc_Vanne_-_Viry-Ch%C3%A2tillon_%28FR91%29_-_2024-04-20_-_3.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Viry-Châtillon : les quatre pièces à conviction, de la plus solide à la plus fragile',
    intro: 'Toutes les preuves n’ont pas la même valeur. Un insecte entier vaut un aveu, un bouton n’est qu’un témoignage. Voici le dossier type, avec pour chaque élément le sosie dont il faut se méfier.',
    items: [
      {
        nom: 'Preuve n° 1 : l’insecte adulte',
        texte: 'Brun foncé, sans ailes, plat **sur les côtés** comme une feuille posée sur la tranche. La punaise de lit est ovale et aplatie **du dos vers le ventre**, comme un pépin écrasé. Autre test : touchez-le du bout d’un crayon. S’il bondit, c’est une puce, car ni la punaise ni l’acarien ne sautent. S’il s’envole, pensez à autre chose. La puce du chat représente plus de **90 %** des puces recueillies sur les chats et les chiens : l’espèce exacte change rarement notre travail.',
        photo: { ...PH_PUCE, legende: 'La **puce adulte**, plate sur les flancs : photographiez la vôtre de profil, près d’une pièce de monnaie.' },
      },
      {
        nom: 'Preuve n° 2 : la larve',
        texte: 'Peu de gens la trouvent, mais elle vaut cher. C’est un filament blanchâtre, sans pattes, caché dans une fibre ou un joint de parquet. On la confond avec un asticot, une larve de mite ou un simple fil. Le lieu fait la différence : près du couchage d’un animal, elle conforte l’hypothèse des puces ; dans un paquet de farine, elle l’exclut. Environ **35 %** d’une population de puces est à l’état de larve.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : l’endroit où vous l’avez trouvée compte autant que son apparence.' },
      },
      {
        nom: 'Preuve n° 3 : les cocons et les grains noirs',
        texte: 'Le cocon passe pour de la poussière, puisqu’il en est couvert. Il s’accroche aux plinthes et aux recoins. Les grains noirs, eux, évoquent du **poivre moulu** dans le pelage ou le panier : c’est du sang digéré. Écrasez-en un sur un papier mouillé, une trace rouille apparaît. Les punaises laissent aussi des points sombres, mais sur le matelas, les lattes et les coutures. Même couleur, adresse différente.',
        photo: { ...PH_COCONS, legende: 'Des **cocons** au ras d’une plinthe : une preuve discrète, que l’on détruit sans la voir en passant l’éponge trop tôt.' },
      },
      {
        nom: 'Preuve n° 4 : la piqûre',
        texte: 'La plus visible est aussi la moins fiable. Chevilles et bas de jambes orientent vers la puce, qui saute à moins de **20 cm**. Trois à cinq boutons alignés sur les bras, le dos ou le cou, au réveil, orientent vers la punaise (ARS). Des marques isolées, n’importe quand, vers le moustique. Et l’acarien de la poussière ne pique pas : il peut déclencher une allergie. Pour le diagnostic d’une lésion, seul un médecin est compétent.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres de puces** : utiles pour orienter la recherche, insuffisantes pour décider d’un traitement.' },
      },
    ],
  },
  local: {
    titre: 'Puce, punaise, moustique ou acarien à Viry-Châtillon ? Monter son dossier de preuves en trois soirées',
    paras: [
      '**Première soirée, le sol.** Enfilez des chaussettes blanches montantes et marchez lentement dans chaque pièce, en vous arrêtant près du canapé, des lits et du panier. Inscrivez le nombre de points bruns qui ont sauté sur le tissu, pièce par pièce, y compris les zéros. Un ruban adhésif fixera un exemplaire sur une feuille. Si rien ne saute, le résultat n’innocente pas encore la puce, surtout dans un logement qui vient d’être aspiré. Il invite seulement à poursuivre.',
      '**Deuxième soirée, le lit.** Avec une lampe, inspectez les coutures du matelas, les lattes, la tête de lit et la prise la plus proche. Des taches noires, des peaux vides, un insecte brun qui marche sans sauter : le dossier bascule du côté des punaises, et le traitement ne sera pas le même. Un lit propre ne condamne pas automatiquement la puce, mais il allège la liste. Ne changez pas de chambre pendant ces recherches, vous brouilleriez les pistes et pourriez déplacer le problème.',
      '**Troisième soirée, l’animal et la fenêtre.** Peignez le chat ou le chien au-dessus d’une feuille humide et cherchez les grains qui rougissent. Puis faites le tour des eaux dormantes, soucoupe, arrosoir, seau : le moustique tigre peut se développer dans quelques millimètres d’eau (ARS). En plein hiver, cette piste s’affaiblit. Quant aux acariens, invisibles à l’œil nu, ils ne figureront jamais dans votre ruban adhésif. Éternuements et yeux qui grattent au réveil relèvent d’une autre page, [acariens à Viry-Châtillon](/acariens/viry-chatillon).',
      '**Enfin, le classement.** Une feuille, quatre colonnes, une par suspect. Placez chaque observation dans la colonne qu’elle soutient, et barrez celles qui la contredisent. Il est rare que tout tombe au même endroit, mais une colonne se remplit plus vite que les autres. C’est cette feuille, en photo, que nous aimons recevoir. Elle vaut mieux qu’un verdict, car elle nous montre ce que vous avez vérifié et ce qu’il reste à regarder sur place.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Viry-Châtillon (91170) : de la preuve au produit',
    etapes: [
      { t: 'Lire vos indices', x: 'Envoyez par WhatsApp au **07 68 07 72 19** la photo de l’insecte, celle du panier ou du lit, et la liste des personnes piquées. Nous posons les questions qui manquent : animal, voyage, meuble d’occasion, date d’emménagement. Si les puces se confirment, un appartement est traité **dès 120 € TTC** ; une maison ou un local reçoit un devis gratuit ([prix détaillés](/tarifs/puces)).' },
      { t: 'Confirmer sur place', x: 'Le technicien vérifie avant de traiter. Il cherche les puces dans les fentes du parquet, sous les tapis, le long des plinthes et autour du couchage de l’animal, puis dans les textiles, literie comprise. Dans un foyer sans bête, il remonte vers l’occupant précédent, le meuble récupéré ou les rongeurs de la cave.' },
      { t: 'Appliquer la bonne réponse', x: 'Contre les puces, il s’agit d’un **insecticide professionnel** complété par un **régulateur de croissance**, sur les sols et les textiles où se trouvent les différents stades. La **vapeur sèche** est utilisée sur les tissus. Le chien ou le chat est confié à son vétérinaire à la même période, parce que nous ne traitons pas les animaux.' },
      { t: 'Relire le dossier après coup', x: 'Gardez la feuille des chaussettes blanches et recommencez une fois par semaine. Les chiffres doivent baisser, même si des adultes sortent encore pendant environ deux semaines. Aspirez tous les jours ou un jour sur deux. Un second passage est possible si besoin, sous garantie d’un an.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Viry-Châtillon (91170) : cinq erreurs types et le bon diagnostic',
    cas: [
      { t: 'Erreur type : « des moustiques », en plein mois de janvier', x: 'Un couple installe une moustiquaire et un diffuseur, sans résultat. Les boutons sont aux chevilles, le chat dort sur le canapé, et la fenêtre est fermée depuis des semaines. Un essai en chaussettes blanches suffit à renverser l’hypothèse. Le vétérinaire voit le chat, nous traitons le séjour et la chambre, et le diffuseur retourne dans son tiroir.' },
      { t: 'Erreur type : « des punaises », matelas déjà sur le trottoir', x: 'La literie est jetée le premier jour, et les piqûres continuent. Aucune tache sur les lattes, aucun insecte dans les coutures. En revanche, la moquette du salon est restée. La dépense a été faite avant la preuve. Règle à retenir : on photographie, on fait identifier, et l’on ne sort aucun meuble de la pièce avant d’avoir un nom.' },
      { t: 'Erreur type : « ce sont les acariens », housses neuves partout', x: 'Les housses antiacariens peuvent avoir leur intérêt pour une personne allergique, mais elles n’empêchent aucune puce de sauter. Puisque l’acarien de la poussière ne pique pas, des boutons aux chevilles demandent une autre explication. On rouvre l’enquête du côté du tapis et de la chienne accueillie pendant les vacances.' },
      { t: 'Erreur type : « des puces », alors que le chien est innocent', x: 'La famille traite son logement tous azimuts parce que le labrador se gratte. Son vétérinaire diagnostique une allergie, sans puce ni grain noir. Au domicile, aucun insecte. Dans cette situation, un traitement contre les puces n’a pas d’objet. Une démangeaison chez l’animal a plusieurs causes, et la peau d’un chien ne remplace pas une inspection.' },
      { t: 'Erreur type : « impossible, je n’ai pas d’animal »', x: 'Une locataire du Plateau écarte la puce d’emblée. Pourtant, un point brun a sauté sur sa cheville près du fauteuil acheté d’occasion le mois précédent. Des cocons ont pu voyager dans les coutures. On isole le meuble dans la pièce, on inspecte autour, puis on traite. Le blog détaille cette piste : [des puces sans animal chez soi](/blog/puces-maison-sans-animal).' },
    ],
  },
  quiPaie: {
    titre: 'Avant de discuter la facture à Viry-Châtillon : prouver l’insecte, prouver la date',
    paras: [
      'Une réclamation qui parle de « bestioles » avance mal. La même, avec un insecte identifié et une photo datée, se lit autrement. La loi du 6 juillet 1989 oblige le bailleur à remettre un logement décent et exempt de toute infestation d’espèces nuisibles et parasites. Le locataire a tout intérêt à montrer que le problème existait à l’entrée, ou qu’il vient de l’immeuble : état des lieux, dates des premières piqûres, absence ou présence d’un animal.',
      'Le bailleur a lui aussi intérêt à demander des preuves plutôt qu’à refuser d’emblée. Si le locataire possède deux chats depuis des années et que seul son logement est atteint, l’origine privative devient plausible. Avec **52,6 %** de ménages propriétaires de leur logement (Insee), une bonne part des Castelvirois n’aura pas cette discussion : ils commandent le traitement de leur logement et gardent l’attestation.',
      'Dans une résidence des Coteaux de l’Orge ou du Plateau, regroupez les observations par étage avant d’écrire au syndic ou au bailleur. Trois voisins qui ont chacun fait le test des chaussettes forment un signalement sérieux. La désinsectisation des parties communes peut être répercutée dans les charges récupérables. Si personne ne s’accorde, l’ADIL informe gratuitement et un conciliateur de justice peut aider. Pour préparer votre courrier : [qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Comment savoir en cinq minutes si ce sont des puces ou des punaises ?', a: 'Regardez comment l’insecte se déplace et par où il est plat. Il saute, il est plat sur les côtés, il ne dépasse pas 3 mm : une puce. Il marche, il est ovale et plat sur le dessus, il mesure 4 à 7 mm : une punaise de lit. Sans insecte, commencez par les chaussettes blanches au sol et la lampe sur le matelas.' },
    { q: 'Près du lac de Viry-Châtillon, comment écarter la piste du moustique ?', a: 'Avec la saison, le lieu et la suite des événements. Un moustique vole, laisse des marques plutôt isolées et se manifeste surtout à la belle saison. Si de nouveaux boutons apparaissent aux chevilles alors que vous restez à l’intérieur, fenêtres closes, cette hypothèse perd du terrain.' },
    { q: 'Les acariens peuvent-ils donner des boutons comme les puces ?', a: 'Les acariens de la poussière ne piquent pas. Ils peuvent provoquer une allergie, avec un nez qui coule, des éternuements ou des yeux irrités. Des boutons groupés au bas des jambes ne leur ressemblent pas. Un médecin peut établir ce qui relève de l’allergie.' },
    { q: 'Quelle photo faut-il vous envoyer pour identifier l’insecte ?', a: 'Trois vues valent mieux qu’une : l’insecte de près sur fond blanc, le même avec une pièce de monnaie, puis l’endroit où vous l’avez trouvé. Allumez une lampe et évitez le zoom, qui brouille l’image. Un insecte abîmé reste utilisable s’il est collé à plat sous un ruban adhésif.' },
    { q: 'Je n’arrive à attraper aucun insecte, que puis-je montrer d’autre ?', a: 'Des grains noirs qui rougissent sur un papier humide, un relevé des piqûres par personne et par pièce, une photo des plinthes et du panier. Ces indices indirects orientent bien la visite. Le technicien prendra le temps de chercher les stades cachés.' },
    { q: 'Pourquoi suis-je le seul piqué à la maison ?', a: 'Peut-être parce que vous êtes le seul à réagir, ou le seul à vous asseoir au mauvais endroit. Certaines peaux ne marquent presque pas. Notez où chacun passe ses soirées et faites marcher deux personnes en chaussettes blanches dans la même pièce : le tissu, lui, ne ment pas.' },
    { q: 'Combien coûte l’élimination des puces à Viry-Châtillon une fois l’insecte confirmé ?', a: 'Pour un appartement, à partir de **120 € TTC**. Pour un pavillon de Port-Aviation, un commerce ou un immeuble, sur devis gratuit. Des punaises de lit relèvent d’un autre protocole et d’un autre tarif, d’où l’intérêt d’une identification correcte dès le départ.' },
    { q: 'Et si l’on trouve à la fois des puces et des punaises ?', a: 'Cela peut arriver, par exemple avec un chat et un meuble récupéré. Il faut alors traiter les deux problèmes, sans croire que la réponse à l’un règle l’autre : la puce demande un travail sur les sols et un vétérinaire, la punaise une recherche minutieuse autour du lit. Montrez-nous les deux insectes.' },
    { q: 'Dans une tour des Coteaux de l’Orge, une puce peut-elle venir de chez le voisin ?', a: 'Par l’intermédiaire d’un animal qui circule, oui ; à travers le béton, ce n’est pas le scénario à retenir. Demandez au voisin s’il a un animal ou des boutons. S’il répond oui aux deux, prévenez ensemble le bailleur ou le syndic.' },
    { q: 'Des boutons après un pique-nique au bord de l’Orge : dois-je faire traiter mon logement ?', a: 'Pas sur ce seul motif. Surveillez l’apparition de nouvelles marques pendant quelques jours, lavez la couverture utilisée au sol et peignez le chien s’il était de la sortie. Sans suite à la maison, il n’y a pas lieu de traiter.' },
    { q: 'Dois-je m’abstenir de faire le ménage pour ne pas effacer les preuves ?', a: 'Prenez les photos d’abord, puis aspirez. Une collecte rapide de quelques minutes suffit : un insecte, les grains noirs, la plinthe. Ensuite, l’aspirateur est utile puisqu’il enlève une grande part des œufs. Videz-le dehors.' },
    { q: 'Le test des chaussettes blanches est négatif : suis-je tranquille ?', a: 'C’est un bon signe, sans être une certitude. Des puces peuvent encore se trouver dans leurs cocons, surtout si la pièce sert peu. Recommencez deux ou trois soirs de suite, dans les endroits où l’animal se repose. Un résultat stable à zéro, sans nouvelle piqûre, rassure vraiment.' },
    { q: 'Une puce trouvée sur le chat suffit-elle comme preuve pour la maison ?', a: 'Elle suffit pour appeler le vétérinaire et inspecter le logement. Dans un foyer infesté, 95 % environ des puces se trouvent hors de l’animal, sous forme d’œufs, de larves et de cocons. L’animal vous donne l’alerte ; les tapis, les plinthes et le canapé disent l’ampleur.' },
    { q: 'L’insecte sautait mais il était vert, était-ce une puce ?', a: 'Non. La puce est brun foncé. Un petit insecte vert ou clair qui saute, près des plantes ou d’une fenêtre, appartient à un autre groupe et ne justifie pas de désinsectisation contre les puces. Une comparaison sur notre page d’[identification des nuisibles](/identifier-nuisible) vous évitera une fausse alerte.' },
    { q: 'Peut-on lancer un fumigène « au cas où », sans connaître l’insecte ?', a: 'Mauvaise idée. L’université du Kentucky ne recommande pas ces appareils contre les puces. Vous disperseriez un produit sans atteindre les stades cachés, et vous perdriez des indices utiles. Identifiez, faites inspecter, puis laissez appliquer le traitement qui correspond à cet insecte.' },
    { q: 'Quelle preuve garder pour le bailleur ou l’assureur après votre passage ?', a: 'L’attestation d’intervention, vos photos datées, le relevé des piqûres et les courriels échangés. Pour savoir si un contrat prend en charge quelque chose, interrogez votre assureur : nous ne pouvons pas répondre à sa place.' },
    { q: 'Combien de temps continue-t-on à trouver des indices après le traitement ?', a: 'Des adultes émergent pendant environ deux semaines, il est donc normal d’en capturer encore sur une chaussette. Le nombre doit diminuer d’un relevé à l’autre. Si l’activité persiste après quatre semaines, reprenez contact : un nouveau traitement peut être nécessaire.' },
    { q: 'Le ténia dont parle mon vétérinaire a-t-il un rapport avec les puces ?', a: 'Oui, si c’est Dipylidium caninum : l’animal l’attrape en avalant une puce. De petits segments près de la queue constituent un indice à montrer au vétérinaire. Un enfant peut être concerné dans de rares cas ; demandez alors conseil à un médecin.' },
    { q: 'Un hôtel ou un commerce de Viry-Châtillon peut-il faire appel à vous sans être sûr de l’insecte ?', a: 'Oui, envoyez vos photos et décrivez les lieux, nous répondons par un devis gratuit adapté. L’inspection cherche à nommer l’insecte avant tout traitement. Nous pouvons venir avec un véhicule banalisé et remettre une attestation.' },
    { q: 'Avez-vous une page puces pour les communes proches de Viry-Châtillon ?', a: 'Pour [Savigny-sur-Orge](/puces/savigny-sur-orge), oui, de l’autre côté de l’Orge. Juvisy-sur-Orge, Draveil, sur la rive droite de la Seine, et Grigny, qui partage le lac, font partie de nos déplacements. Les autres villes sont rassemblées sur [traitement des puces en Essonne](/puces/essonne).' },
  ],
  faqComplete: true,
  sources: [GEO, INSEE_VIR, WIKI_VILLE, ARS_PIQURES, ARS_TIGRE, AMELI, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, UC_IPM_PUCES, KENTUCKY_602, NPIC_PUCES, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Puce ou pas puce à Viry-Châtillon (91170) ? Le tri en sept lignes',
      points: [
        '**Il saute** et mesure 1 à 3 mm : puce.',
        '**Il marche, plat et ovale**, près du lit : cherchez une punaise.',
        '**Il vole**, et la marque est isolée : moustique probable.',
        '**On ne voit rien, on éternue** : l’acarien est possible, mais il ne pique pas.',
        '**Pas de preuve, pas de produit** : photo d’abord, traitement ensuite.',
        '**Dès 120 € TTC** pour un appartement si les puces sont confirmées, devis gratuit pour le reste.',
        '**Garantie 1 an**, techniciens Certibiocide, 7 jours sur 7.',
      ],
    },
    barometre: 'Les critères de piqûres viennent de l’ARS Île-de-France et de l’université du Kentucky, la description des puces d’organismes universitaires, les logements de l’Insee. Nous ne disposons d’aucun comptage d’insectes par quartier. Pour comparer les boutons en images, ouvrez [punaise, puce ou moustique : les indices](/blog/piqures-punaise-puce-ou-moustique-difference).',
    interventionNote: 'Votre dossier désigne bien la puce ? La page [traitement des puces par un professionnel](/services/puces) en montre la suite. Il hésite encore ? Envoyez-le tel quel, avec ses contradictions : elles nous apprennent où regarder.',
    methodes: {
      titre: 'Se débarrasser des puces à Viry-Châtillon : pourquoi la méthode dépend du diagnostic',
      intro: 'Chaque insecte a son point faible. Employer contre l’un ce qui convient à l’autre donne l’impression d’agir. Voici ce qui compose un vrai traitement anti-puces, et ce que l’on confond.',
      items: [
        { t: 'Aspirer les fibres, pas seulement la poussière', x: 'Contre la puce, l’aspirateur emporte près de 90 % des œufs d’une moquette. Contre un moustique, il n’a aucun rôle. Passez lentement, et revenez sur la zone de repos de l’animal.' },
        { t: 'Traiter les sols', x: 'Les différents stades de la puce vivent en bas : tapis, joints, plinthes. L’insecticide avec régulateur de croissance s’applique là. Pour une punaise de lit, la recherche se concentre autour du couchage.' },
        { t: 'Passer la vapeur sur les textiles', x: 'La chaleur agit sur le canapé, les coussins et le matelas. C’est un point commun avec d’autres désinsectisations, mais il ne remplace pas le travail au sol.' },
        { t: 'Associer le vétérinaire', x: 'Voilà le signe distinctif de la puce : sans soin de l’animal, le reste s’essouffle. Aucun rendez-vous de ce type n’est utile pour un moustique.' },
        { t: 'Laver à 60 °C', x: 'Couvertures, housses de panier, plaids. Le geste vise les textiles du couchage ; laver tous les vêtements de l’armoire n’apporte pas grand-chose contre les puces.' },
      ],
    },
    pourquoi: {
      titre: 'Une société de désinsectisation qui vérifie avant de traiter à Viry-Châtillon',
      items: [
        { t: 'Un avis fondé sur vos photos', x: 'Le devis gratuit commence par une identification. Une photo nette écarte déjà une partie des suspects.' },
        { t: 'Une inspection avant le produit', x: 'Couchage de l’animal, plinthes, parquet, textiles : le technicien cherche les puces là où elles vivent, puis choisit les surfaces à traiter.' },
        { t: 'Un regard sur les pistes voisines', x: 'Nos équipes traitent aussi les punaises de lit et les rongeurs. Un indice qui les désigne ne sera pas ignoré.' },
        { t: 'Des applicateurs formés', x: 'Le Certibiocide encadre l’usage professionnel des biocides. Vous connaissez les précautions et l’heure de retour avant le départ du technicien.' },
        { t: 'Des visites quand vous êtes là', x: 'Soir, samedi, dimanche : ce sont les moments où toute la maison peut raconter ce qu’elle a vu.' },
        { t: 'Un écrit à la fin', x: 'L’attestation précise l’intervention réalisée. Elle complète vos photos si un bailleur ou un syndic demande des éléments.' },
      ],
    },
    attente: {
      titre: 'En attendant l’inspection à Viry-Châtillon : préserver les indices, limiter les puces',
      faire: [
        '**Coller un insecte** sous un ruban adhésif, avec la date et la pièce.',
        '**Photographier** les plinthes, le panier et les coutures du matelas.',
        '**Aspirer ensuite**, puis sortir le sac.',
        '**Montrer l’animal** au vétérinaire et noter son avis.',
        '**Tenir le relevé** des piqûres, en indiquant aussi les jours sans rien.',
      ],
      eviter: [
        '**Mélanger plusieurs produits** achetés pour des insectes différents.',
        '**Jeter la literie** sur un simple soupçon.',
        '**Gratter les boutons** pour « voir s’il y a un point au milieu ».',
        '**Changer de chambre** chaque nuit.',
        '**Traiter l’animal** avec un produit destiné à la maison.',
      ],
      note: 'Rangez la feuille d’indices dans une enveloppe et donnez-la au technicien en l’accueillant. Dégagez les bas de murs et le dessous des lits. Si vous découvrez entre-temps un élément qui change tout, envoyez une nouvelle photo avant le rendez-vous.',
    },
    tarifsIntro: 'À Viry-Châtillon, le prix suppose un insecte identifié : le traitement des puces d’un appartement commence à 120 € TTC. Pour une maison, un hôtel ou un commerce, le devis gratuit s’appuie sur la surface, les sols, les textiles et les photos des indices trouvés.',
    garantie: {
      titre: 'Garantie d’un an contre les puces à Viry-Châtillon : comment prouver un vrai retour ?',
      paras: [
        'Un bouton isolé au mois de juillet ne signifie pas que les puces sont revenues. Avant d’appeler, refaites les épreuves du début : chaussettes blanches, peigne, lampe sur le matelas. La garantie d’un an concerne les puces traitées et permet un nouveau passage si besoin ; un moustique ou une punaise demanderait une autre réponse.',
        'Conservez votre premier relevé. Le comparer au nouveau montre tout de suite s’il s’agit des mêmes pièces, du même animal ou d’une situation différente. Joignez la date du dernier rendez-vous chez le vétérinaire. Plus l’information est précise, plus la nouvelle visite va droit au but.',
      ],
    },
    pros: {
      titre: 'Hôtels, commerces et gestionnaires de Viry-Châtillon : confirmer l’insecte avant d’alerter tout le monde',
      intro: 'L’Insee recense **3 hôtels** et **166 chambres** dans la commune. Dans un lieu qui reçoit du public, une mauvaise identification peut inquiéter pour rien ou faire perdre une semaine. Quelques réflexes suffisent à garder la tête froide.',
      items: [
        { t: 'Hôtels', x: 'Formez l’équipe d’étage à une distinction simple : ce qui saute au sol, ce qui se cache dans les coutures du lit. L’insecte est gardé sous adhésif avec le numéro de chambre, et la chambre reste fermée jusqu’à l’avis du technicien.' },
        { t: 'Commerces et restaurants', x: 'Un salarié piqué aux chevilles en réserve, des cartons au sol, un chat qui s’abrite près du quai : notez l’heure et le poste de travail. Nous cherchons aussi des traces de rongeurs.' },
        { t: 'Bureaux', x: 'Avant d’envoyer un message à tous, faites le test en chaussettes blanches dans deux ou trois zones. Un résultat positif et localisé permet une intervention limitée, en dehors des heures d’occupation.' },
        { t: 'Syndics et bailleurs', x: 'Demandez une photo avec chaque plainte. Des puces au deuxième et des punaises au cinquième sont deux dossiers distincts, qu’une affiche commune mélangerait.' },
      ],
    },
    prevention: {
      titre: 'Reconnaître plus vite la prochaine fois : cinq réflexes pour les foyers castelvirois',
      items: [
        { t: 'Une boîte à indices', x: 'Ruban adhésif, feuilles blanches, petite lampe, peigne fin. Rangée dans un tiroir, elle vous fait gagner une soirée le jour où quelqu’un se gratte.' },
        { t: 'Le peigne avant l’été, puis après', x: 'Un animal examiné régulièrement donne l’alerte avant vos chevilles. Le vétérinaire décide de sa protection.' },
        { t: 'Les objets de seconde main sous contrôle', x: 'Fauteuil, tapis, coussin : regardez les coutures en pleine lumière, dehors, en cherchant les puces comme les punaises.' },
        { t: 'Les coupelles vidées', x: 'Sans eau dormante sur le balcon ou au jardin, vous limitez les moustiques et vous simplifiez l’enquête suivante.' },
        { t: 'Un carnet des piqûres', x: 'Date, pièce, partie du corps. Trois lignes suffisent pour distinguer un incident isolé d’une série.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Viry-Châtillon (91170) : agir vite sans se tromper',
      paras: [
        'Vite ne veut pas dire au hasard. Si un nourrisson ou une personne fragile est piqué, isolez une chambre propre, sans animal, et prenez une photo de l’insecte ou de ses traces. En cas de gêne respiratoire ou de gonflement du visage, appelez d’abord les secours, le 15 ou le 112. Pour le logement, dites-nous qu’il s’agit d’une **urgence**, et nous conviendrons d’un rendez-vous dès que possible, week-end compris.',
        'Un message au **07 68 07 72 19** avec deux photos et trois phrases vaut mieux qu’une longue description. L’**exterminateur** arrive préparé pour les sols et les textiles, et il vérifie sur place ce que l’image laissait supposer. L’urgence ne dispense pas de cette vérification, elle la rend plus utile encore.',
      ],
    },
    mairieNote: 'La mairie de Viry-Châtillon ne vient pas identifier les insectes chez les particuliers et ne traite pas les logements. Elle peut être informée d’un animal errant ou d’un problème sur l’espace public. Pour un logement loué, écrivez au bailleur ; pour les parties communes, au syndic.',
  },
}

export default fiche
