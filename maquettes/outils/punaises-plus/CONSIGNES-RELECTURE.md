# Relecture des fiches punaises de lit par ville
Lis en entier, à l'œil et par tranches (aucun filtre automatique à la place de la lecture), relecture/<lot>.txt : « ## slug », puis Q question / R réponse, puis des phrases SUSPECT à vérifier.
Cherche seulement :
1. réponse qui contredit la question, n'y répond pas, ou commence par le mauvais « Oui » / « Non » (déjà vus : « Dois-je quitter l'appartement ? Oui avec la neige carbonique », « Qui paie ? Non, c'est l'office », « Que valent les fumigènes ? Non : il disperse ») ;
2. faute d'accord, mauvais pronom (« une bombe… il »), phrase bancale, mot en double (« Oui : oui : », « Un an : douze mois : ») ;
3. trace d'un vieux remplacement automatique (« bien des actifs et d'étudiants » doit devenir « bien des actifs et des étudiants », « énormément vivent en maison », « aussi en général que nécessaire »).
Ne touche pas à ce qui est correct : ce n'est pas une révision de style.
Faits : froid et vapeur = on reste chez soi, insecticide = quelques heures dehors ; second passage inclus, environ deux semaines après ; garantie un an ; 290 € TTC studio ou T1, devis gratuit au-delà ; détection canine sur devis ; en location le bailleur paie ; la mairie ne traite pas les logements privés ; une adulte survit plusieurs mois sans repas ; aucun rapport avec la saleté ; péniches habitées traitées. Aucun chiffre ni fait ajouté.
Rends relecture/<lot>.json : tableau JSON de triplets ["slug", "extrait exact à remplacer", "nouveau texte"]. L'extrait figure une seule fois dans la fiche (lib/refonte-punaises.ts, entre la clé du slug et la suivante ; contrôle-le). Mots interdits : INTERDIT dans repet.py. Apostrophes ’ seulement.
Aucun autre fichier modifié, pas de git, pas d'« appliquer » ; outil Bash, sans déléguer. Compte rendu en 5 lignes : nombre de corrections par type, cas douteux.
