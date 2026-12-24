// Villes à mettre en avant pour un nuisible (24/12/2026) : absentes de la première page de Google sur leur requête alors que
// leurs pages sont complètes, elles recevaient 63 à 90 liens internes contre 390 à 800 pour les pages phares.
// Chaque page du même nuisible hors du département les relie, ainsi que les pages des autres nuisibles du même département.
export const PHARES_VILLES: { base: string; slug: string; code: string; texte: string }[] = [
  { base: '/deratisation', slug: 'boulogne-billancourt', code: '92', texte: 'Dératisation à Boulogne-Billancourt' },
  { base: '/punaises-de-lit', slug: 'versailles', code: '78', texte: 'Traitement des punaises de lit à Versailles' },
  { base: '/souris', slug: 'vitry-sur-seine', code: '94', texte: 'Souris à Vitry-sur-Seine' },
]
