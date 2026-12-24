// Refonte des pages « Punaises de lit + département » (22/12/2026, demande de l'utilisateur : page Paris trop courte).
// Même type que les pages ville (RefontePun avec `blocs`), affiché par components/DepartementServicePage.tsx quand une
// entrée existe. Titre de page et H1 inchangés. Pour l'instant : Paris seulement, les 7 autres gardent leur contenu.
// Règles : chiffres sourcés (Insee, Ville de Paris, Anses, textes officiels), pas de tiret long, biocides jamais
// « naturel / sans danger / non toxique », aucune société ni personne nommée, situations types et non faux chantiers.
import { ANSES_AVIS, STOP_PUNAISES, EPA, KENTUCKY, LOI_89, type RefontePun } from '@/lib/refonte-punaises'
import { PUNAISES_DEP } from '@/lib/refonte-punaises-dep' // 23/12/2026 : les 7 autres départements, un fichier chacun
import type { DepSlug } from '@/lib/departements-services'

type Source = RefontePun['sources'][number]
const W = 'https://commons.wikimedia.org/wiki/File:'
const INSEE_75: Source = { label: 'Insee, dossier complet, département de Paris (75) : logements, ménages, emménagements (RP 2023) et hôtels au 1er janvier 2026', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=DEP-75' }
const INSEE_ARR: Source = { label: 'Insee, comparateur de territoires (arrondissements de Paris, RP 2023)', url: 'https://www.insee.fr/fr/statistiques/1405599' }
const PARIS_PUN: Source = { label: 'Ville de Paris, « Tout savoir sur les punaises de lit et que faire en cas d’infestation » (mise à jour du 20 janvier 2025)', url: 'https://www.paris.fr/pages/tout-savoir-sur-les-punaises-de-lit-et-que-faire-en-cas-d-infestation-24844' }
const a = (n: number) => `[Paris ${n}${n === 1 ? 'er' : 'e'}](/punaises-de-lit/paris-${n})`

export const REFONTE_PUNAISES_DEP: Partial<Record<DepSlug, RefontePun>> = {
  paris: {
    maj: '2026-12-23',
    accroche: 'Studios sous les toits, immeubles d’avant 1919, hôtels, meublés et colocations : à Paris, une punaise de lit change vite d’adresse. Nous traitons les 20 arrondissements en deux passages, au froid, à la vapeur sèche ou avec un insecticide professionnel, depuis notre base de Saint-Maurice, aux portes du 12e.',
    societe: {
      titre: 'Entreprise de traitement des punaises de lit à Paris (75) : les 20 arrondissements, depuis Saint-Maurice',
      paras: [
        'Paris réunit **1 124 522 résidences principales** selon l’Insee (2023), et la ville a ses particularités : **23,3 %** des logements n’ont qu’une seule pièce, **31,4 %** ont été construits avant 1919, et **61,9 %** des ménages sont locataires. Petites surfaces, parquets anciens et occupants qui changent : trois raisons pour lesquelles une infestation s’étend vite si l’on attend.',
        'Notre **société de désinsectisation** est installée à **Saint-Maurice (94)**, commune voisine du bois de Vincennes et du 12e arrondissement. Nos techniciens titulaires du **Certibiocide** se déplacent dans tout Paris **7 jours sur 7**, en général le jour même, sans majoration le soir, le week-end ni les jours fériés.',
        'Le **traitement des punaises de lit** repose sur trois outils, employés seuls ou ensemble : la **cryogénie** (neige carbonique à −78 °C), la **vapeur sèche** et l’**insecticide professionnel**. Les deux premiers n’utilisent aucun biocide. Le choix dépend de l’ancienneté de l’infestation, des matières à traiter et des personnes qui vivent sur place.',
        'Le prix est écrit avant toute intervention : **290 € TTC pour un studio ou un T1, deux passages compris**, et un devis gratuit pour les surfaces plus grandes. La garantie est d’**un an**. Pour les autres nuisibles de la capitale : [dératisation à Paris](/deratisation/paris), [cafards à Paris](/cafards/paris) et [souris à Paris](/souris/paris).',
      ],
    },
    chiffres: [
      { valeur: '261 901', texte: 'logements parisiens d’une seule pièce, soit 23,3 % des résidences principales (Insee, 2023) : lit, canapé et vêtements y partagent quelques mètres carrés.', source: INSEE_75 },
      { valeur: '171 296', texte: 'ménages installés dans leur logement depuis moins de deux ans (15,2 %) : cartons, matelas et meubles ont traversé la ville avec eux.', source: INSEE_75 },
      { valeur: '87 546', texte: 'chambres dans les 1 629 hôtels de Paris au 1er janvier 2026 : les valises du monde entier se posent près d’un lit chaque soir.', source: INSEE_75 },
      { valeur: '866 €', texte: 'dépensés en moyenne par an par un ménage infesté en France (Anses) : agir dès les premières traces coûte moins cher que multiplier les aérosols.', source: ANSES_AVIS },
    ],
    quartiers: {
      titre: 'Punaises de lit à Paris : le guide local, arrondissement par arrondissement',
      intro: 'Un hôtel du 8e, une chambre de service du 6e et une tour du 13e ne se traitent pas de la même façon. Voici ce qui change selon le quartier, avec un lien vers la page détaillée de chaque arrondissement.',
      zones: [
        {
          nom: 'Paris Centre : 1er, 2e, 3e et 4e arrondissements',
          texte: `Du Louvre au Marais, le logement sert aussi à recevoir : dans le 1er, près d’un logement sur quatre est un pied-à-terre ou un meublé, et un sur cinq dans le 4e (Insee). Les voyageurs se succèdent, les poutres et les parquets offrent des fentes profondes. Nous traitons ces intérieurs au froid et à la vapeur sèche, entre deux séjours quand il s’agit d’une location. Pages détaillées : ${a(1)}, ${a(2)}, ${a(3)} et ${a(4)}.`,
          photo: { src: '/villes/paris-4/place-des-vosges.jpg', alt: 'Le square de la place des Vosges à Paris et ses façades de brique', legende: 'La **place des Vosges** (4e) : boiseries et parquets anciens, où la punaise se glisse dans les fentes.', credit: 'Mbzt', licence: 'CC BY-SA 4.0', page: W + 'F0723_Paris_IV_place_Vosges_statue_Louis_XIII_rwk.jpg' },
        },
        {
          nom: 'Le Quartier latin et Saint-Germain : 5e et 6e',
          texte: `Facultés, chambres de service, petits hôtels : les occupants changent à chaque rentrée, et un matelas passe d’un étudiant à l’autre. Sous les combles, l’inspection suit le papier peint décollé, le pourtour de la fenêtre de toit et le dessous du plancher. Un studio pris tôt se traite en une matinée. Pages détaillées : ${a(5)} et ${a(6)}.`,
        },
        {
          nom: 'Les beaux quartiers de l’ouest : 7e, 8e, 16e et 17e',
          texte: `Le 7e a la plus forte part de pied-à-terre et de meublés de la capitale, **24,5 %** des logements selon l’Insee. Tapis anciens, têtes de lit capitonnées et boiseries demandent un geste précis : le froid et la vapeur sèche ne tachent pas et ne laissent aucun résidu. Dans le 16e, nous avons traité un logement entier par cryogénie, tête de lit comprise ([le récit](/blog/cryogenie-tete-de-lit-punaises-de-lit-paris-16)). Pages détaillées : ${a(7)}, ${a(8)}, ${a(16)} et ${a(17)}.`,
          photo: { src: '/villes/paris-16/jardins-du-trocadero.jpg', alt: 'Les fontaines du Trocadéro à Paris vues d’en haut', legende: 'Le **Trocadéro** (16e) : dans l’ouest parisien, tissus et boiseries se traitent sans mouiller ni tacher.', credit: 'Mario Sánchez Prada', licence: 'CC BY-SA 2.0', page: W + 'Fontaines_du_Trocad%C3%A9ro_6_October_2009.jpg' },
        },
        {
          nom: 'Les gares et les Grands Boulevards : 9e et 10e',
          texte: `Gare du Nord, gare de l’Est, Opéra : hôtels, auberges et meublés accueillent des bagages venus de partout. Une chambre signalée le matin se ferme, se traite et se contrôle, puis les chambres voisines sont inspectées. Dans le 9e, un logement sur sept est un meublé ou un pied-à-terre. Pages détaillées : ${a(9)} et ${a(10)}.`,
          photo: { src: '/villes/paris-10/gare-du-nord.jpg', alt: 'La façade de la gare du Nord à Paris', legende: 'La **gare du Nord** (10e) : la valise reste le moyen de transport favori de la punaise de lit.', credit: 'Velvet', licence: 'CC BY-SA 3.0', page: W + 'Paris_gare_nord_face_1.jpg' },
        },
        {
          nom: 'L’est parisien : 11e, 12e et 20e',
          texte: `Le 11e est l’arrondissement le plus dense de Paris, avec **37 648 habitants au km²** : colocations, studios et appartements sur cour s’y partagent les mêmes gaines. Le 12e touche notre base, et nous y avons traité une infestation très avancée ([le récit](/blog/punaises-de-lit-paris-12-grosse-infestation)). Dans le 20e, plus de sept ménages sur dix sont locataires : le constat écrit pour le bailleur est aussi important que le traitement. Pages détaillées : ${a(11)}, ${a(12)} et ${a(20)}.`,
          photo: { src: '/villes/paris-11/rue-oberkampf.jpg', alt: 'La rue Oberkampf à Paris, ses commerces et ses immeubles', legende: 'La **rue Oberkampf** (11e) : studios et colocations superposés, où les voisins sont contrôlés aussi.', credit: 'Philipp Hertzog', licence: 'CC BY-SA 3.0', page: W + 'Rue_Oberkampf.jpg' },
        },
        {
          nom: 'Le sud : 13e, 14e et 15e',
          texte: `Tours des Olympiades, Cité internationale universitaire, Front de Seine : ici, l’immeuble haut domine. Une punaise y passe d’un étage à l’autre par les gaines, et l’inspection inclut le logement du dessus, celui du dessous et le palier. Le 15e est l’arrondissement le plus peuplé, avec **229 713 habitants**. Pages détaillées : ${a(13)}, ${a(14)} et ${a(15)}.`,
        },
        {
          nom: 'Le nord : 18e et 19e',
          texte: `Meublés touristiques de Montmartre, immeubles de la Goutte-d’Or, ensembles sociaux des Orgues de Flandre et de la place des Fêtes : près de trois ménages sur quatre sont locataires dans le 19e. Nous travaillons avec les bailleurs et les gardiens pour traiter les logements touchés dans la même période, sinon l’insecte change simplement de porte. Pages détaillées : ${a(18)} et ${a(19)}.`,
          photo: { src: '/villes/paris-18/sacre-coeur.jpg', alt: 'Le Sacré-Cœur au sommet de la butte Montmartre à Paris', legende: 'La **butte Montmartre** (18e) : des meublés à traiter et à contrôler avant l’arrivée suivante.', credit: 'Terragio67', licence: 'CC BY-SA 4.0', page: W + 'Basilique_du_Sacr%C3%A9-C%C5%93ur_de_Montmartre_-_Paris_-_GT-01_-_2024.jpg' },
        },
      ],
    },
    local: {
      titre: 'Pourquoi Paris est exposée aux punaises de lit : logements, voyages et emménagements en chiffres',
      paras: [
        'La **Ville de Paris** l’écrit elle-même : les punaises de lit sont de plus en plus présentes dans la capitale, en partie à cause des **voyages internationaux**, du développement des **meublés touristiques** et de la **récupération de meubles et de vêtements d’occasion**. Elle ajoute un point que nous répétons à chaque client : ce n’est pas une question de malpropreté.',
        '**La taille des logements.** Avec 261 901 logements d’une pièce et 348 907 de deux pièces, plus de la moitié des résidences principales parisiennes sont de très petites surfaces. Le lit y touche le mur, le canapé sert de couchage et la penderie est à un mètre de l’oreiller. L’avantage : une infestation prise au début reste concentrée. L’inconvénient : après quelques semaines, toute la pièce est concernée.',
        '**L’âge des immeubles.** L’Insee compte **351 722 résidences principales achevées avant 1919**. Parquets à bâtons rompus, plinthes hautes, moulures, cheminées condamnées et lattis de plâtre créent des cachettes à chaque pas. La punaise est plate : une fente de l’épaisseur d’une carte bancaire lui suffit. C’est pourquoi nous suivons les joints un à un à la vapeur sèche, au lieu de nous limiter au matelas.',
        '**La mitoyenneté.** Dans un immeuble parisien, gaines, colonnes d’eau et passages de câbles relient les appartements. La Ville de Paris rappelle que ces insectes se déplacent d’un logement à l’autre le long des tuyauteries et dans les fissures. Quand un appartement est touché, nous conseillons donc de prévenir le palier, l’étage du dessus et celui du dessous.',
        '**Les déménagements.** 171 296 ménages occupaient leur logement depuis moins de deux ans en 2023. Un camion partagé, un matelas donné, un canapé descendu sur le trottoir : la punaise profite de chaque étape. Avant d’emménager, inspectez les plinthes et les prises de la chambre avec une lampe ; si vous partez d’un logement infesté, traitez d’abord, puis faites les cartons.',
        '**Les meublés et pied-à-terre.** L’Insee recense **138 426 résidences secondaires et logements occasionnels** à Paris, soit 9,9 % du parc, contre 7,2 % en 2012. Un logement vide n’est pas à l’abri : selon la Ville de Paris, l’insecte peut survivre plusieurs mois sans se nourrir. Un appartement fermé tout l’hiver peut donc encore abriter une colonie au printemps ([combien de temps pour s’en débarrasser](/blog/punaises-de-lit-combien-de-temps-pour-s-en-debarrasser)).',
        '**Les hôtels.** 1 629 établissements et 87 546 chambres : Paris reçoit chaque nuit des voyageurs qui repartent le lendemain dans une autre ville. Un client qui signale des piqûres mérite une réponse le jour même, avec une chambre fermée et un contrôle des chambres voisines. À l’inverse, si vous rentrez de l’hôtel avec un doute, ouvrez la valise dans la salle de bains, jamais sur le lit ([punaises de lit à l’hôtel](/blog/punaises-de-lit-hotel-que-faire), [punaises de lit dans un Airbnb](/blog/punaises-de-lit-airbnb-que-faire-voyageur)).',
        '**Le métro et les cinémas.** Ils inquiètent, mais ne sont pas des foyers : une colonie s’installe là où quelqu’un dort. Une punaise peut voyager sur un sac, plus rarement sur un siège. Un trajet quotidien ne justifie aucun traitement préventif ([les transports](/blog/punaises-de-lit-transports-en-commun), [les cinémas](/blog/punaises-de-lit-cinema)).',
        '**Le logement social.** 203 350 ménages parisiens louent un logement HLM vide, soit 18,1 % de l’ensemble. Dans ce cas, le premier interlocuteur est le bailleur, qui oriente vers la désinsectisation. Notre constat daté, avec photos et liste des pièces touchées, sert de pièce au dossier ([punaises de lit en HLM](/blog/punaises-de-lit-hlm-logement-social)).',
        '**Les personnes seules et âgées.** Plus d’un ménage parisien sur deux ne compte qu’une personne (53,5 %). Personne d’autre pour remarquer les piqûres, et la Ville de Paris signale que les personnes âgées y deviennent moins sensibles : l’infestation passe alors inaperçue. Lors d’une visite, regardez les coutures du matelas, le dessous du fauteuil et la tête de lit.',
      ],
    },
    intervention: {
      titre: 'Comment se déroule un traitement contre les punaises de lit à Paris ?',
      etapes: [
        { t: '1. Photo et prix écrit', x: 'Une photo de l’insecte, d’une mue ou des taches noires suffit pour un premier avis, avec une réponse en 5 minutes. Studio ou T1 : **290 € TTC**, deux passages compris. Au-delà, devis gratuit pièce par pièce.' },
        { t: '2. Inspection complète', x: 'Matelas, sommier, cadre et tête de lit, canapé, plinthes, prises, tringles et lames de parquet. En immeuble, nous notons les logements voisins à prévenir. Un **constat** daté est remis pour le bailleur ou le syndic.' },
        { t: '3. Premier passage', x: '**Cryogénie** sur les textiles, les prises et les assemblages, **vapeur sèche** dans les fentes du bois et les coutures, **insecticide professionnel** dans les fissures si la colonie est ancienne et si vous êtes d’accord.' },
        { t: '4. Second passage', x: 'Environ deux semaines plus tard, le technicien revient éliminer les larves sorties des œufs restants, contrôle chaque pièce et remet une **attestation**. La **garantie d’un an** commence.' },
      ],
    },
    cas: {
      titre: 'Exterminateur de punaises de lit à Paris (75) : les situations types et notre réponse',
      cas: [
        { t: 'Studio ou chambre de service', x: 'Une seule pièce, tout y est traité : couchage, plinthes, penderie, sol. C’est le cas couvert par le prix de 290 € TTC, deux passages compris.' },
        { t: 'Appartement ancien avec parquet', x: 'La vapeur sèche suit les joints des lames et les moulures. Elle contient très peu d’eau : le bois n’est pas détrempé, contrairement à un nettoyeur ménager.' },
        { t: 'Colocation', x: 'Toutes les chambres sont inspectées le même jour, même si un seul colocataire est piqué. La réaction de la peau varie d’une personne à l’autre : l’absence de boutons ne prouve rien.' },
        { t: 'Meublé loué à la nuit', x: 'Calendrier bloqué, traitement au froid, contrôle, puis remise en location. L’attestation d’intervention répond aux demandes des voyageurs et des plateformes.' },
        { t: 'Hôtel, auberge, résidence', x: 'Chambre signalée fermée, chambres mitoyennes inspectées, passage hors des heures d’arrivée. Nous avons ainsi retrouvé des punaises dans une goulotte électrique à Paris ([le récit](/blog/punaises-de-lit-introuvables-goulotte-hotel)).' },
        { t: 'Chambre d’enfant ou de bébé', x: 'Lit à barreaux, matelas et peluches sont traités au froid ou à la vapeur, sans insecticide ([punaises de lit et bébé](/blog/punaises-de-lit-bebe)).' },
      ],
    },
    quiPaie: {
      titre: 'Punaises de lit à Paris : qui doit agir et qui paie ?',
      paras: [
        '**Vous êtes locataire du parc privé.** La loi du 6 juillet 1989 impose au bailleur de remettre un logement décent, **exempt de toute infestation d’espèces nuisibles et parasites**. Prévenez-le par écrit, avec des photos datées, dès le premier signe. Notre constat précise les pièces touchées et l’ampleur de l’infestation.',
        '**Vous êtes locataire d’un logement social.** La Ville de Paris demande de vous rapprocher de votre bailleur, qui vous orientera vers la désinsectisation. Signalez aussi les voisins touchés : un traitement coordonné évite de recommencer.',
        '**Vous êtes propriétaire occupant.** Le traitement de votre logement est à votre charge. Informez le syndic si vous pensez que les voisins sont concernés : la copropriété peut organiser une inspection commune.',
        '**La Ville de Paris intervient-elle chez les particuliers ?** Non, sauf pour les personnes en **situation de précarité**, adressées par un travailleur social : son service d’hygiène, le SMASH, peut alors traiter gratuitement, sur justificatif. Pour tous les autres foyers du parc privé, la Ville invite à contacter une entreprise spécialisée.',
        '**Un désaccord avec votre propriétaire ?** Le numéro national **0806 706 806** renseigne sur les démarches et les recours. Voir aussi notre article [location et copropriété : qui paie ?](/blog/nuisibles-location-copropriete-qui-paie).',
      ],
    },
    faq: [
      { q: 'Combien coûte un traitement contre les punaises de lit à Paris ?', a: 'Un studio ou un T1 est traité pour **290 € TTC**, deux passages et garantie d’un an compris. Pour un logement plus grand, un hôtel ou une copropriété, le devis est gratuit ([tous nos tarifs](/tarifs/punaises-de-lit)).' },
      { q: 'En combien de temps pouvez-vous intervenir à Paris ?', a: 'En général le jour même, 7 jours sur 7, depuis Saint-Maurice, commune voisine du 12e. Envoyez une photo sur WhatsApp : la réponse arrive en 5 minutes.' },
      { q: 'Intervenez-vous dans les 20 arrondissements ?', a: 'Oui, du 1er au 20e, au même tarif. Chaque arrondissement a sa page, avec ses quartiers et ses particularités.' },
      { q: 'Proposez-vous une intervention en urgence, le soir ou le week-end ?', a: 'Oui, sans majoration la nuit, le week-end ni les jours fériés. Un nourrisson piqué, une chambre d’hôtel bloquée ou une location à relivrer passent en priorité.' },
      { q: 'Comment choisir une entreprise contre les punaises de lit à Paris ?', a: 'Demandez un devis écrit, le certificat **Certibiocide** du technicien, le nombre de passages compris, la durée de la garantie et une adresse vérifiable. Nous remettons ces éléments avant l’intervention.' },
      { q: 'Peut-on traiter les punaises de lit sans insecticide à Paris ?', a: 'Oui, par [cryogénie](/services/cryogenie-punaises-de-lit) et [vapeur sèche](/blog/vapeur-seche-punaises-de-lit), sans aucun biocide. La Ville de Paris recommande d’ailleurs de commencer par ces méthodes mécaniques.' },
      { q: 'Quelle température tue les punaises de lit ?', a: 'La Ville de Paris indique que punaises et œufs meurent au-dessus de **55 °C**, et qu’elles ne survivent pas à **−20 °C pendant au moins 72 heures**. Le linge se lave donc à 60 °C ; ce qui ne se lave pas passe trois jours au congélateur.' },
      { q: 'Pourquoi deux passages ?', a: 'Des œufs peuvent rester cachés au premier passage. Le second, environ deux semaines plus tard, élimine les larves avant qu’elles ne deviennent adultes et ne pondent.' },
      { q: 'Dois-je quitter mon appartement pendant le traitement ?', a: 'Avec le froid ou la vapeur, vous restez dans une autre pièce. Après un insecticide, il faut sortir quelques heures puis aérer : le technicien vous donne la durée exacte selon le produit employé.' },
      { q: 'Faut-il prévenir les voisins et le syndic ?', a: 'Oui : la Ville de Paris le recommande aussi. Les punaises circulent par les tuyauteries et les fissures, et un appartement voisin non traité peut réinfester le vôtre.' },
      { q: 'Mon propriétaire doit-il payer le traitement ?', a: 'Un logement loué doit être exempt de nuisibles et de parasites (loi du 6 juillet 1989, article 6). Écrivez à votre bailleur avec des photos, et joignez notre constat.' },
      { q: 'La mairie de Paris traite-t-elle les punaises de lit gratuitement ?', a: 'Seulement chez des personnes en situation de précarité adressées par un travailleur social, sur justificatif. Dans les autres cas, il faut passer par son bailleur ou par une entreprise spécialisée.' },
      { q: 'Faut-il jeter son matelas ou son canapé ?', a: 'Rarement : ils se traitent sur place. Changer la literie ne stoppe pas une infestation, rappelle la Ville. Si un meuble doit partir, rendez-le inutilisable, emballez-le hermétiquement et prévenez le service des encombrants ([faut-il jeter son matelas ?](/blog/punaises-de-lit-faut-il-jeter-son-matelas)).' },
      { q: 'J’ai trouvé un meuble sur le trottoir : puis-je le prendre ?', a: 'Pas de matelas, de sommier ni de fauteuil rembourré. Un meuble en bois se contrôle dehors, tiroirs retirés, lampe en main, avant de franchir votre porte.' },
      { q: 'Comment savoir si ce sont des punaises de lit ?', a: 'Cherchez un insecte brun, ovale et plat de 4 à 7 mm, des points noirs sur les coutures du matelas et de petites traces de sang sur les draps ([les reconnaître](/blog/punaise-de-lit-a-quoi-ca-ressemble)).' },
      { q: 'Proposez-vous la détection canine à Paris ?', a: 'Oui, sur devis : elle est utile dans un hôtel, un immeuble ou un logement sans trace visible ([détection canine](/blog/detection-canine-punaises-de-lit)).' },
      { q: 'Mon hôtel a une chambre infestée : que faire tout de suite ?', a: 'Fermez la chambre, n’en sortez ni linge ni mobilier sans sac fermé, et faites contrôler les chambres mitoyennes. Nous intervenons hors des heures d’arrivée et remettons une attestation.' },
      { q: 'Je loue mon appartement à des voyageurs : quand pourrai-je relouer ?', a: 'Après un traitement au froid ou à la vapeur et un contrôle, la remise en location peut être très rapide. Le technicien confirme la date selon l’ampleur ([locations de courte durée](/blog/punaises-de-lit-airbnb-location-courte-duree)).' },
      { q: 'Un fumigène ou une bombe suffit-il dans un petit studio ?', a: 'Non : il disperse les punaises vers les fentes et les logements voisins et n’atteint pas les œufs ([fumigènes](/blog/fumigene-punaises-de-lit)).' },
      { q: 'Le véhicule est-il discret ?', a: 'Oui, sur simple demande : aucun voisin n’a besoin de connaître le motif de notre venue.' },
      { q: 'Que se passe-t-il si les punaises reviennent ?', a: 'Pendant un an, nous revenons sans frais dans les pièces traitées. Une nouvelle introduction reste possible : nous cherchons alors l’origine avec vous.' },
      { q: 'Que préparer avant votre passage ?', a: 'Lavez draps et vêtements à 60 °C, mettez-les en sacs fermés, dégagez les plinthes et ne déplacez aucun meuble dans une autre pièce ([la liste complète](/blog/preparer-logement-traitement-punaises-de-lit)).' },
    ],
    faqComplete: true,
    sources: [PARIS_PUN, INSEE_75, INSEE_ARR, ANSES_AVIS, STOP_PUNAISES, LOI_89, EPA, KENTUCKY],
    blocs: {
      essentiel: {
        titre: 'Traitement des punaises de lit à Paris (75) : l’essentiel en 30 secondes',
        points: [
          '**Prix** : 290 € TTC pour un studio ou un T1, deux passages compris ; plus grand sur [devis gratuit](/tarifs/punaises-de-lit).',
          '**Délai** : en général le jour même, 7 jours sur 7, sans majoration.',
          '**Zone** : les 20 arrondissements, depuis Saint-Maurice, voisine du 12e.',
          '**Méthodes** : cryogénie à −78 °C, vapeur sèche, insecticide professionnel si nécessaire.',
          '**Garantie** : un an, avec attestation d’intervention.',
          '**Locataires** : constat daté à remettre au propriétaire ou au bailleur social.',
        ],
      },
      barometre: 'Foyers touchés, coût d’une infestation, produits interdits : tous les chiffres publics sont réunis dans notre [Baromètre des nuisibles 2026](/barometre-des-nuisibles-punaises-de-lit-deratisation-2026#punaises-ampleur).',
      interventionNote: 'Pour voir nos techniciens à l’œuvre : [nos interventions en vidéo](/nos-interventions). Pour comprendre le traitement par le froid : [la cryogénie](/services/cryogenie-punaises-de-lit).',
      methodes: {
        titre: 'Cryogénie, vapeur sèche ou insecticide : quel traitement choisir à Paris ?',
        intro: 'La **Ville de Paris** et l’**ARS Île-de-France** rappellent que les punaises de lit résistent fortement aux insecticides et conseillent de privilégier les méthodes mécaniques. C’est l’ordre que nous suivons : le froid et la chaleur d’abord, le produit seulement quand il apporte quelque chose.',
        items: [
          { t: 'La cryogénie, à −78 °C', x: 'La neige carbonique gèle l’insecte et ses œufs au contact, sans eau, sans résidu et sans biocide. Elle convient aux matelas, aux canapés, aux livres et aux prises électriques hors tension.' },
          { t: 'La vapeur sèche', x: 'La chaleur pénètre les coutures, les joints de parquet et les assemblages du bois. Elle demande un passage lent, centimètre par centimètre : c’est la durée de contact qui compte.' },
          { t: 'L’insecticide professionnel', x: 'Réservé aux techniciens Certibiocide, il laisse une action prolongée dans les fissures lors d’une infestation ancienne. Il n’est pas employé sur les couchages d’enfants et suppose de quitter les lieux quelques heures.' },
          { t: 'Le protocole combiné', x: 'Dans un grand appartement ou un immeuble, nous associons les méthodes : froid sur les textiles, vapeur dans le bois, produit dans les seules fissures qui le justifient.' },
        ],
        note: 'Logement avec bébé, animal ou personne sensible : dites-le au téléphone, nous préparons un traitement sans aucun biocide.',
      },
      pourquoi: {
        titre: 'Société punaises de lit à Paris : ce que vous pouvez vérifier avant de nous appeler',
        items: [
          { t: 'Une adresse réelle', x: 'Notre base se trouve à Saint-Maurice (94). L’entreprise est dirigée par Houssem Hattab, dont le nom et la fiche figurent sur ce site.' },
          { t: 'Des techniciens certifiés', x: 'Le Certibiocide est obligatoire pour appliquer des produits biocides professionnels. Il vous est présenté sur demande.' },
          { t: 'Un prix annoncé avant de venir', x: '290 € TTC pour un studio ou un T1, second passage compris. Le même tarif le dimanche et la nuit.' },
          { t: 'Des chantiers parisiens filmés', x: 'Cryogénie dans le 16e, vapeur sèche sur un sommier, infestation avancée dans le 12e : photos et vidéos sont les nôtres.' },
        ],
      },
      attente: {
        titre: 'Punaises de lit chez vous à Paris : que faire avant notre arrivée ?',
        faire: [
          'Photographiez l’insecte, les taches noires et les piqûres, avec la date.',
          'Glissez une punaise capturée dans un petit pot fermé : elle confirme l’espèce.',
          'Lavez le linge à **60 °C**, ou passez-le 30 minutes au sèche-linge chaud.',
          'Isolez les objets fragiles en sac fermé, puis 72 heures à **−20 °C**.',
          'Prévenez par écrit votre bailleur, puis vos voisins de palier.',
        ],
        eviter: [
          'Dormir dans une autre pièce : les punaises vous y suivront.',
          'Déplacer un meuble ou un matelas dans le couloir ou l’escalier.',
          'Vaporiser une bombe insecticide ou allumer un fumigène.',
          'Descendre un canapé infesté sur le trottoir sans l’emballer.',
          'Attendre que cela passe : aucune colonie ne disparaît d’elle-même.',
        ],
        note: 'Un aspirateur à sac aide à retirer les insectes visibles : jetez le sac aussitôt, bien fermé, dans la poubelle extérieure.',
      },
      tarifsIntro: 'Le même prix du 1er au 20e arrondissement, écrit avant l’intervention. Déplacement et second passage compris.',
      garantie: {
        titre: 'Traitement garanti un an à Paris : ce que cela comprend',
        paras: [
          'La garantie démarre après le second passage. Si des punaises réapparaissent dans une pièce traitée au cours des **douze mois** suivants, le technicien revient sans frais, inspecte à nouveau et complète l’élimination.',
          'Pour qu’elle joue pleinement, deux conditions simples : avoir préparé le logement selon la liste remise, et ne pas réintroduire de literie ou de meuble rembourré d’occasion sans contrôle. En immeuble, nous vous disons aussi quand la source se trouve chez un voisin, preuves à l’appui.',
        ],
      },
      pros: {
        titre: 'Hôtels, meublés, copropriétés, foyers : la désinsectisation pour les professionnels à Paris',
        items: [
          { t: 'Hôtels et auberges', x: 'Intervention chambre par chambre, passage hors des arrivées, attestation, et signes à repérer expliqués au personnel d’étage.' },
          { t: 'Loueurs de meublés', x: 'Traitement entre deux séjours, contrôle, attestation pour le voyageur. Un contrôle régulier peut être programmé ([guide du propriétaire d’Airbnb](/blog/punaises-de-lit-airbnb-location-courte-duree)).' },
          { t: 'Syndics et bailleurs', x: 'Plan des logements à inspecter, passages groupés, compte rendu par lot, un seul interlocuteur du diagnostic à la clôture.' },
          { t: 'Foyers, crèches, bureaux', x: 'Méthodes sans biocide en priorité, horaires adaptés, traitement des vestiaires et des salles de repos ([punaises de lit au travail](/blog/punaises-de-lit-au-travail)).' },
        ],
      },
      prevention: {
        titre: 'Éviter les punaises de lit à Paris : six réflexes qui comptent',
        liste: [
          '**Au retour de voyage** : valise ouverte dans la salle de bains, linge directement en machine ([les 10 étapes après un Airbnb infesté](/blog/punaises-de-lit-airbnb-que-faire-voyageur)).',
          '**À l’hôtel** : coutures du matelas et tête de lit contrôlées avant de défaire les bagages.',
          '**Avec l’occasion** : vêtements lavés à 60 °C, meubles inspectés dehors, jamais de literie récupérée.',
          '**Dans l’immeuble** : fentes des plinthes et passages de tuyaux rebouchés.',
          '**Dans la chambre** : lit écarté du mur, draps qui ne touchent pas le sol.',
          '**Au moindre doute** : une photo envoyée tout de suite plutôt qu’un mois d’hésitation.',
        ],
      },
      urgence: {
        titre: 'Urgence punaises de lit à Paris : que se passe-t-il quand vous appelez ?',
        paras: [
          'Vous appelez le **07 68 07 72 19** ou vous envoyez une photo sur WhatsApp. Nous confirmons l’insecte, donnons le prix et proposons le premier créneau libre, **en général le jour même**, week-end compris. Aucun supplément n’est ajouté le soir, le dimanche ou un jour férié.',
          'Dites-le-nous si vous avez une contrainte forte : les foyers avec un **nourrisson**, une **femme enceinte** ou une **personne fragile**, les chambres d’hôtel bloquées et les logements à relivrer à une date fixe sont organisés en priorité. Si l’insecte photographié n’est pas une punaise de lit, nous vous le disons : [puces](/services/puces), [acariens](/services/acariens) et [anthrènes](/services/anthrenes) laissent d’autres traces et demandent un autre traitement.',
        ],
      },
      mairieNote: '**Renseignements officiels à Paris** : le **0806 706 806** pour les démarches et les recours, votre bailleur pour un logement social, un travailleur social pour une prise en charge en cas de précarité. Le service des encombrants doit être prévenu avant de déposer un meuble infesté, emballé et rendu inutilisable.',
    },
  },
}

export const refontePunaisesDep = (d: DepSlug): RefontePun | undefined => REFONTE_PUNAISES_DEP[d] ?? PUNAISES_DEP[d]
