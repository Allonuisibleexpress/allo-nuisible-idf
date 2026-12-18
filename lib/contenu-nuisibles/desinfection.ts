// Désinfection : contenu approfondi de la page service (refonte du 18/12/2026, audit 3 sites).
// La structure ContenuFamille est pensée pour un nuisible ; ici : observation = évaluation sur place,
// methodes = techniques de désinfection, signes = situations qui demandent une désinfection.
// Sources vérifiées (WebFetch, 18/12/2026) : Santé publique France (leptospirose, hantavirus), CDC (nettoyage
// après rongeurs), INRS (FAQ nettoyage et désinfection, fiche toxicologique 157 eau de Javel), sante.fr,
// ARS Auvergne-Rhône-Alpes (moisissures), ministère chargé de l’environnement (notice Certibiocide),
// service-public.gouv.fr (logement décent). Un désinfectant est un biocide (TP2, TP4) : aucune mention
// interdite par l'article 72 du règlement (UE) n° 528/2012.
import type { ContenuFamille } from '@/components/ContenuNuisible'

export const CONTENU_DESINFECTION: ContenuFamille = {
  observation: {
    titres: ['Avant de désinfecter {a}, notre technicien évalue : 6 points vérifiés sur place'],
    intros: [
      'Une désinfection réussie ne commence pas par le pulvérisateur, mais par **un diagnostic**. Notre technicien se déplace chez vous {a}, le **devis est gratuit**, et il détermine **ce qui a contaminé les lieux**, **quelles surfaces** sont touchées et **qui va y revenir**. C’est ce diagnostic qui fixe le produit, la technique et le délai de retour dans les pièces.',
    ],
    points: [
      ['L’origine de la contamination|Rongeurs, cafards, logement très encombré, décès, dégât des eaux, contamination d’une cuisine professionnelle : chaque situation appelle **un traitement différent**. Le technicien commence par comprendre **ce qui s’est passé**, depuis quand, et si la cause est réglée. Désinfecter une cave où les rats passent encore, c’est **refaire le travail dans un mois**.'],
      ['Les traces visibles et les zones à risque|Déjections, **urine séchée**, coulures, taches, nids, matières organiques : le technicien repère tout ce qui doit être **retiré avant** le désinfectant. Il cherche aussi les **points de contact** que l’on oublie souvent : poignées, interrupteurs, plinthes, dessous d’évier, gaines techniques, arrière des meubles de cuisine.'],
      ['La nature des surfaces et des matériaux|Carrelage, bois brut, textile, plan de travail en inox, matériel électronique, papier peint : **un produit ne convient pas à toutes les surfaces**. Le technicien relève les matériaux fragiles ou poreux, ceux qui touchent des **aliments** (il faut alors un produit prévu pour ce contact) et ceux qu’il vaut mieux **jeter que désinfecter** (matelas souillé, carton imbibé, moquette imprégnée).'],
      ['Les personnes qui vivent ou travaillent sur place|**Bébé, enfant, personne âgée, femme enceinte, personne asthmatique ou immunodéprimée** : la présence de personnes fragiles change le choix du produit, la technique (contact plutôt que voie aérienne dans certaines pièces) et surtout le **délai de retour**. Les **animaux** (chats, chiens, oiseaux, aquariums, terrariums) sont pris en compte de la même façon.'],
      ['Le volume, l’aération et les accès|Le technicien mesure les pièces, repère les **fenêtres**, la **ventilation**, les détecteurs de fumée et les zones fermées (cave, vide sanitaire, local poubelles). Ces éléments décident si une **nébulisation** est possible, combien de temps la pièce restera fermée et comment on la ventilera ensuite.'],
      ['Ce que vous attendez du document final|Particulier, bailleur, syndic, gérant de restaurant ou de crèche : le technicien note **à quoi servira l’attestation d’intervention** (dossier pour le propriétaire, registre d’hygiène, assurance, état des lieux). Elle mentionnera les zones traitées, la technique et la date, pour qu’elle soit **utile le jour où on vous la demande**.'],
    ],
    photos: ['diogeneCrottes', 'diogeneNettoyage'],
    conclusion: [
      'À l’issue de cette évaluation, vous savez **ce qui sera traité, comment, et quand vous pourrez revenir**. Le devis de notre entreprise de désinfection est écrit et gratuit, et le technicien vous laisse **les consignes de préparation** (aliments à ranger, animaux à faire sortir, objets à mettre de côté).',
    ],
  },
  methodes: {
    titres: ['Nettoyage, pulvérisation, nébulisation : nos 4 techniques de désinfection {a}'],
    intros: [
      'Désinfecter n’est pas nettoyer. L’INRS le rappelle : le nettoyage retire **graisses et poussières** avec un produit tensioactif, et la désinfection, quand elle est nécessaire, se fait **en complément du nettoyage**, avec un produit contenant une **substance biocide**. Notre entreprise de désinfection combine donc toujours ces étapes, dans le bon ordre, selon ce que le diagnostic a montré.',
    ],
    items: [
      {
        nom: 'Étape 1 : retrait et nettoyage',
        titres: ['Pourquoi on nettoie toujours avant de désinfecter (et pourquoi on ne balaie jamais à sec)'],
        paras: [
          ['Un désinfectant agit mal sur une surface sale : la matière organique (déjections, graisse, terre, sang) **fait écran** entre le produit et les micro-organismes. La première étape consiste donc à **retirer les souillures**, puis à nettoyer les surfaces avec un détergent adapté, et à rincer quand c’est utile avant le désinfectant.'],
          ['Pour les déjections de rongeurs, la règle est stricte : **on humidifie d’abord, on ramasse ensuite**. Santé publique France recommande, avant de nettoyer un local longtemps fermé, d’**aérer** et d’**asperger d’eau ou de désinfectant**, et de porter **masque et gants**. Le CDC américain conseille de ne **ni balayer ni aspirer** urine, crottes et matériaux de nid, qui peuvent projeter des particules contaminées dans l’air. Notre technicien travaille en **combinaison, gants et masque à cartouches**, et place les déchets souillés dans des **sacs fermés**.'],
        ],
        etapes: [
          ['Aération de la pièce avant d’y travailler, quand c’est possible.'],
          ['Humidification des déjections et des nids avec la solution désinfectante, **temps d’action respecté**.'],
          ['Ramassage à l’essuie-tout ou à la pelle, déchets en **sac fermé**.'],
          ['Nettoyage des surfaces au détergent, de la zone la plus propre vers la plus sale.'],
        ],
      },
      {
        nom: 'Étape 2 : désinfection de contact',
        titres: ['Pulvérisation et essuyage : le désinfectant appliqué surface par surface'],
        paras: [
          ['La **pulvérisation à basse pression** ou l’**essuyage** dépose le produit directement sur les surfaces touchées : sols, plinthes, murs à hauteur d’homme, plans de travail, poignées, intérieurs de placards, siphons, locaux poubelles. C’est la technique la plus précise : le technicien **dose** le produit et voit exactement ce qui a été traité.'],
          ['Le point qui fait toute la différence, c’est le **temps de contact**. Chaque désinfectant indique sur son étiquette combien de minutes il doit **rester humide** sur la surface pour agir sur les bactéries, les virus ou les champignons visés. Essuyer trop tôt, c’est avoir dépensé du produit pour rien. Sur les surfaces qui touchent des aliments, on utilise un produit prévu pour ce contact (**type de produits TP4** dans le règlement européen sur les biocides) et on **rince** si l’étiquette l’exige.'],
          ['Les produits que nous utilisons sont des **biocides** : ils sont appliqués **en petites quantités, selon l’étiquette**, et le technicien vous indique le **délai de retour** dans chaque pièce. Aucun désinfectant ne se choisit au hasard : nos techniciens sont **titulaires du Certibiocide**.'],
          ['Comment le technicien choisit-il le produit ? Il lit ce que l’étiquette et la fiche technique **revendiquent** : activité **bactéricide**, **levuricide** ou **fongicide**, **virucide**, sur quelles souches, à quelle concentration et pour quel temps de contact. Ces revendications reposent sur des **normes d’essai européennes**, que l’INRS dit résumées dans la norme généraliste **NF EN 14885**. Ce sont des résultats de laboratoire obtenus dans des conditions précises, pas une promesse sur votre cuisine : c’est pourquoi nous préférons parler de **protocole respecté** plutôt que de pourcentage miracle.'],
          ['Ce traitement de contact se fait **pièce par pièce**, du haut vers le bas et du plus propre vers le plus sale, pour ne pas recontaminer une surface déjà traitée. Le linge de maison lavable passe en machine, les objets non lavables qui ont été souillés sont mis de côté avec vous : certains se désinfectent, d’autres se jettent. Rien ne part **sans votre accord**.'],
        ],
      },
      {
        nom: 'Étape 3 : voie aérienne',
        titres: ['Nébulisation et brumisation : atteindre les recoins qu’un chiffon ne touche pas'],
        paras: [
          ['Dans une pièce encombrée de recoins (cave, réserve, chambre après un décès, logement très souillé), un appareil peut diffuser le désinfectant en **très fines gouttelettes** qui se déposent sur toutes les surfaces, y compris le dessus des meubles, les plafonds et l’arrière des radiateurs. On parle de **nébulisation** ou de **brumisation** ; l’INRS emploie le terme de **désinfection des surfaces par voie aérienne (DSVA)**.'],
          ['Cette technique a un intérêt réel quand les surfaces sont **trop nombreuses ou inaccessibles** pour un essuyage complet : réserve pleine d’étagères, cave voûtée, combles, pièce où un corps est resté plusieurs jours. Elle n’a en revanche **aucun intérêt** dans un studio propre où quelques surfaces ont été touchées : là, une désinfection de contact bien faite suffit, et elle vous évite de quitter le logement plusieurs heures. Notre technicien vous dit franchement laquelle des deux situations est la vôtre.'],
          ['Soyons clairs, car c’est souvent mal expliqué : selon l’INRS, la DSVA **n’est pas un procédé de désinfection de l’air**. Elle traite les **surfaces**, se fait **hors présence humaine**, demande de **ranger et nettoyer la pièce au préalable**, et le couple appareil plus produit doit avoir passé les essais d’une norme dédiée (NF T72-281 ou NF EN 17272) pour revendiquer une activité. C’est pourquoi la nébulisation vient **toujours après** le nettoyage et la désinfection de contact, jamais à leur place.'],
        ],
        etapes: [
          ['Occupants et **animaux sortis**, aliments rangés, aquariums coupés et couverts, appareils sensibles protégés, détecteurs de fumée signalés.'],
          ['Pièce fermée pendant la diffusion et le temps d’action indiqués.'],
          ['**Ventilation** complète avant tout retour, à l’horaire donné par le technicien.'],
        ],
      },
      {
        nom: 'Situations particulières',
        titres: ['Après rongeurs, après un décès, après un dégât des eaux : 3 protocoles différents'],
        paras: [
          ['**Après des rats ou des souris.** L’urine de rongeur peut transmettre la **leptospirose** (Santé publique France en a recensé **441 cas en France hexagonale et Corse en 2024**), et les poussières contaminées par leurs excréments peuvent transmettre un **hantavirus**. La désinfection vient **après l’élimination des rongeurs**, une fois les passages bouchés : caves, combles, placards, dessous d’éviers, garages. Elle termine le travail de l’exterminateur, qui sans elle laisse les déjections derrière lui. Voir notre [dératisation](/services/deratisation) et notre article sur les [crottes de rat ou de souris](/blog/crottes-de-rat-ou-de-souris-reconnaitre).'],
          ['**Après un décès non découvert ou un logement très encombré.** Les fluides et les matières organiques imprègnent sols, matelas et parfois les supports. Le protocole est plus lourd : retrait des éléments souillés, nettoyage, désinfection de contact, puis voie aérienne si nécessaire, et traitement des **odeurs**. Quand le logement est encombré par une accumulation d’objets et de déchets, le débarras relève d’un service à part : notre [nettoyage syndrome de Diogène](/services/nettoyage-diogene), dont la désinfection est la dernière étape.'],
          ['**Après un dégât des eaux.** L’ARS Auvergne-Rhône-Alpes rappelle que la désinfection des moisissures est **rarement nécessaire** quand on nettoie correctement, mais qu’il faut un professionnel si les moisissures viennent d’**eaux usées** ou si la **surface contaminée est trop importante**. Notre technicien traite alors les surfaces après séchage, et vous indique ce qui doit être **remplacé plutôt que désinfecté** (plaque de plâtre gorgée d’eau, isolant, moquette). La cause (fuite, ventilation) doit être réglée, sinon les moisissures reviennent.'],
          ['**Après des pigeons ou des punaises de lit.** Sur un balcon, dans des combles ou une cour, les **fientes et les nids** s’accumulent et attirent d’autres nuisibles (acariens, puces). On les ramasse humidifiées, puis on nettoie et désinfecte avant de poser les protections ; voir notre [dépigeonnage](/services/pigeons) et le récit d’un [nettoyage de balcon après des pigeons](/blog/depigeonnage-balcon-filet-nettoyage). Pour les punaises de lit, en revanche, un désinfectant **ne tue pas les insectes** : il faut un vrai [traitement des punaises de lit](/services/punaises-de-lit) (vapeur, cryogénie ou insecticide), la désinfection n’étant qu’un complément éventuel.'],
        ],
        lien: { href: '/services/deratisation', label: 'Dératisation puis désinfection : notre protocole complet', photo: 'ratDiogene' },
      },
    ],
  },
  signes: {
    titres: ['6 situations où une désinfection professionnelle s’impose'],
    intros: [
      'Un coup d’eau de Javel suffit pour un évier. Mais certaines situations demandent un **traitement complet**, avec le bon produit, le bon temps de contact et une **attestation**. Voici celles que nous rencontrons le plus souvent {a}, chez les particuliers comme chez les professionnels. Dans chacun de ces cas, appeler une entreprise équipée évite de s’exposer soi-même aux souillures et aux produits.',
    ],
    points: [
      ['Des crottes ou de l’urine de rongeurs|Cave, placard, faux plafond, garage : dès qu’il y a des **déjections en nombre**, le ramassage et la désinfection doivent se faire avec protection. Ne les **balayez pas à sec**, appelez-nous après la dératisation ou en même temps.'],
      ['Une infestation de cafards qui vient d’être traitée|Les blattes laissent **déjections, mues et œufs** dans la cuisine et la salle de bains. Après le [traitement des cafards](/services/cafards-blattes), un nettoyage et une désinfection ciblée des meubles de cuisine **assainissent les lieux**.'],
      ['Un décès découvert tardivement|Odeur persistante, fluides sur le sol ou la literie : c’est une situation d’**urgence sanitaire** pour la famille comme pour le voisinage. Nous intervenons **discrètement**, véhicule banalisé sur demande, avec un protocole renforcé.'],
      ['Un logement très encombré ou insalubre|Déchets accumulés, nuisibles, odeurs : la désinfection n’a de sens **qu’après le débarras**. Elle est alors indispensable avant toute remise en location ou travaux.'],
      ['Un dégât des eaux avec moisissures étendues|Taches noires qui s’étendent, odeur de moisi, **eaux usées** remontées : au-delà d’un simple nettoyage, un traitement professionnel est conseillé, surtout s’il y a des **enfants ou des personnes asthmatiques**.'],
      ['Un local professionnel à remettre en état|Cuisine de restaurant après des nuisibles, crèche, cabinet, commerce, local poubelles d’immeuble : nous intervenons **hors des heures d’ouverture** et remettons une **attestation** pour votre registre. Voir notre page [professionnels](/professionnels).'],
    ],
  },
  risques: {
    titres: ['Ne pas désinfecter (ou mal le faire) : les 3 vrais risques'],
    cartes: [
      { t: 'Les maladies transmises par les rongeurs', v: ['La **leptospirose** se transmet surtout par contact de la peau abîmée ou des muqueuses avec une eau ou un sol souillés par l’urine d’animaux, dont les rongeurs. Santé publique France indique une **incubation de 4 à 19 jours** et des formes allant d’un syndrome grippal à une atteinte grave du foie et des reins. Les **hantavirus**, eux, se transmettent surtout par **inhalation de poussières** contaminées par les excréments de rongeurs : on compte **75 cas en France hexagonale en 2024**, contre une moyenne de **108 par an sur 2012-2023** (Santé publique France). Aucun vaccin, aucun traitement spécifique : la prévention passe par la dératisation et un nettoyage **sans soulever de poussière**.'] },
      { t: 'Les intoxications par mélange de produits', v: ['Vouloir « frapper fort » en mélangeant des produits ménagers est une erreur dangereuse. La fiche toxicologique n° 157 de l’INRS classe l’eau de Javel avec la mention **EUH031 : au contact d’un acide, dégage un gaz toxique**. Un détartrant, un vinaigre ou un produit WC acide versé sur de la Javel libère du **chlore**, irritant pour les yeux et les voies respiratoires. Un professionnel choisit **un seul produit adapté** et respecte son mode d’emploi.'] },
      { t: 'Les moisissures et les odeurs qui reviennent', v: ['Une désinfection faite sans retirer la source (matelas imbibé, plâtre mouillé, déjections sous un meuble) **ne tient pas**. Les moisissures ont des effets avérés sur la santé respiratoire : l’ARS Auvergne-Rhône-Alpes cite le **développement et l’aggravation de l’asthme chez l’enfant** et la rhinite allergique. Les enfants, les personnes asthmatiques, allergiques ou immunodéprimées sont les plus exposés.'] },
    ],
  },
  erreurs: {
    titres: ['Les 6 erreurs qui ruinent une désinfection (et parfois la santé)'],
    items: [
      ['Mélanger l’eau de Javel avec un autre produit|Javel plus détartrant, Javel plus vinaigre, Javel plus produit ammoniaqué : ces mélanges dégagent des **gaz toxiques**. L’ARS Auvergne-Rhône-Alpes le rappelle : la Javel se dilue dans l’**eau froide** et ne se mélange **jamais à autre chose que de l’eau**.'],
      ['Balayer ou aspirer des crottes de rat à sec|Le balai soulève des **poussières contaminées** que l’on respire. Le CDC recommande d’aérer **30 minutes** avant de nettoyer, puis d’imbiber les déjections de solution désinfectante et de laisser agir **5 minutes** (ou selon l’étiquette) avant de les ramasser.'],
      ['Essuyer avant la fin du temps de contact|Un désinfectant qui sèche ou qu’on essuie trop vite **n’a pas eu le temps d’agir**. Le temps indiqué sur l’étiquette n’est pas une suggestion : c’est la condition de l’efficacité annoncée.'],
      ['Désinfecter une surface encore sale|La saleté **protège les micro-organismes**. Sans nettoyage préalable, le produit est consommé par la matière organique. L’INRS est clair : la désinfection vient **en complément du nettoyage**, pas à sa place.'],
      ['Croire qu’un brumisateur « purifie l’air »|La nébulisation traite les **surfaces**, pas l’air (INRS). Rester dans la pièce pendant ou juste après la diffusion **expose inutilement** au produit. Attendez l’horaire de retour donné par le technicien, après ventilation.'],
      ['Désinfecter sans régler la cause|Rats encore présents, fuite non réparée, ventilation bouchée : la contamination **revient**. Une entreprise de désinfection sérieuse traite toujours la cause, elle-même (dératisation, désinsectisation) ou en coordination avec l’artisan concerné.'],
    ],
  },
  garantie: {
    accroches: ['Une désinfection **faite dans les règles**, une **attestation** à la clé, et la **garantie d’un an** sur le traitement des nuisibles qui l’accompagne.'],
    texte: 'La désinfection est un acte ponctuel : elle assainit les lieux le jour de l’intervention, mais elle ne peut pas empêcher une **nouvelle contamination**. C’est pourquoi nous traitons d’abord la cause. Quand elle suit une dératisation, un traitement des cafards ou des punaises de lit, ce traitement est couvert par notre **garantie d’un an**. Vous recevez une **attestation d’intervention** détaillant les zones traitées, la technique et la date. Pour que l’effet dure, nous vous laissons des **consignes simples** : aérer chaque jour, ranger les aliments dans des boîtes fermées, sortir les poubelles régulièrement, signaler tout nouveau passage de rongeur sans attendre.',
  },
  quiPaie: {
    titres: ['Locataire, bailleur, copropriété, professionnel : qui paie la désinfection {a} ?'],
    intros: [
      'La réponse dépend de **l’origine de la contamination** et de **votre statut**. Voici les règles générales, à vérifier dans votre bail, votre règlement de copropriété ou votre contrat d’assurance.',
    ],
    cartes: [
      { t: 'Vous êtes locataire', v: ['Selon service-public.gouv.fr, un logement décent **n’est pas infesté par des animaux nuisibles** (rats, par exemple) ni par des parasites (punaises de lit, cafards). Si des rongeurs ou des cafards étaient présents **à votre arrivée** ou viennent d’un défaut du bâtiment, prévenez le bailleur **par écrit**, photos à l’appui. Une contamination liée à votre usage du logement reste en principe **à votre charge**.'], court: 'Nuisibles présents à l’arrivée ou liés au bâtiment : prévenez le bailleur **par écrit**.' },
      { t: 'Vous êtes propriétaire bailleur', v: ['Vous devez louer un logement **décent** (loi n° 89-462 du 6 juillet 1989, article 6). Avant une relocation, après le départ d’un locataire, après un sinistre ou un décès, la désinfection permet de **remettre le logement en état** et notre **attestation** prouve qu’elle a été faite.'], court: 'Logement **décent** à remettre : notre attestation prouve la désinfection.' },
      { t: 'Vous êtes en copropriété (syndic)', v: ['Caves, local poubelles, vide-ordures, parkings, gaines : les **parties communes** relèvent du **syndicat des copropriétaires**, représenté par le syndic. La désinfection après une dératisation des parties communes se vote ou se commande comme les autres travaux d’entretien.'], court: 'Parties communes : c’est le **syndic** qui commande et la copropriété qui paie.' },
      { t: 'Vous gérez un local professionnel', v: ['Restaurant, commerce alimentaire, crèche, cabinet, hôtel : l’**exploitant** est responsable de l’hygiène de son établissement. Nous intervenons **hors des heures d’ouverture**, avec des produits adaptés aux surfaces alimentaires, et une **attestation** pour votre registre.'], court: 'L’**exploitant** est responsable : intervention hors des heures d’ouverture, attestation.' },
    ],
    lien: '/services/desinfection#qui-paie',
    note: 'Informations générales, qui ne remplacent pas un conseil juridique. Sources : service-public.gouv.fr, fiche « Logement à louer décent » ; loi n° 89-462 du 6 juillet 1989, article 6.',
  },
}
