// Fourmis : questions de FAQ supplémentaires, chiffres clés et sources de la page /services/fourmis
// (refonte du 18/12/2026). Chaque chiffre a été vérifié sur la page citée le 18/12/2026.
// Tapinoma magnum : présence non confirmée en Île-de-France (précision du gérant), ne pas l'affirmer.
import type { BlocChiffres, BlocSources } from '@/components/ChiffresSources'

export const FAQ_PLUS_FOURMIS: { q: string; a: string }[] = [
  {
    q: 'Comment trouver un nid de fourmis dans une maison ?',
    a: "En suivant la piste des ouvrières, à contre-sens, jusqu'à leur point d'entrée. L'université du Kentucky conseille de remonter les fourmis vues à l'intérieur jusqu'à l'endroit où elles entrent : seuil, passage de tuyau, fissure, gaine électrique. Observez de préférence le soir, sans laver ni pulvériser la piste. Si vous voyez des fourmis ailées sortir d'une plinthe ou d'un mur, le nid est à l'intérieur. Notre technicien fait ce travail lors de l'inspection, devis gratuit.",
  },
  {
    q: 'Le vinaigre blanc ou le marc de café font-ils partir les fourmis ?',
    a: "Non, pas durablement. Le vinaigre efface la piste odorante pendant quelques heures et le marc de café peut détourner les ouvrières un moment, mais ni l'un ni l'autre n'atteint le nid ou la reine. La colonie trace simplement une nouvelle piste. Le programme UC IPM de l'université de Californie conseille d'essuyer les fourmis à l'eau savonneuse pour effacer leur trace, en complément d'un appât qui, lui, est rapporté à la reine. Seul un traitement de la colonie règle le problème.",
  },
  {
    q: 'Combien de temps vit une reine de fourmi ?',
    a: "Plusieurs années, parfois plusieurs dizaines d'années, d'où l'intérêt de la viser. Selon Wikipédia, une reine de fourmi noire des jardins (Lasius niger) vit environ 20 ans, et le record en laboratoire atteint 28 ans et 8 mois. Tant qu'elle pond, la colonie remplace les ouvrières tuées par un spray. C'est pour cela que notre traitement vise la reine et le couvain : tuer la reine, c'est détruire la colonie.",
  },
  {
    q: 'Les fourmis de maison piquent-elles ou mordent-elles ?',
    a: "La plupart des fourmis que l'on trouve dans les logements franciliens sont surtout gênantes, pas agressives. Une grande fourmi charpentière manipulée peut pincer la peau, sans gravité dans l'immense majorité des cas. L'université du Kentucky rappelle que la majorité des fourmis des jardins ne présentent pas de menace pour les personnes ni les animaux. En cas de réaction importante après une piqûre, consultez un médecin ou appelez le 15.",
  },
  {
    q: 'Que faire contre les fourmis dans un restaurant ou une boulangerie ?',
    a: "Faire intervenir rapidement une entreprise de désinsectisation et tenir un plan de lutte écrit. Le paquet hygiène européen (règlement 852/2004) s'applique à tous les exploitants du secteur alimentaire et prévoit une lutte efficace contre les organismes nuisibles. Nous intervenons avant l'ouverture ou après le service, avec un gel appât posé hors des zones de préparation, un registre des passages et une attestation d'intervention à présenter lors d'un contrôle d'hygiène.",
  },
  {
    q: "La fourmi d'Argentine est-elle présente en Île-de-France ?",
    a: "Elle est surtout connue sur le littoral méditerranéen. Selon Wikipédia, cette fourmi brun pâle de 2,1 à 3 mm, originaire d'Amérique du Sud, forme en Europe une supercolonie de plus de 6 000 km, des côtes italiennes aux côtes atlantiques espagnoles, en passant par la France. Elle a été introduite involontairement par l'homme, notamment par le commerce de plantes. Si vous voyez une fourmi brune très nombreuse, sans nid visible, envoyez-nous une photo : l'identification décide du traitement.",
  },
  {
    q: 'Comment empêcher les fourmis de rentrer dans la maison ?',
    a: "En fermant les entrées et en supprimant ce qui les attire. L'université du Kentucky recommande de calfeutrer les seuils de porte, les fenêtres et les passages de tuyaux et de câbles. L'UC IPM conseille d'éloigner végétation et paillage des murs. Rangez sucre, miel et croquettes dans des boîtes hermétiques, retirez les gamelles la nuit et réparez les fuites. Si une colonie est déjà installée, le colmatage seul ne suffit pas : il faut d'abord la traiter.",
  },
  {
    q: 'Faut-il quitter son logement pendant un traitement anti-fourmis ?',
    a: "En général non, pour un traitement au gel appât. Les gouttes sont posées en petites quantités, dans des recoins hors de portée, et vous restez chez vous. Pour une barrière ou un traitement du nid, le technicien indique la zone à éviter et le délai de retour selon le produit utilisé. Il vous laisse aussi des consignes simples : ne pas laver autour des gouttes, éloigner enfants et animaux des zones traitées, aérer si besoin.",
  },
  {
    q: 'Faut-il traiter tous les appartements quand un immeuble a des fourmis ?',
    a: "Souvent oui, surtout avec la fourmi pharaon. Selon Wikipédia, ses colonies se multiplient par bourgeonnement : de jeunes reines partent avec des ouvrières fonder des nids satellites. Traiter un seul logement laisse la colonie passer par les gaines et les cloisons. Le syndic peut organiser une intervention coordonnée de notre société de désinsectisation, logement par logement et dans les parties communes, avec une attestation pour chacun.",
  },
  {
    q: 'La fourmi Tapinoma magnum est-elle en Île-de-France ?',
    a: "Sa présence n'est pas confirmée en Île-de-France à ce jour, d'après ce que nous constatons sur le terrain. Beaucoup de fourmis noires très nombreuses sont en réalité des espèces courantes. Si vous avez un doute, envoyez-nous une photo nette : notre technicien identifie l'espèce avant tout traitement. Nous détaillons cette espèce dans notre article consacré à Tapinoma magnum.",
  },
  {
    q: 'Faut-il éliminer les fourmis du jardin ?',
    a: "Pas toujours. L'université du Kentucky rappelle que les fourmis aèrent le sol, recyclent les débris et chassent de petits insectes, et que la plupart ne menacent ni les personnes, ni les plantes, ni les bâtiments. Un traitement se justifie quand la colonie entre dans la maison, creuse le bois (fourmis charpentières), soulève les dalles de la terrasse ou protège des pucerons sur vos plantes. Nous traitons alors le nid, pas tout le jardin.",
  },
]

export const CHIFFRES_FOURMIS: BlocChiffres = {
  titre: 'Fourmis : 9 chiffres clés vérifiés',
  intro: 'Les chiffres utiles pour comprendre une colonie de fourmis et choisir le bon traitement. Chaque chiffre renvoie à sa source.',
  items: [
    { valeur: '16 600', texte: 'espèces de fourmis reconnues dans le monde en 2023, et probablement des milliers encore à découvrir.', source: 'Wikipédia, Fourmi', href: 'https://fr.wikipedia.org/wiki/Fourmi' },
    { valeur: '3 à 5 mm', texte: 'taille d’une ouvrière de fourmi noire des jardins (Lasius niger), la fourmi la plus courante dans les jardins et les cuisines.', source: 'Wikipédia, Lasius niger', href: 'https://fr.wikipedia.org/wiki/Lasius_niger' },
    { valeur: '5 000 à 15 000', texte: 'individus dans une colonie de fourmi noire des jardins, selon la période de l’année.', source: 'Wikipédia, Lasius niger', href: 'https://fr.wikipedia.org/wiki/Lasius_niger' },
    { valeur: '28 ans', texte: 'et 8 mois : record de longévité en laboratoire d’une reine de Lasius niger. Tant qu’elle pond, la colonie se reconstitue.', source: 'Wikipédia, Lasius niger', href: 'https://fr.wikipedia.org/wiki/Lasius_niger' },
    { valeur: '1,5 à 2,5 mm', texte: 'taille d’une ouvrière de fourmi pharaon, jaune pâle, qui vit toute l’année dans les immeubles chauffés.', source: 'Wikipédia, Fourmi pharaon', href: 'https://fr.wikipedia.org/wiki/Fourmi_pharaon' },
    { valeur: '1 sur 10', texte: 'hôpitaux d’Angleterre infestés par la fourmi pharaon, selon une enquête de 1984 citée par l’encyclopédie.', source: 'Wikipédia, Fourmi pharaon', href: 'https://fr.wikipedia.org/wiki/Fourmi_pharaon' },
    { valeur: '7 à 15 mm', texte: 'taille d’une ouvrière de fourmi charpentière Camponotus ligniperda (reine : environ 19 mm), présente dans la plupart des régions françaises.', source: 'Wikipédia, Camponotus ligniperda', href: 'https://fr.wikipedia.org/wiki/Camponotus_ligniperda' },
    { valeur: '5 à 10 jours', texte: 'délai indiqué par l’université de Californie pour voir nettement moins de fourmis avec un appât ; la colonie entière peut demander plusieurs semaines.', source: 'UC IPM, Ants (Pest Notes 7411)', href: 'https://ipm.ucanr.edu/home-and-landscape/ants/' },
    { valeur: '6 000 km', texte: 'longueur de la supercolonie européenne de fourmi d’Argentine, des côtes italiennes aux côtes atlantiques espagnoles.', source: 'Wikipédia, Fourmi d’Argentine', href: 'https://fr.wikipedia.org/wiki/Fourmi_d%27Argentine' },
  ],
}

export const SOURCES_FOURMIS: BlocSources = {
  items: [
    { org: 'Wikipédia', titre: 'Fourmi', href: 'https://fr.wikipedia.org/wiki/Fourmi', date: 'consulté le 18/12/2026' },
    { org: 'Wikipédia', titre: 'Lasius niger (fourmi noire des jardins)', href: 'https://fr.wikipedia.org/wiki/Lasius_niger', date: 'consulté le 18/12/2026' },
    { org: 'Wikipédia', titre: 'Fourmi pharaon (Monomorium pharaonis)', href: 'https://fr.wikipedia.org/wiki/Fourmi_pharaon', date: 'consulté le 18/12/2026' },
    { org: 'Wikipédia', titre: 'Camponotus ligniperda (fourmi charpentière)', href: 'https://fr.wikipedia.org/wiki/Camponotus_ligniperda', date: 'consulté le 18/12/2026' },
    { org: 'Wikipédia', titre: 'Fourmi d’Argentine (Linepithema humile)', href: 'https://fr.wikipedia.org/wiki/Fourmi_d%27Argentine', date: 'consulté le 18/12/2026' },
    { org: 'Wikipédia', titre: 'Tetramorium caespitum', href: 'https://fr.wikipedia.org/wiki/Tetramorium_caespitum', date: 'consulté le 18/12/2026' },
    { org: 'Université de Californie, UC IPM', titre: 'Ants, Pest Notes publication 7411', href: 'https://ipm.ucanr.edu/home-and-landscape/ants/' },
    { org: 'Université du Kentucky, département d’entomologie', titre: 'Ant Control for Householders (ENTFACT-619)', href: 'https://entomology.mgcafe.uky.edu/ef619' },
    { org: 'Université du Kentucky, département d’entomologie', titre: 'Carpenter Ants (ENTFACT-603)', href: 'https://entomology.mgcafe.uky.edu/ef603' },
    { org: 'Université du Kentucky, département d’entomologie', titre: 'Termite Control: Answers for Homeowners (ENTFACT-604)', href: 'https://entomology.mgcafe.uky.edu/ef604' },
    { org: 'Université du Kentucky, département d’entomologie', titre: 'Limitations of Home Insect Foggers (ENTFACT-643)', href: 'https://entomology.mgcafe.uky.edu/ef643' },
    { org: 'Université du Kentucky, département d’entomologie', titre: 'Ants in Kentucky Landscapes and Gardens (ENTFACT-458)', href: 'https://entomology.mgcafe.uky.edu/ef458' },
    { org: 'Service-public.fr', titre: 'Logement à louer décent', href: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2042' },
    { org: 'Wikipédia', titre: 'Paquet hygiène (règlement CE n° 852/2004)', href: 'https://fr.wikipedia.org/wiki/Paquet_hygi%C3%A8ne', date: 'consulté le 18/12/2026' },
  ],
}
