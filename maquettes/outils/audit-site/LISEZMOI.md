# Audit complet du site (créé le 07/12/2026)

À lancer depuis un dossier de travail vide (les résultats y sont écrits), site construit et servi en local sur le port 3123 (`npm run build` puis configuration « idf-audit »).

1. `python3 crawl.py` : parcourt tout le plan du site et les liens découverts, enregistre le HTML dans `html/` et le graphe dans `crawl.json`.
2. `python3 audit.py` : analyse chaque page (titre, description, canonique, H1, données structurées, FAQ, images et fichiers manquants, liens internes, mots interdits, mots-clés, prix) dans `audit.json`.
3. `python3 rapport.py` : résumé des anomalies par famille de pages.
4. `python3 externes.py` : liens externes hors Wikimedia (les sites officiels qui refusent les robots sortent en 403 ou 404 : Légifrance, FTC, CDC).
5. `python3 wiki.py` : existence des pages Wikimedia Commons et Wikipédia citées (lent exprès : un lot toutes les 5 secondes, sinon l'API répond 429).

Les scripts sont à copier dans le dossier de travail : `crawl.py` écrit à côté de lui-même.
