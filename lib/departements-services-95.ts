// Pages « service + département » pour le Val-d'Oise (95), créées le 30/11/2026.
// Contenu propre à chaque service. Population et nombre de communes : geo.api.gouv.fr (Insee, 183 communes).
// Pas de chiffre inventé, pas de tiret long, pas de « naturel », « non toxique », « sans danger ».
import type { Contenu, ServiceDepBase as ServiceDep } from './departements-services'

export const CONTENU_95: Record<ServiceDep, Contenu> = {
  deratisation: {
    accroche: 'Bords de Seine et d’Oise, grands ensembles de la plaine de France, pavillons de la vallée de Montmorency, villages du Vexin : dans le Val-d’Oise, chaque secteur a ses rongeurs.',
    paras: [
      'Le long de la **Seine** (Argenteuil, Bezons) et de l’**Oise** (Pontoise, Cergy, Saint-Ouen-l’Aumône), le **surmulot** vit dans les berges et remonte vers les caves par les égouts. Dans la **plaine de France**, autour de Sarcelles, Garges-lès-Gonesse ou Goussainville, les **parkings souterrains** et les **locaux à poubelles** des grands ensembles sont ses premiers abris.',
      'Dans la **vallée de Montmorency** et le **Parisis** (Ermont, Eaubonne, Franconville, Taverny), les pavillons avec jardin voient arriver rats et souris par les vides sanitaires et les abris de jardin. Au nord-ouest, le **Vexin français** et ses corps de ferme connaissent les souris et mulots après les moissons, et les maisons proches des forêts de Montmorency ou de L’Isle-Adam reçoivent des lérots à l’automne.',
    ],
    points: [
      { t: 'Rats dans un parking de la plaine de France', x: 'Traitement de tout le sous-sol avec le bailleur ou le syndic, locaux à déchets compris.' },
      { t: 'Rongeurs dans un pavillon de la vallée de Montmorency', x: 'Terriers, vide sanitaire, abri de jardin : traitement et fermeture des accès.' },
      { t: 'Ferme ou entrepôt dans le Vexin ou près de Roissy', x: 'Plan de lutte avec postes numérotés et suivi régulier.' },
    ],
    faq: [
      { q: 'Intervenez-vous dans les villages du Vexin ?', a: 'Oui, sur devis gratuit. Pour les communes éloignées, nous regroupons les rendez-vous afin de proposer un créneau rapide.' },
      { q: 'Les bords de l’Oise sont-ils plus exposés aux rats ?', a: 'Le surmulot vit près de l’eau et circule par les égouts : les caves proches des quais et des berges sont à surveiller, surtout après une crue.' },
      { q: 'En grand ensemble, qui doit traiter ?', a: 'Le bailleur ou le syndic pour les parties communes (caves, parkings, vide-ordures) ; le bailleur doit aussi louer un logement exempt de nuisibles.' },
    ],
  },
  punaises: {
    accroche: 'Tours de la plaine de France, résidences de Cergy-Pontoise, pavillons du Parisis, hôtels autour de Roissy : dans le Val-d’Oise, la punaise de lit voyage avec les bagages et les meubles.',
    paras: [
      'Dans les **immeubles** d’Argenteuil, de Sarcelles, de Garges-lès-Gonesse ou de Villiers-le-Bel, la punaise passe d’un logement à l’autre par les gaines et les plinthes : nous inspectons aussi les appartements voisins, avec l’accord du bailleur ou du syndic. À **Cergy-Pontoise**, ville universitaire, les chambres d’étudiants changent d’occupant chaque année et méritent un contrôle à l’entrée.',
      'Autour de l’**aéroport Roissy-Charles-de-Gaulle**, les hôtels et les logements de voyageurs reçoivent des bagages du monde entier. Dans les **pavillons** de la vallée de Montmorency ou du Vexin, nous suivons l’insecte de chambre en chambre et ne traitons que les pièces touchées, par le froid, la vapeur sèche ou, pour une colonie ancienne, un insecticide homologué.',
    ],
    points: [
      { t: 'Appartement en grand ensemble', x: 'Logement signalé et voisins directs inspectés ; traitement coordonné avec le bailleur.' },
      { t: 'Hôtel ou meublé près de Roissy', x: 'Chambre traitée au froid sans fermer l’établissement, attestation datée.' },
      { t: 'Chambre étudiante à Cergy-Pontoise', x: 'Contrôle entre deux occupants, cryogénie en une matinée.' },
    ],
    faq: [
      { q: 'Combien coûte un traitement dans le Val-d’Oise ?', a: 'À partir de 290 € TTC pour un studio ou un T1, deux passages compris ; devis gratuit pour un logement plus grand. Garantie 1 an.' },
      { q: 'Je suis locataire : qui paie ?', a: 'Le bailleur, tenu de louer un logement décent (loi du 6 juillet 1989). Prévenez-le par écrit, photos à l’appui.' },
      { q: 'Traitez-vous les hôtels autour de Roissy ?', a: 'Oui : chambre par chambre, au froid ou à la vapeur, sans fermer l’établissement, avec un document daté pour chaque passage.' },
    ],
  },
  frelons: {
    accroche: 'Forêts de Montmorency, de L’Isle-Adam et de Carnelle, vergers et jardins du Vexin, pavillons de la vallée : le Val-d’Oise offre aux frelons et aux guêpes de quoi nicher partout.',
    paras: [
      'Le **frelon asiatique** installe ses nids secondaires en hauteur, dans les grands arbres des jardins et des lisières, de la **forêt de Montmorency** aux bords de l’**Oise**. Le **frelon européen** et les **guêpes** préfèrent les cavités : coffres de volets, combles, haies, abris de jardin.',
      'Dans les **pavillons** du Parisis et de la vallée de Montmorency comme dans les **corps de ferme** du Vexin, nous détruisons le nid avec une perche télescopique ou une nacelle selon la hauteur, puis le retirons quand il est accessible.',
    ],
    points: [
      { t: 'Nid de frelons asiatiques en haut d’un arbre', x: 'Perche télescopique ou nacelle, intervention rapide.' },
      { t: 'Guêpes dans un coffre de volet', x: 'Traitement de la cavité, sans démonter la façade.' },
      { t: 'Nid dans une grange du Vexin', x: 'Destruction et retrait du nid quand il est accessible.' },
    ],
    faq: [
      { q: 'Intervenez-vous vite pour un nid de frelons dans le 95 ?', a: 'Oui, 7j/7, sans majoration le soir ni le week-end. Envoyez une photo du nid pour un prix immédiat.' },
      { q: 'Faut-il détruire un nid en hiver ?', a: 'Un nid vide en hiver ne sert plus : les reines fondatrices construisent un nouveau nid au printemps. Une photo nous permet de vous conseiller.' },
      { q: 'Quelle garantie pour les frelons et guêpes ?', a: 'Trois mois sur le nid traité.' },
    ],
  },
  cafards: {
    accroche: 'Cuisines des grands ensembles, restaurants des centres-villes, commerces de bouche et cuisines collectives : dans le Val-d’Oise, la blatte suit la chaleur et les canalisations.',
    paras: [
      'La **blatte germanique** colonise les cuisines et les salles de bains des **immeubles collectifs**, d’Argenteuil à Sarcelles, en passant d’un logement à l’autre par les gaines et les colonnes d’eau. Un appartement traité seul est rarement suffisant : nous proposons au bailleur ou au syndic de traiter la colonne.',
      'Dans les **restaurants**, les **boulangeries** et les **cuisines collectives** (écoles, établissements de santé, entreprises), nous appliquons un gel appât dans les fissures et suivons l’évolution jusqu’à disparition, avec un document pour les contrôles d’hygiène.',
    ],
    points: [
      { t: 'Blattes dans un appartement', x: 'Gel appât dans les fissures, contrôle des logements voisins.' },
      { t: 'Restaurant ou commerce de bouche', x: 'Traitement hors service, suivi et registre.' },
      { t: 'Colonne d’immeuble infestée', x: 'Traitement coordonné avec le bailleur ou le syndic.' },
    ],
    faq: [
      { q: 'Faut-il quitter l’appartement ?', a: 'Non : le gel appât est appliqué en points dans les fissures, sans pulvérisation dans les pièces.' },
      { q: 'Pourquoi les cafards reviennent-ils ?', a: 'Parce qu’ils peuvent venir des logements voisins par les gaines : un traitement de toute la colonne évite la réinfestation.' },
      { q: 'Intervenez-vous dans les restaurants du 95 ?', a: 'Oui, de préférence hors service, avec un registre des passages pour les contrôles.' },
    ],
  },
  puces: {
    accroche: 'Chiens et chats des pavillons, logements remis en location, caves et greniers : dans le Val-d’Oise, les puces arrivent avec les animaux et restent dans les tapis et les planchers.',
    paras: [
      'La **puce du chat**, la plus courante dans les logements, pond dans les tapis, les canapés et les fentes des parquets. Après le départ d’un animal ou d’un locataire, les larves attendent un hôte : les nouveaux occupants se font piquer dès l’emménagement.',
      'Nous traitons le logement entier, en même temps que l’animal est soigné par son vétérinaire. Dans les **pavillons** de la vallée de Montmorency ou les **appartements** de Cergy-Pontoise, un second passage est prévu pour atteindre les larves écloses.',
    ],
    points: [
      { t: 'Piqûres aux chevilles après un emménagement', x: 'Traitement du logement entier, sols et textiles.' },
      { t: 'Chat ou chien porteur de puces', x: 'Traitement de la maison, l’animal étant soigné par le vétérinaire.' },
      { t: 'Cave ou grenier infesté', x: 'Traitement et conseils pour éviter le retour.' },
    ],
    faq: [
      { q: 'Combien de passages faut-il ?', a: 'Deux en général : le second atteint les puces sorties des cocons après le premier.' },
      { q: 'Faut-il traiter l’animal ?', a: 'Oui, par votre vétérinaire, le même jour que la maison, sinon la réinfestation reprend.' },
      { q: 'Comment préparer le logement ?', a: 'Aspirer à fond, laver les textiles à 60 °C, ranger les objets au sol avant notre passage.' },
    ],
  },
  souris: {
    accroche: 'Pavillons en bordure de champs, appartements des villes nouvelles, fermes du Vexin et entrepôts autour de Roissy : dans le Val-d’Oise, la souris entre par un trou de quelques millimètres.',
    paras: [
      'À l’automne, quand les **champs** de la plaine de France et du **Vexin** sont moissonnés, souris et mulots se rapprochent des maisons. Ils passent sous une porte de garage mal jointée, par un passage de câble ou une aération, et s’installent dans les doublages et les faux plafonds.',
      'En **immeuble**, la souris circule par les gaines techniques et les vide-ordures. Nous posons des pièges ou des postes verrouillés, puis bouchons les accès avec de la laine métallique ou du mortier : sans fermeture des passages, les souris reviennent.',
    ],
    points: [
      { t: 'Souris dans un pavillon à l’automne', x: 'Piégeage et fermeture des accès sous les portes et autour des câbles.' },
      { t: 'Souris dans un appartement', x: 'Passages de gaines repérés et bouchés, voisins prévenus.' },
      { t: 'Entrepôt ou commerce', x: 'Postes numérotés, suivi et registre.' },
    ],
    faq: [
      { q: 'Souris ou rat : comment savoir ?', a: 'Les crottes de souris mesurent quelques millimètres, celles du rat 1 à 2 cm. Une photo suffit pour identifier.' },
      { q: 'Peut-on traiter sans poison ?', a: 'Oui : pièges mécaniques sécurisés et fermeture des accès, adaptés aux foyers avec enfants ou animaux.' },
      { q: 'Combien coûte une intervention ?', a: 'À partir de 120 € TTC pour un appartement, devis gratuit pour une maison ou un local. Garantie 1 an.' },
    ],
  },
}
