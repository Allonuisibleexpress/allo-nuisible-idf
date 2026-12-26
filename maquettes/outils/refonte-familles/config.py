"""Configuration des familles refondues (18/12/2026) : souris, puces, fourmis, chenilles.
Même modèle que les pages cafards (type RefontePun). Utilisé par infos.py, verif.py, index.py."""
DEPS = {'75': 'paris', '94': 'val-de-marne', '92': 'hauts-de-seine', '93': 'seine-saint-denis', '91': 'essonne',
        '78': 'yvelines', '77': 'seine-et-marne', '95': 'val-d-oise'}
FAMILLES = {
  'souris': {
    'base': '/souris', 'dossier': 'lib/refonte-souris-villes', 'modele': 'lib/refonte-souris.ts', 'const': 'VILLES_REFONTE_SOURIS',
    'societe': 'société de dératisation', 'prix': ['120'],
    'especes': 4,
    'service': '/services/souris', 'tarifs': '/tarifs/deratisation',
    'blog': ['/blog/souris-plaque-engluee-paris-11', '/blog/ou-poser-piege-a-souris', '/blog/souris-dans-les-murs-cloisons',
             '/blog/crottes-de-rat-ou-de-souris-reconnaitre', '/blog/souris-dans-la-cuisine-que-faire', '/blog/rat-ou-souris-comment-reconnaitre',
             '/blog/souris-par-ou-entrent-elles', '/blog/souris-airbnb-saint-maur-des-fosses', '/blog/souris-piege-glu-gite-location',
             '/blog/ultrasons-anti-rongeurs-efficaces', '/blog/nuisibles-location-copropriete-qui-paie', '/blog/leptospirose-ile-de-france-risques-prevention'],
  },
  'puces': {
    'base': '/puces', 'dossier': 'lib/refonte-puces-villes', 'modele': 'lib/refonte-puces.ts', 'const': 'VILLES_REFONTE_PUCES',
    'societe': 'société de désinsectisation', 'prix': ['120'],
    'especes': 4,
    'service': '/services/puces', 'tarifs': '/tarifs/puces',
  },
  'fourmis': {
    'base': '/fourmis', 'dossier': 'lib/refonte-fourmis-villes', 'modele': 'lib/refonte-fourmis.ts', 'const': 'VILLES_REFONTE_FOURMIS',
    'societe': 'société de désinsectisation', 'prix': ['120'],
    'especes': 4,
    'service': '/services/fourmis', 'tarifs': '/tarifs/fourmis',
  },
  'chenilles': {
    'base': '/chenilles-processionnaires', 'dossier': 'lib/refonte-chenilles-villes', 'modele': 'lib/refonte-chenilles.ts', 'const': 'VILLES_REFONTE_CHENILLES',
    'societe': 'société de lutte contre les chenilles', 'prix': ['89', '149'],
    'especes': 4,
    'service': '/services/chenilles-processionnaires', 'tarifs': '/tarifs/chenilles-processionnaires',
  },
  # 25/12/2026 : mites alimentaires et mites des vêtements
  'mites': {
    'base': '/mites', 'dossier': 'lib/refonte-mites-villes', 'modele': 'lib/refonte-mites.ts', 'const': 'VILLES_REFONTE_MITES',
    'societe': 'société de désinsectisation', 'prix': ['120'],
    'especes': 4,
    'service': '/services/mites', 'tarifs': '/tarifs/mites',
  },
}
FAMILLES['pigeons'] = {  # 26/12/2026
    'base': '/depigeonnage', 'dossier': 'lib/refonte-pigeons-villes', 'modele': 'lib/refonte-pigeons.ts', 'const': 'VILLES_REFONTE_PIGEONS',
    'societe': 'société de dépigeonnage', 'prix': ['150', '135'], 'especes': 4, 'minimums': {'dépigeonnage': 10, 'traitement': 3, 'exterminateur': 1},
    'service': '/services/pigeons', 'tarifs': '/tarifs/pigeons',
}
MOTS_INTERDITS = ['naturel', 'non toxique', 'sans danger', 'écolog', ' bio ', 'biologique', 'jour même', 'tenue de ville', 'inoffensi',
  'sans risque', '100 %', 'garanti à vie', 'souvent', 'la plupart', 'nombreu', 'beaucoup', 'fréquent', 'majorit', 'presque toujours',
  'tant d', 'volontiers', 'prix ferme', 'pas un euro de plus', 'éradication définitive', 'passages inclus', 'passage inclus']
