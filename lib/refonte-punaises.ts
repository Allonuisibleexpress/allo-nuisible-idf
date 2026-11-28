// Refonte des pages punaises de lit + ville (28/11/2026, demande de l'utilisateur : « recommence pareil que la dératisation
// pour toutes les pages punaises de lit, une par une, en commençant par le 94 ; meilleur contenu SEO que les concurrents ;
// tous les mots-clés ; vidéos, photos, liens, Baromètre »). Même principe que lib/refonte-deratisation.ts : une entrée par
// ville, partie locale écrite à la main, chaque fait vérifié sur la source citée ; blocs communs (intervention, cas,
// qui paie, FAQ) construits par des fonctions pour garder le même niveau de qualité partout.
// Titres de page et H1 inchangés (règle de l'utilisateur) : seuls les sous-titres et le contenu changent.
// Pas de tiret long, pas de chiffre inventé, biocides jamais « naturel / sans danger ».
import type { Source, PhotoVille } from '@/lib/refonte-deratisation'

export type RefontePun = {
  maj: string
  accroche: string
  societe: { titre: string; paras: string[] } // « Société de désinsectisation à … (CP) »
  chiffres: { valeur: string; texte: string; source: Source }[]
  quartiers: { titre: string; intro: string; zones: { nom: string; texte: string; photo?: PhotoVille }[] }
  intervention: { titre: string; etapes: { t: string; x: string }[] }
  cas: { titre: string; cas: { t: string; x: string }[] } // « Exterminateur de punaises de lit à … : les cas les plus fréquents »
  quiPaie: { titre: string; paras: string[] }
  local?: { titre: string; paras: string[] } // partie 100 % locale (transports, lieux de passage, logement)
  faq: { q: string; a: string }[]
  sources: Source[]
}

const W = 'https://commons.wikimedia.org/wiki/File:'

// ── Sources communes ──
export const ANSES_AVIS: Source = { label: 'Anses, avis du 3 juillet 2023 sur les punaises de lit (saisine 2021-SA-0147)', url: 'https://www.vie-publique.fr/files/rapports/fichiers_joints/290435_AVIS.pdf' }
export const STOP_PUNAISES: Source = { label: 'Gouvernement, stop-punaises.gouv.fr (qui paie, recours, 0806 706 806)', url: 'https://stop-punaises.gouv.fr/' }
export const EPA: Source = { label: 'EPA (agence américaine de l’environnement), Bed bugs : appearance and life cycle', url: 'https://www.epa.gov/bedbugs/bed-bugs-appearance-and-life-cycle' }
export const KENTUCKY: Source = { label: 'Université du Kentucky, Bed bugs (fiche ENTFACT-636)', url: 'https://entomology.mgcafe.uky.edu/ef636' }
export const LOI_89: Source = { label: 'Loi n° 89-462 du 6 juillet 1989, article 6 : logement exempt de toute infestation d’espèces nuisibles et parasites (Légifrance)', url: 'https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000509310' }
const geo = (code: string, nom: string): Source => ({ label: `Découpage administratif (Insee), geo.api.gouv.fr : commune ${code}, ${nom}`, url: `https://geo.api.gouv.fr/communes?code=${code}&fields=nom,code,codesPostaux,population,surface` })
const wiki = (titre: string, detail: string): Source => ({ label: `Wikipédia, ${titre} (${detail})`, url: `https://fr.wikipedia.org/wiki/${encodeURIComponent(titre.replace(/ /g, '_'))}` })

// ── Chiffres nationaux réutilisables (Anses) ──
export const C_FOYERS = { valeur: '11 %', texte: 'des ménages français auraient été infestés par des punaises de lit entre 2017 et 2022, selon l’enquête menée pour l’Anses.', source: ANSES_AVIS }
export const C_COUT = { valeur: '866 €', texte: 'dépensés en moyenne par an par ménage infesté, surtout en nettoyage et en traitements qui échouent (Anses).', source: ANSES_AVIS }
export const C_LOCATAIRES = { valeur: 'Locataires', texte: 'être locataire, vivre en appartement ou en logement partagé fait partie des facteurs de risque identifiés par l’Anses.', source: ANSES_AVIS }

// ── Blocs communs ──
export const PU_INTERVENTION = (a: string, cp: string) => ({
  titre: `Traitement des punaises de lit ${a} (${cp}) : notre intervention en 2 passages`,
  etapes: [
    { t: 'Diagnostic et devis', x: 'Photo sur WhatsApp ou visite : nous confirmons qu’il s’agit bien de punaises, repérons les pièces touchées et donnons le **prix avant de venir**. La [détection canine](/blog/detection-canine-punaises-de-lit) est proposée sur devis quand on ne trouve rien.' },
    { t: 'Préparation du logement', x: 'Nous vous envoyons la [check-list de préparation](/blog/preparer-logement-traitement-punaises-de-lit) : linge à 60 °C, sacs fermés, lit et meubles dégagés. C’est la moitié de la réussite.' },
    { t: 'Premier passage', x: '**Cryogénie** (neige carbonique à environ −78 °C), **vapeur sèche** sur la literie et les meubles, et **insecticide professionnel** appliqué par un technicien **Certibiocide** dans les fentes et plinthes quand l’infestation est installée.' },
    { t: 'Second passage et garantie', x: 'Nous revenons **10 à 15 jours** plus tard pour les jeunes punaises sorties des œufs. **Garantie 1 an**, attestation remise. Dès **290 € TTC** pour un studio ou un T1 ([les prix](/tarifs/punaises-de-lit)).' },
  ],
})

export const PU_CAS = (a: string, cp: string, local: { t: string; x: string }) => ({
  titre: `Exterminateur de punaises de lit ${a} (${cp}) : les cas que nous traitons le plus`,
  cas: [
    local,
    { t: 'Retour de voyage, valise, meuble d’occasion', x: 'La cause la plus fréquente : des punaises rapportées dans une valise, un sac ou un meuble acheté d’occasion. Voir [comment attrape-t-on des punaises de lit ?](/blog/comment-attrape-t-on-des-punaises-de-lit).' },
    { t: 'Location courte durée, hôtel, résidence', x: 'Pour un hôte ou un hôtelier, chaque nuit compte : traitement rapide, discret, attestation pour la plateforme ou l’assurance. Voir [punaises de lit en location courte durée](/blog/punaises-de-lit-airbnb-location-courte-duree).' },
    { t: 'Personne âgée, enfants, personne fragile', x: 'Nous privilégions alors la **cryogénie** et la **vapeur sèche**, sans produit sur la literie, comme dans [notre intervention auprès d’une personne âgée à Ivry-sur-Seine](/blog/punaises-de-lit-ivry-sur-seine-personne-agee).' },
    { t: 'Immeuble touché, voisins infestés', x: 'Quand plusieurs logements sont touchés, un traitement isolé tient mal : nous travaillons avec le **syndic** ou le **bailleur** pour traiter les logements voisins et les parties communes.' },
  ],
})

export const PU_QUI_PAIE = (a: string, nom: string, voisins: [string, string][], dep: { slug: string; dans: string }) => ({
  titre: `Société de désinsectisation, propriétaire, syndic : qui paie les punaises de lit ${a}`,
  paras: [
    `En location, c’est en principe le **propriétaire** qui paie : depuis la loi Élan de 2018, l’article 6 de la loi du 6 juillet 1989 impose un logement décent, **exempt de toute infestation d’espèces nuisibles et parasites**. La plateforme officielle **stop-punaises.gouv.fr** précise que le bailleur paie la détection et la désinfestation.`,
    `Locataire ${a}, prévenez votre propriétaire **par écrit**, avec photos et dates. S’il refuse d’agir, vous pouvez faire intervenir une entreprise et demander le remboursement ou la déduction du loyer, saisir la commission départementale de conciliation, et vous renseigner au **0806 706 806** (Info logement indigne). Tout le détail dans [qui paie en location et en copropriété](/blog/nuisibles-location-copropriete-qui-paie).`,
    `Nous intervenons aussi dans les villes voisines de ${nom} : ${voisins.map(([s, n]) => `[punaises de lit à ${n}](/punaises-de-lit/${s})`).join(', ')}, et dans tout le département : [punaises de lit ${dep.dans}](/punaises-de-lit/${dep.slug}). Méthodes, prix et garanties sont détaillés sur notre page [traitement des punaises de lit en Île-de-France](/services/punaises-de-lit).`,
  ],
})

export const PU_FAQ = (a: string, local: { q: string; a: string }[]) => [
  { q: `Combien coûte un traitement des punaises de lit ${a} ?`, a: 'Dès **290 € TTC** pour un studio ou un T1, **2 passages** et **garantie 1 an** compris, prix annoncé avant l’intervention ; devis gratuit pour un logement plus grand. Voir [le prix d’un traitement](/tarifs/punaises-de-lit).' },
  ...local,
  { q: 'Quelle méthode choisir : cryogénie, vapeur ou insecticide ?', a: 'Cela dépend du logement et des occupants. La [cryogénie](/services/cryogenie-punaises-de-lit) et la [vapeur sèche](/blog/vapeur-seche-punaises-de-lit) tuent au contact, sans produit ; l’insecticide professionnel protège les fentes et les plinthes. Nous combinons souvent les deux.' },
  { q: 'Pourquoi deux passages ?', a: 'Les œufs éclosent en **7 à 15 jours** et résistent à la plupart des produits : le second passage élimine les jeunes punaises avant qu’elles ne pondent ([combien de temps pour s’en débarrasser](/blog/punaises-de-lit-combien-de-temps-pour-s-en-debarrasser)).' },
  { q: 'Faut-il jeter son matelas ?', a: 'Rarement : il se traite à la vapeur sèche ou par cryogénie, puis se protège avec une housse intégrale ([faut-il jeter son matelas ?](/blog/punaises-de-lit-faut-il-jeter-son-matelas)).' },
]

export const DEP_94 = { slug: 'val-de-marne', dans: 'dans le Val-de-Marne' }

// ═══ Créteil (94000) ═══
const CRE_GEO = geo('94028', 'Créteil')
const CRE_WIKI = wiki('Créteil', 'quartiers, Choux, université, hôpital Henri-Mondor, métro 8, Créteil Soleil')
const cre = (f: string, alt: string, legende: string, credit: string, licence: string, fichier: string): PhotoVille => ({ src: `/villes/creteil/${f}`, alt, legende, credit, licence, page: W + fichier })

export const REFONTE_PUNAISES: Record<string, RefontePun> = {
  creteil: {
    maj: '2026-11-28',
    accroche: 'Préfecture, université, grand hôpital, tours des Choux et quartiers pavillonnaires : à Créteil, les punaises de lit voyagent avec les étudiants, les patients, les voyageurs et les déménagements. Nous traitons en 2 passages, avec ou sans insecticide.',
    societe: {
      titre: 'Société de désinsectisation à Créteil (94000) : une ville de passage, donc exposée',
      paras: [
        'Créteil compte **93 397 habitants** sur **11,4 km²** (Insee), soit plus de **8 100 habitants au km²**. Préfecture du Val-de-Marne, elle accueille chaque jour des milliers de personnes qui viennent étudier à l’**université Paris-Est Créteil**, se soigner à l’**hôpital Henri-Mondor**, travailler ou faire leurs courses à **Créteil Soleil**. Pour les punaises de lit, qui voyagent dans les sacs, les valises et les meubles, c’est un terrain favorable.',
        'Notre **société de désinsectisation** est installée à Saint-Maurice, à quelques minutes : nous intervenons à Créteil **7 jours sur 7**, en **urgence** si besoin, avec des techniciens certifiés **Certibiocide**. Nous avons notamment traité un appartement de Créteil où [les punaises nichaient au creux des lattes du sommier](/blog/punaises-de-lit-creteil-sommier-lattes), là où une première société n’avait rien trouvé.',
        'Nos autres pages pour la ville : [dératisation à Créteil](/deratisation/creteil), [cafards à Créteil](/cafards/creteil), [souris à Créteil](/souris/creteil), [fourmis à Créteil](/fourmis/creteil).',
      ],
    },
    chiffres: [
      { valeur: '8 100 hab/km²', texte: 'à Créteil (93 397 habitants sur 11,4 km²) : une densité de ville très urbaine, où les punaises passent facilement d’un logement à l’autre.', source: CRE_GEO },
      C_FOYERS,
      C_COUT,
      C_LOCATAIRES,
    ],
    quartiers: {
      titre: 'Punaises de lit à Créteil : où nous intervenons, quartier par quartier',
      intro: 'Des tours des **Choux** au **Mont-Mesly**, de l’**université** à l’**hôpital Henri-Mondor**, jusqu’aux maisons du **Vieux Créteil** : chaque type de logement a ses cachettes et ses risques. Voici ce que nous voyons sur le terrain.',
      zones: [
        {
          nom: 'Les Choux et les grands ensembles',
          texte: 'Les célèbres tours rondes des **Choux**, comme les autres résidences collectives de la ville, partagent **gaines techniques**, **colonnes** et **paliers**. Quand un logement est infesté, les punaises peuvent rejoindre les voisins en longeant les plinthes et les passages de câbles. Nous traitons le logement touché et conseillons le **bailleur** ou le **syndic** sur les appartements voisins à vérifier.',
          photo: cre('choux-de-creteil.jpg', 'Les tours rondes des Choux de Créteil', 'Les tours des **Choux**, symbole architectural de Créteil : en habitat collectif, les punaises circulent par les gaines et les paliers.', 'Paul Fleury', 'CC BY 3.0', 'Les_Choux_de_Cr%C3%A9teil_-_panoramio_(6).jpg'),
        },
        {
          nom: 'L’université Paris-Est Créteil et les logements étudiants',
          texte: 'Autour de l’**université**, desservie par la station **Créteil-Université** du métro 8, beaucoup d’étudiants vivent en **studio**, en **colocation** ou en **résidence**. Meubles d’occasion, matelas récupérés, retours de vacances avec une valise : ce sont des situations où les punaises s’installent vite. Un studio se traite **dès 290 € TTC**, deux passages compris.',
          photo: cre('campus-upec.jpg', 'Bâtiment du campus de l’université Paris-Est Créteil', 'Le campus de l’**université Paris-Est Créteil** : studios, colocations et résidences étudiantes sont souvent touchés par les punaises de lit.', 'Benro94', 'CC BY-SA 4.0', 'Campus_droit_depuis_l%27avenue_du_G%C3%A9n%C3%A9ral_de_Gaulle_1.jpg'),
        },
        {
          nom: 'Henri-Mondor, l’Échat et les logements de passage',
          texte: 'Le **centre hospitalier universitaire Henri-Mondor**, près de la station **L’Échat**, attire patients, familles et soignants, dont certains logent à proximité, parfois en location courte durée. Quand on revient d’un séjour ou qu’on loue un meublé, mieux vaut inspecter le lit à la lampe : coutures du matelas, lattes, tête de lit.',
          photo: cre('hopital-henri-mondor.jpg', 'Le bâtiment principal de l’hôpital Henri-Mondor à Créteil', 'L’**hôpital Henri-Mondor**, à l’Échat : un pôle qui attire patients et familles, et des logements de passage autour.', 'Sam67fr', 'CC BY 2.5', 'Creteil_-_Hopital_Henri_Mondor.jpg'),
        },
        {
          nom: 'Le Mont-Mesly et les quartiers du sud',
          texte: 'Au **Mont-Mesly**, point le plus haut de la ville, immeubles collectifs, commerces et écoles se côtoient. Dans les logements familiaux, les punaises se cachent souvent dans les **lits superposés**, les **canapés-lits** et les **chambres d’enfants**. Nous privilégions alors la **cryogénie** et la **vapeur sèche** sur la literie.',
          photo: cre('mont-mesly-place-abbaye.jpg', 'La place de l’Abbaye, au Mont-Mesly, à Créteil', 'La place de l’Abbaye, au **Mont-Mesly** : dans les logements familiaux, chambres d’enfants et canapés-lits sont à inspecter en priorité.', 'Chabe01', 'CC BY-SA 4.0', 'Place_Abbaye_-_Cr%C3%A9teil_(FR94)_-_2021-03-26_-_2.jpg'),
        },
        {
          nom: 'Le Vieux Créteil et les bords de Marne',
          texte: 'Dans le **Vieux Créteil** et le long de la **Marne**, maisons anciennes et petits immeubles ont souvent des **planchers en bois**, des **plinthes** et des **boiseries** aux nombreuses fentes, où les punaises pondent à l’abri. Le traitement doit y être minutieux, fente par fente, et la vapeur sèche est très utile sur le bois.',
          photo: cre('colombier-vieux-creteil.jpg', 'Le colombier du Vieux Créteil', 'Le colombier, dans le **Vieux Créteil** : dans le bâti ancien, planchers et boiseries offrent de nombreuses fentes aux punaises.', 'Poulpy', 'CC BY-SA 3.0', 'Colombier,_Cr%C3%A9teil_-_01.jpg'),
        },
      ],
    },
    local: {
      titre: 'Créteil, ville de passages : métro, RER, téléphérique et punaises de lit',
      paras: [
        'Les punaises de lit ne volent pas et ne sautent pas : elles **voyagent avec nous**, dans un sac posé sur un siège, une valise, un manteau. Créteil est traversée par la **ligne 8 du métro**, en aérien, avec **quatre stations** sur la commune (L’Échat, Université, Préfecture, et Pointe du Lac, ouverte en 2011), reliée depuis 2025 au **téléphérique Câble 1**. Au sud, la gare de **Créteil-Pompadour** est desservie par le **RER D**, et la gare **Saint-Maur-Créteil** du RER A est toute proche. Le **TVM** relie ces pôles entre eux.',
        'Sur ces trajets quotidiens, quelques gestes limitent le risque : ne pas poser son sac par terre ni sur les sièges, et, au retour d’un voyage ou d’un séjour à l’hôpital, ouvrir sa valise sur un sol carrelé et laver le linge à 60 °C. Voir [punaises de lit dans les transports en commun](/blog/punaises-de-lit-transports-en-commun).',
        'À Créteil, nous voyons aussi beaucoup de **déménagements** : étudiants qui arrivent à la rentrée, familles qui changent de logement, logements remis en location. Un meuble ou un matelas d’occasion, un logement mal vérifié entre deux locataires suffisent. Avant d’emménager, inspectez le lit et les plinthes ; si le logement était infesté, c’est au **bailleur** de le faire traiter ([qui paie ?](/blog/nuisibles-location-copropriete-qui-paie)).',
        'Le **Grand Paris Express** doit desservir Créteil avec la **ligne 15 sud**, à la station L’Échat : encore plus de voyageurs de passage, et donc l’intérêt de bons réflexes. Pour les établissements qui accueillent du public (hôtels, résidences, foyers, cabinets), nous proposons des inspections régulières et une [détection canine](/blog/detection-canine-punaises-de-lit) sur devis.',
      ],
    },
    intervention: PU_INTERVENTION('à Créteil', '94000'),
    cas: PU_CAS('à Créteil', '94000', { t: 'Sommier à lattes, cadre de lit en bois', x: 'À Créteil, nous avons trouvé les punaises **dans les trous des lattes** d’un sommier, là où une première société n’avait rien vu : le récit complet et la vidéo sont dans [punaises de lit à Créteil : trouvées dans les sommiers](/blog/punaises-de-lit-creteil-sommier-lattes).' }),
    quiPaie: PU_QUI_PAIE('à Créteil', 'Créteil', [['maisons-alfort', 'Maisons-Alfort'], ['saint-maur-des-fosses', 'Saint-Maur-des-Fossés'], ['bonneuil-sur-marne', 'Bonneuil-sur-Marne'], ['alfortville', 'Alfortville'], ['choisy-le-roi', 'Choisy-le-Roi'], ['limeil-brevannes', 'Limeil-Brévannes']], DEP_94),
    faq: PU_FAQ('à Créteil', [
      { q: 'Intervenez-vous dans les logements étudiants de Créteil ?', a: 'Oui, studios, colocations et résidences, près de l’université Paris-Est Créteil comme ailleurs dans la ville. Un studio se traite dès 290 € TTC, deux passages compris.' },
      { q: 'J’habite aux Choux ou dans un grand ensemble : faut-il prévenir le bailleur ?', a: 'Oui, par écrit : en habitat collectif, les punaises peuvent passer par les gaines et les paliers. Le bailleur doit fournir un logement exempt de nuisibles et peut organiser un traitement des logements voisins.' },
      { q: 'Combien de temps pour venir à Créteil ?', a: 'Notre base de Saint-Maurice est à quelques minutes : nous intervenons 7j/7, souvent rapidement, sans majoration le soir ni le week-end.' },
      { q: 'Peut-on attraper des punaises de lit dans le métro ou le RER à Créteil ?', a: 'C’est possible, comme dans tous les transports : elles voyagent dans les sacs et les vêtements. Ne posez pas votre sac sur les sièges et lavez le linge à 60 °C en cas de doute ([punaises de lit dans les transports](/blog/punaises-de-lit-transports-en-commun)).' },
      { q: 'J’emménage à Créteil dans un logement infesté : que faire ?', a: 'Prévenez le propriétaire par écrit avec photos : il doit fournir un logement exempt de nuisibles (loi du 6 juillet 1989) et payer le traitement. Ne montez pas vos meubles avant le traitement si possible.' },
    ]),
    sources: [CRE_GEO, CRE_WIKI, ANSES_AVIS, STOP_PUNAISES, LOI_89, EPA, KENTUCKY],
  },
}

export const refontePunaises = (slug: string) => REFONTE_PUNAISES[slug]
