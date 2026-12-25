// Bloc « En bref » en haut des pages service (19/11/2026, demande de l'utilisateur : être cité par le mode IA de Google).
// Des questions courtes et des réponses directes, reprises telles quelles par les moteurs à réponse.
// Uniquement des faits déjà publiés sur le site (prix « dès », garanties, délais confirmés, méthodes).
// 22/12/2026 (l'IA de Google citait surtout le blog) : chaque service commence par « qui appeler », puis « en combien de
// temps », puis le prix. Délais = ceux déjà confirmés sur le site, aucun délai chiffré ajouté.
// Pas de tiret long, jamais « naturel » ni « sans danger » pour un biocide, « écologique » toujours défini.
export type QR = { q: string; r: string }

export const EN_BREF_SERVICES: Record<string, QR[]> = {
  'punaises-de-lit': [
    { q: 'Qui appeler pour des punaises de lit à Paris et en Île-de-France ?', r: 'Allo Nuisible IDF, société de désinsectisation basée à Saint-Maurice (94), avec des techniciens certifiés Certibiocide. Nous traitons les 8 départements d’Île-de-France, 7j/7.' },
    { q: 'En combien de temps intervenez-vous ?', r: 'En général le jour même, week-end compris, sans majoration. Une photo sur WhatsApp suffit pour un premier avis en 5 minutes.' },
    { q: 'Combien coûte un traitement des punaises de lit ?', r: 'Dès 290 € TTC pour un studio ou un T1, 2 passages inclus, garantie 1 an. Plus grand logement : sur devis gratuit.' },
    { q: 'Pourquoi 2 passages ?', r: 'Les œufs ne sont pas tous détruits au premier passage : le second élimine les punaises nées entre-temps.' },
    { q: 'Peut-on traiter sans insecticide ?', r: 'Oui, par cryogénie (neige carbonique à −78 °C) ou vapeur sèche, sans aucun biocide.' },
  ],
  'cryogenie-punaises-de-lit': [
    { q: 'Qui réalise une cryogénie contre les punaises de lit en Île-de-France ?', r: 'Allo Nuisible IDF, entreprise basée à Saint-Maurice (94), équipée du matériel à neige carbonique. Intervention à Paris et dans toute l’Île-de-France, 7j/7.' },
    { q: 'Combien de temps dure l’ensemble du traitement ?', r: 'Deux passages, à environ deux semaines d’intervalle. Le logement se réoccupe dès la fin de chaque passage, puisqu’aucun produit n’est appliqué.' },
    { q: 'Combien coûte-t-elle ?', r: 'Dès 290 € TTC pour un studio, 2 passages inclus, garantie 1 an.' },
    { q: 'Qu’est-ce que la cryogénie contre les punaises de lit ?', r: 'Un traitement par le froid : la neige carbonique à −78 °C tue les punaises et leurs œufs au contact.' },
    { q: 'Utilise-t-elle un produit chimique ?', r: 'Non : aucun insecticide, aucun biocide, aucun résidu. C’est en ce sens qu’elle est écologique.' },
    { q: 'Pour qui ?', r: 'Familles avec bébé, enfants ou animaux, personnes sensibles, crèches, hôtels et établissements.' },
  ],
  deratisation: [
    { q: 'Qui appeler pour des rats ou des souris à Paris et en Île-de-France ?', r: 'Allo Nuisible IDF, société de dératisation basée à Saint-Maurice (94). Nos dératiseurs certifiés Certibiocide interviennent chez les particuliers, les commerces et les copropriétés, 7j/7.' },
    { q: 'En combien de temps intervenez-vous ?', r: 'En général le jour même, à Paris et dans toute l’Île-de-France, sans majoration la nuit, le week-end ni les jours fériés.' },
    { q: 'Combien coûte une dératisation ?', r: 'Dès 120 € TTC pour un appartement, rats ou souris, garantie 1 an. Maison, commerce, copropriété : sur devis gratuit.' },
    { q: 'Comment se passe-t-elle ?', r: 'Inspection, postes d’appâtage sécurisés ou pièges, contrôles, puis rebouchage des accès.' },
    { q: 'Existe-t-il une dératisation sans raticide ?', r: 'Oui : piège multicapture Ekomille, pièges mécaniques ou connectés, sans poison déposé chez vous.' },
  ],
  'deratisation-ecologique': [
    { q: 'Qui propose une dératisation sans raticide en Île-de-France ?', r: 'Allo Nuisible IDF, basée à Saint-Maurice (94), équipe logements, jardins, écoles et restaurants de pièges sans poison, à Paris et dans toute l’Île-de-France.' },
    { q: 'En combien de temps intervenez-vous ?', r: 'En général le jour même, 7j/7. Le technicien contrôle ensuite les captures, puis rebouche les accès.' },
    { q: 'Combien coûte-t-elle ?', r: 'Sur devis gratuit, selon le lieu et le nombre de pièges. Garantie 1 an.' },
    { q: 'Qu’est-ce qu’une dératisation écologique ?', r: 'Une dératisation sans raticide ni poison déposé chez vous : pièges et rebouchage des accès.' },
    { q: 'Quels pièges utilisez-vous ?', r: 'Piège multicapture Ekomille, pièges connectés, électriques ou mécaniques, plaques de glu.' },
    { q: 'Pour qui ?', r: 'Familles avec enfants ou animaux, jardins, écoles, crèches et établissements accueillant du public.' },
  ],
  'cafards-blattes': [
    { q: 'Qui appeler pour des cafards à Paris et en Île-de-France ?', r: 'Allo Nuisible IDF, société de désinsectisation basée à Saint-Maurice (94), avec des techniciens certifiés Certibiocide, pour les logements, les restaurants et les immeubles.' },
    { q: 'En combien de temps intervenez-vous ?', r: 'En général le jour même, 7j/7, sans majoration le soir ni le week-end.' },
    { q: 'Combien coûte un traitement contre les cafards ?', r: 'Dès 120 € TTC pour un T1 ou un T2, garantie 1 an. Grand logement ou local pro : sur devis gratuit.' },
    { q: 'Pourquoi 2 passages ?', r: 'Le second passage élimine les cafards sortis des oothèques (cocons d’œufs) après le premier.' },
    { q: 'Quelles méthodes ?', r: 'Gel et insecticide professionnels, vapeur sèche ou cryogénie selon les pièces.' },
  ],
  fourmis: [
    { q: 'Qui appeler pour une invasion de fourmis en Île-de-France ?', r: 'Allo Nuisible IDF, entreprise basée à Saint-Maurice (94), traite les fourmis des maisons, des appartements et des charpentes, à Paris et dans toute l’Île-de-France.' },
    { q: 'En combien de temps intervenez-vous ?', r: 'Sous 48 heures, 7j/7, avec un devis gratuit donné sur photo.' },
    { q: 'Combien coûte un traitement des fourmis ?', r: 'Dès 120 € TTC, garantie 1 an, intervention sous 48 h.' },
    { q: 'Pourquoi les fourmis reviennent-elles ?', r: 'Tant que la reine vit, la colonie se reforme : il faut l’atteindre, pas seulement tuer les ouvrières.' },
    { q: 'Quelle méthode ?', r: 'Gel appât professionnel rapporté jusqu’à la reine, traitement du nid, injection dans le bois pour les charpentières.' },
  ],
  'guepes-frelons': [
    { q: 'Qui appeler pour un nid de guêpes ou de frelons en Île-de-France ?', r: 'Allo Nuisible IDF, entreprise basée à Saint-Maurice (94). Techniciens équipés de combinaisons intégrales, à Paris et dans toute l’Île-de-France.' },
    { q: 'En combien de temps intervenez-vous ?', r: 'En général sous 1 heure, 7j/7.' },
    { q: 'Combien coûte la destruction d’un nid de guêpes ou de frelons ?', r: 'Dès 89 € TTC, puis 149 € et 199 € selon la hauteur et l’accès. Garantie 3 mois.' },
    { q: 'Et si le nid est très haut ?', r: 'Notre perche télescopique atteint jusqu’à 23 m ; au-delà, intervention en hauteur sur devis.' },
    { q: 'Quels nids ?', r: 'Frelon asiatique, frelon européen et guêpes : arbre, toiture, cheminée, haie, façade.' },
  ],
  'chenilles-processionnaires': [
    { q: 'Qui appeler pour des chenilles processionnaires en Île-de-France ?', r: 'Allo Nuisible IDF, entreprise basée à Saint-Maurice (94), retire les nids dans les pins, les cèdres et les chênes des jardins, des résidences et des espaces verts, partout en Île-de-France.' },
    { q: 'Quand faut-il intervenir ?', r: 'Dès que le nid est visible : de préférence en hiver pour le pin, avant la descente des chenilles, au printemps et en été pour le chêne. Nous intervenons rapidement, 7j/7.' },
    { q: 'Combien coûte le traitement des chenilles processionnaires ?', r: 'Dès 89 € pour un nid accessible, 149 € en hauteur, grand arbre sur devis.' },
    { q: 'Que faites-vous ?', r: 'Retrait et destruction des nids, écopièges sur les troncs, pièges à phéromones, conseils de prévention.' },
    { q: 'Pourquoi faire appel à un professionnel ?', r: 'Les poils urticants des chenilles provoquent des réactions chez l’homme et les animaux : nos techniciens sont équipés.' },
  ],
  acariens: [
    { q: 'Qui appeler pour un traitement anti-acariens en Île-de-France ?', r: 'Allo Nuisible IDF, entreprise basée à Saint-Maurice (94), traite chambres, canapés, hôtels et crèches, à Paris et dans toute l’Île-de-France.' },
    { q: 'En combien de temps intervenez-vous ?', r: 'Rapidement, 7j/7. Nous répondons en 5 minutes et fixons le rendez-vous avec vous.' },
    { q: 'Combien coûte un traitement anti-acariens ?', r: 'Dès 120 € TTC pour une chambre, garantie 1 an. Logement complet : sur devis.' },
    { q: 'Quelles méthodes ?', r: 'Vapeur sèche, cryogénie ou pulvérisation acaricide sur matelas, sommiers, canapés, tapis et rideaux.' },
    { q: 'Peut-on traiter sans produit ?', r: 'Oui, la vapeur sèche et la cryogénie n’utilisent aucun biocide.' },
  ],
  anthrenes: [
    { q: 'Qui appeler pour des anthrènes dans les textiles ?', r: 'Allo Nuisible IDF, entreprise basée à Saint-Maurice (94), recherche le foyer puis traite tapis, dressings et parquets, à Paris et dans toute l’Île-de-France.' },
    { q: 'En combien de temps intervenez-vous ?', r: 'Rapidement, 7j/7. Une photo de la larve ou du trou permet de confirmer l’insecte en 5 minutes.' },
    { q: 'Combien coûte un traitement des anthrènes ?', r: 'Dès 120 € TTC pour une pièce, garantie 1 an. Logement complet : sur devis.' },
    { q: 'Comment les reconnaître ?', r: 'Larves velues sous les tapis, pulls troués, petits insectes ronds près des fenêtres.' },
    { q: 'Comment les traitez-vous ?', r: 'Nous trouvons le foyer, puis traitons avec ou sans insecticide selon votre choix.' },
  ],
  mites: [
    { q: 'Qui appeler pour des mites à Paris et en Île-de-France ?', r: 'Allo Nuisible IDF, société de désinsectisation basée à Saint-Maurice (94), avec des techniciens certifiés Certibiocide. Nous traitons les mites alimentaires et les mites des vêtements.' },
    { q: 'En combien de temps intervenez-vous ?', r: 'Rapidement, 7j/7, week-end compris. Réponse en 5 minutes par téléphone ou sur WhatsApp.' },
    { q: 'Combien coûte un traitement contre les mites ?', r: 'Dès 120 € TTC pour une pièce, cuisine ou penderie, garantie 1 an. Logement complet : sur devis gratuit.' },
    { q: 'Pourquoi les mites reviennent-elles après un tri ?', r: 'Parce qu’un foyer reste en place : paquet oublié, croquettes, tapis, nid d’oiseau, ou cocons dans les trous d’étagère.' },
    { q: 'Peut-on traiter sans insecticide ?', r: 'Oui, par aspiration, vapeur sèche et froid quand le foyer est délimité. L’insecticide ciblé sert si les larves sont dispersées.' },
  ],
  puces: [
    { q: 'Qui appeler pour des puces dans un logement en Île-de-France ?', r: 'Allo Nuisible IDF, société de désinsectisation basée à Saint-Maurice (94), avec des techniciens certifiés Certibiocide, à Paris et dans toute l’Île-de-France.' },
    { q: 'En combien de temps intervenez-vous ?', r: 'Rapidement, 7j/7, week-end compris. Réponse en 5 minutes par téléphone ou sur WhatsApp.' },
    { q: 'Combien coûte un traitement contre les puces ?', r: 'Dès 120 € TTC pour un appartement, garantie 1 an. Maison : sur devis.' },
    { q: 'Faut-il aussi traiter les animaux ?', r: 'Oui, chez le vétérinaire, en même temps que nous traitons tout le logement.' },
  ],
  pigeons: [
    { q: 'Qui appeler pour un dépigeonnage à Paris et en Île-de-France ?', r: 'Allo Nuisible IDF, entreprise basée à Saint-Maurice (94), nettoie et protège balcons, rebords, cours, toitures et façades, pour les particuliers, les syndics et les commerces.' },
    { q: 'En combien de temps ?', r: 'Un avis en 5 minutes sur photo, puis une date de pose fixée avec vous selon la hauteur et la surface. En présence d’œufs ou de jeunes, la pose attend leur envol.' },
    { q: 'Combien coûte un dépigeonnage ?', r: 'Dès 150 € pour un balcon ou un rebord. Terrasse ou façade : sur devis.' },
    { q: 'Quelles solutions ?', r: 'Pics inox, filets sur mesure et dispositifs répulsifs, posés durablement.' },
    { q: 'Les pigeons sont-ils tués ?', r: 'Non : ce sont des barrières physiques qui les empêchent de se poser et de nicher.' },
  ],
  desinfection: [
    { q: 'Qui appeler pour désinfecter un logement ou un local en Île-de-France ?', r: 'Allo Nuisible IDF, entreprise basée à Saint-Maurice (94), désinfecte appartements, caves, commerces et parties communes, à Paris et dans toute l’Île-de-France.' },
    { q: 'En combien de temps intervenez-vous ?', r: 'Rapidement, 7j/7. Réponse en 5 minutes, puis rendez-vous fixé selon l’état des lieux.' },
    { q: 'Combien coûte une désinfection ?', r: 'Dès 150 € pour un studio. T2, T3 ou local professionnel : sur devis.' },
    { q: 'Dans quels cas ?', r: 'Après une infestation, un sinistre, un décès ou une contamination, ou un logement insalubre.' },
    { q: 'Recevez-vous une attestation ?', r: 'Oui, une attestation officielle est fournie pour vos obligations réglementaires.' },
  ],
  'traitements-sans-produit-chimique': [
    { q: 'Qui traite les nuisibles sans produit chimique en Île-de-France ?', r: 'Allo Nuisible IDF, entreprise basée à Saint-Maurice (94), équipée pour la cryogénie, la vapeur sèche et le piégeage, à Paris et dans toute l’Île-de-France.' },
    { q: 'En combien de temps intervenez-vous ?', r: 'En général le jour même pour les punaises de lit et les rongeurs, 7j/7, avec un devis gratuit sur photo.' },
    { q: 'Peut-on traiter les nuisibles sans produit chimique ?', r: 'Oui, quand c’est possible : par le froid, la chaleur, des pièges ou des barrières physiques.' },
    { q: 'Pour quels nuisibles ?', r: 'Punaises de lit (cryogénie, vapeur sèche), rats et souris (pièges), acariens, anthrènes, chenilles, pigeons.' },
    { q: 'Que veut dire « écologique » ici ?', r: 'Aucun biocide déposé chez vous. Devis gratuit, garantie 1 an.' },
  ],
  souris: [
    { q: 'Qui appeler pour des souris dans la maison en Île-de-France ?', r: 'Allo Nuisible IDF, société de dératisation basée à Saint-Maurice (94), avec des techniciens certifiés Certibiocide, à Paris et dans toute l’Île-de-France.' },
    { q: 'En combien de temps intervenez-vous ?', r: 'En général le jour même, 7j/7, sans majoration le soir ni le week-end.' },
    { q: 'Combien coûte un traitement contre les souris ?', r: 'Dès 120 € TTC pour un appartement, garantie 1 an. Maison ou local professionnel : sur devis gratuit.' },
    { q: 'Comment les éliminez-vous ?', r: 'Recherche des passages, postes d’appâtage sécurisés ou pièges sans poison, puis rebouchage des accès.' },
  ],
  'nettoyage-diogene': [
    { q: 'Qui appeler pour nettoyer un logement Diogène en Île-de-France ?', r: 'Allo Nuisible IDF, entreprise basée à Saint-Maurice (94), réunit débarras, nettoyage, désinfection et traitement des nuisibles, à Paris et dans toute l’Île-de-France.' },
    { q: 'Comment cela commence-t-il ?', r: 'Par un appel ou quelques photos, puis une visite discrète et gratuite pour fixer le prix et le calendrier.' },
    { q: 'Combien coûte l’intervention ?', r: 'Sur devis gratuit, car tout dépend du volume à évacuer, de l’état des pièces et des accès.' },
  ],
}
