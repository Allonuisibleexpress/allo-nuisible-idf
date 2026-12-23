// Fourmis à Nanterre (92000) : refonte de la page fourmis par ville (23/12/2026), texte écrit pour la ville.
// Faits sur la ville : geo.api.gouv.fr (92050) ; Insee, dossier complet RP 2023 (logements, périodes, statuts, hôtels) ;
// Wikipédia (plaine de Nanterre, dix quartiers et les Groues, espaces verts, jardins partagés, halage, étymologie, gares).
// Angle : une ville de locataires, qui construit encore, entre grands parcs, tours et pavillons ; qui prévenir et quand.
// Voisines avec page fourmis : Rueil-Malmaison, Suresnes, Puteaux, Courbevoie, La Garenne-Colombes, Colombes. Pas de page département.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_LASIUS, PH_PHARAON, PH_CAMPONOTUS, PH_TETRAMORIUM, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS, KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852 } from '@/lib/refonte-fourmis-commun'

const GEO = geo('92050', 'Nanterre')
const INSEE = { label: 'Insee, dossier complet, Nanterre (92050) : logements et ménages, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-92050' }
const WIKI_NA = wiki('Nanterre', 'plaine de Nanterre, quartiers et projet des Groues, espaces verts et jardins partagés, chemin de halage, étymologie, transports')

const fiche: RefontePun = {
  maj: '2026-12-23',
  accroche: 'Tours chauffées, pavillons du mont Valérien, jardins partagés, immeubles à peine livrés : Nanterre offre aux fourmis quatre villes en une. Avant de parler produit, nous répondons à deux questions : quelle espèce avez-vous, et le nid dépend-il de votre logement, de votre jardin ou du bâtiment entier ? Le traitement et la personne à prévenir en découlent.',
  societe: {
    titre: 'Société de désinsectisation à Nanterre (92000) : fourmis de tour, de pavillon et de logement neuf',
    paras: [
      'La préfecture des Hauts-de-Seine rassemble **97 783 habitants** sur **12,22 km²**, soit **7 999 habitants au km²** (geo.api.gouv.fr). Elle s’étire dans une plaine, de la Seine jusqu’au mont Valérien et à la colline de La Défense. Elle réunit des berges, de vastes parcs, des tours et des rues de maisons. Une fourmi y trouve donc aussi bien un talus d’herbe qu’une gaine technique tiède.',
      'L’Insee compte **38 263 appartements** et **5 321 maisons** en 2023. Le métier d’une **société de désinsectisation** change selon le côté de cette ligne. En pavillon, on sort sur la terrasse et l’on cherche la colonie dans le sol. En tour, on compare les étages et l’on parle au gardien. Dans un immeuble livré récemment, on regarde les joints, les seuils et les plantations que l’on vient d’installer.',
      'Nos techniciens, titulaires du **Certibiocide**, viennent de **Saint-Maurice** tous les jours de la semaine, y compris le soir et le week-end. Une autre bête vous inquiète ? Voyez nos pages [punaises de lit à Nanterre](/punaises-de-lit/nanterre), [nids de guêpes à Nanterre](/destruction-nid-guepes/nanterre) ou [rats et souris à Nanterre](/deratisation/nanterre).',
    ],
  },
  chiffres: [
    { valeur: '69,4 %', texte: 'des ménages nanterriens sont locataires, et 44,9 % occupent un logement HLM loué vide (Insee, 2023). Savoir à qui signaler des fourmis, et comment, fait donc partie du traitement.', source: INSEE },
    { valeur: '7 351', texte: 'résidences principales ont été achevées entre 2006 et 2020, soit 18,2 % du parc de l’époque. Un bâtiment jeune peut avoir des fourmis : ses joints et ses jardinières leur suffisent.', source: INSEE },
    { valeur: '5 000 à 15 000', texte: 'fourmis dans une colonie de Lasius niger, selon la saison. Les vingt que vous voyez sur le carrelage ne sont que les ouvrières parties chercher à manger.', source: WIKI_LASIUS },
    { valeur: '19 mm', texte: 'environ pour une reine de fourmi charpentière : la plus grande des quatre espèces décrites ici. En croiser une dans une maison invite à inspecter les bois humides.', source: WIKI_CAMPONOTUS },
  ],
  quartiers: {
    titre: 'Fourmis à Nanterre, du chemin de halage aux Groues : cinq secteurs passés en revue',
    intro: 'Dix quartiers composent la ville, et un onzième, les Groues, sort de terre. Le bâti change vite d’une rue à l’autre, et avec lui la manière dont une colonie s’installe. Voici cinq secteurs, vus avec les yeux de quelqu’un qui cherche une fourmilière.',
    zones: [
      {
        nom: 'Le quartier du Parc : des tours au bord d’une grande pelouse',
        texte: 'Le parc André-Malraux est le plus grand de Nanterre ; les tours Aillaud s’élèvent à sa lisière. On est tenté d’accuser l’herbe dès qu’une fourmi paraît au salon. Or, au-dessus des premiers niveaux, une piste a plus de chances de naître dans le bâtiment. Nous demandons la taille de l’insecte, sa couleur et le mois : une ouvrière claire en décembre désigne une colonie logée au chaud, une noire de 4 mm en avril oriente vers l’extérieur ou un bac à plantes.',
        photo: photoVille('nanterre', 'tours-aillaud-parc-malraux.jpg', 'Les tours Aillaud vues depuis le parc André-Malraux à Nanterre', 'Les **tours Aillaud** derrière la pelouse du parc : la taille de la fourmi et la saison disent si elle vient de l’herbe ou de l’immeuble.', 'Guilhem Vellut', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Tours_Aillaud_@_Parc_Andr%C3%A9_Malraux_@_La_D%C3%A9fense_@_Paris_(34799539710).jpg'),
      },
      {
        nom: 'Les Groues : un quartier qui se construit',
        texte: 'Les premiers logements y ont été livrés en mai 2025 et le chantier doit s’achever en 2032, d’après Wikipédia. Terre retournée, dalles posées, massifs plantés : le sol change plusieurs fois avant de se stabiliser. Si vous venez d’emménager dans un programme neuf et qu’une file apparaît au premier printemps, notez-la dans vos échanges avec le promoteur ou le bailleur. Photographiez le seuil, la porte-fenêtre et le joint de terrasse par où elle passe.',
        photo: photoVille('nanterre', 'chantier-les-groues.jpg', 'Des grues et des immeubles en construction dans le quartier des Groues à Nanterre', 'Le chantier des **Groues** : après la livraison, un seuil ou un joint de terrasse mal fermé peut laisser entrer une première file de fourmis.', 'CrayzC00kie', 'CC0', 'https://commons.wikimedia.org/wiki/File:Construction_Les_Groues.jpg'),
      },
      {
        nom: 'Le jardin de Valérien : là où l’on protège les insectes',
        texte: 'Herbes hautes, sentier clair, trois hôtels à insectes sur poteaux : ce jardin montre une ville qui fait de la place au petit monde des prairies. Les fourmis en font partie, elles recyclent les débris et chassent d’autres insectes, selon l’université du Kentucky. Nous partageons cette idée : dans un pavillon des pentes du mont Valérien, une fourmilière au fond du terrain se laisse tranquille. Le traitement se limite à celle qui envoie ses ouvrières dans la maison.',
        photo: photoVille('nanterre', 'jardin-de-valerien.jpg', 'Sentier dans une prairie aux herbes hautes avec trois hôtels à insectes sur poteaux, au jardin de Valérien à Nanterre', 'Au **jardin de Valérien**, trois hôtels à insectes : dehors, les fourmis ont leur utilité, et nous ne traitons que celles qui entrent.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Jardin_Val%C3%A9rien_-_Nanterre_(FR92)_-_2023-09-09_-_1.jpg'),
      },
      {
        nom: 'Le Vieux-Pont : murets de brique et boutiques d’angle',
        texte: 'Rue du Vieux-Pont, une maison blanche derrière un muret de brique fait face à une boutique, et un immeuble récent ferme la perspective. Trois époques sur quelques mètres, donc trois types d’entrée possibles. Le muret peut cacher un nid dans un joint vidé de son mortier. La boutique offre un seuil au niveau du trottoir. L’immeuble a ses bacs et ses balcons. Nous commençons toujours par la file elle-même : c’est elle qui dit laquelle des trois hypothèses est la bonne.',
        photo: photoVille('nanterre', 'rue-du-vieux-pont.jpg', 'Des maisons de ville et des murets le long de la rue du Vieux-Pont à Nanterre', '**Rue du Vieux-Pont** : muret de brique, seuil de boutique et balcons neufs, trois points de départ que seule la piste permet de départager.', 'Chabe01', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Rue_Vieux_Pont_-_Nanterre_(FR92)_-_2023-09-14_-_1.jpg'),
      },
      {
        nom: 'Le Chemin de l’Île : l’eau, le bois et les dalles',
        texte: 'Des bassins alimentés par la Seine, une traversée de dalles, de grands panneaux de lattes grisées par le temps : le parc du Chemin de l’Île réunit les matières qui intéressent notre métier. Chez vous, posez-vous les mêmes questions. Le brise-vue de la terrasse touche-t-il la terre ? Le caillebotis sèche-t-il après la pluie ? Un bois mouillé en permanence peut accueillir la charpentière, alors qu’une dalle posée sur du sable convient mieux à la fourmi des gazons.',
        photo: photoVille('nanterre', 'parc-chemin-de-l-ile.jpg', 'Bassins et passerelle de dalles au parc du Chemin de l’Île à Nanterre', 'Bassins, dalles et panneaux de bois au **parc du Chemin de l’Île** : sur une terrasse, c’est le bois qui ne sèche pas que nous vérifions d’abord.', 'Ariel Kogan', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Parc_du_Chemin-de-l%27Ile._CC_by_Ariel_Kogan.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Les fourmis que l’on peut rencontrer à Nanterre : quatre espèces et ce qu’elles révèlent',
    intro: 'Chaque espèce raconte quelque chose du lieu où elle vit : un sol ensoleillé, un mur chauffé, un bois malade, un dallage. C’est pourquoi nous vous demandons une photo avant toute chose. Voici comment lire l’indice.',
    items: [
      {
        nom: 'La fourmi noire des jardins (Lasius niger)',
        texte: 'Ce qu’elle révèle : une **ouverture vers l’extérieur**. Brune à noire, de **3 à 5 mm**, elle apprécie les terrasses exposées, les murets et les pieds de rosiers. Dans un pavillon, sa file part d’une dalle et finit devant le placard du petit déjeuner. Une reine peut pondre pendant des années, la longévité observée tournant autour de vingt ans. Tuer cent ouvrières au sol ne change donc rien à la suite.',
        photo: { ...PH_LASIUS, legende: 'La **fourmi noire des jardins** : dans une maison nanterrienne, sa file indique un seuil ou un joint de terrasse à fermer.' },
      },
      {
        nom: 'La fourmi pharaon (Monomorium pharaonis)',
        texte: 'Ce qu’elle révèle : un **bâtiment chauffé** où elle circule à l’abri. Sa taille, **1,5 à 2,5 mm**, et sa teinte jaune pâle la rendent presque invisible sur un carrelage clair. Immeubles, hôpitaux et résidences sont ses milieux connus. Si deux paliers la signalent en même temps, le gardien ou le bailleur doit le savoir avant que chacun achète sa bombe, car un traitement dispersé la laisse prospérer ailleurs.',
        photo: { ...PH_PHARAON, legende: 'La **fourmi pharaon** : signalée sur deux paliers, elle appelle une réponse à l’échelle de l’immeuble.' },
      },
      {
        nom: 'La fourmi charpentière (Camponotus ligniperda)',
        texte: 'Ce qu’elle révèle : un **bois humide ou dégradé**. L’ouvrière atteint **7 à 15 mm**. Elle taille ses galeries dans une poutre d’abri, un poteau de clôture, un seuil, et rejette une sciure que l’on découvre au pied. Les ailés sortent de mai à juin pour l’essentiel, quelquefois en août. On la traite dans le bois, mais la cause reste une gouttière, un pied de poteau en terre ou un vernis disparu.',
        photo: { ...PH_CAMPONOTUS, legende: 'La **fourmi charpentière** : dans un pavillon, sa présence signale un bois à assécher ou à changer.' },
      },
      {
        nom: 'La fourmi des gazons (Tetramorium)',
        texte: 'Ce qu’elle révèle : un **dallage sur sable** ou une herbe tondue court. Cette petite brune vit sous les pavés d’une allée, au bord d’un parking ou d’un pas japonais. Quand elle entre, c’est par une fissure ou le bas d’une baie. Un joint refait et quelques points d’appât près du seuil suffisent en général, sans toucher au reste du terrain.',
        photo: { ...PH_TETRAMORIUM, legende: 'Tetramorium, la **fourmi des gazons** : le long d’une allée pavée, on surveille surtout la baie la plus proche.' },
      },
    ],
  },
  local: {
    titre: 'Fourmis à Nanterre : un « bois sacré », des jardins partagés et des logements tout neufs',
    paras: [
      'Le nom de la ville viendrait du gaulois **Nemetoduron**, formé sur nemeton, le bois sacré. Le végétal garde sa place dans la ville d’aujourd’hui : parc des Anciennes-Mairies au cœur du vieux bourg, parc des Chenevreux au sud, cimetière-parc, promenade du mont Valérien. Autour de ces espaces, les fourmis sont chez elles. Un logement qui les borde ne sera pas forcément visité ; il le sera s’il laisse un passage ouvert et du sucre au bout.',
      'Nanterre a aussi ses **jardins partagés**, dont celui de Gorki, cité par Wikipédia. Bacs, compost, planches de coffrage, outils rangés au sec : tout cela attire une vie du sol dont le potager profite. Notre conseil aux jardiniers est simple. Ne ramenez pas à l’appartement une cagette ou un pot sans l’avoir secoué dehors. Une colonie entière tient dans une motte, et c’est ainsi qu’elle découvre un balcon.',
      'Le parc de logements est passé de **24 912 en 1968 à 44 035 en 2023**, selon l’Insee, et il continue de grandir. Plus de six résidences principales sur dix datent des années 1946 à 1990, avec leurs gaines verticales et leurs planchers percés pour les réseaux. Dans ces bâtiments, une fourmi qui aime la chaleur se déplace à l’abri des regards. Le calfeutrage des passages de tuyaux et de câbles, conseillé par l’université du Kentucky, y a tout son intérêt.',
      'Reste la saison. Le climat local est qualifié d’océanique altéré par Météo-France, avec peu de pluie au printemps et un hiver froid. Dans un jardin, les colonies ralentissent puis reprennent aux premiers beaux jours, d’où ces files qui surgissent au printemps. En appartement chauffé, la fourmi pharaon ignore ce calendrier. Une piste de décembre n’est donc jamais une fourmi « en retard » : c’est un indice, à montrer sans attendre.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les fourmis à Nanterre (92000) : le déroulé, du message au dernier contrôle',
    etapes: [
      { t: 'Le tri à distance', x: 'Envoyez une photo de la fourmi et une autre du trajet, en indiquant s’il s’agit d’une tour, d’un pavillon ou d’un immeuble neuf. Nous donnons un avis sur l’espèce et un devis gratuit. Pour un appartement, comptez **à partir de 120 € TTC** ; pour une maison, un jardin ou un local, le prix est fixé sur devis ([voir les tarifs](/tarifs/fourmis)).' },
      { t: 'Le repérage du nid', x: 'Dans une maison, nous partons de la cuisine et finissons dehors, le long des dalles et des bois. Dans un collectif, nous suivons plinthes, tuyaux et trappes, puis nous demandons ce que voient les étages voisins. Une colonie dont on connaît l’adresse se traite mieux et avec moins de produit.' },
      { t: 'Le dépôt du gel', x: 'Le **gel appât professionnel** est choisi d’après l’espèce et déposé là où les ouvrières circulent. Elles le ramènent au nid et la reine finit par en recevoir : voilà le mécanisme de l’élimination de la colonie. Un nid visible, sous une dalle ou dans une planche, est traité directement en complément.' },
      { t: 'La vérification', x: 'La baisse est en général visible sous **48 h**. Un contrôle est réalisé, suivi d’un second passage si besoin. Les accès trouvés sont colmatés, et nous vous remettons sur demande une attestation pour le bailleur, le syndic ou l’hygiène. Les zones traitées sont garanties **un an**.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de fourmis à Nanterre (92000) : cinq cas types, du studio étudiant au pavillon',
    cas: [
      { t: 'Cas type : la chambre d’étudiant et le paquet de biscuits', x: 'Près de l’université, on imagine une petite chambre, un bureau, des provisions sous le lit. La file suit la plinthe jusqu’au paquet ouvert. On enferme la nourriture, on laisse la piste en place et l’on prévient le gestionnaire. Le traitement tient en quelques points d’appât, mais la cuisine commune doit être vérifiée aussi.' },
      { t: 'Cas type : la fourmi claire signalée sur deux paliers', x: 'Au neuvième et au onzième, même insecte minuscule autour du ballon d’eau chaude. Le locataire seul ne peut pas régler la situation. Nous proposons au bailleur une visite de la colonne, un appât posé dans tous les logements concernés, puis un contrôle avant de conclure que la colonie est éteinte.' },
      { t: 'Cas type : la terrasse d’un pavillon en pente', x: 'Une maison sur un terrain incliné, une terrasse sur remblai, des tas de terre fine au bord des dalles. Les ouvrières entrent sous la baie vitrée. Nous traitons au plus près du nid et sur le seuil. Reprendre le joint au bas de la baie évite que la colonie suivante emprunte la même porte.' },
      { t: 'Cas type : le potager en bacs contre le mur de la cuisine', x: 'Trois bacs de bois plaqués à la façade, une terre toujours humide, puis une file jusqu’au garde-manger. La solution passe par un appât à l’intérieur et par un déplacement des bacs. L’université de Californie recommande justement de tenir végétation et paillage à l’écart des murs.' },
      { t: 'Cas type : l’abri de jardin qui sème de la sciure', x: 'De grandes fourmis longent une planche basse, posée à même le sol. Notre exterminateur repère les galeries, traite le bois et vous montre la partie creusée. Un abri relevé sur des plots, avec une planche saine, ne présente plus le même attrait.' },
    ],
  },
  quiPaie: {
    titre: 'Fourmis dans un logement loué à Nanterre : comment signaler et à qui s’adresser ?',
    paras: [
      'Avec **28 416 ménages locataires**, dont 18 398 en HLM (Insee, 2023), savoir à qui parler évite de perdre du temps. La loi du 6 juillet 1989 (article 6) impose au bailleur de fournir un logement **décent**. Pour service-public.fr, un tel logement est exempt de nuisibles et de parasites. Cette règle vaut pour un propriétaire privé comme pour un organisme social.',
      'En pratique, écrivez avant d’acheter quoi que ce soit. Indiquez la date, la pièce, l’étage, et joignez une photo. Si plusieurs voisins voient la même espèce, dites-le : cela oriente vers les parties communes, dont la **désinsectisation** compte parmi les charges récupérables. Le bailleur ou le syndic peut alors organiser un traitement cohérent, au lieu d’une suite de passages isolés.',
      'Une fourmilière apparue sur votre balcon, dans vos pots, ne se discute pas de la même façon qu’une colonie logée dans une gaine. Si la réponse tarde ou si le désaccord persiste, l’**ADIL** vous informe sur vos droits et un conciliateur de justice peut aider à trouver un accord. Notre article [qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie) reprend les cas un par un.',
    ],
  },
  faq: [
    { q: 'Quel est le prix d’un traitement anti-fourmis à Nanterre ?', a: 'À partir de **120 € TTC** pour un appartement. Pavillon, jardin, commerce, bureaux ou immeuble entier : le prix est donné sur devis, gratuitement, après examen de vos photos. Vous le connaissez avant de vous engager. Le détail figure sur la page [prix d’un traitement contre les fourmis](/tarifs/fourmis).' },
    { q: 'Je loue en HLM à Nanterre : puis-je vous appeler directement ?', a: 'Vous le pouvez, mais prévenez d’abord votre bailleur par écrit : il a peut-être déjà un traitement prévu pour l’immeuble. S’il vous répond de voir un professionnel vous-même, demandez-lui de le confirmer noir sur blanc. Notre diagnostic peut aussi servir à appuyer votre signalement.' },
    { q: 'Mon appartement des Groues est neuf : comment peut-il avoir des fourmis ?', a: 'Une construction récente repose sur une terre remuée, bordée de massifs tout juste plantés. Il suffit d’un joint de terrasse incomplet ou d’un seuil sans bavette pour qu’une éclaireuse entre. Signalez-le avec des photos dès la première file, et faites identifier l’espèce avant de poser du silicone partout.' },
    { q: 'Le parc André-Malraux est sous mes fenêtres : dois-je m’attendre à des fourmis chaque année ?', a: 'Pas nécessairement. Un parc abrite des colonies, mais une ouvrière n’a aucune raison de monter chez vous sans piste et sans nourriture. Les logements proches du sol sont les plus exposés. Un seuil étanche, une cuisine rangée et des bacs de balcon surveillés font la différence au printemps.' },
    { q: 'Je cultive une parcelle dans un jardin partagé : faut-il y tuer les fourmis ?', a: 'Non. Elles aèrent la terre et débarrassent le sol de débris, comme le rappelle l’université du Kentucky. Aucun traitement n’est utile au milieu des légumes. Si un nid gêne une serre ou un abri, parlez-en à l’association qui gère le lieu. À la maison, secouez pots et cagettes avant de les rentrer.' },
    { q: 'En résidence étudiante près de l’université, à qui parler des fourmis ?', a: 'Au gestionnaire de la résidence, par message écrit avec photo et numéro de chambre. Lui seul peut ouvrir les locaux techniques et la cuisine commune. En attendant, gardez vos provisions dans une boîte rigide et descendez les déchets chaque soir. N’utilisez pas de bombe dans une petite chambre mal ventilée.' },
    { q: 'Les pentes du mont Valérien rendent-elles les terrasses plus vulnérables ?', a: 'Une terrasse sur un terrain incliné repose généralement sur un remblai, que les fourmis creusent facilement. Regardez le bord bas des dalles : de la terre fine qui réapparaît après un coup de balai peut indiquer un nid. Si rien n’entre dans la maison, il n’y a rien à traiter.' },
    { q: 'Un compost au pied du pavillon attire-t-il les fourmis ?', a: 'Il peut en abriter, surtout s’il est sec et ensoleillé. Ce n’est pas un problème tant que le bac reste loin de la maison. Éloignez-le du mur de la cuisine, humidifiez-le de temps en temps et évitez d’y jeter des restes sucrés à découvert. Un compost n’a pas à recevoir d’insecticide.' },
    { q: 'Faut-il s’inquiéter de fourmis près d’un tableau électrique ou d’une prise ?', a: 'Oui, il faut le signaler sans y toucher. Les passages de câbles comptent parmi les entrées à calfeutrer, et une ouverture y mène parfois. Ne vaporisez aucun liquide près de l’électricité. Photographiez à distance ; nous posons l’appât sur la piste, en dehors de l’appareillage.' },
    { q: 'Que dois-je préparer avant la venue du technicien ?', a: 'Presque rien, et c’est voulu. Laissez la file visible, libérez le dessous de l’évier et rangez les aliments. Ouvrez l’accès au garage, à l’abri ou à la gaine si vous en avez la clé. Une cuisine récurée à la javel le matin même efface la meilleure piste dont nous disposons.' },
    { q: 'Comment faire la différence entre une fourmi charpentière et un termite ?', a: 'Regardez la silhouette. La fourmi a une taille très marquée et des antennes coudées ; le termite a le corps droit, sans étranglement. La charpentière rejette de la sciure hors du bois. En cas de doute, ne cassez rien : une photo sur l’[outil d’identification](/identifier-nuisible) ou par WhatsApp nous permettra de répondre.' },
    { q: 'Pourquoi les fourmis ignorent-elles les boîtes achetées en magasin ?', a: 'Parce que l’appât ne correspond pas toujours à l’espèce ni à ses besoins du moment, ou parce que la boîte est posée loin de la file. Une miette plus appétissante à côté suffit aussi à les détourner. Le travail du professionnel tient dans ces deux choix : le bon produit et le bon endroit.' },
    { q: 'Combien de temps dure le traitement d’une colonie ?', a: 'L’université de Californie parle d’un net recul en 5 à 10 jours avec un appât, et de plusieurs semaines pour toute la colonie. Une première baisse se voit en général sous 48 h. Tant que des ouvrières consomment le gel, elles alimentent le nid : laissez-les faire.' },
    { q: 'Le traitement gêne-t-il un animal ou un jeune enfant ?', a: 'Les points de gel sont minuscules et placés dans des endroits qu’ils ne peuvent pas atteindre : fond de plinthe, arrière d’appareil, interstice. Signalez-nous la présence d’un animal qui lèche ou d’un enfant qui rampe. Le technicien adapte les emplacements et vous explique ce qu’il ne faut pas déplacer.' },
    { q: 'Des ailés sortent du mur un soir de juin à Nanterre : est-ce une urgence ?', a: 'Oui, dans le sens où cela révèle un nid à l’intérieur du bâti. Isolez la pièce, aspirez les insectes, gardez-en deux dans un pot et appelez le **07 68 07 72 19**, soirs et week-ends compris. Notre article [fourmis volantes](/blog/fourmis-volantes-maison) explique pourquoi elles sortent toutes ensemble.' },
    { q: 'Travaillez-vous dans les bureaux proches de La Défense ?', a: 'Oui. Nous intervenons avant l’ouverture ou en soirée, dans les cuisines d’étage, salles de réunion et locaux techniques. Un véhicule discret est possible sur demande. L’accès, les badges et les heures sont fixés avec vos services généraux, et le devis tient compte de la surface.' },
    { q: 'Un commerce alimentaire du centre peut-il rester ouvert pendant le traitement ?', a: 'Oui, puisque le gel ne se vaporise pas. Il est placé hors des zones de préparation, à l’écart des denrées. Nous passons en dehors du service, puis vous conservez l’attestation avec vos documents d’hygiène. Le règlement (CE) 852/2004 demande aux professionnels de l’alimentation de maîtriser les nuisibles.' },
    { q: 'La garantie d’un an s’applique-t-elle aussi à une terrasse ?', a: 'Elle s’applique aux zones traitées. Si la terrasse a été traitée et que la même espèce y revient dans l’année, nous reprenons le dossier. Une nouvelle colonie à l’autre bout du terrain n’entre pas dans ce cadre. Demandez au technicien de vous montrer les limites de la zone avant son départ.' },
    { q: 'Quelles villes voisines de Nanterre couvrez-vous pour les fourmis ?', a: 'Les communes limitrophes ont leur page : [Rueil-Malmaison](/fourmis/rueil-malmaison), [Suresnes](/fourmis/suresnes), [Puteaux](/fourmis/puteaux), [Courbevoie](/fourmis/courbevoie), [La Garenne-Colombes](/fourmis/la-garenne-colombes) et [Colombes](/fourmis/colombes). La démarche ne change pas ; elle est présentée sur notre page [traitement des fourmis](/services/fourmis).' },
    { q: 'Où en apprendre plus sur la vie d’une fourmilière ?', a: 'Notre article [fourmis, mode de vie et reproduction](/blog/fourmis-tout-savoir-mode-de-vie-reproduction) décrit le rôle de la reine, des ouvrières et des ailés. Comprendre ce partage des tâches aide à saisir pourquoi un appât réussit là où un balai et une bombe échouent.' },
  ],
  faqComplete: true,
  sources: [
    GEO, INSEE, WIKI_NA, WIKI_LASIUS, WIKI_PHARAON, WIKI_CAMPONOTUS, WIKI_TETRAMORIUM, UC_IPM_FOURMIS,
    KENTUCKY_619, KENTUCKY_603, KENTUCKY_643, KENTUCKY_458, LOI_89, SP_DECENT, CHARGES_F947, HYGIENE_852,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des fourmis à Nanterre (92000) : ce qu’il faut savoir en 7 lignes',
      points: [
        '**Prix** : appartement à partir de 120 € TTC, pavillon et locaux sur devis gratuit.',
        '**Locataire** : signalez par écrit, photo à l’appui, avant d’engager une dépense.',
        '**Immeuble** : une même fourmi sur deux paliers se traite à l’échelle du bâtiment.',
        '**Pavillon** : on cherche le nid sous la terrasse et dans les bois en contact avec la terre.',
        '**Produit** : un gel appât professionnel, emporté jusqu’à la reine par les ouvrières.',
        '**Résultat** : une baisse en général visible sous 48 h, un second passage si besoin.',
        '**Garantie** : un an sur les zones traitées.',
      ],
    },
    barometre: 'Les données sur le logement proviennent de l’Insee, celles sur les insectes d’universités et d’encyclopédies ; les références sont en fin de page. Vous voulez voir à quoi ressemblent les autres espèces ? La galerie se trouve sur [les fourmis d’Île-de-France](/fourmis).',
    interventionNote: 'Un logement très encombré rend toute recherche de piste difficile. Dans ce cas, notre page [nettoyage de logement à Nanterre](/nettoyage-diogene/nanterre) explique comment procéder dans le bon ordre. Pour le protocole complet, voyez [traitement des fourmis](/services/fourmis).',
    methodes: {
      titre: 'Traitement anti-fourmis à Nanterre : quelle méthode pour quel bâtiment ?',
      intro: 'Une tour, une maison en pente et un programme neuf ne se traitent pas avec la même tournée. Voici les outils dont nous disposons et le moment où chacun a du sens.',
      items: [
        { t: 'En tour : l’appât coordonné', x: 'Le gel est posé dans les logements touchés d’une même colonne, à la même période. On évite ainsi que la colonie se nourrisse à l’étage oublié pendant que les autres sont traités.' },
        { t: 'En pavillon : la recherche au sol', x: 'Dalles, murets, pieds de poteaux, massifs contre la façade : une fois la fourmilière localisée, elle reçoit un traitement ciblé, limité à sa zone, en plus de l’appât du seuil.' },
        { t: 'Dans le neuf : les joints d’abord', x: 'Nous relevons les défauts d’étanchéité au bas des baies et autour des réseaux. La file est éteinte avec l’appât, puis l’ouverture est colmatée ou signalée si elle relève de l’entreprise.' },
        { t: 'Dans le bois : la galerie', x: 'Contre la charpentière, poser du gel au hasard fait perdre du temps. Le technicien suit la sciure, trouve l’orifice et traite l’intérieur de la pièce atteinte.' },
        { t: 'Partout : pas de brouillard', x: 'Pulvériser ou enfumer donne une impression d’efficacité, puis la file reprend. Les ouvrières cachées et la reine n’ont pas été touchées, et il faut attendre avant que l’appât soit de nouveau accepté.' },
      ],
    },
    pourquoi: {
      titre: 'Fourmis à Nanterre : six engagements concrets de notre équipe',
      items: [
        { t: 'Parler clair', x: 'Vous savez quelle espèce vous avez, où elle entre et ce que nous allons faire.' },
        { t: 'Chiffrer avant', x: 'Le devis est gratuit, établi sur photo, et vous restez libre de le refuser.' },
        { t: 'Traiter juste', x: 'Une fourmilière utile au fond du jardin n’a pas à figurer sur une facture.' },
        { t: 'Écrire', x: 'Une attestation peut être fournie pour appuyer votre échange avec un bailleur.' },
        { t: 'Venir quand vous êtes là', x: 'Les rendez-vous du soir et du week-end évitent de poser une journée.' },
        { t: 'Rester joignables', x: 'Une question sur l’appât après notre départ ? Une photo sur WhatsApp suffit.' },
      ],
    },
    attente: {
      titre: 'File de fourmis chez vous à Nanterre : les bons réflexes avant le rendez-vous',
      faire: [
        'Dater vos **photos** et les envoyer au bailleur comme à nous.',
        'Écarter les **bacs et le bois** appuyés contre la façade.',
        'Fermer hermétiquement **croquettes et provisions**.',
        'Noter l’**heure** à laquelle la file est la plus dense.',
        'Garder une **ouvrière** dans un petit pot fermé.',
      ],
      eviter: [
        'Laver la **piste** au vinaigre avant notre arrivée.',
        'Retourner toutes les **dalles** de la terrasse.',
        'Mélanger une **poudre** du commerce avec notre appât.',
        'Verser de l’**essence** ou un autre produit inflammable dans un nid.',
        'Attendre l’**été** en espérant que la file s’épuise.',
      ],
      note: 'La cuisine est touchée ? Les gestes utiles sont réunis dans [fourmis dans la cuisine, comment s’en débarrasser](/blog/fourmis-dans-la-cuisine-se-debarrasser).',
    },
    tarifsIntro: 'Le tarif dépend du bâtiment : nombre de pièces en appartement, longueur de terrasse et bois à contrôler en pavillon, nombre de logements visités en immeuble. Envoyez vos photos et le devis vous revient sans frais.',
    garantie: {
      titre: 'Garantie d’un an contre les fourmis à Nanterre : ce qu’elle comprend',
      paras: [
        'Pendant **un an**, les zones traitées sont couvertes : si la fourmi identifiée au départ y revient, contactez-nous et nous complétons le travail. Pour gagner du temps, envoyez une image de l’insecte et une vue de l’endroit, afin que nous puissions comparer avec la première intervention.',
        'Certaines causes échappent à notre appât : un poteau qui trempe dans la terre, un joint de baie jamais repris, une gaine d’immeuble restée ouverte. Nous vous les montrons sur place. Les corriger prolonge le résultat bien plus sûrement qu’une nouvelle couche d’insecticide.',
      ],
    },
    pros: {
      titre: 'Bailleurs, hôtels, bureaux et foyers de Nanterre : organiser un traitement contre les fourmis',
      intro: 'L’Insee recense 13 hôtels et 1 436 chambres dans la commune, auxquels s’ajoutent les bureaux du secteur de La Défense. Chaque lieu a ses horaires et ses accès.',
      items: [
        { t: 'Bailleurs et gardiens', x: 'Un tableau simple, étage par étage, révèle la colonne touchée. Nous intervenons ensuite dans les logements et les communs concernés, aux dates fixées avec vous.' },
        { t: 'Hôtels et résidences', x: 'Nous inspectons les chambres touchées, puis leurs voisines, les plantes, la terrasse et les gaines. L’appât se cache derrière la plinthe, et la chambre reste utilisable.' },
        { t: 'Bureaux', x: 'Un pot de sucre près de la cafetière nourrit une file entière. Nous traitons hors des heures de présence et laissons une consigne courte à l’équipe de ménage.' },
        { t: 'Foyers et Ehpad', x: 'Les bâtiments chauffés en continu conviennent à la fourmi pharaon. L’intervention se prépare avec la direction, chambre après chambre, en tenant compte des résidents et des repas.' },
      ],
    },
    prevention: {
      titre: 'Maison, balcon, logement neuf : prévenir le retour des fourmis à Nanterre',
      items: [
        { t: 'Au pied des murs', x: 'Laissez une bande dégagée, sans paillage ni bûches, pour repérer une file avant qu’elle entre.' },
        { t: 'Sur la terrasse', x: 'Rebouchez les joints vidés et surveillez le sable qui remonte entre deux dalles.' },
        { t: 'Autour des réseaux', x: 'Un tour de mastic autour de chaque tuyau et de chaque câble ferme les entrées les plus discrètes.' },
        { t: 'Au retour du jardin', x: 'Tapez les pots, inspectez les cagettes et laissez les outils sales dehors.' },
        { t: 'Côté bois', x: 'Relevez l’abri, isolez les poteaux de la terre et remplacez la planche qui s’effrite.' },
      ],
    },
    urgence: {
      titre: 'Urgence fourmis à Nanterre (92000) : une société de désinsectisation joignable tous les jours',
      paras: [
        'Certaines situations bousculent un agenda : un essaim dans la chambre, des fourmis dans la vitrine d’une boulangerie, une piste dans la salle à manger d’un foyer. Pour toute **urgence**, composez le **07 68 07 72 19**, sept jours sur sept, en soirée comme le week-end.',
        'Décrivez l’insecte, le lieu et ce qui a déjà été vaporisé. Notre exterminateur prépare l’appât en conséquence. D’ici là, éloignez les personnes fragiles de la pièce, mettez la nourriture sous couvercle et laissez la file tranquille : elle nous mènera au nid.',
      ],
    },
    mairieNote: 'Pour un logement, le bon interlocuteur est votre bailleur, votre syndic ou vous-même si vous êtes propriétaire. La mairie intervient sur les espaces publics ; elle peut aussi vous orienter si l’état d’un logement loué vous paraît indigne et que le bailleur ne répond pas.',
  },
}

export default fiche
