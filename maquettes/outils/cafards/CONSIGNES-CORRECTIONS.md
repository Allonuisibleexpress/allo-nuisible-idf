# Corriger les tournures vagues dans les pages cafards du 94 (23/12/2026)
Ces pages sont déjà en ligne et bonnes : on les **retouche**, on ne les réécrit pas. Pour chaque ville de ta liste
(`lib/refonte-cafards-villes/<slug>.ts`, ou l'entrée `creteil` de `lib/refonte-cafards.ts`) :
1. `python3 maquettes/outils/cafards/verif_caf.py <slug>` liste les mots interdits. Trouve **chaque** occurrence (minuscules et majuscules)
   de : souvent, la plupart, nombreu, beaucoup, fréquent, majorit, presque toujours, volontiers, « tant d », « autant d », prix ferme, « – », pas un euro de plus.
2. Lis la phrase entière et **réécris-la à la main** pour que le sens reste juste et le français naturel. Pas de remplacement
   automatique mot à mot, pas de même solution partout. Une fréquence non sourcée devient un fait vérifiable (« peut », « il arrive que »,
   « nous vérifions si… »), un chiffre déjà présent dans la page ou dans l'Insee (`infos_caf.py <slug>`), ou disparaît. Évite de tomber dans une rafale de « peut ».
   « montant de », « important de » contiennent « tant d » : tourne la phrase autrement.
3. Au passage, corrige dans les phrases voisines : une situation inventée présentée comme un vrai client (l'annoncer « exemple type », « situation type »),
   une cause affirmée sans source, une promesse de délai, « le second passage est compris », un conseil au locataire de payer puis d'envoyer la facture ou de suspendre son loyer,
   une prestation en clinique ou hôpital présentée comme acquise (enlever la phrase sur la prestation, garder le repère géographique).
4. Ne change ni les titres principaux déjà corrects, ni les liens, ni les photos, ni les sources, ni les chiffres. Garde les mots-clés
   (urgence ≥ 3, traitement ≥ 15, société de désinsectisation ≥ 2, exterminateur ≥ 2). Ne raccourcis pas la page de plus de 1 %.
5. Mets `maj: '2026-12-23'`.
Travaille via Bash : un script python par ville avec des couples (phrase exacte, phrase réécrite) et une vérification que chaque phrase est trouvée une seule fois.
Contrôle : verif_caf.py **OK** sur toutes tes villes (sauf creteil : cherche les mots toi-même), puis syntaxe.js. Relis chaque phrase modifiée dans son paragraphe.
Ni git, ni build, ni serveur, aucun autre fichier touché. Compte rendu en 6 lignes au plus : nombre de phrases réécrites et ce qui reste douteux.
