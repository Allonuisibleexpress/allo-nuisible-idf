import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_SOURIS, PH_CROTTES, PH_PLACARD, PH_FENTE, UC_IPM_SOURIS, NEBRASKA_G1105, CDC_NETTOYAGE, SPF_LEPTO, WIKI_HOUSE_MOUSE, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-souris-commun'

// Souris à Savigny-le-Temple, refonte du 23/12/2026. Angle : les réseaux. Une ville bâtie en une génération, où la souris suit l’eau, le
// courant, la ventilation et la fibre. Calculs sur Insee RP 2023 : (5 093 + 3 165) / 10 471 = 78,9 % ; (2 851 + 3 924) / 10 788 = 62,8 %.
// Autres faits : geo.api (77445), article Wikipédia (dossier derat-blocs). Écartés : zone de sécurité prioritaire, distances et altitudes
// absentes, emplacement du Petit-Plessis et de l’étang de la Justice, communes limitrophes (seule Réau est donnée comme frontière).
const GEO = geo('77445', 'Savigny-le-Temple')
const WIKI_VILLE = wiki('Savigny-le-Temple', 'ville nouvelle de Sénart, quartiers, morphologie urbaine, occupation des sols, voies de communication, gare, ru de Balory')
const INSEE_SLT = { label: 'Insee, dossier complet, Savigny-le-Temple (77445) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77445' }

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Un tuyau d’eau, un câble de fibre, une bouche d’aération : dans une maison de ville nouvelle, la souris n’a pas besoin d’un vieux mur fissuré, elle emprunte les réseaux. À Savigny-le-Temple, où près de huit résidences principales sur dix ont été bâties entre 1971 et 2005, nous remontons ces lignes une par une, nous piégeons l’animal sur son trajet et nous refermons autour du tuyau.',
  societe: {
    titre: 'Société de dératisation à Savigny-le-Temple (77176) : la souris suit les tuyaux, nous aussi',
    paras: [
      'En 1968, le village comptait **323 logements**. L’Insee en recense **11 209** en 2023, pour **31 148 habitants**. Entre les deux, la ville nouvelle de Sénart a fait sortir de terre des quartiers entiers, avec leurs rues, leurs regards et leurs branchements. Chaque logement a reçu l’eau, l’électricité, le téléphone, puis parfois une pompe à chaleur ou la fibre. À chaque arrivée correspond un trou dans une dalle ou une façade, et le tour du tuyau n’est pas toujours comblé.',
      'Or une ouverture d’environ **6 mm** suffit à une souris, selon l’université de Californie. Notre **société de dératisation** a donc adapté sa façon de chercher aux constructions récentes : au lieu de sonder des moellons, le technicien ouvre le placard technique, suit la gaine, regarde derrière le lave-linge et ressort voir où le câble entre dans le mur. Le traitement capture les animaux présents ; le scellement des passages évite que d’autres prennent la même ligne.',
      'L’équipe est basée à **Saint-Maurice** et se déplace tous les jours, soirées et week-ends compris. Tous nos techniciens ont le **Certibiocide**. Si vous avez aperçu un animal nettement plus gros près d’un regard, consultez [dératisation à Savigny-le-Temple](/deratisation/savigny-le-temple). Si ce sont des insectes qui sortent de la gaine de la cuisine, voyez plutôt [cafards à Savigny-le-Temple](/cafards/savigny-le-temple).',
    ],
  },
  chiffres: [
    { valeur: '78,9 %', texte: 'des résidences principales de Savigny-le-Temple ont été achevées entre 1971 et 2005 (Insee, 2023) : des logements raccordés à tout, dont les joints autour des tuyaux ont parfois un demi-siècle.', source: INSEE_SLT },
    { valeur: '62,8 %', texte: 'des résidences principales ont quatre pièces ou davantage (Insee, 2023). Plus il y a de points d’eau et de prises, plus il y a de percements à vérifier.', source: INSEE_SLT },
    { valeur: '9 m', texte: 'c’est la distance dans laquelle une souris reste en général autour de son nid (université de Californie). Depuis une buanderie, elle atteint la cuisine sans jamais sortir de la maison.', source: UC_IPM_SOURIS },
    { valeur: '25 cm', texte: 'environ : la hauteur de son saut (université du Nebraska). Une prise ou un tuyau percé au ras du plan de travail n’est donc pas hors d’atteinte.', source: NEBRASKA_G1105 },
  ],
  quartiers: {
    titre: 'Souris à Savigny-le-Temple : cinq secteurs, cinq réseaux à remonter',
    intro: 'Wikipédia divise la commune en **sept quartiers** : Plessis-la-Forêt, Plessis-le-Roi, le Centre-Ville, la Grange du Bois, les Cités-Unies, le Bourg et Noisement. Une départementale, la RD 346, et la voie ferrée la coupent en trois : la ville habitée, la plaine agricole au sud, les activités à l’est. Voici, pour cinq décors, le premier branchement à contrôler.',
    zones: [
      {
        nom: 'Le Bourg et les bâtiments de pierre',
        texte: 'Le **Bourg** est cité dès le Moyen Âge (Wikipédia), et la ferme du Couleuvrain y rappelle le village d’avant la ville nouvelle. Dans un bâtiment ancien, l’électricité et l’eau sont venues après les murs : on a creusé, fait passer, puis rebouché avec ce que l’on avait sous la main. Nous cherchons ces reprises de plâtre ou de ciment, au ras du sol et derrière les radiateurs. Dans une grange transformée, le câble qui file sous les tuiles mérite aussi un coup de lampe.',
        photo: photoVille('savigny-le-temple', 'ecomusee.jpg', 'Le logis de pierre et les granges de la ferme du Couleuvrain à Savigny-le-Temple', 'Le logis et les granges du **Couleuvrain** : sur un bâti de ce genre, l’eau et le courant ont été ajoutés après coup, et chaque ajout est un passage à examiner.', 'Yannis A.', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ecomus%C3%A9e.jpg'),
      },
      {
        nom: 'Plessis-le-Roi, maisons et résidences mêlées',
        texte: 'Plessis-le-Roi est un ancien hameau, mentionné en **1220**, devenu quartier de ville nouvelle avec ses secteurs Sciences et Techniques, les Arcades, le Mistral et la Tramontane (Wikipédia). Maisons et appartements s’y côtoient. Dans une maison, nous partons du garage, là où arrivent le compteur, le câble et l’évacuation de la buanderie. Dans un appartement, nous partons de la gaine palière. Deux chemins différents, mais la même question : le tour du tuyau est-il plein ou vide ?',
        photo: photoVille('savigny-le-temple', 'plessis-roi-2.jpg', 'Une route en courbe bordée d’une haie devant les maisons de Plessis-le-Roi à Savigny-le-Temple', 'Des maisons derrière leur haie à **Plessis-le-Roi** : côté rue, repérez l’endroit où l’eau, le courant et le téléphone percent la façade.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Sltplessisle_roi.jpg'),
      },
      {
        nom: 'Le Centre-Ville, autour de la gare',
        texte: 'Mairie, poste, commerces, gare routière et gare du RER D se concentrent au **Centre-Ville** (Wikipédia). En 1995, 85 % des logements du quartier étaient collectifs. Quand un commerce occupe le rez-de-chaussée, la descente d’eaux usées de l’immeuble peut traverser sa réserve avant de rejoindre le sous-sol. Une souris attirée par les denrées trouve alors, le long du même tube, le chemin des cuisines du dessus. Nous demandons donc à voir les deux côtés du plancher.',
        photo: photoVille('savigny-le-temple', 'gare.jpg', 'Le bâtiment voyageurs de la gare de Savigny-le-Temple-Nandy', 'La gare de **Savigny-le-Temple-Nandy** : dans un immeuble du centre avec boutique en pied, la colonne d’eau relie parfois la réserve aux étages.', 'Poudou99', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_de_Savigny_Le_Tempe_1.jpg'),
      },
      {
        nom: 'Les Cités-Unies, le quartier qui a gagné sur les champs',
        texte: 'Construire les **Cités-Unies** a réduit la part d’espace rural de la commune (Wikipédia). Pendant un chantier, la terre remuée déplace les petits rongeurs, et un logement livré peut garder quelques fourreaux ouverts : attente de borne électrique, gaine de portail, évacuation prévue pour un futur évier. Ces tubes vides sont des tunnels secs. Un bouchon de chantier en plastique se perd vite ; nous le remplaçons par une fermeture que des incisives ne percent pas.',
        photo: photoVille('savigny-le-temple', 'champs-cu.jpg', 'Un champ de blé mûr aux Cités-Unies à Savigny-le-Temple', 'Un champ de blé photographié aux **Cités-Unies** : quand une culture touche un quartier, les fourreaux laissés vides après la livraison doivent être bouchés avant la moisson.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Champs_cit%C3%A9s-unies_SLT.jpg'),
      },
      {
        nom: 'Le Petit-Plessis et les maisons basses des hameaux',
        texte: 'Des maisons basses, une rangée de peupliers : au **Petit-Plessis**, le décor n’est plus celui des résidences. Une habitation de hameau peut avoir des équipements extérieurs que l’on oublie, comme un local de citerne, une pompe, un éclairage de cour ou un câble tiré jusqu’à la remise. Nous demandons au propriétaire de dessiner ce qui passe dans le sol. Ce croquis de deux minutes fait gagner une bonne partie de l’inspection.',
        photo: photoVille('savigny-le-temple', 'petit-plessis-1.jpg', 'Une rangée de peupliers et des maisons aux toits rouges au Petit-Plessis à Savigny-le-Temple', 'Le **Petit-Plessis**, ses peupliers et ses toits rouges : autour d’une maison de hameau, pensez au câble qui rejoint la remise, il a son propre trou.', 'Tej', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Petit_Plessis(SLT).jpg'),
      },
    ],
  },
  especes: {
    titre: 'La souris dans une maison récente de Savigny-le-Temple : quatre traces près des branchements',
    intro: 'Un logement des années 1980 ou 1990 offre peu de cachettes visibles, et l’on croit facilement à une erreur. Allez pourtant voir aux quatre endroits où les réseaux entrent dans les pièces : c’est là que les preuves s’accumulent.',
    items: [
      {
        nom: 'L’animal, aperçu près du lave-linge',
        texte: 'Il file en longeant la plinthe et disparaît derrière la machine. Sa silhouette aide à le nommer : **13 à 18 cm** au total, dont **7,5 à 10 cm** de queue, d’après l’université de Californie ; un poids plume de **11 à 30 g**, d’après Wikipédia. Tête lourde, pattes épaisses, queue plus courte que le corps ? Pensez à un jeune rat et comparez avec [les différences entre rat et souris](/blog/rat-ou-souris-comment-reconnaitre).',
        photo: { ...PH_SOURIS, legende: 'Une **souris domestique** à découvert sur du béton : dans un garage de Savigny, elle ne reste visible que le temps de rejoindre le premier tuyau.' },
      },
      {
        nom: 'Des crottes sous le compteur ou l’évier',
        texte: 'Écartez les bouteilles rangées sous l’évier et éclairez le fond. Des grains sombres de **3 à 6 mm**, groupés contre le tuyau, indiquent le point de sortie. Une seule souris en laisse **50 à 75** chaque jour (université du Nebraska), si bien qu’une surface propre redevient parlante dès le lendemain. Pour lever un doute sur la taille : [crottes de rat ou de souris, le comparatif](/blog/crottes-de-rat-ou-de-souris-reconnaitre).',
        photo: { ...PH_CROTTES, legende: 'Des **crottes de souris** à côté de pièces de monnaie : photographiez les vôtres de la même façon, avec le tuyau visible dans le cadre.' },
      },
      {
        nom: 'Le placard technique, coin tiède de la maison',
        texte: 'Ballon d’eau chaude, tableau électrique, box internet : ce réduit réunit la chaleur et les passages. Une **odeur musquée** y trahit une occupation régulière. Cherchez une boule d’isolant, de papier ou de tissu effiloché derrière l’appareil. Si une gaine est entamée, ne la touchez pas : l’université de Californie rappelle que des fils rongés peuvent provoquer un **incendie**. C’est une **urgence** : coupez le circuit et faites passer un électricien.',
        photo: { ...PH_PLACARD, legende: 'Un **fond de placard** semé de crottes au pied d’une cloison : dans un local technique, suivez-les, elles mènent au tuyau d’où sort la souris.' },
      },
      {
        nom: 'La bague de vide autour d’un tuyau',
        texte: 'Le maçon perce large, le plombier passe un tube plus fin, et il reste un anneau noir que cache une rosace en plastique. Faites glisser cette rosace : si le doigt sent un courant d’air, la souris peut l’avoir senti avant vous. Pour fermer, l’université du Nebraska cite le **treillis de cuivre**, la **fibre d’inox** et le **mortier**. Notre article sur [les entrées des souris](/blog/souris-par-ou-entrent-elles) recense les autres ouvertures.',
        photo: { ...PH_FENTE, legende: 'Une **souris au creux d’un interstice** contre une façade : l’espace autour d’un tuyau mal scellé lui rend exactement le même service.' },
      },
    ],
  },
  local: {
    titre: 'Pourquoi des souris dans une ville aussi récente ? Chantiers, plaine, voie ferrée et vie de famille',
    paras: [
      'Une ville neuve n’est pas une ville étanche. Les logements de Savigny ont été achevés par vagues : **5 093** résidences principales entre 1971 et 1990, **3 165** entre 1991 et 2005, **1 620** entre 2006 et 2020 (Insee). Depuis, les occupants ont ajouté une climatisation, déplacé une cuisine, tiré un câble. Un percement par projet, sur trente ans, finit par compter. Voilà pourquoi une maison sans une fissure peut accueillir des souris.',
      'La deuxième raison se voit depuis la RD 346. Au sud de cette route, la commune garde un caractère rural très marqué, note Wikipédia, et les **terres arables** couvraient **20,8 %** du territoire en 2018. Les petits rongeurs des champs suivent les cultures. Tous ne sont pas des souris domestiques, d’où l’intérêt d’une photo. Mais une maison en bordure de plaine a tout avantage à faire vérifier ses entrées de réseaux à la fin de l’été.',
      'À l’est de la voie ferrée s’étend une zone d’activité, avec des usines et des commerces (Wikipédia). Les livraisons y sont le vrai sujet : une palette stockée dehors, un quai laissé ouvert, un carton éventré. Les locaux professionnels et les logements ne présentent pas les mêmes accès, mais la règle est identique. Une souris arrivée dans un colis cherche aussitôt un angle sombre, et le chemin de câbles lui en propose un.',
      'Reste la vie de tous les jours. **40,5 %** des ménages sont des couples avec enfants, et **24,0 %** des habitants ont moins de 15 ans (Insee, 2023). Un biscuit oublié dans un cartable, une gamelle au sol, un paquet de céréales ouvert : rien de honteux, juste de quoi nourrir un animal de vingt grammes. Nous en tenons compte dans le choix du traitement, puisqu’un piège n’a pas sa place à portée d’une petite main.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les souris à Savigny-le-Temple (77176) : remonter la ligne en quatre étapes',
    etapes: [
      { t: 'Une photo du tuyau, pas seulement de la crotte', x: 'Envoyez sur WhatsApp une vue rapprochée des traces, puis une vue plus large où l’on distingue les tuyaux et les prises. Vous pouvez aussi appeler le **07 68 07 72 19**. Le traitement d’un appartement est annoncé **dès 120 € TTC** ; pour une maison, un commerce ou une copropriété, le devis est gratuit ([nos tarifs](/tarifs/deratisation)).' },
      { t: 'Le relevé des entrées de réseaux', x: 'Sur place, le technicien commence par l’extérieur : compteurs, regards, grilles, groupe de climatisation, coffret de fibre. Il retrouve ensuite chaque ligne à l’intérieur, dans le garage, le placard technique, la cuisine et les pièces d’eau. Les traces confirment laquelle sert de route, et le traitement se concentre dessus.' },
      { t: 'Les pièges, de part et d’autre du passage', x: 'Ils sont placés par paires contre le mur, sans dépasser trois mètres d’écart. Mécaniques, connectés ou à plaque, ils encadrent la sortie du tuyau. Si un appât s’impose, il reste dans un poste fermé à clé. Les familles qui préfèrent s’en passer ont le choix du [piège Ekomille, sans raticide](/services/deratisation-ecologique).' },
      { t: 'Le scellement autour du tube', x: 'Quand les captures cessent, l’anneau de vide est garni de cuivre ou d’inox, puis lissé au mortier, en laissant accessibles les vannes et les compteurs. Un contrôle vérifie que plus rien ne bouge ; un second passage a lieu si besoin, selon le devis. Vous recevez l’attestation et la **garantie d’un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de souris à Savigny-le-Temple (77176) : cinq cas types, une ligne à suivre à chaque fois',
    cas: [
      { t: 'La fibre posée au printemps, la souris à l’automne', x: 'Le câble traverse le mur du salon dans un trou deux fois trop large, masqué par une goulotte. Les crottes s’alignent derrière le meuble de télévision. On piège le long de la plinthe, puis on ferme le percement dehors comme dedans, sans pincer le câble.' },
      { t: 'La buanderie du pavillon', x: 'Le tuyau de vidange descend dans un tube resté ouvert au sol. La chaleur du sèche-linge fait le reste. Le traitement réunit la buanderie, le garage et la cuisine, car tout se tient en quelques mètres. Le tube reçoit un joint, et la grille extérieure un maillage fin.' },
      { t: 'L’appartement au-dessus d’un commerce', x: 'La colonne d’évacuation passe derrière les meubles hauts. Fermer un seul étage déplacerait l’animal vers le suivant. On prévient donc le syndic, on équipe le logement et la réserve à la même période, et l’on scelle le passage du plancher en dernier.' },
      { t: 'La cuisine que l’on vient de refaire', x: 'L’ancien évier a changé de mur, mais ses tuyaux condamnés sont toujours là, derrière le nouveau meuble. La souris sort par cet orifice sans emploi. On dépose un socle, on place les pièges dans le vide, et l’on bouche le vieux percement une fois le calme revenu.' },
      { t: 'La maison aux souris dans les combles', x: 'Une gaine de ventilation monte du rez-de-chaussée au toit et sert d’échelle. Les bruits viennent du plafond, l’entrée se trouve en bas. On traite les deux extrémités, on contrôle le chapeau de toiture et l’on protège l’isolant, dont la souris tapisse son nid.' },
    ],
  },
  quiPaie: {
    titre: 'Pavillon, HLM ou copropriété à Savigny-le-Temple : à qui revient le coût des souris ?',
    paras: [
      'Commençons par les propriétaires occupants, **59,8 %** des ménages de la commune (Insee, 2023). Ils décident seuls et financent le traitement ainsi que les rebouchages. Un défaut découvert autour d’un branchement récent se signale d’abord à l’entreprise qui a réalisé les travaux : photographiez le trou avant de le faire fermer, puis écrivez-lui.',
      '**39,1 %** des ménages sont locataires, et **24,4 %** du total occupent un HLM loué vide. La loi du 6 juillet 1989, à l’article 6, prévoit la remise d’un logement exempt de nuisibles et de parasites, et Service-public.fr range leur absence parmi les critères de décence. Adressez au bailleur un message daté, avec des photos et l’endroit précis. En cas de désaccord, l’ADIL renseigne gratuitement, et le conciliateur de justice peut rapprocher les points de vue.',
      'En copropriété, la gaine commune, le local technique et le parking dépendent du syndic, tandis que l’intérieur du logement dépend de son propriétaire. La dératisation des parties communes figure sur la liste des charges récupérables auprès des locataires. Comme une même colonne dessert plusieurs portes, mieux vaut en parler tôt : [location et copropriété, qui paie ?](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'Ma maison de Savigny date des années 1980 : est-elle trop récente pour avoir des souris ?', a: 'Non. Une souris ne cherche pas l’ancienneté, elle cherche une fente de 6 mm. Sur une maison de cet âge, les joints autour des tuyaux, le bas de la porte de garage et les grilles de ventilation ont eu le temps de s’abîmer. Commencez par ces trois points, lampe à la main, avant même de penser au traitement.' },
    { q: 'La fibre vient d’être installée et j’ai des crottes derrière la box : est-ce lié ?', a: 'C’est une piste sérieuse si le trou est plus large que le câble. Regardez aussi la façade : le percement y est parfois resté à nu. Ne tirez pas sur la fibre, elle casse facilement. Envoyez-nous une photo des deux côtés, nous vous dirons comment refermer sans l’endommager.' },
    { q: 'Combien coûte le traitement contre les souris à Savigny-le-Temple ?', a: 'Pour un appartement, le prix commence **à 120 € TTC**. Pour un pavillon, tout dépend de la surface, du nombre de pièces touchées et des ouvertures à fermer : nous établissons un devis gratuit à partir de vos photos ou d’une visite. Les critères sont expliqués dans [nos prix de dératisation](/tarifs/deratisation).' },
    { q: 'Les travaux des Cités-Unies ont-ils amené des souris dans les logements ?', a: 'Nous ne pouvons pas l’affirmer. Un chantier déplace des rongeurs, mais seul l’examen de votre logement dit par où ils entrent. Vérifiez les fourreaux en attente, les évacuations non raccordées et le bas des portes. Si votre logement est encore sous garantie de construction, signalez les défauts par écrit au promoteur.' },
    { q: 'J’habite près des champs au sud de la ville : souris ou mulot ?', a: 'Les deux sont possibles, et une photo nette nous aide à trancher. Dans un cas comme dans l’autre, la recherche commence par les accès du garage et des façades tournées vers la plaine. Le choix du traitement vient ensuite, une fois l’animal nommé.' },
    { q: 'La proximité de la voie ferrée du RER D explique-t-elle mes souris ?', a: 'Pas à elle seule. Un talus herbeux peut abriter de petits rongeurs, comme n’importe quelle friche, mais ils n’entrent que s’il y a un passage. Votre garage et vos arrivées de câbles comptent davantage que les rails. Le traitement consiste à trouver ce trou, pas à surveiller les trains.' },
    { q: 'Une souris peut-elle remonter une évacuation et sortir par les toilettes ?', a: 'Ce scénario évoque plutôt le rat, bon nageur et habitué des égouts. La souris utilise surtout l’espace qui entoure le tuyau, pas son intérieur. Si vous avez vu un animal dans la cuvette, lisez la page [rats à Savigny-le-Temple](/deratisation/savigny-le-temple) et gardez l’abattant fermé.' },
    { q: 'Mes enfants veulent la garder : une souris sauvage peut-elle devenir un animal de compagnie ?', a: 'Mieux vaut leur dire non. Une souris de maison peut transmettre des maladies, dont la **salmonellose** (université de Californie), et fait partie des réservoirs de la **leptospirose** (Santé publique France). Expliquez-leur de ne pas la toucher et de venir vous prévenir. Un animal d’élevage, lui, a une origine connue.' },
    { q: 'Et si c’était le hamster de la maison qui s’est échappé ?', a: 'La question se pose vraiment dans une famille. Un hamster est trapu, avec une queue à peine visible, alors que celle de la souris est presque aussi longue que son corps. Posez une assiette de graines entourée de farine : les petites empreintes et la trace fine de la queue vous renseigneront dès le matin.' },
    { q: 'Où installer les pièges quand un bébé rampe partout ?', a: 'Hors de sa portée, dans des volumes fermés : derrière la plinthe de cuisine, au fond du placard technique, dans un coffret verrouillé au garage. Le technicien vous montre chaque emplacement avant de partir. Rien ne reste au milieu d’une pièce, et aucun appât n’est déposé en vrac.' },
    { q: 'Mon immeuble du Centre-Ville a une gaine commune : faut-il traiter tous les étages ?', a: 'Pas forcément, mais il faut au moins les contrôler. Le syndic peut faire ouvrir les trappes et regarder si des crottes sont présentes à plusieurs niveaux. Si la gaine sert de route, un traitement coordonné évite de renvoyer l’animal chez le voisin du dessus ou du dessous.' },
    { q: 'Y a-t-il plus de souris au bord des lacs de Savigny ?', a: 'Rien ne permet de le dire. La souris n’a pas besoin de point d’eau, puisque celle de sa nourriture lui suffit (université de Californie). Le bord d’un étang intéresse davantage le rat, surtout si l’on y jette du pain. Pour votre logement, regardez les locaux à déchets et les portes de parking.' },
    { q: 'Un chantier de climatisation est prévu : que demander à l’installateur ?', a: 'Un percement au diamètre juste, un fourreau dépassant de chaque côté et un joint dur autour des liaisons, terminé avant son départ. Demandez aussi que l’évacuation des condensats soit équipée d’une grille. Prenez une photo du mur avant la pose des caches : elle servira un jour.' },
    { q: 'Peut-on boucher tout de suite le trou par lequel elle passe ?', a: 'Pas si elle se trouve encore à l’intérieur. Enfermée, elle rongera ailleurs, et une bête morte derrière une cloison sent longtemps mauvais. On piège d’abord, on referme ensuite. En attendant, limitez l’accès à la nourriture et suivez nos repères pour [bien placer un piège à souris](/blog/ou-poser-piege-a-souris).' },
    { q: 'J’entends courir dans la cloison de la salle de bains : comment faire ?', a: 'Le vide derrière une cloison technique contient les tuyaux et sert de couloir. Repérez l’heure et la hauteur du bruit, puis soulevez la trappe de visite de la baignoire, si elle existe. Notre guide [souris dans les murs](/blog/souris-dans-les-murs-cloisons) explique comment localiser l’animal sans casser le carrelage.' },
    { q: 'Les ultrasons branchés sur une prise du garage peuvent-ils la faire fuir ?', a: 'N’y comptez pas trop. L’université de Californie juge leur utilité très limitée. Une paroi, un carton ou une voiture suffit d’ailleurs à arrêter le son. Avant d’acheter, lisez [ce que valent les ultrasons](/blog/ultrasons-anti-rongeurs-efficaces), puis consacrez plutôt ce budget à un bas de porte et à une grille solide.' },
    { q: 'Comment nettoyer le placard technique sans abîmer l’installation électrique ?', a: 'Coupez d’abord le courant du local et n’arrosez jamais un appareil. Après trente minutes d’aération, imbibez un papier de Javel diluée (un volume pour neuf d’eau), posez-le sur les crottes, attendez cinq minutes et jetez le tout avec les gants. Ni balai ni aspirateur, précisent les CDC américains.' },
    { q: 'Combien de temps faut-il pour se débarrasser des souris dans une maison familiale ?', a: 'Une bête isolée peut être prise la première nuit ; une colonie installée derrière une cuisine demande plusieurs contrôles. Un appât agit lui aussi en plusieurs jours. Le nombre de passages ouverts pèse plus que la taille de la maison. Après l’inspection, vous aurez une estimation honnête de la durée du traitement.' },
    { q: 'Que se passe-t-il si une nouvelle souris apparaît huit mois après le traitement ?', a: 'Vous nous rappelez : la garantie dure un an sur les zones traitées. Dites-nous ce qui a changé depuis, par exemple un branchement, un appareil déplacé ou une porte remplacée. Le technicien vérifie les scellements posés, recherche la nouvelle entrée et reprend le traitement dans ces zones.' },
    { q: 'Traitez-vous aussi les souris autour de Savigny-le-Temple ?', a: 'Oui, notamment à Nandy, qui partage le nom de la gare, et à Réau, de l’autre côté de l’ancienne nationale 6. Un peu plus loin sur le RER D, voyez notre page [souris à Melun](/souris/melun). Pour les autres communes, partez de [la Seine-et-Marne](/souris/seine-et-marne).' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE_SLT,
    WIKI_VILLE,
    UC_IPM_SOURIS,
    NEBRASKA_G1105,
    CDC_NETTOYAGE,
    SPF_LEPTO,
    WIKI_HOUSE_MOUSE,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
    HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Souris à Savigny-le-Temple (77176) : sept choses à savoir avant de démonter la cuisine',
      points: [
        '**Le premier endroit à regarder** : l’arrivée d’eau, de courant ou de fibre la plus proche des crottes.',
        '**Le diamètre qui suffit** : 6 mm environ, moins que la largeur d’un câble avec sa prise.',
        '**Le piège de l’âge** : une maison de 1985 ou de 2000 peut être aussi perméable qu’une ancienne.',
        '**Le prix** : dès 120 € TTC en appartement, devis gratuit pour une maison ([grille complète](/tarifs/deratisation)).',
        '**La sécurité** : pièges cachés et postes à clé dans les foyers avec enfants.',
        '**Le traitement** : capturer, contrôler, puis seulement sceller autour des tuyaux.',
        '**La suite** : une attestation et un an de garantie sur les zones traitées.',
      ],
    },
    barometre: 'Les données sur la ville proviennent de l’Insee et de Wikipédia : elles décrivent des logements et des habitants, pas un nombre de souris. Celles sur l’animal viennent d’universités et d’organismes de santé publique. Pour la présentation générale de notre prestation : [traitement des souris en Île-de-France](/services/souris).',
    interventionNote: 'Pour voir à quoi ressemble une intervention réelle, avec ses photos, lisez [la souris capturée sur plaque à Paris 11e](/blog/souris-plaque-engluee-paris-11). Et si l’animal n’a pour l’instant été vu que sur le plan de travail, commencez par [une souris dans la cuisine : les premiers réflexes](/blog/souris-dans-la-cuisine-que-faire).',
    methodes: {
      titre: 'Contre les souris à Savigny-le-Temple, un dispositif pour chaque type de passage',
      intro: 'La gaine, le vide derrière un meuble et le garage n’offrent ni la même place ni la même température. Le matériel se choisit donc à l’endroit où sort la souris, et selon les personnes qui vivent là.',
      items: [
        { t: 'Au débouché d’un tuyau : deux pièges mécaniques', x: 'Placés de chaque côté de la sortie, perpendiculaires à la paroi, ils couvrent les deux directions que l’animal peut prendre.' },
        { t: 'Sous un socle de cuisine : la plaque engluée', x: 'Mince, elle se glisse là où un piège ne passe pas. Elle doit rester au sec, loin d’une fuite et des pattes du chat.' },
        { t: 'Dans un local technique fermé : le piège connecté', x: 'Il prévient lors d’une capture, pratique dans un réduit que l’on n’ouvre qu’en cas de panne.' },
        { t: 'Dans un parking ou un sous-sol collectif : le poste verrouillé', x: 'L’appât professionnel, posé par un technicien certifié, n’est accessible qu’aux rongeurs. Il agit en plusieurs jours.' },
        { t: 'Dans un foyer qui refuse tout raticide : l’Ekomille', x: 'Ce [piège à captures multiples](/services/deratisation-ecologique) travaille sans produit toxique et trouve sa place dans un garage ou une dépendance.' },
      ],
    },
    pourquoi: {
      titre: 'Élimination des souris à Savigny-le-Temple : notre façon de travailler dans un logement récent',
      items: [
        { t: 'Nous lisons les réseaux', x: 'Eau, courant, air, fibre : chaque ligne est suivie de la façade jusqu’à la pièce.' },
        { t: 'Nous évitons de casser', x: 'Trappes, socles et rosaces se démontent. Une cloison ne s’ouvre que s’il n’existe pas d’autre solution, avec votre accord.' },
        { t: 'Nous pensons aux enfants', x: 'Le matériel est choisi et placé en fonction de l’âge des occupants et des animaux du foyer.' },
        { t: 'Nous sommes certifiés', x: 'Le dératiseur qui manipule un produit professionnel détient le Certibiocide.' },
        { t: 'Nous chiffrons avant', x: 'Le devis gratuit indique ce qui est traité et ce qui est refermé.' },
        { t: 'Nous restons discrets', x: 'Un véhicule sans marquage peut être demandé, utile dans une impasse où tout le monde se connaît.' },
      ],
    },
    attente: {
      titre: 'Souris vue à Savigny-le-Temple : préparer la maison avant le technicien',
      faire: [
        'Dégager l’accès au **compteur**, au tableau et au ballon d’eau chaude.',
        'Vider le **meuble sous évier** et laisser la porte entrouverte.',
        'Vérifier les **cartables** et les sacs de sport, miettes comprises.',
        'Fermer céréales, riz et croquettes dans des **boîtes rigides**.',
        'Lister les **travaux récents** : fibre, cuisine, climatisation, portail.',
      ],
      eviter: [
        'Pulvériser un **insecticide** dans la gaine : il ne vise pas les rongeurs.',
        'Tirer sur un **câble rongé** ou le réparer au ruban adhésif.',
        'Sceller le trou alors que la souris est **encore dedans**.',
        'Laisser une **tapette** au sol dans une chambre d’enfant.',
        'Passer l’**aspirateur** sur les crottes.',
      ],
      note: 'Avant de tout ranger, faites une photo de chaque tuyau visible au ras du sol. Ces images aident le technicien à apporter les bons matériaux de rebouchage dès sa venue.',
    },
    tarifsIntro: 'Un appartement de Savigny-le-Temple se traite dès 120 € TTC. Pour un pavillon, le devis gratuit tient compte du nombre de pièces, des locaux techniques et des passages de tuyaux à sceller. Des photos claires suffisent dans les cas simples.',
    garantie: {
      titre: 'Une garantie d’un an à Savigny-le-Temple, y compris quand les réseaux changent',
      paras: [
        'Un technicien remplace votre compteur, un plombier déplace une arrivée, un nouveau câble traverse le garage : la maison traitée au printemps n’est plus tout à fait la même à Noël. Si une souris réapparaît dans les zones traitées au cours de l’année, appelez-nous. Nous revenons contrôler les scellements et recherchons l’ouverture nouvelle.',
        'Un conseil simple : rangez l’attestation avec les factures de travaux. En comparant les dates, on comprend parfois en une minute d’où vient le problème. Et prévenez les artisans que les trous garnis de cuivre ou d’inox doivent être refaits de la même manière s’ils les ouvrent.',
      ],
    },
    pros: {
      titre: 'Commerces, zone d’activité et copropriétés de Savigny-le-Temple : surveiller les souris du quai à la gaine',
      intro: 'Un local professionnel cumule les branchements : chambre froide, extraction, alarme, réseau informatique. Nous intervenons à des horaires adaptés à votre activité, avec un devis établi après visite.',
      items: [
        { t: 'Magasins et restaurants', x: 'Le règlement (CE) 852/2004 demande des procédures de lutte contre les nuisibles. Nous contrôlons réserve, arrière des meubles froids et évacuations, puis remettons une attestation.' },
        { t: 'Entrepôts et ateliers', x: 'Portes de quai, chemins de câbles et zones de palettes sont inspectés ensemble. Les marchandises sont écartées des murs pour laisser voir les traces.' },
        { t: 'Syndics et bailleurs', x: 'Gaines palières, parkings, locaux à vélos et à déchets : un plan commun évite de traiter le même animal d’un palier à l’autre.' },
        { t: 'Bureaux et foyers', x: 'Faux plafonds, kitchenettes et locaux informatiques. Les pièges restent invisibles des occupants et signalés au responsable du site.' },
      ],
    },
    prevention: {
      titre: 'Maison sans souris à Savigny-le-Temple : cinq vérifications de réseaux à inscrire au calendrier',
      items: [
        { t: 'Après chaque artisan', x: 'Regardez le trou avant qu’un cache ne le recouvre. S’il reste un jour, demandez qu’il soit rempli au mortier.' },
        { t: 'Une fois par an, sous les éviers', x: 'Faites glisser les rosaces, passez la main, cherchez un courant d’air. C’est rapide et cela évite bien des surprises.' },
        { t: 'Avant l’automne, côté garage', x: 'Contrôlez le bas de porte, les angles et la grille d’aération. Remplacez un joint mâchonné sans attendre.' },
        { t: 'Au retour des courses en gros', x: 'Ouvrez les cartons dehors, transvasez les denrées et sortez les emballages. Une souris peut voyager dans une palette.' },
        { t: 'Le dimanche soir, avec les enfants', x: 'Videz les cartables, ramassez les miettes sous la table basse, montez la gamelle du chat pour la nuit.' },
      ],
    },
    urgence: {
      titre: 'Urgence souris à Savigny-le-Temple (77176) : câble rongé, chambre d’enfant, cuisine professionnelle',
      paras: [
        'Trois situations justifient de décrocher le téléphone sans attendre : une gaine électrique mordue, une souris dans la chambre d’un tout-petit, des traces dans un local où l’on prépare des repas. Coupez le disjoncteur concerné, fermez la porte, posez une serviette roulée au bas, puis décrivez-nous la scène.',
        'Pour une **urgence**, composez le **07 68 07 72 19** ou écrivez sur WhatsApp, y compris le soir et le dimanche. Précisez le quartier, le type de logement et les travaux récents. L’exterminateur prépare ainsi son matériel, et nous convenons ensemble du moment du traitement.',
      ],
    },
    mairieNote: 'Vous avez vu des rongeurs près d’un regard, d’un étang ou d’un espace vert public de Savigny-le-Temple ? Signalez-le à la mairie, avec le lieu exact et une photo. À l’intérieur d’une propriété privée, la démarche revient au propriétaire, au bailleur ou au syndic.',
  },
}
export default fiche
