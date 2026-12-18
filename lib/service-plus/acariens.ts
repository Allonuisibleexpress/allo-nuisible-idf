// Acariens : questions de FAQ supplémentaires, chiffres clés et sources de la page service (refonte du 18/12/2026).
// Page existante : 5 questions (lib/faq-services.ts) + 3 questions de saison (lib/saisons-faq.ts) = 8 ;
// 12 questions ajoutées ici = 20. Tous les chiffres ont été vérifiés sur la source citée le 18/12/2026.
import type { BlocChiffres, BlocSources } from '@/components/ChiffresSources'
import type { SectionGuide } from '@/components/MethodesService'

const WIKI_DPT = 'https://fr.wikipedia.org/wiki/Dermatophagoides_pteronyssinus'
const WIKI_DFA = 'https://fr.wikipedia.org/wiki/Dermatophagoides_farinae'
const WIKI_ALLERGIE = 'https://fr.wikipedia.org/wiki/Allergie_aux_acariens'
const WIKI_ACARIEN = 'https://fr.wikipedia.org/wiki/Acarien'
const WIKI_AOUTAT = 'https://fr.wikipedia.org/wiki/Trombicula_autumnalis'
const WIKI_POU_ROUGE = 'https://fr.wikipedia.org/wiki/Dermanyssus_gallinae'
const SANTE_ACARIENS = 'https://sante.fr/comment-limiter-la-presence-dacariens-dans-son-logement'
const SANTE_GALE = 'https://www.sante.fr/gale-0'
const ARS_GALE = 'https://www.auvergne-rhone-alpes.ars.sante.fr/gale-comment-se-proteger-et-eviter-les-transmissions'
const UKY = 'https://entomology.mgcafe.uky.edu/ef646'
const CLEMSON = 'https://hgic.clemson.edu/factsheet/house-dust-mites/'
const INSERM_ALLERGIES = 'https://www.inserm.fr/dossier/allergies/'
const INSERM_ASTHME = 'https://www.inserm.fr/dossier/asthme/'
const LOI_89 = 'https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000509310'

export const FAQ_PLUS_ACARIENS: { q: string; a: string }[] = [
  {
    q: 'À quoi ressemble un acarien de la poussière ?',
    a: 'C’est un minuscule arachnide à huit pattes, invisible à l’œil nu. Selon Wikipédia, l’adulte de Dermatophagoides pteronyssinus, l’espèce la plus répandue dans la poussière de maison, mesure environ 0,4 mm de long. Son cousin Dermatophagoides farinae, plus fréquent en Amérique du Nord, a une taille proche (de 260 à 400 µm selon le sexe). Les deux se nourrissent des peaux mortes que nous perdons chaque nuit, d’où leur présence dans la literie, les canapés et les tapis.',
  },
  {
    q: 'Combien de temps vit un acarien ?',
    a: 'Quelques semaines à un peu plus de deux mois. D’après Wikipédia, le mâle de Dermatophagoides pteronyssinus vit en moyenne 10 à 19 jours, tandis qu’une femelle fécondée peut vivre jusqu’à 70 jours et pondre de 60 à 100 œufs pendant ses 5 dernières semaines. L’université du Kentucky indique que le passage de l’œuf à l’adulte prend environ un mois dans de bonnes conditions. C’est pourquoi une population se reforme vite si l’humidité et la chaleur restent favorables après le traitement.',
  },
  {
    q: 'Qu’est-ce qui provoque l’allergie aux acariens ?',
    a: 'Ce sont surtout leurs déjections, plus que l’acarien vivant. Selon Wikipédia, un acarien produit environ 2 000 particules fécales en une dizaine de semaines, et ces pelotes mesurent environ 20 µm : assez légères pour se soulever quand on secoue une couette. C’est pour cette raison que nous aspirons avec un filtre HEPA après la vapeur sèche. Le diagnostic d’une allergie et son traitement relèvent toujours d’un médecin ou d’un allergologue.',
  },
  {
    q: 'À partir de quel taux d’humidité les acariens se développent-ils ?',
    a: 'Ils ont besoin d’un air humide, car ils boivent l’humidité ambiante à travers leur peau. L’université du Kentucky situe leurs conditions idéales autour de 70 à 80 % d’humidité relative et précise qu’ils survivent mal en dessous de 50 %. Le service public d’information en santé (sante.fr) indique qu’ils prolifèrent entre 20 et 25 °C. Un hygromètre posé dans la chambre permet de vérifier où vous en êtes, surtout en hiver quand on aère moins.',
  },
  {
    q: 'Les acariens de la poussière piquent-ils ?',
    a: 'Non, les acariens de la poussière ne piquent pas et ne sucent pas le sang. Des boutons au réveil viennent d’autres petites bêtes : punaises de lit, puces, aoûtats ou pou rouge des volailles. Ce dernier, Dermanyssus gallinae, est un acarien de 0,75 à 1 mm selon Wikipédia, qui pique surtout la nuit et peut entrer dans un logement à partir de nids de pigeons. En cas de doute, envoyez-nous une photo : nous vous orientons vers le bon traitement.',
  },
  {
    q: 'Quelle différence entre les acariens et la gale ?',
    a: 'La gale est une maladie de la peau causée par un autre acarien, le sarcopte, qui vit dans l’épiderme. Elle se transmet surtout par contact peau contre peau et donne des démangeaisons plus fortes le soir et la nuit, deux à trois semaines après une première contamination, selon sante.fr. L’ARS Auvergne-Rhône-Alpes rappelle que seul le médecin peut confirmer le diagnostic et prescrire le traitement. Ce n’est pas le travail d’une entreprise de désinsectisation.',
  },
  {
    q: 'Les aoûtats sont-ils des acariens ?',
    a: 'Oui, l’aoûtat (Trombicula autumnalis), aussi appelé rouget, est un acarien dont seule la larve pique. Selon Wikipédia, elle mesure environ 0,2 mm, abonde en fin d’été et en automne dans l’herbe et les jardins, et pique là où la peau est fine ou serrée par les vêtements. Les démangeaisons peuvent durer plusieurs jours, voire plus d’une semaine. Les aoûtats vivent dehors : ils ne s’installent pas dans la literie et ne se traitent pas comme les acariens de la poussière.',
  },
  {
    q: 'Que sont les petits acariens rouges trouvés dans la maison ?',
    a: 'Il peut s’agir de plusieurs espèces sans rapport avec les acariens de la poussière. Près d’une fenêtre ou d’une plante, ce sont souvent des acariens de végétaux, comme le tétranyque tisserand cité par Wikipédia. S’ils piquent la nuit et qu’un nid de pigeons ou un poulailler se trouve à proximité, pensez au pou rouge (Dermanyssus gallinae), qui peut survivre jusqu’à 10 mois dans un poulailler vide selon Wikipédia. Il faut alors traiter aussi la source, par exemple le nid.',
  },
  {
    q: 'Faut-il acheter des housses anti-acariens ?',
    a: 'Oui, c’est l’une des mesures les plus utiles après un traitement. L’université du Kentucky conseille d’envelopper le matelas, le sommier et les oreillers dans des housses imperméables aux allergènes, et l’université Clemson recommande des modèles intégraux à fermeture éclair. La housse enferme les acariens restants et empêche les nouvelles déjections d’atteindre le dormeur. Choisissez-la lavable, lavez-la régulièrement et posez-la juste après notre passage à la vapeur sèche, sur un matelas sec.',
  },
  {
    q: 'La vapeur sèche abîme-t-elle le matelas ?',
    a: 'Non, sur la plupart des matelas en mousse, latex ou ressorts, la vapeur sèche ne laisse ni auréole ni tissu détrempé, car elle contient très peu d’eau. Le technicien vérifie l’étiquette avant de commencer et évite le cuir, certaines matières synthétiques fragiles et les tissus qui craignent la chaleur, traités à la place par cryogénie. Comme aucun produit n’est déposé, vous pouvez refaire le lit avec du linge propre dès que la surface est sèche, en général le jour même.',
  },
  {
    q: 'Quel aspirateur choisir contre les acariens ?',
    a: 'Un aspirateur équipé d’un filtre HEPA, recommandé par sante.fr pour la literie et le matelas. Ce filtre retient les fines particules au lieu de les rejeter dans la pièce, ce qui compte pour les déjections d’acariens. L’université Clemson conseille aussi de jeter le sac après usage, car des acariens peuvent en ressortir. Passez-le lentement sur le matelas, les canapés et les tapis, et dépoussiérez les meubles avec un chiffon microfibre humide plutôt qu’un plumeau.',
  },
  {
    q: 'À quelle température chauffer une chambre contre les acariens ?',
    a: 'À 17 °C la nuit, selon sante.fr, qui recommande aussi 19 à 21 °C dans les pièces occupées la journée. Une chambre plus fraîche et bien aérée est moins accueillante pour les acariens, qui prolifèrent entre 20 et 25 °C. Le même site conseille d’aérer deux fois par jour au moins 10 minutes, fenêtres grandes ouvertes, et de laisser le lit ouvert la journée. Ces gestes prolongent nettement l’effet d’un traitement anti-acariens professionnel.',
  },
]

export const CHIFFRES_ACARIENS: BlocChiffres = {
  titre: 'Acariens de la poussière : 9 chiffres sourcés pour comprendre',
  intro: 'Des données vérifiées auprès d’organismes publics, d’universités et de Wikipédia, pour savoir à quoi l’on s’attaque avant un traitement anti-acariens.',
  items: [
    { valeur: '0,4 mm', texte: 'Longueur d’un acarien adulte de l’espèce Dermatophagoides pteronyssinus : invisible à l’œil nu.', source: 'Wikipédia, Dermatophagoides pteronyssinus', href: WIKI_DPT },
    { valeur: '60 à 100', texte: 'Œufs pondus par une femelle au cours de ses 5 dernières semaines de vie.', source: 'Wikipédia, Dermatophagoides pteronyssinus', href: WIKI_DPT },
    { valeur: '2 000', texte: 'Particules fécales environ produites par un seul acarien : ce sont elles qui portent l’essentiel des allergènes.', source: 'Wikipédia, Dermatophagoides pteronyssinus', href: WIKI_DPT },
    { valeur: '50 %', texte: 'En dessous de ce taux d’humidité relative, les acariens de la poussière survivent mal.', source: 'Université du Kentucky, ENTFACT-646', href: UKY },
    { valeur: '20 à 25 °C', texte: 'Plage de température dans laquelle les acariens prolifèrent, dans un logement chaud, humide et poussiéreux.', source: 'sante.fr (service public d’information en santé)', href: SANTE_ACARIENS },
    { valeur: '2 × 10 min', texte: 'Aérer deux fois par jour au moins 10 minutes, fenêtres grandes ouvertes, pour limiter les acariens.', source: 'sante.fr (service public d’information en santé)', href: SANTE_ACARIENS },
    { valeur: '60 °C', texte: 'Température de lavage conseillée pour la literie : oreillers, couette et housse de matelas.', source: 'sante.fr (service public d’information en santé)', href: SANTE_ACARIENS },
    { valeur: '1 sur 3', texte: 'En France, environ un tiers de la population, enfants et adultes, réagit à au moins un allergène.', source: 'Inserm, dossier Allergies', href: INSERM_ALLERGIES },
    { valeur: '45 %', texte: 'Au moins 45 % des jeunes asthmatiques sont allergiques aux acariens de la poussière.', source: 'Université du Kentucky, ENTFACT-646', href: UKY },
  ],
}

export const SOURCES_ACARIENS: BlocSources = {
  titre: 'Nos sources sur les acariens',
  intro: 'Chiffres et conseils de cette page, vérifiés le 18/12/2026. Ils ne remplacent pas l’avis d’un médecin.',
  items: [
    { org: 'sante.fr (ministère de la Santé)', titre: 'Comment limiter la présence d’acariens dans son logement ?', href: SANTE_ACARIENS, date: '2025' },
    { org: 'sante.fr (ministère de la Santé)', titre: 'Gale : symptômes, transmission, linge', href: SANTE_GALE },
    { org: 'ARS Auvergne-Rhône-Alpes', titre: 'Gale : comment se protéger et éviter les transmissions', href: ARS_GALE },
    { org: 'Inserm', titre: 'Dossier Allergies', href: INSERM_ALLERGIES },
    { org: 'Inserm', titre: 'Dossier Asthme', href: INSERM_ASTHME },
    { org: 'Université du Kentucky', titre: 'House Dust Mites (ENTFACT-646)', href: UKY },
    { org: 'Université Clemson (HGIC)', titre: 'House Dust Mites', href: CLEMSON },
    { org: 'Wikipédia', titre: 'Dermatophagoides pteronyssinus', href: WIKI_DPT },
    { org: 'Wikipédia', titre: 'Dermatophagoides farinae', href: WIKI_DFA },
    { org: 'Wikipédia', titre: 'Allergie aux acariens', href: WIKI_ALLERGIE },
    { org: 'Wikipédia', titre: 'Acarien', href: WIKI_ACARIEN },
    { org: 'Wikipédia', titre: 'Trombicula autumnalis (aoûtat)', href: WIKI_AOUTAT },
    { org: 'Wikipédia', titre: 'Dermanyssus gallinae (pou rouge)', href: WIKI_POU_ROUGE },
    { org: 'Légifrance', titre: 'Loi n° 89-462 du 6 juillet 1989, article 6', href: LOI_89 },
  ],
}

// 18/12/2026 : sections de guide ajoutées après la mesure du rendu (objectif 5 500 mots visibles).
// Conseils repris de sante.fr et de l'université du Kentucky (déjà vérifiés), aucun nouveau chiffre.
export const GUIDE_PLUS_ACARIENS: SectionGuide[] = [
  {
    titre: 'Chambre d’enfant et acariens : protéger la literie des plus petits',
    texte: [
      'Les enfants passent plus d’heures au lit que les adultes, souvent le nez dans l’oreiller, entourés de **peluches** et parfois sur une **moquette** ou un tapis de jeu. C’est la pièce où nous conseillons de commencer quand un enfant est suivi pour une allergie ou un asthme. Le diagnostic et le suivi restent l’affaire du **pédiatre ou de l’allergologue** : notre rôle se limite à assainir les textiles et à vous aider à garder une chambre peu accueillante pour les acariens.',
      'Dans une chambre d’enfant, nous travaillons **uniquement à la vapeur sèche et à la cryogénie**, sans aucun produit déposé. Le matelas, le sur-matelas, l’oreiller, la tête de lit en tissu et les peluches sont traités dans la même séance, puis le lit est refait avec du linge propre. L’enfant peut dormir dans sa chambre le soir même, une fois les textiles secs.',
    ],
    liste: [
      'Limiter le nombre de **peluches** dans le lit et les laver régulièrement',
      'Préférer un **sol lisse** à la moquette : sante.fr conseille d’éviter moquettes et tapis, surtout dans les chambres',
      'Laver draps, taie, couette et housse de matelas **à 60 °C** si l’étiquette le permet',
      'Poser une **housse intégrale** sur le matelas et l’oreiller après notre passage',
      'Garder la chambre fraîche la nuit (**17 °C** selon sante.fr) et **aérer deux fois par jour**',
    ],
  },
  {
    titre: 'Canapés et tapis : les réservoirs à acariens que l’on oublie',
    texte: [
      'On pense au lit, beaucoup moins au **canapé du salon**. Pourtant, c’est là que l’on fait la sieste, que les enfants jouent et que l’on s’allonge le soir : les peaux mortes s’y accumulent dans les coutures, sous les coussins et dans les jonctions de l’assise. Un **tapis épais** ou une moquette retient la poussière en profondeur, hors de portée d’un aspirateur ordinaire.',
      'Le jour de notre passage, le technicien retire les coussins amovibles, aspire avec un filtre HEPA, puis passe la vapeur sèche sur l’assise, le dossier et les accoudoirs. Pour un **canapé en cuir** ou en tissu fragile, il utilise la cryogénie, qui ne mouille pas et ne chauffe pas. Sur un tapis, il aspire dans les deux sens du poil avant la vapeur. Vous pouvez vous rasseoir dès que le tissu est sec.',
      'Entre deux passages, l’entretien compte autant que l’intervention : aspirer lentement le canapé et les tapis, dépoussiérer avec un **chiffon microfibre humide** et laver housses et plaids aussi souvent que possible. Si vous rénovez une chambre, un parquet ou un sol vinyle remplace avantageusement la moquette.',
    ],
  },
  {
    titre: 'Rez-de-chaussée, logement humide : quand le bâtiment nourrit les acariens',
    texte: [
      'Les acariens boivent l’humidité de l’air à travers leur peau. L’université du Kentucky précise qu’ils **survivent mal sous 50 % d’humidité relative** : un logement humide est donc leur meilleur allié. En **rez-de-chaussée**, au-dessus d’une cave, dans un appartement mal ventilé ou une salle de bains sans fenêtre, l’humidité peut rester élevée toute l’année.',
      'Notre technicien repère les indices pendant l’inspection : condensation sur les vitres le matin, odeur de renfermé, traces noires dans les angles, linge qui sèche à l’intérieur, bouches de ventilation obstruées. Si une **moisissure étendue** ou une **infiltration** apparaît, ce n’est plus seulement une affaire d’acariens : le bailleur ou le syndic doit être prévenu par écrit, photos à l’appui. Sans corriger cette cause, aucun **exterminateur** ne peut garantir un résultat durable.',
    ],
    liste: [
      'Placer un **hygromètre** dans la chambre pour suivre l’humidité',
      '**Aérer deux fois par jour au moins 10 minutes**, fenêtres grandes ouvertes (sante.fr)',
      'Ne pas faire **sécher le linge dans la chambre**',
      'Vérifier que les **bouches de ventilation** ne sont ni bouchées ni encrassées',
      'Laisser le **lit ouvert** la journée pour évacuer l’humidité de la nuit',
    ],
  },
  {
    titre: 'Le jour de l’intervention à la vapeur sèche, heure par heure',
    texte: [
      'Pas besoin de vider la chambre ni de quitter le logement. La veille, retirez le linge de lit et lancez-le **à 60 °C** si l’étiquette le permet, dégagez l’accès au lit, au canapé et aux tapis, et rangez les petits objets posés au sol. Si une personne de la maison est très allergique, elle peut patienter dans une autre pièce pendant l’aspiration, qui remue un peu de poussière.',
      'À son arrivée, le technicien fait un rapide tour des pièces et confirme ce qui est prévu au devis. Il aspire chaque surface avec un filtre HEPA, passe la buse de vapeur sèche lentement sur le matelas recto verso, les coutures, l’oreiller, le sommier, puis le canapé et les tapis. Il ouvre les fenêtres pendant le séchage et vous laisse ses **conseils écrits** et une **attestation d’intervention**.',
      'Comme aucun produit n’est déposé, il n’y a pas de délai de retour : dès que les textiles sont secs, vous refaites le lit avec le linge propre et posez la housse intégrale. Les acariens ne relèvent presque jamais de l’**urgence**, mais une famille qui veut une chambre assainie avant l’arrivée d’un bébé ou le retour d’un enfant peut nous joindre 7j/7 : nous répondons en 5 minutes et fixons souvent le passage rapidement.',
    ],
    encadre: { titre: 'Une chambre dès 120 € TTC', texte: 'Matelas, sommier et oreillers à la vapeur sèche, aspiration HEPA et conseils écrits. Logement complet et professionnels sur devis, devis gratuit.' },
  },
]
