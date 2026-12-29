# Allonger les articles courts du blog, 25/12/2026

Lis d'abord `CONSIGNES.md` (même dossier) en entier : faits autorisés, règles absolues, format des blocs, photos, contrôle. Tu écris du « Type 4 », la suite d'un article existant : `lib/blog-complements/<slug>.ts`. Modèle de qualité : `lib/blog-complements/lerot-grenier-combles.ts`.

## Avant d'écrire
1. Lis l'article entier : `curl -s http://localhost:3141/blog/<slug>` (texte visible) et sa source dans `app/blog/*.ts`. La suite s'ajoute à la fin : rien n'est répété, rien n'est contredit.
2. Lis les articles voisins cités pour ton sujet, et la page service. Une question déjà traitée ailleurs en détail : une phrase et un lien, pas un doublon.
3. Cherche ce que les gens demandent vraiment et que l'article ne dit pas. C'est ta matière.

## Longueur
- **Guide** : 3 000 à 4 000 mots ajoutés, 6 à 9 h2, 8 à 12 questions, 2 à 4 tableaux, 3 à 5 photos nouvelles.
- **Récit de chantier** : 1 600 à 2 600 mots ajoutés, 4 à 6 h2, 6 à 9 questions, 1 ou 2 tableaux, 2 ou 3 photos nouvelles. Le chantier est réel : tu n'ajoutes AUCUN détail sur ce chantier (ni durée, ni client, ni dialogue, ni quantité) qui ne soit pas déjà dans l'article. Tu ajoutes le guide pratique que la situation appelle.
- Si le sujet est épuisé avant le minimum, arrête-toi et dis-le. Aucun remplissage.

## Rappels du gérant
- Musées : aucun appât. Ehpad et lieux qui accueillent des enfants : vapeur ou froid en premier. Curatelle, tutelle : devis adressé au curateur ou au tuteur.
- Ni charpentes ni termites. Pages et textes sur Drancy : jamais « exterminateur ».
- Ne jamais écrire qu'un produit du commerce peut suffire. Garantie 3 mois pour guêpes et frelons, 1 an pour le reste.
- Nid d'oiseau : espèces protégées, renvoyer à la règle officielle, sans conseil d'enlèvement hasardeux.
- Aucun prix au m². Prix « dès X € TTC ».
- Titres h2 différents de ceux des autres articles, souvent la question exacte. Pas de « Conclusion ».

## Leçons du 1er lot (26/12/2026)
- Les 16 suites du 1er lot sont en ligne (`lib/blog-complements/`). Lis celles de ton sujet : ne refais ni leurs h2, ni leurs tableaux, ni leurs questions, fais un lien.
- **Étude citée = conclusion entière.** Si un chiffre semble contredire le suivant, relis la source et dis ce qu'elle conclut vraiment.
- **Légende = ce que l'on voit sur la photo**, rien de plus. Regarde chaque photo avec Read avant d'écrire son alt et sa légende. Photo libre seulement (Wikimedia, crédit), sans marque, sans visage reconnaissable.
- Au moins 2 tableaux, même pour un récit.
- Moins de promesses au nom de l'entreprise : reste sur ce que disent déjà le site et `CONSIGNES.md`. Aucun engagement nouveau sans le signaler dans ton compte rendu.
- Plaques de glu : seulement à l'intérieur ou sous abri, dans un boîtier, relevées chaque jour.
- N'écris jamais « sans risque » pour un traitement. Supprime toute photo téléchargée que tu n'utilises pas.

## Contrôle
`python3 maquettes/outils/contenu-25-12/verif.py lib/blog-complements/<slug>.ts` : zéro ERREUR. Ensuite relis le fichier entier une fois, comme un client.
Ne lance ni build, ni commande Git, ni serveur (celui du port 3141 tourne déjà). N'écris que tes fichiers et tes photos.
Rends en 8 lignes au plus : fichiers, ligne de contrôle, engagements écrits au nom de l'entreprise à faire confirmer, points non vérifiés.

## Lot 3 (décembre 2026) : répondre aux questions longues
- Au moins la moitié des h2 et des questions s'écrivent comme une vraie personne les tape ou les dicte, avec sa situation, et la réponse vient **dès la première phrase**, en gras.
- `lib/blog-questions.ts` et les suites des lots 1 et 2 : ne reprends aucune question déjà traitée, une phrase et un lien suffisent.
- N'invente jamais une statistique de recherche ni « Google dit que ».
