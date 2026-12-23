// Page service /services/punaises-de-lit (23/12/2026) : tableau par département, chiffres clés et sources visibles.
// Insee : dossiers complets des départements (RP 2023, hôtels au 1er janvier 2026), relevés le 23/12/2026.
import type { BlocChiffres, BlocSources } from '@/components/ChiffresSources'

const I = (d: string) => `https://www.insee.fr/fr/statistiques/2011101?geo=DEP-${d}`
const ANSES = 'https://www.vie-publique.fr/files/rapports/fichiers_joints/290435_AVIS.pdf'
const STOP = 'https://stop-punaises.gouv.fr/'
const EPA = 'https://www.epa.gov/bedbugs/bed-bugs-appearance-and-life-cycle'
const KY = 'https://entomology.mgcafe.uky.edu/ef636'
const LOI = 'https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000509310'

export const TABLEAU_PUNAISES = {
  titre: 'Punaises de lit en Île-de-France : ce qui change d’un département à l’autre',
  intro: 'L’Insee ne compte pas les punaises de lit, mais il décrit les logements : appartements mitoyens, locataires, arrivées récentes et chambres d’hôtel. Autant de portes d’entrée possibles, que notre technicien garde en tête au moment du diagnostic.',
  head: ['Département', 'Appartements', 'Ménages locataires', 'Installés depuis moins de 2 ans', 'Chambres d’hôtel', 'Ce que nous vérifions d’abord'],
  rows: [
    ['Paris (75)', '97,0 %', '61,9 %', '171 296 ménages', '87 546', 'Parquets anciens, studios, logements du dessus et du dessous'],
    ['Hauts-de-Seine (92)', '88,1 %', '54,4 %', '94 637 ménages', '17 532', 'Studios meublés, immeubles hauts, valises de déplacement'],
    ['Val-de-Marne (94)', '77,5 %', '54,0 %', '69 531 ménages', '7 965', 'Gaines et paliers, canapés-lits, logements mitoyens'],
    ['Seine-Saint-Denis (93)', '75,7 %', '60,5 %', '71 996 ménages', '12 634', 'Grands immeubles : plan des étages avec le bailleur'],
    ['Yvelines (78)', '58,2 %', '39,8 %', '65 180 ménages', '7 637', 'Chambre d’amis, valises, maisons à étages'],
    ['Val-d’Oise (95)', '56,8 %', '43,6 %', '49 740 ménages', '11 386', 'Bagages au retour de l’aéroport, chambres d’enfants'],
    ['Essonne (91)', '54,3 %', '41,0 %', '59 492 ménages', '6 586', 'Logements d’étudiants, meubles d’occasion'],
    ['Seine-et-Marne (77)', '43,5 %', '37,1 %', '64 024 ménages', '15 304', 'Pavillons, meublés de tourisme, greniers et garages'],
  ],
}

export const CHIFFRES_PUNAISES: BlocChiffres = {
  titre: 'Punaises de lit : 9 chiffres vérifiés pour décider vite et bien',
  intro: 'Taille, ponte, délai d’éclosion, coût pour un foyer : chaque valeur renvoie à l’organisme qui la publie.',
  items: [
    { valeur: '11 %', texte: 'des ménages français auraient été infestés entre 2017 et 2022.', source: 'Anses, avis de 2023', href: ANSES },
    { valeur: '866 €', texte: 'dépensés en moyenne par an par un ménage infesté, surtout en nettoyage et en traitements qui échouent.', source: 'Anses, avis de 2023', href: ANSES },
    { valeur: '1 mm', texte: 'la taille d’un œuf, collé dans une couture, une vis ou une fente de bois.', source: 'EPA, agence américaine de l’environnement', href: EPA },
    { valeur: '5 mues', texte: 'séparent la larve de l’adulte, et chacune demande un repas de sang.', source: 'Université du Kentucky', href: KY },
    { valeur: '200 à 500', texte: 'œufs pondus par une femelle au cours de sa vie : une seule survivante peut tout relancer.', source: 'Wikipédia, Punaise de lit', href: 'https://fr.wikipedia.org/wiki/Punaise_de_lit' },
    { valeur: '1 mois', texte: 'environ de l’œuf à l’adulte entre 21 et 27 °C, la température d’un logement chauffé.', source: 'Université du Kentucky', href: KY },
    { valeur: '171 296', texte: 'ménages parisiens ont emménagé depuis moins de deux ans : autant de lits et de cartons déplacés.', source: 'Insee, Paris, 2023', href: I('75') },
    { valeur: '87 546', texte: 'chambres dans les hôtels de Paris au 1er janvier 2026.', source: 'Insee, Paris', href: I('75') },
    { valeur: '0806 706 806', texte: 'le numéro public d’information pour connaître vos droits face aux punaises de lit.', source: 'stop-punaises.gouv.fr', href: STOP },
  ],
}

export const SOURCES_PUNAISES_SERVICE: BlocSources = {
  items: [
    { org: 'Anses', titre: 'Avis du 3 juillet 2023 sur les punaises de lit (saisine 2021-SA-0147)', href: ANSES },
    { org: 'Anses', titre: 'Les punaises de lit en 13 questions', href: 'https://www.anses.fr/fr/content/les-punaises-de-lit-en-13-questions' },
    { org: 'Anses', titre: 'Punaises de lit : utiliser les produits chimiques en dernier recours', href: 'https://www.anses.fr/fr/content/punaises-de-lit-utiliser-les-produits-chimiques-en-dernier-recours' },
    { org: 'Gouvernement', titre: 'stop-punaises.gouv.fr : reconnaître, traiter, qui paie', href: STOP },
    { org: 'Agence régionale de santé Île-de-France', titre: 'Punaises de lit : prévention, piqûres et traitements', href: 'https://www.iledefrance.ars.sante.fr/punaises-de-lit-en-ile-de-france-prevention-piqures-et-traitements' },
    { org: 'Légifrance', titre: 'Loi du 6 juillet 1989, article 6 : logement exempt de toute infestation', href: LOI },
    { org: 'EPA', titre: 'Bed bugs : appearance and life cycle', href: EPA },
    { org: 'Université du Kentucky', titre: 'Bed bugs, fiche ENTFACT-636', href: KY },
    { org: 'Wikipédia', titre: 'Punaise de lit (biologie, ponte)', href: 'https://fr.wikipedia.org/wiki/Punaise_de_lit' },
    { org: 'Insee', titre: 'Dossier complet, Paris (75)', href: I('75') },
    { org: 'Insee', titre: 'Dossier complet, Hauts-de-Seine (92)', href: I('92') },
    { org: 'Insee', titre: 'Dossier complet, Val-de-Marne (94)', href: I('94') },
    { org: 'Insee', titre: 'Dossier complet, Seine-Saint-Denis (93)', href: I('93') },
    { org: 'Insee', titre: 'Dossier complet, Yvelines (78)', href: I('78') },
    { org: 'Insee', titre: 'Dossier complet, Val-d’Oise (95)', href: I('95') },
    { org: 'Insee', titre: 'Dossier complet, Essonne (91)', href: I('91') },
    { org: 'Insee', titre: 'Dossier complet, Seine-et-Marne (77)', href: I('77') },
  ],
}
