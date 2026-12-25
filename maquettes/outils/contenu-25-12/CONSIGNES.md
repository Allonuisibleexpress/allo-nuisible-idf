# Consignes de rédaction, 25/12/2026 (Allo Nuisible IDF)

Dossier de travail : `/private/tmp/claude-501/s/693816064003/scratchpad/site` (copie Git isolée du site). N'écris QUE tes propres
fichiers. Ne lance ni `npm`, ni `next build`, ni commande Git, ni serveur. Ne modifie aucun fichier existant. N'écris rien ailleurs.

Le but : pour chaque sujet, la page la plus utile, la plus complète et la mieux sourcée de France, en français simple.
Longue parce qu'elle répond à tout, jamais par remplissage. Un lecteur pressé doit trouver sa réponse en haut ;
un assistant IA doit pouvoir citer une phrase telle quelle.

## L'entreprise : seuls faits autorisés
- Allo Nuisible IDF, 6 bis rue du Val d'Osne, 94410 Saint-Maurice. 07 68 07 72 19. Toute l'Île-de-France. Gérant : Houssem Hattab.
- 7j/7 et 24h/24, aucune majoration nuit, week-end, jours fériés. Réponse en 5 minutes. Devis gratuit avant intervention. Plus de 1 500 clients.
- Techniciens titulaires du Certibiocide. Assurance RC Pro. Attestation remise après chaque passage (acceptée comme justificatif en contrôle, sans promettre l'issue du contrôle). Rapport d'intervention (zones, produits, recommandations). Véhicule discret (banalisé) sur demande.
- Garantie 1 an (3 mois pour les nids de guêpes et de frelons). Punaises de lit : 2 passages inclus ; déplacement et devis gratuits, rien à payer si aucune punaise n'est trouvée (punaises seulement).
- Contrats pour professionnels : ponctuel, trimestriel (4 passages par an), mensuel (12 passages par an), toujours « sur devis ».
- Méthodes : gel appât et pulvérisation (cafards), postes d'appâtage sécurisés et fermés à clé, pièges mécaniques ou connectés, piège multicapture Ekomille sans raticide, colmatage des accès, cryogénie (neige carbonique), vapeur sèche, insecticide professionnel, chambre froide à -20 °C (UNIQUEMENT pour les punaises de lit), pics et filets anti-pigeons, perche télescopique jusqu'à 23 m, nacelle si besoin, détection canine des punaises de lit (sur devis), débarras et nettoyage de logements Diogène.
- Prix publics, particuliers, toujours précédés de « dès » ou « à partir de », TTC : dératisation 120 €, cafards 120 €, fourmis 120 €, puces 120 €, acariens 120 €, anthrènes 120 €, mites 120 €, punaises de lit 290 €, guêpes et frelons 89 €, chenilles processionnaires 89 €, pigeons 150 €, désinfection 150 €. Jamais de prix au m² ni de surface à côté d'un prix. Professionnels et contrats : « sur devis ».
- Vrais chantiers que l'on peut citer : foyer d'enfants à Champigny-sur-Marne (punaises, cryogénie), chambre d'hôtel (punaises dans une goulotte électrique, ville non précisée), nid de frelons traité de nuit dans une école, logement Diogène confié par une mairie à Maisons-Alfort (rats, débarras, désinfection), souris à Paris 11e, rats dans une maison de Paris 16e.
- NE JAMAIS inventer : client, témoignage, anecdote, nombre d'interventions dans un secteur, délai, label, certification, partenariat, agrément hospitalier. Ne pas écrire que l'entreprise travaille pour des cliniques ou des hôpitaux. Écrire au conditionnel ou au mode d'emploi (« nous proposons », « le technicien commence par »), pas « nous avons traité 40 restaurants ».

## Règles absolues
1. Chaque chiffre, date, règle de droit, donnée biologique vient d'une source **ouverte et lue par toi** (curl ou agent web-fetch), et la source est dans la liste. Impossible à vérifier : tu l'enlèves.
2. Sources acceptées : textes officiels (Légifrance, EUR-Lex, AIDA Ineris), service-public, ministères, ARS, Anses, ameli, INRS, Santé publique France, Institut Pasteur, INRAE, Muséum, préfectures, mairies, data.gouv.fr, Insee, universités (Kentucky, Californie UC IPM, Cornell…), EPA, CDC, Wikipédia. Jamais une entreprise, un média, un blog, une personne nommée. Aucun concurrent, même sans nom.
   Accès : legifrance.gouv.fr, anses.fr, cdc.gov et ameli.fr bloquent souvent les robots. Ne contourne jamais une protection : prends une autre source qui reprend le texte (service-public, AIDA, vie-publique, EUR-Lex, sites .gouv.fr).
3. Pas de tiret long (— ou –), pas d'émoji, pas de symbole décoratif. Virgules, parenthèses ou deux-points.
4. Biocides : jamais « naturel », « non toxique », « sans danger », « inoffensif », « sans risque ». « Écologique » seulement pour une méthode sans biocide, avec sa définition à côté.
5. N'imite pas un autre site. Tu peux regarder ce qui existe sur le web pour ne rien oublier, mais tout est réécrit, avec un angle et des exemples à toi.
6. Zéro répétition : une information est dite une seule fois. Si deux parties se recouvrent, fusionne. Les réponses de FAQ apportent du neuf, elles ne recopient pas le texte.
7. Mots-clés dans des phrases utiles, sans forcer (page de 6 000 à 8 000 mots) : urgence 4 à 6 fois, traitement 15 à 25, « société de / entreprise de dératisation (ou désinsectisation) » 4 à 7, exterminateur 2 à 3, dératiseur ou technicien 8 à 12, plus les mots du sujet.
8. Français clair : phrases courtes, « vous », exemples concrets, pas de jargon sans explication, pas de formules creuses (« il est important de noter », « dans un monde où », « ce n'est pas X, c'est Y » répété). Intertitres percutants, souvent la question exacte tapée sur Google ; la première phrase qui suit répond directement.
9. Jamais de consigne risquée (dosage de biocide, raticide en vrac, mélange de produits). Santé : renvoyer vers un médecin, le 15 ou le centre antipoison.

## Format
Fichier TypeScript : un `import type` si besoin, puis `const x: Type = { … }` et `export default x`. AUCUN autre import, aucune fonction. Chaînes entre guillemets doubles avec apostrophes typographiques ou droites.
Blocs (tableau `blocs` ou `blocks`) : `{ t: 'h2'|'h3'|'p', x }`, `{ t: 'ul'|'ol', items }`, `{ t: 'table', head, rows }`, `{ t: 'callout', tone: 'warn'|'ok'|'info', title, x }`, `{ t: 'img', src, alt, legende, credit, licence, page }`.
Dans le texte : `**gras**` et `[ancre](/chemin)`. PAS de gras ni de lien dans les réponses de FAQ, les titres et les en-têtes de tableau. Le premier bloc de `blocs` est un h2 (pros et services).
Liens internes : 8 à 15 par page, seulement des adresses de `maquettes/outils/contenu-25-12/urls.txt` ou des pages créées aujourd'hui (le contrôle les connaît). Ancres variées et descriptives.
Paragraphes de 40 à 110 mots. Tableaux de 4 à 9 lignes, cellules courtes.

Photos : d'abord celles du site (`public/chantiers`, `public/blog`, `public/piqures`, `public/anthrenes`, `public/rongeurs`…). Pour une photo libre déjà utilisée, retrouve son crédit exact par `grep -rn "nom-du-fichier" app lib`. Les photos de `public/chantiers` sont les nôtres : `credit: 'Allo Nuisible IDF', licence: 'photo de chantier'`, sans `page`, et la légende dit seulement ce que l'on voit. Regarde chaque image avec Read avant de l'utiliser. Photo nouvelle : Wikimedia Commons, licence libre (CC BY, CC BY-SA, CC0, domaine public), 1 200 px de large au plus, à enregistrer dans `public/blog/<nom-descriptif>.jpg`, une à la fois, sans visage reconnaissable, ni marque, ni plaque, ni entreprise du secteur ; retire les métadonnées (`sips` ne suffit pas toujours : `sips -s format jpeg -s formatOptions 70 -Z 1200 entree --out sortie`). Une seule fois chaque photo dans la page.

## Contrôle obligatoire avant de rendre
`python3 maquettes/outils/contenu-25-12/verif.py <ton fichier>` : zéro ERREUR. Traite aussi les « avert. » (un mot à éviter employé dans un sens permis, comme « lumière naturelle » ou « Muséum d'histoire naturelle », peut rester).
Puis relis tout le fichier une fois en entier, comme un client : corrige ce qui sonne creux, répété ou faux.

## Type 1 : page professionnels, `lib/pros/<slug>.ts` (type `FichePro`, `import type { FichePro } from './types'`)
7 500 à 9 500 mots. Lis `lib/pros/types.ts` et `components/PagePro.tsx`. `maj: '2026-12-25'`.
- `h1` + `h1Orange` : accrocheur, avec « dératisation » ou « désinsectisation » et le secteur. `enBref` : 5 à 7 réponses directes avec chiffre ou règle. `chiffres` : 6 à 9 chiffres sourcés (`source` et `href`).
- À couvrir, dans l'ordre qui sert le mieux le secteur, avec des intertitres propres au secteur : ce que la loi exige vraiment (et ce qu'elle n'exige pas) ; qui contrôle et ce qui est demandé ; les nuisibles du secteur et pourquoi là ; zone par zone, où chercher (tableau) ; signes d'alerte selon le métier de chacun ; ce qui se passe quand on en trouve un en pleine activité (procédure heure par heure) ; notre intervention étape par étape dans ce type de lieu ; méthodes et produits selon les personnes et marchandises présentes ; plan de prévention et calendrier sur l'année ; documents à garder (tableau) ; que contient un contrat, comment choisir la fréquence ; qui paie, bailleur ou exploitant ; coût (sur devis, ce qui fait varier) ; erreurs qui coûtent cher ; spécificités en Île-de-France avec données publiques réelles ; liste de contrôle à afficher.
- `faq` : 20 à 26 questions réelles. `voisins` : 3 à 5 slugs parmi restaurants, hotels, commerces-alimentaires, coproprietes, ehpad, ecoles, creches, bureaux, entrepots, pharmacies, musees, universites, piscines, banques. Mets aussi des liens dans le texte vers 2 ou 3 de ces pages (`/professionnels/<slug>`).

## Type 2 : complément d'une page service, `lib/service-complement/<slug>.ts` (`import type { ComplementService } from './types'`)
3 500 à 5 000 mots AJOUTÉS à la page existante. Lis d'abord toute la page existante (`app/services/<slug>/page.tsx`, ses fichiers `lib/…` et le texte affiché : `curl -s http://localhost:3141/services/<slug>`) : le complément ne répète rien de ce qui y est, il ajoute ce qui manque. 6 à 10 h2, 12 à 16 questions nouvelles.

## Type 3 : article de blog, `app/blog/nouveaux/<slug>.ts` (`import type { Article } from '../articles'`)
5 500 à 7 500 mots, 8 à 10 photos, 4 à 6 tableaux, 14 à 18 questions. Modèle de forme : `app/blog/articles-pigeon-plafond.ts` (lis le premier article). `date: '2026-12-25'`, `readMin` = mots / 200. `category` parmi celles qui existent (`grep -ho "category: '[^']*'" app/blog/*.ts | sort | uniq -c`). `tldr` : 90 à 130 mots, réponse complète. `ogImage` : une des photos. `terrain` : ne pas mettre.
Lis les articles voisins du site pour ne pas viser la même question : une page par mot-clé.

## Type 4 : suite d'un article existant, `lib/blog-complements/<slug>.ts` (`import type { ComplementArticle } from './types'`)
2 800 à 4 000 mots AJOUTÉS à la fin de l'article (clé `blocks`). Lis l'article entier d'abord : rien n'est répété. 5 à 8 h2, 8 à 12 questions nouvelles, au moins 2 tableaux et 2 photos nouvelles.

## Ce que tu rends
En français, en 10 lignes maximum : fichiers écrits, la ligne de résultat du contrôle pour chacun, ce que tu n'as pas pu vérifier ou as laissé de côté.
