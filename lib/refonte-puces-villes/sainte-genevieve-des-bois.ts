// Puces à Sainte-Geneviève-des-Bois (91700), refonte du 24/12/2026. Fil de la page : une personne âgée, un animal de compagnie, un proche qui aide à distance.
// Faits : geo.api (91549), Insee RP 2023 (4 514 habitants de 65 à 79 ans et 2 018 de 80 ans ou plus, 5 162 ménages d’une personne, 53,1 % de
// ménages installés depuis dix ans ou plus, 7 560 maisons, 59,2 % de propriétaires, aucun hôtel), Wikipédia (quartiers, Orge, gare, limites).
// Aucune commune limitrophe n’a de page puces : seul le lien Essonne est donné. Écartés : population des Aunettes (chiffre incomplet), part HLM de 2009,
// légendes et familles seigneuriales, maison de retraite historique.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PUCE, PH_LARVE, PH_COCONS, PH_PIQURES, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-puces-commun'

const GEO = geo('91549', 'Sainte-Geneviève-des-Bois')
const WIKI_VILLE = wiki('Sainte-Geneviève-des-Bois', 'quartiers, Orge, gare, communes limitrophes')
const INSEE_SGB = { label: 'Insee, dossier complet, Sainte-Geneviève-des-Bois (91549) : population, logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-91549' }

const fiche: RefontePun = {
  maj: '2026-12-24',
  accroche: 'Votre mère vous dit au téléphone que « ça la gratte aux jambes », et son chat ne quitte plus le fauteuil. Vous habitez loin, elle ne veut déranger personne. Cette page s’adresse aux Génovéfains qui avancent en âge avec un animal pour compagnie, et à ceux qui les aident : comment vérifier, qui appeler, et comment traiter sans la bousculer.',
  societe: {
    titre: 'Société de désinsectisation à Sainte-Geneviève-des-Bois (91700) : aider un proche âgé qui a des puces',
    paras: [
      'À Sainte-Geneviève-des-Bois, plus de six mille cinq cents habitants ont 65 ans ou davantage, dont **2 018 ont dépassé 80 ans** (Insee, 2023). Pour une partie d’entre eux, un chat ou un petit chien rythme la journée. Quand des puces s’installent, tout se complique : se baisser pour regarder sous le lit, porter un panier jusqu’à la machine, passer l’aspirateur chaque matin. Ces gestes que les guides disent simples ne le sont plus.',
      'Il y a aussi la gêne. Un parent peut taire des piqûres par peur qu’on lui retire son compagnon ou qu’on juge sa maison. Disons-le tout de suite : la présence de puces **ne prouve ni un manque de propreté ni un manque de soin**. Elles suivent les animaux, et leurs œufs tombent dans les salons impeccables comme dans les autres. On garde le chat, on traite la maison, on répartit les tâches.',
      'Notre **société de désinsectisation**, basée à Saint-Maurice, reçoit les demandes des occupants comme celles de leurs enfants. Les techniciens sont **Certibiocide** et se déplacent tous les jours, soir et week-end compris, ce qui aide lorsque le proche ne peut venir que le samedi. Le devis est gratuit. Si le doute porte sur le matelas plutôt que sur les chevilles, ouvrez [punaises de lit à Sainte-Geneviève-des-Bois](/punaises-de-lit/sainte-genevieve-des-bois).',
    ],
  },
  chiffres: [
    { valeur: '6 532', texte: 'Génovéfains ont au moins 65 ans : 4 514 ont entre 65 et 79 ans, 2 018 en ont 80 ou plus. L’Insee compte des personnes, il ne dit pas qui possède un animal ni qui a des puces.', source: INSEE_SGB },
    { valeur: '5 162', texte: 'ménages de la commune se composent d’une seule personne, à tout âge, soit 34,9 %. Vivre seul, c’est n’avoir personne à qui demander : « tu les vois, toi aussi ? »', source: INSEE_SGB },
    { valeur: '95 %', texte: 'environ des puces d’un foyer infesté se trouvent dans l’habitat, œufs, larves et cocons réunis. S’occuper uniquement du chat de votre père laisse donc intact l’essentiel du problème.', source: WIKI_FELIS },
    { valeur: '18 cm', texte: 'c’est la hauteur que peut atteindre une puce en sautant. Voilà pourquoi une personne assise longtemps dans le même fauteuil se plaint surtout des chevilles et des mollets.', source: WIKI_FLEA },
  ],
  quartiers: {
    titre: 'Puces à Sainte-Geneviève-des-Bois (91700) : cinq adresses, cinq façons d’épauler un parent',
    intro: 'L’aide ne s’organise pas de la même manière dans un grand immeuble et dans un pavillon à étage. Nous avons retenu cinq cadres de vie génovéfains. Aucun n’est désigné comme un lieu à puces : ils montrent seulement ce que le logement change pour l’aidant.',
    zones: [
      {
        nom: 'Le Perray : l’enfant qui arrive par le RER',
        texte: 'Le quartier s’est développé autour de sa gare, sur la ligne C. C’est par là que débarquent les enfants du dimanche, un sac de linge à la main. Profitez de la visite pour faire ce que votre parent ne peut plus : **se mettre à genoux**. Lampe de téléphone sous le canapé, sous le lit, derrière le fauteuil. Pour repartir léger, ne remportez pas le plaid du chat en vrac dans votre sac. Lavez-le sur place à 60 °C, ou fermez-le dans un sac étanche jusqu’à votre machine.',
        photo: photoVille('sainte-genevieve-des-bois', 'gare.jpg', 'Escalier et passerelle métalliques de la gare, panneau RER devant les voies et grands arbres à droite', 'La **gare du Perray** : une visite du dimanche suffit pour regarder sous les meubles que votre parent ne déplace plus.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Gare_Sainte_Genevi%C3%A8ve_Bois_-_Sainte-Genevi%C3%A8ve-des-Bois_(FR91)_-_2026-08-07_-_2.jpg'),
      },
      {
        nom: 'Saint-Hubert : un appartement, un gardien, des voisins',
        texte: 'Dans un immeuble, une personne isolée ne l’est jamais tout à fait. Le voisin de palier peut ouvrir au technicien, le gardien peut dire si d’autres étages se plaignent. Demandez à votre parent **avec qui il accepte d’en parler**, puis respectez sa réponse. Un appartement a un avantage : une seule surface, sans escalier intérieur, plus facile à dégager et à entretenir ensuite. Pensez quand même au balcon, si le chat y possède une couverture ou une chaise attitrée.',
        photo: photoVille('sainte-genevieve-des-bois', 'saint-hubert.jpg', 'Longue barre d’immeuble claire aux balcons verts et jaunes, arbres d’automne au premier plan', 'Les immeubles de **Saint-Hubert** : le voisin de palier peut devenir le meilleur relais d’une famille éloignée.', 'Mehdi OUICI', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:St_Hubert_SGDB8.JPG'),
      },
      {
        nom: 'Les rues pavillonnaires : la maison devenue trop grande',
        texte: 'Trop de chambres pour une personne seule, voilà la situation type du pavillon où les enfants ont grandi. On vit au rez-de-chaussée, l’étage dort. Le chat, lui, monte toujours. Une chambre où l’on n’entre plus peut abriter des cocons qui attendent, parfois **pendant des mois si la pièce reste fraîche**. Montez voir à la place de votre parent : dessus-de-lit creusé par une sieste, tapis de couloir, chaise garnie. Et notez les marches moquettées, difficiles à aspirer pour quelqu’un qui tient la rampe.',
        photo: photoVille('sainte-genevieve-des-bois', 'rue-emile-kahn.jpg', 'Rue droite et ensoleillée, rangée d’arbres à gauche, clôtures et pavillons à droite', 'La **rue Émile-Kahn** : dans un pavillon à étage, montez regarder les chambres où seul le chat va encore.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Émile_Kahn_-_Sainte-Geneviève-des-Bois_(FR91)_-_2026-08-07_-_1.jpg'),
      },
      {
        nom: 'La Châtaigneraie : la petite marche du vieux chien',
        texte: 'Un banc, une allée claire, un sous-bois de part et d’autre : le tour du parc fait du bien au maître comme à la bête. Ne le supprimez pas par crainte des puces. Demandez plutôt que la pause se fasse sur le chemin ou au soleil, pas dans les feuilles à l’ombre où dorment les chats. Au retour, un gant ou une brosse à long manche permet de **passer la main sur le dos du chien sans se pencher**. La protection régulière reste l’affaire du vétérinaire.',
        photo: photoVille('sainte-genevieve-des-bois', 'chataigneraie.jpg', 'Allée claire entre des arbustes feuillus, banc et corbeille à gauche, herbe sèche à droite', 'Le **parc de la Châtaigneraie** : on garde la promenade, on ajoute simplement une brosse à long manche près de la porte.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Parc_Ch%C3%A2taigneraie_-_Sainte-Genevi%C3%A8ve-des-Bois_%28FR91%29_-_2026-08-07_-_1.jpg'),
      },
      {
        nom: 'Le centre et son parc : l’aide de proximité',
        texte: 'Autour du vieux bourg, une amie de marché, une aide à domicile, un commerçant qui connaît tout le monde forment un petit cercle. Il peut veiller, à condition de savoir quoi regarder. Trois signes suffisent : un chat qui se mordille la base de la queue, des **grains noirs sur le coussin**, des boutons au bas des jambes. Expliquez-les sans dramatiser. Demandez aussi à l’aidant s’il a lui-même un animal, car il passe d’un domicile à l’autre et sera le premier rassuré par des consignes nettes.',
        photo: photoVille('sainte-genevieve-des-bois', 'parc-centre.jpg', 'Deux allées sablées se rejoignent autour d’un lampadaire sous de grands arbres, bancs à l’arrière-plan', 'Le **parc central** : les connaissances que l’on y croise peuvent aider, si on leur dit quels signes observer.', 'Cyrilb1881', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Sainte-Genevi%C3%A8ve-des-Bois_-_Parc_Pablo_Neruda_-_20090804.JPG'),
      },
    ],
  },
  especes: {
    titre: 'Puces à Sainte-Geneviève-des-Bois : reconnaître les indices quand la vue baisse',
    intro: 'Un insecte de deux millimètres échappe à des yeux fatigués, et l’on incrimine alors la peau sèche ou la lessive. Ces quatre repères peuvent être vérifiés par un proche, ou à deux, avec une bonne lampe.',
    items: [
      {
        nom: 'Une puce adulte sur un fond clair',
        texte: 'Ne demandez pas à votre parent de chercher dans le pelage. Étalez une serviette blanche sur ses genoux, installez le chat dessus et caressez à rebrousse-poil. Un point **brun foncé, plus haut que large**, sans ailes et qui disparaît d’un bond : c’est une puce. Prenez la photo tout de suite. Si rien ne saute mais que des miettes noires tombent, gardez la serviette, elle intéressera le vétérinaire.',
        photo: { ...PH_PUCE, legende: 'La **puce du chat** : sur une serviette blanche, elle se remarque enfin, même sans loupe.' },
      },
      {
        nom: 'Des larves près du fauteuil préféré',
        texte: 'Un lecteur passe six heures par jour dans le même fauteuil, son chat contre lui. Dessous, il fait sombre, on n’aspire jamais jusqu’au fond. C’est un bon endroit pour des larves, de petits vers pâles et sans pattes longs de quelques millimètres. **Faites basculer le siège** pendant que votre parent est debout ou dans une autre pièce, puis éclairez les sangles et le tapis. Une photo floue vaut mieux que rien, une photo avec une règle vaut mieux encore.',
        photo: { ...PH_LARVE, legende: 'Une **larve de puce** : on la trouve sous le siège où l’animal et son maître passent leurs après-midi.' },
      },
      {
        nom: 'Des cocons derrière ce qui ne bouge plus',
        texte: 'Un buffet posé là depuis l’emménagement, une commode trop lourde, une malle à photos. Le long du mur, les cocons se confondent avec la poussière, à ceci près qu’ils sont **collés et bien rangés**. Inutile de déménager la pièce pour les voir : une photo prise à bout de bras, téléphone au ras du sol, montre déjà l’état de la plinthe. Laissez au technicien le soin de dire quel meuble doit être avancé.',
        photo: { ...PH_COCONS, legende: 'Des **cocons contre une plinthe** : inutile de pousser une armoire tout seul, une photo au ras du sol suffit.' },
      },
      {
        nom: 'Des piqûres que l’on met sur le compte de l’âge',
        texte: 'Peau fine, circulation, allergie : les explications ne manquent pas et peuvent être justes. Regardez si les boutons sont **groupés sous le genou** et s’ils apparaissent les jours passés à la maison. Un aidant piqué à son tour est un renseignement précieux. La peau d’une personne âgée ou sous traitement se blesse vite en grattant ; montrez les lésions au médecin ou au pharmacien, même si vous êtes sûr que ce sont des puces.',
        photo: { ...PH_PIQURES, legende: 'Des **piqûres rapprochées** aux jambes : elles appellent un avis médical et, en parallèle, un examen du logement.' },
      },
    ],
  },
  local: {
    titre: 'Aider à distance : quatre appels pour régler un problème de puces à Sainte-Geneviève-des-Bois',
    paras: [
      '**Le premier appel est pour votre parent, et il commence par écouter.** « Depuis quand cela te gratte ? », « Le chat dort où en ce moment ? », « Quelqu’un est venu avec un chien ? ». Évitez « Tu as des puces », qui ferme la conversation. Demandez une vidéo plutôt qu’un inventaire : faire le tour du salon en filmant est plus facile que de décrire. Et rassurez d’emblée sur le point qui inquiète le plus : personne ne parle de se séparer de l’animal.',
      '**Le deuxième appel est pour le vétérinaire.** Un chat âgé, un chien cardiaque ou sous traitement ne reçoivent pas n’importe quoi, et une personne qui voit mal peut se tromper de pipette ou de moment. Expliquez la situation au cabinet et demandez une solution que votre parent, ou vous, pourra appliquer correctement. N’achetez rien en grande surface en attendant. Si le transport est difficile, dites-le : le vétérinaire vous indiquera ce qui est possible.',
      '**Le troisième appel est pour nous.** Vous pouvez être notre correspondant même si vous ne vivez pas sur place : transmettez photos, étage, code et surtout les habitudes de la maison. Marche-t-on avec une canne ou un déambulateur ? Y a-t-il de l’oxygène, un lit médicalisé, un tapis antidérapant, un aquarium ? Ces détails modifient la préparation et le temps d’absence à prévoir. Le devis gratuit vous est alors expliqué, à vous et à votre parent, qui reste chez lui et décide.',
      '**Le quatrième appel se donne après.** Des puces peuvent encore éclore pendant environ deux semaines, et quelques-unes se voir pendant plusieurs semaines : prévenez votre parent, sinon il croira que « ça n’a servi à rien ». Appelez à heure fixe et posez une question précise : combien en as-tu vu aujourd’hui ? Le nombre doit descendre. S’il reste stable ou remonte au bout de quatre semaines, prenez le relais et joignez-nous : un nouveau traitement est parfois utile. Entre-temps, trouvez qui passe l’aspirateur ; c’est le vrai sujet, et le voici un peu plus bas.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les puces à Sainte-Geneviève-des-Bois (91700) : une visite pensée pour une personne âgée',
    etapes: [
      { t: 'On se parle à trois', x: 'L’occupant, l’aidant et nous. Au **07 68 07 72 19** ou par WhatsApp, nous demandons où dort l’animal, qui vit là, qui passe et quelles contraintes de santé il faut connaître. Un appartement est traité **dès 120 € TTC**, un pavillon reçoit un devis gratuit ; voyez [combien coûte un traitement contre les puces](/tarifs/puces).' },
      { t: 'On prépare le strict nécessaire', x: 'Pas question de demander à une dame de 85 ans de vider son salon. L’aidant libère le sol, met les textiles lavables en machine et sort les gamelles. Les meubles lourds restent en place jusqu’à la visite, et le technicien désigne ceux qu’il faut vraiment écarter.' },
      { t: 'On inspecte, puis on traite', x: 'Fauteuil, lit, panier, tapis, plinthes, fentes du parquet : la recherche suit la journée de l’animal. L’**insecticide professionnel avec régulateur de croissance** est appliqué aux sols et aux textiles concernés, la **vapeur sèche** aux tissus qui s’y prêtent. Personne ne reste dans les pièces traitées pendant ce temps.' },
      { t: 'On écrit les consignes en gros', x: 'Heure de retour, pièces à aérer, sols à ne pas laver trop tôt, jours d’aspirateur : le mieux est de les recopier en grandes lettres avec le technicien et d’en garder une photo. L’attestation peut être confiée à la famille. Un second passage a lieu si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de puces à Sainte-Geneviève-des-Bois (91700) : cinq situations types d’aidants',
    cas: [
      { t: 'Situation type : « Papa refuse que l’on vienne »', x: 'Il a honte et craint une facture. Proposez une étape sans engagement : une photo, un devis gratuit, une date qu’il choisit. Expliquez que le véhicule peut être banalisé si on le demande. Le refus tient parfois à une question jamais posée, celle du chat : dites clairement qu’il reste.' },
      { t: 'Situation type : l’hospitalisation imprévue', x: 'Madame part quelques semaines, la voisine nourrit la chatte. L’appartement tourne au ralenti, personne n’aspire, et des puces attendent un passant. Avant le retour, faites aérer, aspirer et examiner le logement. Une personne convalescente ne doit pas découvrir le problème en rentrant ; prévenez aussi l’équipe qui organise la sortie.' },
      { t: 'Situation type : l’aide à domicile se fait piquer', x: 'Elle le signale, un peu gênée. Remerciez-la, car elle vient de vous faire gagner du temps. Prévenez son service, suspendez l’échange de linge entre domiciles et convenez de ce qu’elle peut faire ou non. Le ménage intensif ne lui revient pas forcément : posez la question au lieu de le supposer.' },
      { t: 'Situation type : le chat est mort, les puces sont restées', x: 'Le chagrin est là, le panier aussi. Privées de leur hôte, les puces piquent davantage la personne qui reste. On ne presse rien : une housse au lavage, un coin aspiré, puis le traitement du salon. Si votre mère veut reprendre un compagnon plus tard, le logement sera prêt.' },
      { t: 'Situation type : le petit-fils a prêté son chien', x: 'Trois semaines de garde pendant les travaux, et la maison de la grand-mère se retrouve avec des locataires indésirables. L’origine est connue, la solution se partage : vétérinaire pour le chien, inspection de **son** logement et de celui de la grand-mère, puis aspirateur assuré par le petit-fils.' },
    ],
  },
  quiPaie: {
    titre: 'Parent propriétaire, locataire ou hébergé : qui règle la facture à Sainte-Geneviève-des-Bois ?',
    paras: [
      'Près de six ménages sur dix sont propriétaires dans la commune (**59,2 %**, Insee 2023), et l’on y reste : 53,1 % des ménages occupent leur logement depuis dix ans ou plus. Un parent propriétaire finance le traitement de sa maison. Si vous payez pour lui, convenez-en avant le rendez-vous et dites-nous à quel nom établir le devis. Cela évite des discussions entre frères et sœurs après coup.',
      'Pour un parent locataire, tout dépend de l’origine. Le bailleur doit remettre un logement décent et exempt d’infestation d’espèces nuisibles et parasites, selon la loi du 6 juillet 1989. Après quinze ans de bail avec un chat, il sera difficile de lui attribuer le problème ; après un emménagement récent, la question se pose. **Aidez votre parent à écrire**, avec dates et photos, puis demandez l’avis de l’ADIL. Un désaccord ne dispense pas de continuer à payer le loyer.',
      'Dans une copropriété, les caves, halls et escaliers sont du ressort du syndic, et leur désinsectisation compte parmi les charges que le bailleur peut récupérer. En résidence ou en établissement, signalez les piqûres à la direction sans apporter votre propre produit. Enfin, si le budget bloque, le centre communal d’action sociale peut orienter votre proche vers le bon interlocuteur : un coup de fil suffit pour savoir ce qui existe.',
    ],
  },
  faq: [
    { q: 'Puis-je demander un devis à la place de ma mère, qui vit seule à Saint-Hubert ?', a: 'Oui, envoyez-nous les photos et les informations, avec son accord. Donnez un second numéro pour le jour du rendez-vous et précisez qui ouvrira la porte. Votre mère doit savoir qui vient et pourquoi, c’est une question de confiance autant que de sécurité.' },
    { q: 'Des puces peuvent-elles rendre malade une personne âgée ?', a: 'La gêne principale vient des démangeaisons et des petites plaies de grattage, qui peuvent s’infecter. Certaines personnes font une réaction plus forte. Un médecin doit voir des lésions suintantes, un gonflement ou une fièvre. Nous nous occupons du logement, pas des symptômes.' },
    { q: 'Faut-il éloigner le chat de ma grand-mère pour toujours ?', a: 'Non, il n’y a aucune raison. Il quitte les pièces le temps du passage et du séchage, puis revient. Ce qui compte est qu’il soit suivi par un vétérinaire et que ses coussins soient lavés. Sa présence rend service au moral, dites-le à voix haute.' },
    { q: 'Mon père ne peut plus passer l’aspirateur : le traitement marchera-t-il quand même ?', a: 'Les produits font leur part, mais l’aspiration régulière reste recommandée. Partagez-la : un proche le week-end, un voisin un soir, une aide si sa mission le permet. Un modèle léger, limité au salon et à la chambre, vaut mieux qu’un grand ménage impossible à tenir.' },
    { q: 'Où ma mère peut-elle attendre pendant l’intervention ?', a: 'Chez une voisine, chez vous, ou à une sortie prévue de longue date. Choisissez un endroit chauffé avec une chaise confortable et ses médicaments à portée de main. L’heure de retour est donnée par le technicien, une fois les sols secs et le logement aéré.' },
    { q: 'Quel prix prévoir pour un pavillon à étage, du côté de la rue Émile-Kahn ?', a: 'Le traitement d’une maison se chiffre sur devis gratuit, d’après les pièces où va l’animal, l’escalier et les tapis. Si l’étage ne sert plus, dites-le, mais laissez-nous le vérifier. Pour comparaison, un appartement est traité dès 120 € TTC.' },
    { q: 'Le tapis persan de mon père est-il condamné ?', a: 'Rarement. On l’aspire sur ses deux faces, puis le technicien indique ce que sa matière supporte. Ne le faites pas bouillir et n’y versez aucun produit. Signalez aussi les bords qui se relèvent : au-delà des puces, c’est une cause de chute.' },
    { q: 'Comment expliquer à un parent qui perd la mémoire qu’il ne doit pas entrer dans une pièce ?', a: 'N’essayez pas de l’expliquer dix fois. Organisez une sortie accompagnée pour toute la durée indiquée et ne laissez pas la personne seule dans le logement. Au retour, tout doit déjà être sec, aéré et remis à sa place habituelle.' },
    { q: 'Un collier acheté en magasin suffira-t-il pour son vieux chien ?', a: 'Non, et il peut ne pas convenir à un animal âgé ou malade. Seul le vétérinaire peut choisir une protection adaptée. De plus, aucun collier ne traite un tapis : la population installée dans la maison continuerait à se développer.' },
    { q: 'Des rongeurs près du bois des Trous peuvent-ils apporter des puces dans une maison sans animal ?', a: 'Oui, rongeurs et bêtes sauvages peuvent en porter. Si des crottes ou des bruits accompagnent les piqûres, regardez le garage, le vide sanitaire et les combles. La page [souris à Sainte-Geneviève-des-Bois](/souris/sainte-genevieve-des-bois) aide à les reconnaître. On règle alors les deux problèmes ensemble.' },
    { q: 'Le chien de maman boit et se rafraîchit au bord de l’Orge, faut-il l’en empêcher ?', a: 'Pas à cause des puces. Elles se transmettent surtout au contact d’autres animaux ou de leurs lieux de repos. Séchez le chien, brossez-le et tenez le calendrier du vétérinaire. Pour une personne peu stable, choisissez toutefois un chemin plat loin de la berge.' },
    { q: 'Combien de temps ma tante verra-t-elle encore des puces après le traitement ?', a: 'Quelques jours à quelques semaines, en quantité décroissante. Écrivez-lui cette phrase sur un papier, avec la date du passage. Au-delà de quatre semaines, si elle en voit toujours régulièrement, il faut nous le dire : une nouvelle application est parfois nécessaire.' },
    { q: 'Les traitements conviennent-ils à quelqu’un qui a une insuffisance respiratoire ?', a: 'Prévenez-nous avant toute chose et demandez l’avis du médecin. Le technicien vous donnera les précautions du produit prévu, la durée d’absence et d’aération. Il peut être préférable que la personne dorme ailleurs. Ne décidez rien sur la seule foi d’une page internet.' },
    { q: 'L’aide à domicile peut-elle refuser de venir ?', a: 'Son employeur fixe les règles, posez-lui directement la question. Montrez que le problème est pris en main : date du rendez-vous, vétérinaire consulté, linge isolé. Une paire de chaussettes claires et un sac posé en hauteur la rassureront pendant les jours qui précèdent.' },
    { q: 'Ma mère a mis une bombe dans le séjour, que faut-il faire ?', a: 'Ouvrez les fenêtres, faites-la sortir et gardez l’emballage. En cas de malaise ou de toux, appelez un médecin ou un centre antipoison. Pour les puces, n’en attendez pas grand-chose : l’université du Kentucky déconseille les fumigènes contre elles, car larves et cocons restent à l’abri.' },
    { q: 'Travaillez-vous avec les Ehpad et les foyers de Sainte-Geneviève-des-Bois ?', a: 'Oui, sur devis. La direction nous indique les chambres, les salons et la présence éventuelle d’un animal en visite. Les résidents sont installés ailleurs pendant l’application. Une attestation est remise à l’établissement.' },
    { q: 'Pouvez-vous intervenir le jour où je viens, le week-end ?', a: 'Oui, c’est même ce que nous conseillons à un aidant éloigné. Donnez-nous deux ou trois dates possibles. Votre présence permet de déplacer les petits meubles, d’accompagner votre parent et d’entendre les consignes de vos propres oreilles.' },
    { q: 'Un chat qui ne sort jamais peut-il vraiment avoir des puces ?', a: 'Oui. Un visiteur à quatre pattes, un meuble donné, un rongeur ou des cocons présents avant son arrivée suffisent. Notre article [tout savoir sur les puces](/blog/puces-tout-savoir) explique ces trajets. Ne mettez donc pas la parole de votre parent en doute.' },
    { q: 'Comment se débarrasser des puces d’un lit médicalisé ?', a: 'Ne pulvérisez rien vous-même sur le matelas, les commandes ou les moteurs. Mettez les draps au lavage et demandez au fournisseur ce qui peut être nettoyé, puis montrez le lit au technicien. Le sol, le tapis et le fauteuil voisins sont en général plus concernés que le sommier métallique.' },
    { q: 'Mes parents vivent dans une commune voisine, l’adresse change-t-elle quelque chose ?', a: 'Non, l’organisation reste la même. Saint-Michel-sur-Orge, Morsang-sur-Orge, Villemoisson-sur-Orge, Villiers-sur-Orge, Longpont-sur-Orge, Fleury-Mérogis et Le Plessis-Pâté bordent la commune. La page [se débarrasser des puces en Essonne](/puces/essonne) réunit nos villes du département.' },
  ],
  faqComplete: true,
  sources: [INSEE_SGB, GEO, WIKI_VILLE, WIKI_FELIS, WIKI_FLEA, WIKI_CATFLEA, KENTUCKY_602, UC_IPM_PUCES, NPIC_PUCES, WIKI_DIPY, LOI_89, SP_DECENT, CHARGES_F947],
  blocs: {
    essentiel: {
      titre: 'Un proche a des puces à Sainte-Geneviève-des-Bois (91700) : l’essentiel pour l’aidant',
      points: [
        '**Écouter d’abord** : les démangeaisons sont réelles, la honte aussi.',
        '**Garder l’animal** et prévenir son vétérinaire.',
        '**Photographier** le fauteuil, le panier et le bas des murs.',
        '**Demander un devis gratuit** : traitement dès 120 € TTC en appartement, sur mesure pour une maison. En urgence, appelez.',
        '**Prévoir une sortie** le jour du traitement, avec quelqu’un.',
        '**Trouver un relais** pour l’aspirateur pendant deux semaines.',
        '**Conserver l’attestation** : la garantie dure un an.',
      ],
    },
    barometre: 'L’âge des habitants, la composition des ménages et les logements viennent du recensement 2023 de l’Insee. Aucun de ces nombres ne mesure les puces, et nous n’avons pas de statistique locale à vous présenter. Les données sur l’insecte proviennent d’universités et d’encyclopédies, listées en bas de page.',
    interventionNote: 'Votre parent a attrapé un insecte et vous l’envoie en photo ? Comparez-le avec [notre page pour identifier un nuisible](/identifier-nuisible). La méthode employée partout en région est décrite dans [notre service contre les puces](/services/puces). Ici, ce sont surtout les précautions autour de la personne qui changent.',
    methodes: {
      titre: 'Élimination des puces chez une personne âgée : qui fait quoi à Sainte-Geneviève-des-Bois',
      intro: 'Cinq moyens, cinq responsables. L’erreur classique est de tout laisser au parent, ou de tout faire à sa place sans rien lui dire.',
      items: [
        { t: 'Le soin de l’animal : le vétérinaire, avec un proche', x: 'Choix du produit, date et rappel se notent sur le calendrier de la cuisine. Si votre parent voit mal, c’est vous qui l’appliquez, ou le cabinet, jamais « à peu près ».' },
        { t: 'Le linge : la personne qui a une machine à portée', x: 'Plaids, housses et descentes de lit passent à 60 °C quand le tissu le permet. Transportez-les en sac fermé, y compris jusqu’à la buanderie de l’immeuble.' },
        { t: 'L’insecticide et le régulateur : le technicien', x: 'Lui seul applique ces produits professionnels, sur les sols et les textiles désignés pendant l’inspection. Le régulateur prend en charge les jeunes stades que l’on ne voit pas.' },
        { t: 'La vapeur sèche : le technicien aussi', x: 'Elle convient aux coutures d’un fauteuil rembourré ou d’un matelas. Un nettoyeur domestique, lourd et brûlant, n’est pas un bon cadeau pour une personne fragile.' },
        { t: 'L’aspirateur : une équipe', x: 'Tous les jours ou tous les deux jours, zones de repos en tête. Le sac est vidé dehors. Trois personnes qui passent chacune une fois valent mieux qu’une seule qui s’épuise.' },
      ],
    },
    pourquoi: {
      titre: 'Notre société de désinsectisation auprès des aînés de Sainte-Geneviève-des-Bois et de leurs familles',
      items: [
        { t: 'Un vocabulaire simple', x: 'Pas de jargon : on dit ce que l’on pose, où, et à quelle heure on peut se rasseoir dans le fauteuil.' },
        { t: 'Du tact', x: 'Des puces ne disent rien de la tenue d’une maison. Un véhicule discret est possible sur demande, pour que la rue n’en parle pas.' },
        { t: 'La famille informée', x: 'Avec l’accord de l’occupant, l’aidant reçoit les mêmes explications que lui. Personne ne découvre une consigne par hasard.' },
        { t: 'Des techniciens certifiés', x: 'Le Certibiocide atteste une formation à l’emploi des produits biocides réservés aux professionnels.' },
        { t: 'Une recherche complète', x: 'Animal, visiteur, ancien occupant, meuble, rongeurs : la cause compte, sinon votre parent revivra la même chose dans quelques mois.' },
        { t: 'Des rendez-vous compatibles avec l’aide familiale', x: 'Nous venons aussi le samedi, le dimanche et en soirée, quand un proche peut être présent.' },
      ],
    },
    attente: {
      titre: 'Avant notre venue à Sainte-Geneviève-des-Bois : ce qu’un aidant peut faire en une heure',
      faire: [
        '**Dégager un passage** large entre la porte, le fauteuil et le lit.',
        '**Aspirer autour de l’animal**, puis sortir le sac de la maison.',
        '**Remplacer le plaid** par une serviette facile à laver.',
        '**Noter les traitements médicaux** ou appareils à nous signaler.',
        '**Afficher les numéros utiles** près du téléphone, le vôtre compris.',
      ],
      eviter: [
        '**Jeter en cachette** le panier ou le coussin auquel votre parent tient.',
        '**Laisser des produits** en libre accès dans la cuisine.',
        '**Déplacer une armoire** seul, ou en demandant un coup de main à votre père.',
        '**Emporter l’animal chez vous** sans avoir prévenu le vétérinaire.',
        '**Encombrer le couloir** de sacs de linge, la nuit surtout.',
      ],
      note: 'Une heure suffit si l’on renonce à la perfection. Les bibelots, les vitrines et les armoires fermées restent tels quels. Prenez une photo de chaque pièce avant de toucher à quoi que ce soit : tout pourra être remis exactement au même endroit, et c’est rassurant.',
    },
    tarifsIntro: 'Pour un appartement de Sainte-Geneviève-des-Bois, le traitement des puces commence à 120 € TTC. Pour un pavillon, un foyer ou une copropriété, le devis est gratuit et dépend des pièces concernées. Un proche peut le demander avec l’accord de l’occupant.',
    garantie: {
      titre: 'Garantie d’un an à Sainte-Geneviève-des-Bois : qui garde le papier, qui surveille ?',
      paras: [
        'Le traitement est garanti un an. Rangez l’attestation avec le carnet du chat et envoyez-en une photo à la famille : si votre parent égare le document, vous l’aurez. En cas de reprise, appelez-nous et décrivez ce qui a changé depuis la première visite. Un nouveau passage est décidé si besoin.',
        'La surveillance se fait en deux minutes, à l’occasion d’une visite. Passez une feuille blanche humide sous le peigne du chat, regardez le dessous du fauteuil, demandez si les jambes démangent. Rien de plus. Une vérification courte et régulière est mieux acceptée qu’un interrogatoire tous les dimanches.',
      ],
    },
    pros: {
      titre: 'Foyers, Ehpad, syndics et commerces de Sainte-Geneviève-des-Bois : traiter avec égards',
      intro: 'Quand un lieu accueille des personnes fragiles, la discrétion et l’information comptent autant que le produit. Un responsable unique centralise les signalements et prévient les familles.',
      items: [
        { t: 'Ehpad et foyers', x: 'Dressez la liste des chambres où un résident est piqué et des visites d’animaux. Prévoyez un salon de repli. Nous adaptons l’ordre des pièces à la vie de l’établissement, avec la direction.' },
        { t: 'Copropriétés et immeubles locatifs', x: 'Un voisin âgé n’écrira peut-être pas au syndic. Ajoutez une ligne à l’affiche du hall : « Parlez-en au gardien ». Les caves et les communs sont inspectés sur devis.' },
        { t: 'Commerces de la Croix-Blanche et du centre', x: 'Réserve, fauteuil d’attente, tapis d’essayage : dites-nous quels textiles se trouvent au sol. L’application se fait hors de la présence du public.' },
        { t: 'Bureaux et restaurants', x: 'Une banquette, une moquette, un chat qui entre par la cour : trois indications suffisent pour préparer la visite. Les denrées et la vaisselle sont protégées ou retirées selon nos consignes.' },
      ],
    },
    prevention: {
      titre: 'Vieillir avec un chat ou un chien, sans puces : cinq aménagements à Sainte-Geneviève-des-Bois',
      items: [
        { t: 'Un couchage à hauteur de main', x: 'Un panier posé sur un tabouret stable se change sans se baisser. L’animal l’adopte vite si la housse sent la maison.' },
        { t: 'Moins de tapis, moins de soucis', x: 'Un sol dégagé s’aspire mieux et réduit le risque de trébucher. Gardez le beau tapis du salon, retirez les trois petits qui glissent.' },
        { t: 'Un calendrier partagé', x: 'La date du vétérinaire figure sur le mur de votre parent et dans votre téléphone. L’un rappelle à l’autre, sans reproche.' },
        { t: 'Une règle pour les animaux invités', x: 'Le chien des petits-enfants est le bienvenu s’il est protégé. On lui prépare sa couverture, que l’on lave après son départ.' },
        { t: 'Une ronde dans les pièces fermées', x: 'Une fois par mois, un proche ouvre, aère et aspire les chambres inutilisées, surtout celles que le chat a gardées pour lui.' },
      ],
    },
    urgence: {
      titre: 'Urgence puces à Sainte-Geneviève-des-Bois (91700) : une personne fragile ne peut plus rester chez elle',
      paras: [
        'Boutons par dizaines, nuits sans sommeil, infection de la peau, ou simplement une personne qui n’ose plus poser les pieds par terre : c’est une **urgence**, même si le nombre de puces semble modeste. Installez-la dans la pièce la plus nue, lit écarté du mur, linge propre, animal ailleurs. Appelez le médecin pour la peau, puis nous pour le logement.',
        'Au **07 68 07 72 19**, dites d’entrée qu’il s’agit d’une personne âgée ou malade, et qui sera présent. Notre **exterminateur** saura quoi demander et nous vous donnerons la première date disponible, le soir et le week-end compris. Précisez aussi quel numéro utiliser : le sien, le vôtre, ou les deux.',
      ],
    },
    mairieNote: 'La mairie de Sainte-Geneviève-des-Bois ne traite pas les logements privés contre les puces. Elle peut toutefois vous orienter vers les services destinés aux personnes âgées, et c’est à elle qu’il faut signaler un animal errant sur la voie publique.',
  },
}

export default fiche
