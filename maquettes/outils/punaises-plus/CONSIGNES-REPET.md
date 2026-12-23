# Réécrire les phrases communes des fiches punaises (23/12/2026)
But : une phrase présente dans plusieurs villes devient une phrase propre à la ville. Essai Malakoff : 21 % de texte commun avant, 16 % après.
Ville par ville, depuis maquettes/outils/punaises-plus :
1. `python3 repet.py liste <slug>` : phrases numérotées (section, nombre de villes qui les partagent). `python3 infos.py <slug>` pour les faits locaux.
2. Écrire repet/<slug>.json : {"1": "nouvelle phrase", ...}, toutes les phrases, dans l'ordre. Modèle : repet/fait/malakoff.json.
3. `python3 repet.py verif <slug>` jusqu'à OK, puis relire à voix haute. NE PAS lancer « appliquer » (la session principale s'en charge).
Règles :
- Même information, même sens, même longueur ou un peu plus ; mots, ordre et image différents. Pas de simple permutation de synonymes, pas de canevas d'une ville à l'autre.
- Aucun fait, chiffre, délai, prix ou prestation ajouté. Un détail local seulement s'il figure dans infos.py ou la page.
- Garder les liens (mêmes adresses, texte du lien libre), les mots-clés en gras (société ou entreprise de désinsectisation, exterminateur, traitement, urgence, élimination, Certibiocide) et −78 °C, 60 °C, 0806 706 806, etc.
- Section `faq` : la phrase suit une question, commencer par la même réponse (oui, non, durée). Section `quiPaie` courte : c'est un sous-titre. `etapes`, `faire`, `eviter`, `items`, `liste` : style bref.
- Interdits : tirets longs, italique, guillemets droits, apostrophe droite (utiliser ’), souvent, la plupart, nombreux, beaucoup, fréquent, majorité, presque toujours, tant de, volontiers, autant de, « naturel », « sans danger », « non toxique », « jour même », toute société ou personne nommée.
