// Villes mises en avant sous chaque article du blog (25/12/2026, demande de l'utilisateur : que les articles qui ont du trafic
// renvoient vers les pages du même nuisible, d'abord dans les villes les plus peuplées, puis dans les secteurs les plus aisés).
// Classement par population : lib/donnees-locales.ts (Insee). Une ville sans page pour le nuisible est simplement ignorée.
export const PHARES_FIXES = ['paris-15', 'paris-16', 'boulogne-billancourt']
export const GRANDES_VILLES = [
  'paris-20', 'paris-18', 'paris-13', 'paris-19', 'paris-17', 'paris-11', 'paris-12', 'paris-14', 'montreuil', 'nanterre',
  'vitry-sur-seine', 'asnieres-sur-seine', 'creteil', 'colombes', 'aulnay-sous-bois', 'versailles', 'courbevoie',
  'rueil-malmaison', 'champigny-sur-marne', 'saint-maur-des-fosses', 'saint-denis', 'argenteuil', 'aubervilliers',
]
export const SECTEURS_AISES = [
  'neuilly-sur-seine', 'paris-6', 'paris-7', 'paris-8', 'levallois-perret', 'saint-cloud', 'sceaux', 'la-defense',
  'le-vesinet', 'saint-germain-en-laye', 'maisons-laffitte', 'le-chesnay-rocquencourt', 'chatou', 'vincennes', 'saint-mande',
  'nogent-sur-marne',
]
