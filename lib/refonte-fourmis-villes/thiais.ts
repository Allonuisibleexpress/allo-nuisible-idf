// Fourmis à Thiais (94320) : refonte de la page fourmis par ville (19/12/2026), modèle validé de Créteil, texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (94073) et dossier maquettes/outils/derat-blocs/dossiers/thiais.txt (extrait Wikipédia).
// Voisines (Wikipédia, « Communes limitrophes ») : Vitry-sur-Seine, Choisy-le-Roi, Rungis, Chevilly-Larue, Orly, Paray-Vieille-Poste
// (pas de page fourmis : citée sans lien).
// Photos : aucune de celles prises par les pages cafards et puces de Thiais (vérifié le 19/12).
// Écartés par prudence : surface du cimetière parisien (absente de l’extrait), part d’appartements et de maisons (chiffre de
// notre ancienne page, rubrique Habitat vide dans l’extrait), nom de l’usine et de l’hôpital privé (sociétés), situation des
// rues photographiées dans un quartier (non précisée par le dossier), effet des chantiers sur les fourmis (non sourcé).
// Faits sur les fourmis : lib/refonte-fourmis-commun.ts. Aucune mention de Tapinoma (non confirmée en IDF).
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('94073', 'Thiais')
const WIKI_VILLE = wiki('Thiais', 'plateau de Longboyau, coteau et vallée alluviale, quartiers IGN, Grands Champs, Vallée verte et Green Valley, Grignon et jardins ouvriers, climat, transports, patrimoine, fête du jardinier amateur')

const fiche: RefontePun = {
  maj: '2026-12-19',
  accroche: 'Thiais s’étage sur trois marches : la vallée sablonneuse de la Seine, le coteau du vieux village, puis le plateau de Longboyau, avec ses commerces, son cimetière parisien et les Grands Champs. À chaque marche ses fourmis possibles : colonie sous les dalles d’un pavillon, ouvrières blondes minuscules dans une résidence chauffée, charpentières dans une boiserie fatiguée. Nous nommons la vôtre, suivons sa piste et confions aux ouvrières un gel qu’elles porteront à la reine.',
  societe: {
    titre: 'Société de désinsectisation à Thiais (94320) : des fourmis sur trois étages de paysage',
    paras: [
      'Avec **32 918 Thiaisiens** répartis sur **6,42 km²**, la commune atteint **5 124 personnes au km²** (Insee, via geo.api.gouv.fr). Wikipédia la décrit posée sur trois milieux. À l’ouest et au nord, le **plateau de Longboyau**, jadis cultivé, porte aujourd’hui les zones commerciales, le **cimetière parisien** et le grand ensemble des **Grands Champs**. Au milieu, le **coteau** qui descend vers la Seine a vu naître la paroisse. En contrebas, la **vallée alluviale**, faite de sables laissés par le fleuve, a reçu les quartiers sud et est. Trois sols, trois façons pour une colonie de s’installer.',
      'Une fourmilière se creuse là où le sol cède, puis ses ouvrières partent en reconnaissance jusqu’à la première miette. Celles que vous écrasez forment une simple avant-garde ; la reine, elle, continue de pondre sous terre. Plutôt que de multiplier les coups de bombe, notre **société de désinsectisation** commence par une enquête : quelle espèce, quelle porte d’entrée, et quel appât ces ouvrières accepteront de transporter au fond du nid.',
      'Partis de **Saint-Maurice**, nous gagnons Thiais par l’**A86**, qui traverse la commune, n’importe quel jour, tard le soir compris, dimanche inclus. Sur place, nos techniciens s’occupent aussi des [souris](/souris/thiais), des [punaises de lit](/punaises-de-lit/thiais), des [acariens](/acariens/thiais), des [nids de frelons](/destruction-nid-frelon/thiais) et des rats ([dératisation à Thiais](/deratisation/thiais)).',
    ],
  },
  chiffres: [
    { valeur: '5 124 hab/km²', texte: 'à Thiais d’après geo.api.gouv.fr. Une colonie logée chez le voisin n’a que quelques mètres de mur mitoyen ou de haie à franchir pour arriver chez vous.', source: GEO },
    { valeur: '3 milieux', texte: 'géographiques selon Wikipédia : plateau de Longboyau, coteau de la Seine et vallée alluviale aux sols sablonneux.', source: WIKI_VILLE },
    { valeur: '20 ans', texte: 'environ : l’espérance de vie d’une reine de fourmi noire des jardins, et jusqu’à 28 ans et 8 mois en élevage (Wikipédia). Tant qu’elle pond, chaque ouvrière écrasée finit remplacée.', source: WIKI_LASIUS },
    { valeur: '5 à 10 jours', texte: 'suffisent en général, avec un appât bien placé, pour voir fondre le nombre de fourmis, selon l’université de Californie. Éteindre la colonie jusqu’au dernier individu demande parfois plusieurs semaines.', source: UC_IPM_FOURMIS },
  ],
  quartiers: {
    titre: 'Fourmis à Thiais : cinq décors, de la place du Marché au stade Jack-Baudequin',
    intro: 'L’IGN découpe Thiais en quartiers aux noms de terroir, du **Fosse Bazin** et des **Savats** au nord jusqu’au **Coulon** au sud, en passant par le **Martray**, les **Saules**, le **Pressoir** ou le **Pavé de Grignon**. Voici cinq lieux types de la ville, et la fourmi qu’on risque d’y croiser.',
    zones: [
      {
        nom: 'La place du Général-Leclerc : massifs taillés devant l’ancienne mairie',
        texte: 'Le bâtiment qui ferme la place a été élevé en **1884** pour servir de mairie ; il accueille aujourd’hui l’**Académie des Arts** et des peintures murales inscrites aux Monuments historiques. Devant lui, des massifs taillés au carré et des bordures de terre. Le même schéma se retrouve devant une maison : une plate-bande collée à la façade, arrosée l’été, où la fourmi noire des jardins creuse sans effort. Quand cette bande touche un soupirail ou un seuil, elle devient le point de départ d’une colonne vers la cuisine.',
        photo: photoVille('thiais', 'place-du-general-leclerc.jpg', 'Les massifs taillés de la place du Général-Leclerc devant l’ancienne mairie de Thiais', 'La **place du Général-Leclerc** et ses massifs : chez soi, une plate-bande contre le mur sert de relais aux fourmis noires jusqu’au premier seuil.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_G%C3%A9n%C3%A9ral_Leclerc_-_Thiais_(FR94)_-_2022-04-11_-_1.jpg'),
      },
      {
        nom: 'La place du Marché : façades blanches et logements superposés',
        texte: 'Pignons clairs, balcons alignés : autour de la **place du Marché**, les logements s’empilent. Deux profils de fourmis peuvent s’y présenter. Au niveau de la rue, une colonne sombre venue de l’extérieur désigne plutôt une espèce de jardin ou de pelouse. Trois étages plus haut, une ouvrière jaune pâle de deux millimètres n’a pas gravi l’escalier : la pharaon vit à l’intérieur des bâtiments chauffés, dans les gaines et derrière les plinthes. Il faut savoir laquelle des deux on observe avant de choisir le gel.',
        photo: photoVille('thiais', 'place-du-marche.jpg', 'Façades blanches à pignons et balcons de la place du Marché à Thiais', 'Les façades de la **place du Marché** : en immeuble, la couleur et la taille de la fourmi disent si elle vient du dehors ou du bâtiment.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Place_March%C3%A9_-_Thiais_(FR94)_-_2022-04-14_-_1.jpg'),
      },
      {
        nom: 'La rue de l’Égalité : un pavillon sous ses tuiles brunes',
        texte: 'Un toit de tuiles brunes, un **auvent** au-dessus d’une porte verte : ce pavillon de la **rue de l’Égalité** illustre l’habitat individuel de la commune. Le coteau a reçu dans les années 1980 les lotissements de la **Vallée verte** et de **Green Valley**. Pour la charpentière, seul compte le bois qui prend l’eau : un auvent dont la gouttière déborde, un seuil qui ne sèche jamais, un poteau de pergola planté dans la terre. Des copeaux fins sous une planche, et de grosses ouvrières noires qui patrouillent autour, justifient un appel.',
        photo: photoVille('thiais', 'maison-rue-de-l-egalite.jpg', 'Un pavillon à toit de tuiles brunes et auvent au-dessus d’une porte verte, rue de l’Égalité à Thiais', 'Un **pavillon rue de l’Égalité** : auvents, seuils et pergolas sont les boiseries à surveiller si une fourmi charpentière se montre.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Maison_32_Rue_%C3%89galit%C3%A9_-_Thiais_(FR94)_-_2022-04-14_-_1.jpg'),
      },
      {
        nom: 'Le sentier du Paradis : vieux murs de pierre et haies',
        texte: 'Entre deux **murs de pierre** anciens et des haies, le **sentier du Paradis** rappelle le passé rural de la commune : l’abbaye de Saint-Germain-des-Prés possédait des vignes à Thiais, et les serres maraîchères ont disparu dans les années 1980, en même temps que la dernière ferme de Grignon. Un vieux mur dont les joints se creusent avec le temps offre aux fourmis des cavités sèches et tièdes. Une colonie logée dans un muret de jardin ne dérange personne tant qu’elle reste dehors ; elle pose problème quand ce mur s’appuie contre la maison ou une véranda.',
        photo: photoVille('thiais', 'sentier-du-paradis.jpg', 'Le sentier du Paradis entre de vieux murs de pierre et des haies à Thiais', 'Le **sentier du Paradis** : les joints creusés d’un vieux mur abritent des colonies, gênantes seulement si le mur touche la maison.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sentier_Paradis_-_Thiais_(FR94)_-_2022-04-14_-_1.jpg'),
      },
      {
        nom: 'Le stade Jack-Baudequin : piste, bordures et terrain',
        texte: 'Autour de la **piste bleue** du **stade Jack-Baudequin**, la main courante, les bordures de béton et le terrain forment un décor familier à la fourmi des gazons. Cette petite espèce sombre aime les dessous de dalles, les lisières de bordures et les interstices de pavage, d’où elle expulse de minuscules cônes de sable. Elle reste dehors en général ; nous intervenons quand elle franchit le seuil d’une porte-fenêtre ou s’installe sous une véranda.',
        photo: photoVille('thiais', 'stade-jack-baudequin.jpg', 'La piste bleue et la main courante du stade Jack-Baudequin à Thiais', 'Le **stade Jack-Baudequin** : bordures et dallages, le terrain de la fourmi des gazons, qui ne devient gênante qu’au seuil d’une maison.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Stade_Jack_Baudequin_-_Thiais_(FR94)_-_2022-04-14_-_1.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Quatre fourmis possibles à Thiais : les distinguer avant tout traitement',
    intro: 'La blonde des appartements et la noire des pelouses n’ont ni le même menu ni le même gîte : un gel qui séduit l’une peut laisser l’autre de marbre. Faites grimper l’insecte sur un papier blanc, posez une règle à côté, et confrontez-le aux quatre portraits ci-dessous.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Couleur charbon, entre **3 et 5 mm**. Selon les mois, sa société compte de **5 000 à 15 000 membres**, toutes filles d’une reine qui peut vivre **vingt ans**. Le nid est enterré : pelouse, massif, joint de terrasse, pied de mur. C’est l’espèce typique des colonnes qui passent sous une porte, attirées par une goutte de sirop ou une miette de gâteau, en maison avec jardin comme au niveau de la rue.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : à Thiais, la suspecte logique quand une file sombre arrive d’une plate-bande ou d’une pelouse.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Couleur paille, de **1,5 à 2,5 mm** : sur un plan de travail clair, on la distingue mal. Elle ignore les pelouses et loge douze mois sur douze dans les **bâtiments chauffés** (immeubles, hôpitaux, résidences), entre cloisons, gaines techniques et arrivées d’eau. Un aérosol n’abat que les ouvrières en vue ; seul un gel adapté, déposé partout où elle circule, finit par affaiblir la colonie.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : en résidence chauffée à Thiais, une piste blonde qui ne faiblit pas l’hiver vient des murs mêmes.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Un gabarit hors norme : l’ouvrière mesure de **7 à 15 mm**, la reine près de **19 mm**. Le bois ne lui sert pas de nourriture mais de logement, et elle ne s’attaque qu’à un **bois mouillé ou déjà dégradé**. L’envol des ailés se concentre sur **mai et juin** et peut se prolonger en août. Repérez un dépôt de sciure fine sous une poutre, un linteau, une lame de terrasse ou un cadre de fenêtre : c’est l’indice à photographier.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : dans une maison ancienne de Thiais, elle révèle un bois resté humide, à assécher après le traitement.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: 'Menue, **brun sombre**, la fourmi des gazons s’établit sous les **pelouses**, les **dallages** et les **pavés**. Ses déblais la trahissent : des grains de sable fin alignés au bord des joints d’une allée. Dehors, elle ne cause aucun tort ; elle devient gênante quand une fissure de seuil lui ouvre une véranda ou une pièce de plain-pied.',
        photo: { ...PH_TETRAMORIUM, legende: 'La **fourmi des gazons** : à Thiais, des cônes de sable entre les pavés d’une allée de pavillon peuvent être son œuvre.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à Thiais au fil des saisons : printemps peu arrosé, essaims, jardins et vieilles boiseries',
    paras: [
      'Météo-France range Thiais dans un climat **océanique altéré**, au sein d’une région du sud-ouest du Bassin parisien marquée par une **faible pluviométrie**, au printemps surtout, et par un **hiver froid**. Une colonne encore active en janvier dans un logement chauffé pointe donc vers une fourmi d’intérieur, la pharaon en tête, et non vers une colonie du jardin.',
      'Les fourmis ailées du printemps et de l’été sont des reines et des mâles partis fonder de nouvelles colonies ; chez la charpentière, ce vol a lieu surtout en mai-juin. Un essaim au-dessus du **parc de l’Europe** ne vous concerne pas forcément. Des ailés qui jaillissent d’un coffrage, d’une plinthe ou d’un fond de placard trahissent, eux, un nid sous votre toit. Capturez-en deux ou trois dans un pot fermé : c’est la meilleure pièce pour l’identification ([fourmis volantes chez soi](/blog/fourmis-volantes-maison)).',
      'Thiais cultive ses jardins depuis longtemps : chaque année en **septembre**, depuis **1977**, la **fête du jardinier amateur** réunit les passionnés, et le quartier de Grignon garde des **jardins ouvriers**. Au potager, les fourmis rendent service : d’après l’université du Kentucky, leurs galeries ameublissent le sol et elles débarrassent les plates-bandes des déchets organiques. Le traitement anti-fourmis ne se justifie donc qu’en cas d’intrusion dans la maison ou l’abri, ou de dégât sur une installation.',
      'La commune conserve un bâti ancien varié : l’église **Saint-Leu-Saint-Gilles**, protégée au titre des monuments historiques, une **fontaine-lavoir**, des maisons de notables bâties après 1815 ou un **pavillon Premier Empire**. Dans une maison ancienne, planchers sur cave, linteaux, escaliers ou appentis ont pu prendre l’humidité au fil des décennies. C’est précisément ce bois fatigué que recherche la charpentière. Nous sondons les boiseries basses pendant la visite et vous disons quoi réparer.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Thiais (94320) : quatre temps pour atteindre la colonie',
    etapes: [
      { t: 'Le cliché qui identifie', x: 'Un gros plan de l’insecte, une règle ou une pièce posée à côté, et une phrase sur l’endroit où passe la file : cela suffit en général pour savoir à quelle espèce nous avons affaire. Le prix est annoncé d’emblée, à partir de **120 € TTC** en appartement, chiffré sur devis pour un pavillon, un jardin ou un commerce ([grille des tarifs fourmis](/tarifs/fourmis)).' },
      { t: 'Le pistage jusqu’à la brèche', x: 'Chez vous, le technicien observe le va-et-vient des ouvrières jusqu’au point où elles s’effacent : joint de plinthe, fourreau de câble, trou de canalisation sous l’évier, rail de baie vitrée, boîtier électrique. Au jardin, il soulève une dalle, fouille les jardinières, longe le pied des murs et sonde les boiseries.' },
      { t: 'Un gel qui voyage jusqu’à la reine', x: 'Quelques gouttes d’un **gel appât professionnel**, retenu pour l’espèce identifiée, jalonnent le chemin des fourmis. Chargées, les ouvrières rentrent nourrir larves et reine. Un nid repéré sous une dalle, dans un muret ou au cœur d’une boiserie fait l’objet d’un traitement localisé en plus. Tous nos intervenants sont titulaires du **Certibiocide**.' },
      { t: 'Fermer, vérifier, garantir', x: 'Chaque brèche relevée est bouchée ou vous est montrée. Le résultat apparaît en général sous **48 h**, même si la colonie peut résister quelques semaines. Nous repassons contrôler, et un second traitement est fait si besoin. **Garantie d’un an**, avec une attestation à remettre, si vous le souhaitez, au propriétaire, au syndic ou à l’inspecteur d’hygiène.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Thiais (94320) : cinq appels types et notre réponse',
    cas: [
      { t: 'Une colonne noire qui sort d’une plate-bande', x: 'Dans un pavillon, des fourmis sombres longent la plinthe de la cuisine chaque fin de journée. Le nid se cache sous la plate-bande collée à la façade. Gouttes de gel le long de la file et contre la porte, joint de seuil refait, puis nous désignons les plantes à reculer pour supprimer le pont.' },
      { t: 'Des fourmis blondes minuscules dans une résidence', x: 'Elles circulent autour du lave-linge, d’un évier, d’une prise, et reviennent après chaque coup d’aérosol. Tout désigne la pharaon. Le traitement se fait au gel, sans brumisation, et nous vous aidons à rédiger le signalement au gestionnaire si tout l’étage est touché.' },
      { t: 'Des ailés au pied d’un escalier en bois', x: 'Un matin de mai, des dizaines de fourmis ailées sortent d’une marche d’escalier. Nous identifions l’espèce, localisons la cavité, la traitons sur place, puis cherchons d’où vient l’humidité.' },
      { t: 'Un muret de pierre adossé à la véranda', x: 'Une colonie occupe un vieux mur de jardin, et ses ouvrières pénètrent dans la véranda par une fente du soubassement. Appât sur leur passage, fissure du mur traitée si elle est accessible, fente bouchée côté véranda.' },
      { t: 'Des cônes de sable sur l’allée pavée', x: 'De petits tas de sable s’accumulent entre les pavés, et quelques fourmis brunes s’aventurent sur le paillasson. Tant qu’elles restent dehors, mieux vaut les laisser travailler le sol. Si elles passent la porte, le gel est placé au ras du seuil et les joints sont repris.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis à Thiais : propriétaire, locataire ou syndic, qui règle le traitement ?',
    paras: [
      'La loi du 6 juillet 1989, en son article 6, exige un logement **décent**, ce qui, rappelle service-public.fr, suppose un logement exempt de nuisibles et de parasites. Des fourmis déjà installées quand vous avez reçu les clés, ou attirées par une faiblesse du bâtiment (bois pourri, fissure jamais reprise, joints béants), engagent donc en principe le **propriétaire**. Écrivez-lui en joignant des photos datées.',
      'Si l’invasion naît pendant la location et reste cantonnée à votre logement, le traitement vous incombe en général, comme le petit entretien. Lorsqu’un immeuble entier est gagné, ce qui arrive avec la pharaon, ou que les fourmis débouchent des parties communes, il revient au **bailleur** ou au **syndic** de commander une opération globale, dont le coût pour les parties communes peut être répercuté sur les charges locatives.',
      'Propriétaire d’un pavillon, vous réglez vous-même le traitement ; un restaurant ou un commerce de bouche doit, lui, démontrer qu’il tient les nuisibles en échec. Notre attestation, qui précise l’espèce et les accès relevés, appuie vos démarches ([qui paie les nuisibles en location ou en copropriété](/blog/nuisibles-location-copropriete-qui-paie)).',
    ],
  },
  faq: [
    { q: 'Quel budget prévoir pour des fourmis dans un appartement à Thiais ?', a: 'Le traitement d’un appartement commence à **120 € TTC**. Pavillon avec jardin, terrasse, résidence entière ou commerce : le prix est établi sur devis gratuit, d’après vos photos, sans déplacement préalable ([grille des tarifs](/tarifs/fourmis)).' },
    { q: 'J’habite aux Grands Champs et des fourmis passent dans la cage d’escalier : à qui le signaler ?', a: 'Au bailleur, par écrit, avec photos et dates. Les parties communes relèvent de lui. Si les fourmis entrent aussi chez vous, précisez-le : soigner un seul logement quand la colonie circule dans l’immeuble ne règle rien.' },
    { q: 'Mon pavillon de la Vallée verte a une terrasse carrelée : d’où viennent les fourmis qui entrent par la baie vitrée ?', a: 'D’une colonie installée sous les carreaux ou dans la terre voisine, fourmi noire des jardins ou fourmi des gazons. Elle suit le joint jusqu’au rail de la baie. Nous jalonnons ce trajet de gel jusqu’au seuil, puis vous indiquons les joints à refaire.' },
    { q: 'Nous avons une parcelle aux jardins ouvriers de Grignon : faut-il y combattre les fourmis ?', a: 'Rarement. Les entomologistes du Kentucky soulignent leur rôle utile dans un potager (sol ameubli, débris recyclés) : une action ne se justifie qu’en cas d’invasion d’un abri, d’une cabane ou de dégât constaté. Surveillez surtout les montants en bois qui restent humides.' },
    { q: 'Je tiens un restaurant à Belle Épine : comment se déroule votre passage ?', a: 'Le règlement (CE) 852/2004 oblige tout établissement alimentaire à prévenir et combattre les nuisibles. Notre exterminateur vient entre deux services ou après la fermeture, tient les appâts éloignés des denrées, gare un véhicule banalisé si vous le demandez et vous remet un document justificatif pour l’inspection, y compris en urgence.' },
    { q: 'Ma maison ancienne du vieux Thiais a des poutres apparentes : comment repérer des charpentières ?', a: 'Guettez des fourmis noires d’un bon centimètre et, surtout, de la sciure fine sous une poutre, un linteau ou une marche. Elles ne creusent qu’un bois humide ou abîmé : une fuite de toiture ou une cave mal ventilée en sont l’origine habituelle. Envoyez-nous une photo des copeaux.' },
    { q: 'Des fourmis volantes tournent au-dessus du cimetière parisien en juin : vont-elles venir chez moi ?', a: 'Pas nécessairement. Ces ailés sont des reines et des mâles en vol nuptial, issus de colonies du secteur. L’alerte est sérieuse quand on les voit émerger chez soi, d’un coin de mur ou d’un meuble, jour après jour.' },
    { q: 'Mon immeuble borde la RD7 : d’où viennent les fourmis que je vois au troisième étage ?', a: 'Tout dépend de leur allure. Minuscules et jaune pâle, elles vivent sans doute dans le bâtiment : c’est le portrait de la pharaon, qui se déplace par les gaines. Noires et plus grandes, elles arrivent plutôt d’une jardinière de balcon ou d’une façade végétalisée.' },
    { q: 'Le sol sablonneux de la vallée favorise-t-il les fourmis ?', a: 'Aucune donnée ne le chiffre pour Thiais. Un sol meuble se creuse facilement, mais ce qui décide d’une invasion, c’est l’accès à la maison : joint ouvert, fissure de soubassement, plate-bande collée au mur. C’est là que portent nos conseils après le traitement.' },
    { q: 'Une colonie vit dans notre mur de clôture en pierre : faut-il la détruire ?', a: 'Seulement si elle entre dans l’habitation, la véranda ou la remise. Si elle franchit un seuil, nous posons l’appât sur sa route et traitons la fissure du mur quand elle est accessible.' },
    { q: 'Venez-vous en urgence le soir ou le dimanche à Thiais ?', a: 'Oui, aucun jour n’est fermé chez nous, et la soirée reste ouverte aux rendez-vous. Une cuisine de restaurant envahie ou une chambre d’enfant passent devant le reste. Un coup de fil au **07 68 07 72 19** ou une photo sur WhatsApp, et nous fixons l’heure.' },
    { q: 'L’aérosol et le diffuseur automatique ont échoué : pourquoi ?', a: 'Le premier foudroie les ouvrières qu’il touche sans jamais atteindre le nid (université de Californie) ; le second n’atteint pas les insectes cachés (université du Kentucky). Résultat : la reine poursuit sa ponte, et le produit répandu sur la piste détourne ensuite les fourmis de l’appât.' },
    { q: 'Combien de jours avant de ne plus voir de fourmis ?', a: 'Après le traitement, comptez en général **48 h** pour un premier effet visible. Avec un appât, l’université de Californie prévoit une baisse franche entre le cinquième et le dixième jour, et parfois plusieurs semaines avant l’extinction complète du nid. Une grappe de fourmis sur le gel au début rassure : elles l’emportent.' },
    { q: 'Que faut-il éviter pendant que le gel agit ?', a: 'Laissez la piste telle quelle, sans éponge ni produit, et ne touchez pas aux gouttes. En parallèle, mettez sous clé sucre, confiture, fruits et croquettes : l’appât doit rester leur unique repas.' },
    { q: 'Le gel pose-t-il un problème avec un tout-petit ou un chat ?', a: 'Les gouttes sont infimes et se logent dans des interstices, sous l’électroménager ou dans des boîtiers clos. Signalez un nourrisson ou un animal dès l’appel : nous placerons les appâts en conséquence.' },
    { q: 'Fourmi ou petit cafard : comment ne pas se tromper ?', a: 'La fourmi a la taille fortement pincée, des antennes coudées, et avance en procession. Le jeune cafard est trapu, sans étranglement, et file se cacher dès que la lumière s’allume. S’il s’agit de blattes, la méthode change : voir notre page [cafards à Thiais](/cafards/thiais).' },
    { q: 'Que couvre votre garantie contre les fourmis ?', a: 'Elle court **un an** : une reprise de la même espèce dans les pièces traitées entraîne un nouveau passage, constat et compléments compris. Seules exigences : laisser l’appât à l’abri de tout insecticide et nous alerter dès les premières ouvrières.' },
    { q: 'Dois-je boucher moi-même les trous avant votre visite ?', a: 'Non, attendez notre passage. Fermée trop tôt, l’entrée est remplacée par une autre, et la trace qui mène au nid se perd. Nous posons d’abord l’appât, puis indiquons ce qu’il faudra colmater.' },
    { q: 'Travaillez-vous aussi autour de Thiais ?', a: 'Oui, dans les six communes limitrophes : [Vitry-sur-Seine](/fourmis/vitry-sur-seine), [Choisy-le-Roi](/fourmis/choisy-le-roi), [Rungis](/fourmis/rungis), [Chevilly-Larue](/fourmis/chevilly-larue), [Orly](/fourmis/orly) et, côté Essonne, Paray-Vieille-Poste. Le reste du Val-de-Marne est également couvert.' },
    { q: 'Comment recevoir un devis pour des fourmis à Thiais ?', a: 'Une photo de l’insecte et de l’endroit qu’il traverse, envoyée sur WhatsApp, ou un appel au **07 68 07 72 19** : nous identifions l’espèce, jugeons de l’ampleur et répondons par un chiffrage écrit, gratuit, qui ne vous oblige à rien.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    WIKI_VILLE,
    WIKI_LASIUS,
    WIKI_PHARAON,
    WIKI_CAMPONOTUS,
    WIKI_TETRAMORIUM,
    UC_IPM_FOURMIS,
    KENTUCKY_619,
    KENTUCKY_603,
    KENTUCKY_643,
    KENTUCKY_458,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Thiais (94320) : sept repères avant d’appeler',
      points: [
        '**Tarif** : 120 € TTC minimum en appartement ; pavillon, jardin et locaux professionnels sur devis gratuit ([nos prix](/tarifs/fourmis)).',
        '**Quatre suspectes** : la noire des pelouses, la pharaon blonde des logements chauffés, la charpentière des bois mouillés, la petite brune des dallages.',
        '**D’abord la piste** : nous suivons les ouvrières jusqu’à leur porte d’entrée avant de poser le moindre produit.',
        '**Viser la reine** : un gel professionnel retenu pour l’espèce, que les ouvrières transportent elles-mêmes au nid.',
        '**Aucun aérosol** avant notre venue : il épargne le nid et rend l’appât moins attirant.',
        '**Garantie d’un an** et attestation écrite pour un bailleur, un syndic ou un contrôle d’hygiène.',
        '**Sept jours sur sept**, soirées comprises, au départ de Saint-Maurice par l’A86.',
      ],
    },
    barometre: 'Tous nos chiffres sur les fourmis (gabarit, durée de vie de la reine, rythme d’action d’un gel) renvoient à des fiches universitaires américaines et à des articles d’encyclopédie, dont la liste clôt la page. Pour comprendre l’organisation d’une fourmilière, lisez [comment vit et se reproduit une colonie de fourmis](/blog/fourmis-tout-savoir-mode-de-vie-reproduction).',
    interventionNote: 'Un doute sur l’insecte ? Notre [questionnaire pour identifier un nuisible](/identifier-nuisible) vous oriente, et le déroulé complet de nos interventions figure sur [la page traitement des fourmis](/services/fourmis).',
    methodes: {
      titre: 'Gel, nid, joints et abords : notre méthode contre les fourmis à Thiais',
      intro: 'Quatre leviers, dosés selon l’espèce, le nid et l’entrée trouvés à la visite, et une pratique que nous écartons.',
      items: [
        { t: 'Un appât choisi pour l’espèce', x: 'Selon l’espèce et la période, la colonie réclame du sucré, du gras ou des protéines. Le gel retenu répond à ce besoin ; déposé goutte à goutte sur le passage, il circule ensuite de bouche en bouche jusqu’aux larves et à la reine.' },
        { t: 'Le nid traité directement', x: 'Si le nid se laisse atteindre, sous un pavé, contre une fondation, entre les pierres d’un muret ou dans une pièce de bois, notre technicien **Certibiocide** le traite sur place, en plus du gel. Chez la charpentière, ce sont les galeries ouvertes dans le bois qui reçoivent le produit.' },
        { t: 'Les entrées calfeutrées', x: 'Une fois la file remontée, l’université du Kentucky conseille d’obturer seuils, appuis de fenêtres et traversées de gaines ou de canalisations. Nous notons ces points pendant la visite et vous indiquons le bon matériau.' },
        { t: 'L’humidité et la végétation', x: 'Assécher un bois prive la charpentière de logement ; dégager une façade retire aux fourmis leurs passerelles. Fuites, gouttières percées, massifs et paillis collés au mur figurent sur notre compte rendu, en accord avec les conseils de l’université de Californie.' },
        { t: 'Ce que nous laissons de côté', x: 'Ni brumisation sur le passage des fourmis pendant l’action du gel, ni fumigène : ces solutions donnent un sol propre quelques jours, puis les fourmis reviennent par un autre chemin.' },
      ],
    },
    pourquoi: {
      titre: 'Six raisons de confier vos fourmis à notre société de désinsectisation à Thiais',
      items: [
        { t: 'Un tarif annoncé avant de venir', x: 'À partir de 120 € TTC en appartement ; pour une maison ou un local, un chiffrage écrit et gratuit sur photo.' },
        { t: 'Une identification soignée', x: 'Chaque espèce a son appât et son point faible : nous la nommons avant d’agir.' },
        { t: 'La colonie comme cible', x: 'Nous recherchons l’élimination de la colonie, pas une cuisine propre pendant quarante-huit heures.' },
        { t: 'Des intervenants certifiés', x: 'Titulaires du Certibiocide, ils emploient des produits professionnels autorisés, à doses minimes et hors d’atteinte.' },
        { t: 'Un diagnostic du bâti', x: 'Joints, seuils, murets, bois humide : nous expliquons par où les fourmis passent afin d’éviter leur retour.' },
        { t: 'Une équipe à portée', x: 'Depuis Saint-Maurice, nous revenons contrôler à Thiais sans délai superflu, du plateau jusqu’à Grignon.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Thiais : les bons et les mauvais réflexes',
      faire: [
        'Ranger **sucre, sirop, gâteaux** et céréales dans des bocaux hermétiques.',
        'Retirer la **gamelle** des animaux une fois leur repas terminé.',
        'Observer le **trajet** des fourmis et l’endroit exact où elles disparaissent.',
        'Prendre une **photo** nette d’une fourmi à côté d’une règle.',
        'Signaler toute trace de **sciure** ou toute sortie de fourmis ailées.',
      ],
      eviter: [
        'Asperger la colonne d’un **aérosol** insecticide.',
        'Déclencher un **fumigène** dans la maison.',
        'Laver la piste à grande eau ou à la **Javel** juste avant notre venue.',
        'Semer des **boîtes-appâts de supermarché** dans chaque pièce.',
        'Colmater l’entrée avant notre passage : la colonne en ouvrirait une autre.',
      ],
      note: 'Une photo de l’endroit où la file disparaît, envoyée avec votre demande, fait gagner un temps précieux au technicien sur place.',
    },
    tarifsIntro: 'À Thiais, trois éléments fixent le prix d’un traitement anti-fourmis : l’espèce en cause, l’étendue à couvrir et la présence éventuelle d’un jardin, d’une terrasse ou d’un muret. Vos photos nous suffisent pour l’établir avant de venir.',
    garantie: {
      titre: 'Des fourmis réapparaissent à Thiais ? Le fonctionnement de notre garantie',
      paras: [
        'Quand des fourmis reviennent, l’explication se trouve d’ordinaire dans l’une de ces trois pistes : une colonie du voisinage qui a découvert une autre brèche (dallage, massif, muret, appartement mitoyen), une boiserie encore humide si c’est une charpentière, ou un coup de bombe sur le passage qui a fauché les porteuses avant qu’elles livrent le gel.',
        'La garantie dure **douze mois** : même espèce, mêmes zones, et nous revenons faire le point puis compléter le traitement. Si les fourmis arrivent d’un couloir commun, d’une colonne technique ou de chez le voisin, notre rapport vous sert d’argument auprès du gestionnaire ou de la copropriété.',
      ],
    },
    pros: {
      titre: 'Commerces, bailleurs et établissements de Thiais : un plan contre les fourmis',
      intro: 'Chaque site reçoit un protocole qui lui est propre, et chaque visite laisse une trace écrite.',
      items: [
        { t: 'Restauration et commerces de bouche', x: 'Belle Épine, Thiais-Village ou centre-ville : passage hors service, appâts tenus à distance des denrées, attestation répondant aux obligations du règlement (CE) 852/2004.' },
        { t: 'Entrepôts et zones d’activités', x: 'Autour de la zone d’entrepôts de la Senia : inspection des quais, des réserves et des locaux de pause, là où les miettes s’accumulent.' },
        { t: 'Bailleurs et syndics', x: 'Chaque appartement signalé, puis les parties communes : avec la pharaon, cet ordre conditionne la réussite du traitement. Un rapport par logement vous est remis.' },
        { t: 'Établissements de soins et d’accueil', x: 'Locaux chauffés sans interruption, cuisines collectives : identification rigoureuse, gel discret, horaires choisis avec vous, véhicule banalisé sur demande.' },
      ],
    },
    prevention: {
      titre: 'Après le traitement : garder les fourmis à distance à Thiais',
      items: [
        { t: 'Les seuils et les joints', x: 'Reprenez les joints fatigués de carrelage, de plinthe et de seuil ; scellez les passages de tuyaux sous l’évier.' },
        { t: 'Le pied des façades', x: 'Laissez une bande de gravier ou de terre nue au pied des murs, sans paillis, bac à fleurs ni branche contre la façade.' },
        { t: 'Les boiseries', x: 'Colmatez les fuites, débouchez les gouttières, aérez le sous-sol et changez toute pièce de bois pourrie : un bois sain n’intéresse pas la charpentière.' },
        { t: 'La cuisine', x: 'Essuyez sucre et graisses, ne laissez pas traîner les fruits mûrs, descendez la poubelle chaque soir.' },
        { t: 'Le guet de printemps', x: 'Aux premiers beaux jours, faites le tour des seuils et des terrasses : une colonne repérée dès son apparition se règle en moins de temps.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Thiais (94320) : notre société de désinsectisation réagit vite',
      paras: [
        'Une cuisine professionnelle colonisée juste avant une inspection, des fourmis sur le matelas d’un nourrisson, des ailés qui jaillissent d’une cloison : ces **urgences** bousculent notre agenda, soirées et week-ends compris.',
        'Une photo sur WhatsApp ou un appel au **07 68 07 72 19**, et vous recevez un prix ainsi qu’un horaire. Notre **exterminateur** quitte Saint-Maurice muni de gels pour chacune des quatre fourmis rencontrées en ville.',
      ],
    },
    mairieNote: 'À Thiais, une fourmilière logée dans les parties communes concerne d’abord le gestionnaire de l’immeuble : adressez-lui un courrier. Faute de réaction, et si l’hygiène du bâtiment se dégrade, prévenez la mairie.',
  },
}

export default fiche
