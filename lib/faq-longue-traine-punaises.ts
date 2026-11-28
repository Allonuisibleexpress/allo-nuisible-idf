// FAQ « longue traîne » des pages punaises de lit refondues (28/11/2026) : 10 questions avec la ville quand c'est naturel,
// réponses en deux formulations alternées selon la ville (même principe que lib/faq-longue-traine.ts) pour éviter le texte
// identique. Faits repris de contenus déjà publiés et sourcés (stop-punaises.gouv.fr, université du Kentucky, EPA, Anses).
type Q = { q: string; a: string }
const h = (s: string) => s.split('').reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7)

export function faqLongueTrainePunaises(slug: string, a: string): Q[] {
  const k = h('punaises' + slug) % 2
  const v = (x: [string, string]) => x[k]
  return [
    { q: `Comment savoir si j’ai des punaises de lit ${a} ?`, a: v([
      'Cherchez des piqûres groupées ou alignées au réveil, de petites taches noires sur le matelas et les lattes, des peaux de mue et des insectes plats et bruns de 5 à 7 mm. Envoyez-nous une photo, nous identifions gratuitement ([à quoi ressemble une punaise de lit](/blog/punaise-de-lit-a-quoi-ca-ressemble)).',
      'Les signes les plus fiables sont les taches noires (déjections) dans les coutures du matelas et sur le sommier, les peaux de mue et les punaises elles-mêmes, brunes et plates. Les piqûres seules ne suffisent pas à conclure ([reconnaître les piqûres](/blog/piqures-de-punaises-de-lit)).',
    ]) },
    { q: `Qui paie le traitement des punaises de lit ${a} : le propriétaire ou le locataire ?`, a: v([
      'En principe le propriétaire : le logement doit être exempt de toute infestation d’espèces nuisibles et parasites (loi du 6 juillet 1989, article 6), et stop-punaises.gouv.fr précise que le bailleur paie la désinfestation. Prévenez-le par écrit, avec photos.',
      'Le bailleur, en règle générale : la loi impose un logement exempt de nuisibles et l’État indique que le propriétaire paie la détection et la désinfestation. S’il refuse, le locataire peut faire intervenir une entreprise et demander le remboursement ([qui paie ?](/blog/nuisibles-location-copropriete-qui-paie)).',
    ]) },
    { q: 'Faut-il quitter le logement pendant le traitement ?', a: v([
      'Pendant l’intervention et quelques heures après si un insecticide est utilisé ; avec la cryogénie ou la vapeur sèche, la contrainte est plus faible. Ensuite, continuez à dormir dans votre lit : les jeunes punaises passent sur les zones traitées.',
      'Seulement le temps de l’intervention et d’un court délai d’aération quand un produit est appliqué. Ne partez pas dormir ailleurs : les punaises vous suivraient dans une autre pièce.',
    ]) },
    { q: 'Peut-on affamer les punaises de lit en partant quelques semaines ?', a: v([
      'Non : selon l’université du Kentucky, elles survivent souvent 1 à 4 mois sans repas dans un logement chauffé, et se dispersent vers les logements voisins.',
      'Non. Les adultes tiennent plusieurs mois sans se nourrir (1 à 4 mois en logement chauffé selon l’université du Kentucky) : partir ne fait que déplacer le problème.',
    ]) },
    { q: 'Les punaises de lit peuvent-elles venir de chez le voisin ?', a: v([
      'Oui, en immeuble elles passent par les gaines, les plinthes et les prises. Si les piqûres reviennent après un traitement, prévenez le syndic ou le bailleur pour faire vérifier les logements voisins.',
      'C’est fréquent en habitat collectif : elles longent les plinthes et les passages de câbles. Un traitement coordonné avec les voisins, organisé par le syndic ou le bailleur, est alors le plus efficace.',
    ]) },
    { q: 'Les insecticides du commerce sont-ils efficaces ?', a: v([
      'L’État les juge inefficaces contre les punaises de lit, et certains produits vendus illégalement sont dangereux ([le danger du Sniper 1000](/blog/insecticide-interdit-sniper-1000-danger)). Ils dispersent aussi les punaises et gênent le traitement professionnel.',
      'Non : les bombes et sprays courants ne détruisent pas les œufs et font fuir les punaises dans les autres pièces. Évitez-les, surtout avant notre passage ([préparer son logement](/blog/preparer-logement-traitement-punaises-de-lit)).',
    ]) },
    { q: 'Les œufs de punaises de lit sont-ils détruits par le traitement ?', a: v([
      'La chaleur (vapeur sèche, linge à 60 °C), le froid intense (cryogénie, congélateur 72 heures) les détruisent au contact. Comme certains restent cachés, le second passage élimine les jeunes sortis entre-temps ([œufs de punaises de lit](/blog/oeufs-punaises-de-lit-reconnaitre-eliminer)).',
      'Ils résistent à la plupart des insecticides, mais pas à la vapeur sèche ni à la cryogénie. Le second passage, 10 à 15 jours après, s’occupe de ceux qui auraient échappé au premier.',
    ]) },
    { q: `Proposez-vous la détection canine ${a} ?`, a: v([
      'Oui, sur devis : le chien repère les punaises à l’odeur, utile quand on ne trouve rien ou pour vérifier une pièce après traitement ([la détection canine](/blog/detection-canine-punaises-de-lit)).',
      'Oui, sur devis. Elle sert surtout à localiser un foyer discret, dans un hôtel, une résidence ou un appartement où l’on doute ([détection canine des punaises de lit](/blog/detection-canine-punaises-de-lit)).',
    ]) },
    { q: 'Le traitement est-il possible avec des enfants ou des animaux ?', a: v([
      'Oui. Nous privilégions alors la cryogénie et la vapeur sèche sur la literie, sans produit, et adaptons les consignes. Signalez-nous enfants, animaux, aquarium ou personne fragile dès l’appel.',
      'Oui, en adaptant la méthode : traitement sans produit sur les lits et canapés, et, si un insecticide est nécessaire, application ciblée dans les fentes avec un délai avant de revenir. Prévenez-nous dès l’appel.',
    ]) },
    { q: `Intervenez-vous en urgence ou le week-end ${a} ?`, a: v([
      'Oui, 7 jours sur 7, souvent rapidement, sans majoration le soir, le week-end ni les jours fériés. Envoyez une photo sur WhatsApp pour un diagnostic immédiat.',
      'Oui : nous intervenons tous les jours, au même tarif le week-end et les jours fériés. Appelez le 07 68 07 72 19 ou envoyez une photo, nous vous donnons un créneau.',
    ]) },
  ]
}
