# Pages « acariens » et « anthrènes » par ville, 25/12/2026

Lis d'abord `CONSIGNES.md` (même dossier) : faits autorisés sur l'entreprise, règles absolues, français clair, format des blocs. Ce fichier précise le reste.

Problème à régler : 72 à 75 % du texte de ces pages est le même d'une ville à l'autre. Chaque page reçoit un texte écrit pour elle, qui remplace tous les blocs communs.

## Ce que tu écris
`lib/villes-textile/<acariens|anthrenes>/<slug>.ts`, type `FicheTextile` (`import type { FicheTextile } from '../types'`), `maj: '2026-12-25'` :
- `enBref` : 5 phrases. Le nuisible d'abord, la ville ensuite : réponse directe, méthode, prix « dès 120 € TTC », garantie 1 an, le point propre à la ville.
- `blocs` : 1 700 à 2 300 mots, 6 à 8 h2 (premier bloc : un h2), avec h3, 1 ou 2 tableaux, une liste. À couvrir, dans un ordre et avec des titres DIFFÉRENTS d'une ville à l'autre : où le nuisible s'installe dans les logements de cette ville (type de bâti, époque, sols, humidité, combles, proximité de l'eau ou du bois) ; comment le reconnaître ou le soupçonner ; notre intervention pièce par pièce, adaptée à ce bâti ; avec ou sans produit, comment choisir ; urgence (que faire ce soir) ; professionnels et bâtiments publics de la ville ; après le traitement, mois par mois ou saison par saison ; ce qui fait revenir le problème.
- `faq` : 10 questions propres à la ville ou à une situation qu'on y rencontre, 45 à 80 mots par réponse, ni gras ni lien.
- `sources` : 2 à 5 (`label`, `url`), celles que tu as vraiment utilisées.
Vise 2 400 à 3 000 mots en tout. Liens internes : 4 à 7 (page service, 1 ou 2 autres pages de la même ville, 1 article de blog, 1 ville voisine de la même famille).

## Matière
- Ville : `/Users/khloe/Documents/allo-nuisible-idf/maquettes/outils/derat-blocs/dossiers/<slug>.txt` (dossier déjà sourcé : histoire, quartiers, Insee, bâti). Lecture seule. S'il manque : Wikipédia (curl), geo.api.gouv.fr.
- Ce que la page dit déjà et que tu ne répètes pas : `curl -s http://localhost:3141/<famille>/<slug>` (sections « ce que nous constatons », « chiffres officiels », « ce qui est propre à »).
- Nuisible : `lib/villes-<famille>.ts`, `lib/service-plus/acariens.ts`, articles du blog sur le sujet, puis ameli, université du Kentucky, UC IPM, Wikipédia.
- Acariens : jamais de promesse médicale ; un traitement réduit la population, il ne soigne pas une allergie. Ameli : humidité 40 à 60 %, 18 à 22 °C, aérer 10 min par jour, literie à 60 °C, housses intégrales, filtre HEPA. L'acarien de la poussière ne pique pas.
- Anthrènes : ce sont les larves qui abîment laine, soie, plumes, fourrure ; elles ne mordent pas ; poils pouvant irriter.

## Interdits propres à ces pages
- Aucune phrase reprise d'une ville à l'autre, même en changeant le nom. Ce qui est vrai partout (biologie, conseils ameli) est dit en une phrase, chaque fois autrement, ou renvoyé à la page service. Change l'angle à chaque page : une journée type, un logement type, une saison, un métier, un trajet dans la maison…
- Aucune fausse constatation (« nous voyons souvent à X ») ni faux chantier. Écris ce que le bâti favorise et ce que le technicien vérifie.
- Aucun lien affirmé sans source entre un quartier et une infestation. « Peut », « favorise », « à contrôler ».
- Le nuisible reste le sujet : pas de cours d'histoire locale.

## Contrôle
`python3 maquettes/outils/contenu-25-12/verif.py <fichiers>` : zéro ERREUR (recopie maximale de 2 % avec chaque autre page). Relis chaque texte en entier.
Rends en 6 lignes : pages écrites, résultat du contrôle, points non vérifiés.
