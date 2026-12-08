# Rédiger les textes d'une page « dératisation + ville » (lib/blocs-deratisation/<slug>.json)

Demande du gérant (07/12/2026) : les pages dératisation se ressemblaient trop. Chaque ville reçoit un texte écrit pour elle,
à la main, sans gabarit recopié, avec beaucoup de contenu (plus de mots que les concurrents), rien de bâclé.
Page modèle validée : `lib/blocs-deratisation/creteil.json` (à lire pour le format, le niveau de détail et le ton, JAMAIS pour en reprendre les phrases).

## Ce que vous produisez
Un fichier `lib/blocs-deratisation/<slug>.json` par ville, conforme à `lib/blocs-deratisation/types.ts` :
- `maj` : date du jour (commande `date +%F`).
- `enBref` : 5 lignes. `essentiel` : 7 points commençant par un intitulé en gras.
- `signes` : intro + 6 signes DANS CET ORDRE (des photos fixes les accompagnent) : crottes, trous, terriers, bruits, traces grasses et odeur, objets rongés.
- `urgence` : titre + 3 paragraphes. `intervention` : 4 étapes. 
- `lieux` : intro + 7 lieux DANS CET ORDRE : appartement, maison et jardin, cave et parking, copropriété, restaurant et commerce, entrepôt et bureaux, désinfection.
- `soiMeme` : intro, 5 gestes (`vous`), `quand`. `eco` : un paragraphe sur la dératisation sans biocide dans la ville.
- `pourquoi` : titre + 3 paragraphes (pourquoi des rats dans CETTE ville : géographie, bâti, activités).
- `saisons` : titre, intro, 4 saisons (hiver, printemps, été, automne). `erreurs` : titre, intro, 5 erreurs. `apres` : titre, intro, 5 lieux (prévention après traitement).
- TOUS les départements SAUF le Val-de-Marne (donc 92, 75, 93, 91, 77, 78, 95), deux champs de plus, OBLIGATOIRES (ces sections étaient communes à toutes les villes du département) :
  - `cas` : 5 cas rencontrés par le dératiseur dans la ville (`t` titre, `x` 40 à 70 mots), qui remplacent ceux de la section « Dératiseur à … : les cas que nous rencontrons le plus » du dossier ;
  - `quiFait` : 2 ou 3 paragraphes qui remplacent le texte de la section « qui fait quoi » du dossier (le titre et le bloc de contact de la mairie restent). Reprendre les mêmes faits (règlement, rôle du propriétaire, du syndic, du bailleur, de la mairie, service municipal ou territorial cité dans le dossier) avec une rédaction propre à la ville, et sans recopier la formulation du dossier.
- `prix` : texte simple, sans gras ni lien. `faq` : 20 questions-réponses (réponses de 35 à 70 mots).
Total visé : 4 000 à 4 500 mots par ville. Gras avec `**…**`, liens avec `[texte](/adresse)`.

## Source des faits : le dossier de la ville
`maquettes/outils/derat-blocs/dossiers/<slug>.txt` contient : le titre et le H1 (ne pas y toucher), les sections locales déjà en ligne
(société, quartiers, intervention, cas, qui fait quoi), les liens internes autorisés, et des extraits de l'article Wikipédia de la commune.
- Tout fait local (quartier, rivière, parc, gare, équipement, date, surface, population, distance depuis Saint-Maurice, règlement applicable)
  doit venir du dossier. Tout chiffre que vous écrivez doit figurer tel quel dans le dossier (le contrôle le vérifie).
- Ne rien inventer : pas d'intervention précise (« nous sommes intervenus rue X »), pas de statistique, pas de date de chantier, pas de témoignage.
- Aucune personne, aucune entreprise, aucun média nommé (ni maire, ni architecte, ni enseigne, ni journal). Les noms de lieux sont permis :
  quartiers, rues, cours d'eau, parcs, gares, hôpitaux, universités, équipements publics. Un centre commercial n'est cité que s'il figure déjà dans les sections locales du dossier.
- Aucun lien vers l'extérieur, aucun concurrent cité.
- Les sections locales déjà en ligne restent sur la page : ne les recopiez pas, complétez-les (autres angles, autres détails du dossier).

## Faits techniques autorisés (identiques pour toutes les villes, à reformuler à chaque fois)
- Prix : dès 120 € TTC pour un appartement (rats ou souris) ; maison, copropriété, commerce sur devis gratuit donné avant l'intervention, sur photo. Désinfection dès 150 €. Garantie 1 an.
- Intervention 7j/7, « en général le jour même », sans majoration le soir, le week-end ni les jours fériés. Base à Saint-Maurice (94) ; la distance exacte est dans le dossier (« Basés à X km »).
- Techniciens certifiés Certibiocide. Attestation d'intervention. Véhicule discret sur simple demande (à écrire au moins une fois).
- Méthodes : postes d'appâtage verrouillés (fermés à clé), pièges mécaniques ou connectés, piège multicapture Ekomille sans raticide, rebouchage (laine métallique, grilles sur aérations et soupiraux), visites de contrôle jusqu'à l'arrêt des consommations. Pour les professionnels : postes numérotés, plan de localisation, registre des passages, attestation, passages hors des heures d'ouverture, contrat de suivi.
- Rongeurs : surmulot (rat d'égout, près de l'eau, des caves, des égouts, creuse des terriers, bon nageur), rat noir (bon grimpeur, parties hautes, combles), souris domestique (immeubles, cuisines, cloisons ; passe par un jour de la taille d'un stylo), mulot (entre dans les maisons à l'automne).
- Crottes : rat 1 à 2 cm, souris quelques millimètres. Une femelle surmulot peut se reproduire dès 8 semaines et avoir 3 à 5 portées par an (Ville de Paris). Le rat se reproduit toute l'année.
- Le rat se méfie des objets nouveaux (ne pas déplacer les postes). Les rongeurs s'habituent aux ultrasons. Les incisives poussent en continu (câbles rongés = risque électrique).
- Qui paie : loi du 6 juillet 1989, article 6 (le bailleur doit un logement exempt de nuisibles) ; parties communes à la charge du syndic ou du bailleur ; voie publique = mairie. Règlement sanitaire, selon le département, et UNIQUEMENT sous cette forme :
  - Val-de-Marne (94) : article 119 du règlement sanitaire départemental du Val-de-Marne (arrêté préfectoral du 26 février 1985).
  - Paris (75) : article 119 du règlement sanitaire de Paris (arrêté du 20 novembre 1979).
  - Hauts-de-Seine (92) : « règlement sanitaire départemental des Hauts-de-Seine », SANS numéro d'article pour les rongeurs (aucun texte lisible ne le donne) ; on peut citer les articles 26 et 120 qui interdisent de nourrir les animaux errants, pigeons compris, s'ils figurent dans le dossier.
  - Seine-Saint-Denis (93) : « règlement sanitaire départemental de la Seine-Saint-Denis », SANS numéro d'article.
  - Essonne (91) : « règlement sanitaire départemental de l'Essonne » ; Seine-et-Marne (77) : « règlement sanitaire départemental de Seine-et-Marne » ; Yvelines (78) : « règlement sanitaire départemental des Yvelines » ; Val-d'Oise (95) : « règlement sanitaire départemental du Val-d'Oise ». Toujours SANS numéro d'article.
  - Service municipal ou intercommunal (hygiène, agglomération) : seulement s'il figure dans le dossier comme service compétent pour les rongeurs, et tel qu'il y est écrit.
- La dératisation « écologique » = sans biocide, sans raticide (toujours la définir ainsi).

## Écriture
- Français soigné, phrases courtes et concrètes, vouvoiement, ton d'artisan qui connaît la ville. Chaque paragraphe doit contenir au moins un élément propre à la ville.
- Varier les angles d'une ville à l'autre : ne pas reprendre la construction des phrases de Créteil ni ses images. Les titres (`t`) aussi doivent être reformulés.
- FAQ : au moins 10 questions propres à la ville (quartier, cours d'eau, type d'habitat, équipement, commune voisine, règlement local), les autres couvrant la longue traîne
  (prix, délai, qui paie, locataire, sans poison, animaux, durée, rat ou souris, quel dératiseur, désinfection…) avec une formulation différente de celle de Créteil et une réponse ancrée dans la ville.
- MOTS INTERDITS (le contrôle bloque) : souvent, la plupart, nombreux/nombreuses, beaucoup, fréquent, majorité, presque toujours, tant de, volontiers, autant de.
- Jamais « naturel », « non toxique », « sans danger », « inoffensif », « sans risque ». Jamais de tiret long ni demi-cadratin (virgules ou parenthèses). Apostrophe typographique ’ et guillemets « ».
- Aucun emoji. Aucune fausse preuve sociale. Pas de superlatif publicitaire (« le meilleur », « n° 1 »).
- Mots-clés à placer dans l'ensemble du fichier, sans bourrage : « urgence » 2 ou 3 fois, « exterminateur » exactement 2 fois, « société de dératisation » ou « entreprise de dératisation » 3 à 5 fois,
  « dératiseur » 6 à 9 fois, « traitement » 10 à 16 fois, « véhicule discret » 2 ou 3 fois. Le titre du bloc `urgence` contient « urgence », le nom de la ville et « exterminateur » ou « dératiseur ».
- Liens internes : uniquement ceux de la liste « Liens internes autorisés » du dossier (15 à 32 liens dans le fichier, dont /souris/<slug> si elle existe, /tarifs/deratisation, /services/deratisation-ecologique, /services/desinfection, /professionnels et des articles du blog).
- Cas particulier de Saint-Maurice : notre base est dans la commune même (pas de distance à annoncer).

## Leçons des lots précédents (à respecter strictement)
- Distance depuis Saint-Maurice : celle du dossier, telle quelle ; si le dossier n'en donne pas, écrire seulement « basés à Saint-Maurice (94) », sans chiffre.
- Aucun engagement que le gérant n'a pas confirmé : pas de « nous n'utilisons que des pièges », pas de « aucun frais de déplacement », pas de « nous n'intervenons pas dans… », pas de délai chiffré autre que « en général le jour même », pas de « inclus dans la garantie » ni de « nous revenons gratuitement » au-delà de « garantie 1 an », pas de « le montant ne bouge plus ». Écrire « nous privilégions » plutôt qu'une promesse absolue.
- Aucune intervention inventée, aucun exemple présenté comme un chantier réel, aucune situation chiffrée imaginée (pas de « au quinzième étage d'une tour » si le dossier ne le dit pas).
- Une usine, un magasin, un centre commercial se décrit sans sa marque. Les noms de lieux publics (rues, quartiers, parcs, gares, même s'ils portent le nom d'une personne) sont permis s'ils sont dans le dossier.
- Un chiffre garde le sens exact que lui donne le dossier ; ne pas l'écrire en lettres pour contourner le contrôle. Ne rien déduire que le dossier n'écrit pas : siècle, classement entre communes, propriétaire d'un lieu, espèce de rongeur non citée (lérot, mulot), type d'immeuble (tours, barres).
- Préparer chaque fichier dans un sous-dossier temporaire à soi et ne l'écrire dans lib/blocs-deratisation/ qu'une fois complet : un fichier inachevé fait planter le contrôle des autres rédacteurs, qui travaillent en même temps.
- Longueur réelle attendue : 4 650 à 5 200 mots par fichier (le total « 4 000 à 4 500 » ci-dessus est un minimum dépassé depuis le Val-de-Marne).

## Contrôle obligatoire avant de rendre
`python3 maquettes/outils/derat-blocs/verif.py <slug>` doit afficher `OK` sans ligne `E`. Corriger aussi les lignes `A` (chiffre absent du dossier, mot-clé manquant,
part de texte commune avec une autre ville au-dessus de 12 %, réponse trop courte). Une phrase identique à celle d'une autre ville est une erreur : la réécrire.
Relire ensuite le fichier une fois en entier : chaque phrase doit être vraie, utile et propre à la ville.
Ne modifier aucun autre fichier, ne lancer ni build, ni git, ni mise en ligne, ne pas lancer index.py.
