// Accueil (25/12/2026) : guide court « reconnaître, comprendre le prix, préparer la visite ». Rien n'y répète la FAQ de l'accueil.
import type { BlocPro } from '@/lib/pros/types'

export const GUIDE_ACCUEIL: BlocPro[] = [
  { t: 'h2', x: 'Quel nuisible avez-vous chez vous ? Les indices qui ne trompent pas' },
  { t: 'p', x: 'La plupart des nuisibles se cachent le jour : on voit leurs traces avant de les voir eux. Regardez la taille, la couleur et surtout **l’endroit** où se trouve l’indice. En cas de doute, une photo envoyée sur WhatsApp suffit à lever l’hésitation, ou utilisez notre page [identifier un nuisible](/identifier-nuisible).' },
  { t: 'table', head: ['Ce que vous voyez', 'C’est probablement', 'Le bon réflexe'], rows: [
    ['Points noirs sur le matelas, boutons alignés au réveil', '[Punaises de lit](/services/punaises-de-lit)', 'Ne changez pas de chambre, vous les emmèneriez'],
    ['Crottes en grain de riz derrière la cuisinière', '[Souris](/services/souris)', 'Cherchez un trou de la taille d’un stylo'],
    ['Bruits lourds la nuit, crottes en noyau d’olive', '[Rats](/services/deratisation)', 'Fermez les poubelles, n’approchez pas la main d’un terrier'],
    ['Insecte brun qui fuit la lumière dans la cuisine', '[Cafards](/services/cafards-blattes)', 'Pas de bombe : elle les disperse dans les gaines'],
    ['Va-et-vient d’insectes rayés sous une tuile ou un volet', '[Guêpes](/blog/nid-de-guepes-que-faire)', 'Ne bouchez pas le trou d’entrée'],
    ['Grosse boule en haut d’un arbre', '[Frelons asiatiques](/services/guepes-frelons)', 'Restez à distance, éloignez les enfants'],
    ['Petits trous dans un pull en laine, larves poilues', '[Anthrènes](/services/anthrenes)', 'Isolez le vêtement dans un sac fermé'],
    ['Papillons beiges près du riz ou de la farine', '[Mites alimentaires](/blog/mites-alimentaires-cuisine)', 'Ouvrez tous les paquets, même neufs'],
    ['Boules de soie blanche dans un pin en hiver', '[Chenilles processionnaires](/services/chenilles-processionnaires)', 'Tenez le chien en laisse, ne touchez pas le nid'],
  ] },
  { t: 'h2', x: 'Pourquoi le problème revient quand on traite seul' },
  { t: 'p', x: 'Un produit du commerce tue ce qu’il touche. Il n’atteint ni les œufs collés dans une fente, ni le nid derrière la cloison, ni la reine sous la dalle. Les survivants changent de cachette, et le voisin du dessus découvre le problème à son tour. Un traitement efficace suit un autre ordre : **trouver le foyer, traiter le foyer, puis fermer le passage**.' },
  { t: 'p', x: 'C’est aussi pour cela que le nombre de passages change d’un nuisible à l’autre. Un nid de guêpes se détruit en une fois. Les punaises de lit demandent un second passage, parce que les œufs pondus avant le premier éclosent ensuite. Un rongeur impose un suivi, le temps de vérifier que plus rien ne bouge.' },
  { t: 'h2', x: 'Votre dératiseur arrive : ce que vous pouvez préparer' },
  { t: 'ul', items: [
    '**Laissez les traces en place** : crottes, mues, insectes morts. Elles guident le technicien plus vite qu’une description.',
    '**Dégagez l’accès** à l’évier, au tableau électrique, aux trappes et aux plinthes, sans vider toute la pièce.',
    '**Signalez** les personnes enceintes, les nourrissons, l’asthme, les animaux et les aquariums : la méthode en dépend.',
    '**Pour les punaises de lit**, ne descendez pas le matelas dans la rue. Il se traite très bien, et vous éviterez d’en semer dans l’escalier.',
    '**En location**, prévenez le propriétaire par écrit avant l’intervention. [Qui paie le traitement](/blog/nuisibles-location-copropriete-qui-paie) dépend de l’origine du problème.',
  ] },
  { t: 'h2', x: 'Maison, appartement, immeuble : le traitement n’est pas le même' },
  { t: 'p', x: 'Dans un **pavillon**, tout se joue autour : pied de mur, garage, combles, jardin, compost. Le technicien fait le tour extérieur avant d’entrer. Dans un **appartement**, il suit les tuyaux, parce que les colonnes d’eau et de chauffage relient les logements entre eux. Dans un **immeuble**, traiter un seul étage déplace le problème : les parties communes et les logements voisins doivent être contrôlés en même temps, avec l’accord du syndic.' },
  { t: 'p', x: 'Vous gérez un commerce, un hôtel, une crèche ou une résidence ? Les horaires, les documents et la prévention changent : tout est expliqué sur nos [pages pour les professionnels](/professionnels), secteur par secteur.' },
]
