# Consignes : pages « Dépigeonnage à [ville] » (26/12/2026)

Le propriétaire du site (Allo Nuisible IDF, base à Saint-Maurice, 94) veut une page « dépigeonnage » par ville, originale, longue, sourcée, utile.
**Page modèle : `lib/refonte-pigeons-villes/paris-11.ts`. Lis-la en entier** : structure exacte (type `RefontePun`), longueur, ton. **Tu n'en reprends aucune phrase.**

## Ce que tu produis
Un fichier par ville : `lib/refonte-pigeons-villes/<slug>.ts`, mêmes imports, mêmes champs, `maj: '2026-12-26'`, `faqComplete: true`, `export default fiche`.
Nombre d'éléments : `societe` 3 paragraphes ; `chiffres` 4 (1 ou 2 de la ville) ; `quartiers` 5 zones avec photo ; `especes` 4 (dans l'ordre `PH_BISET`, `PH_RAMIER`, `PH_NID`, `PH_FIENTES`,
avec `{ ...PH_BISET, legende: '…' }`) ; `local` 4 paragraphes ; `intervention` 4 étapes ; `cas` 5 ; `quiPaie` 3 ; `faq` 20 ; `blocs` : essentiel 7, methodes 5, pourquoi 6, attente 5 + 5 + note,
garantie 2, pros 4, prevention 5, urgence 2. N'importe que les constantes utilisées. Chaînes entre apostrophes droites `'…'`, apostrophes typographiques `’` dans le texte **et dans les commentaires d'en-tête**,
sans retour à la ligne. Gras `**…**`, liens `[texte](/chemin)`. Dans `chiffres`, le champ `valeur` et `texte` : pas d'étoiles. `photoVille('<slug>', …)` avec le slug en toutes lettres.

## Données (rien d'autre)
1. `python3 maquettes/outils/refonte-familles/infos.py pigeons <slug>` : population, surface, pages existantes, photos avec crédit. Source : `const GEO = geo('<code>', '<nom>')`. Page département : absente, ne pas lier.
2. Dossier `maquettes/outils/derat-blocs/dossiers/<slug>.txt` : quartiers, bâti, transports. **Tout fait sur la ville vient de là ou de infos.py.** Chiffres Insee : `maquettes/outils/punaises-plus/insee.json`.
3. Faits sur les pigeons autorisés (constantes de source dans `lib/refonte-pigeons-commun.ts`, à mettre dans `sources`) :
   - Ville de Paris (`PARIS_PIGEONS`) : 23 000 bisets estimés dans la capitale, étude 2016-2017 ; jusqu'à 12 kg de fientes par an et par oiseau ; acidité qui attaque la pierre ; fientes, plumes, nids et cadavres
     bouchent gouttières et conduits ; trois espèces (biset, ramier, colombin) ; nourrissage : amende de 135 €.
   - Biset (`WIKI_BISET`) : niche en falaise à l'état sauvage ; en général 2 œufs ; couvaison 16 à 19 jours ; jeunes qui commencent à voler vers 35 à 37 jours ; jusqu'à 7 ou 8 couvées par an ; peut réutiliser le même nid.
   - Ramier (`WIKI_RAMIER`) : plus gros, poitrine rosée, tache blanche de chaque côté du cou, absente chez les jeunes ; niche dans les arbres, de plus en plus en jardinière.
   - Loi (`CODE_ENV`) : l'article L. 424-10 du code de l'environnement interdit de détruire, d'enlever ou d'endommager intentionnellement les nids et les œufs. **Un nid avec œufs ou jeunes ne se touche pas** : pose après l'envol.
     Le nid vide et abandonné du pigeon des villes se retire. Hirondelle, martinet, moineau : protégés, nid compris, on ne ferme rien.
   - Nourrissage (`RSD_120`, `SP_NOURRIR`) : article 120 du règlement sanitaire départemental, interdit de déposer graines ou nourriture qui attirent les pigeons.
   - Santé (`INRS_ZOO`, `AGRI_ORNITHOSE`) : ornithose, infection pulmonaire, par inhalation de poussières de fientes sèches ; humidifier ; limiter les jets haute pression ; gants, combinaison, protection respiratoire (FFP2) ;
     personnes immunodéprimées : ne pas nettoyer. Une petite trace fraîche présente peu de risque. Ne dramatise pas.
   - Location (`SP_LOCATIF`) : nettoyage régulier des terrasses et auvents, dégorgement des gouttières : réparations locatives.
4. L'entreprise (rien de plus) : base à Saint-Maurice ; 7j/7, soirs et week-ends sans majoration ; devis gratuit sur photo (WhatsApp) ou au 07 68 07 72 19 ; **dès 150 € TTC pour un balcon ou un rebord, pose comprise** ;
   terrasse, cour, corniche, façade, toiture, combles : « sur devis » ; **pose garantie un an**, nous revenons ajuster si les oiseaux trouvent un contournement. Méthodes : pics en inox, filet sur mesure tendu sur câble, fil tendu,
   grillage devant une ouverture de combles, nettoyage humide des fientes, désinfection. Hauteur : « l'accès est étudié au devis, nacelle si besoin », **rien de plus** (ni cordiste, ni échafaudage, ni étage maximum, ni délai).

## Règles absolues
- **Original** : aucune phrase reprise du modèle, d'une autre page ni de la page service. **Change l'angle, l'ordre des idées, les titres (H2), les exemples et les questions d'une ville à l'autre**, même dans ton lot. Pars du bâti réel :
  corniches, balcons filants, cours, verrières, gares, viaducs, quais, marchés, tours, toits plats, jardins. Mot-clé « dépigeonnage » ou « pigeons » + la ville dans les titres, code postal là où le modèle l'a.
- **Aucun fait inventé** : ni rue, ni commerce, ni colonie de pigeons (« les pigeons de telle place »), ni chantier, ni proportion (« une fois sur deux »). Dire « un tel décor peut offrir… ». Cas annoncés « situation type », « imaginons ».
- Habitudes des habitants : jamais affirmées ; écrire « si vous… », « quand un balcon reste vide… ».
- Jamais tuer, capturer, empoisonner, stériliser, effaroucher avec un rapace : nous ne le proposons pas. Câble électrifié à basse tension : posé par l’équipe (confirmé le 26/12/2026), sur devis, le citer sobrement. Pas de laser ni d’ultrasons.
- « **exterminateur** » : une fois au moins, uniquement pour dire que ce n'est pas le bon métier (titre de `cas`, reformulé à chaque ville). Jamais « exterminateur » à Drancy.
- **Aucune société, aucun média, aucune personne nommés** (crédits photo exceptés). Pas de rue ni de lieu portant le nom d'une victime. Aucun rapprochement avec une guerre, un attentat ou un drame.
- Pas de tiret long « — » ni « – ». Pas d'emoji.
- **Mots interdits** (contrôlés) : naturel, non toxique, sans danger, inoffensif, sans risque, écologique, bio, « jour même », « 100 % », « prix ferme », **souvent, la plupart, nombreux, beaucoup, fréquent, majorité, presque toujours,
  volontiers, et toute suite « tant d »** (« autant de », « important de », « pourtant de »…). Aucun autre prix que 150 € (et l'amende de 135 €). Aucun prix au mètre, aucune surface à côté d'un prix.
- Ne laisse jamais entendre qu'un produit du commerce suffit. Pas de coulisses (« le dossier », « nos sources »). Pas de Certibiocide ici : aucun biocide insecticide n'est en jeu.
- Mots-clés : **urgence** (3), **dépigeonnage** (10), **société de dépigeonnage** (2), « traitement » (3), « anti-pigeons », « se débarrasser des pigeons ».
- FAQ : 20 questions écrites pour la ville, 8 au moins propres à elle, puis des générales sans redite. Une question sur les communes voisines : cite les **limitrophes** données par infos.py ; ne lie `/depigeonnage/<voisine>` que pour les
  arrondissements de Paris limitrophes (toutes ces pages existeront).
- Liens permis : pages de la ville listées par infos.py, `/services/pigeons`, `/tarifs/pigeons`, `/identifier-nuisible`, `/professionnels`, `/professionnels/coproprietes`, et le blog : `/blog/nid-de-pigeon-balcon-enlever`,
  `/blog/fientes-de-pigeon-dangers-nettoyage`, `/blog/depigeonnage-balcon-filet-nettoyage`, `/blog/nourrir-oiseaux-pigeons-attire-rats`, `/blog/bruits-faux-plafond-quel-animal`, `/blog/nuisibles-location-copropriete-qui-paie`.
- Photos : 5 **différentes** par ville, choisies dans infos.py (jamais « CRÉDIT INTROUVABLE »), de préférence toits, corniches, balcons, cours, places. Jamais de cimetière, mémorial, prison ni lieu de culte. Légende cohérente avec l'image et le texte de la zone.
- Longueur : 4 500 mots au moins.

## Contrôle (obligatoire, avant de rendre)
1. `python3 maquettes/outils/refonte-familles/verif.py pigeons <slugs>` : tout **OK**, recopie sous 10 % (vise moins de 6 %). Puis `relire.py pigeons <slugs>`.
2. `/Users/khloe/.local/node-v22.23.3-darwin-arm64/bin/node maquettes/outils/refonte-familles/syntaxe.js lib/refonte-pigeons-villes` : « syntaxe OK ».
3. `PATH=~/.local/node/bin:$PATH npx tsc --noEmit -p . 2>&1 | grep refonte-pigeons-villes` : aucune ligne.
Relis ensuite tout le texte (orthographe, accords, phrases bancales).
Ne lance **ni build, ni git, ni serveur**, ne touche à **aucun autre fichier** que tes `lib/refonte-pigeons-villes/<slug>.ts` (pas même index.ts). Pas de sous-agent. Aucune recherche en ligne.

## Compte rendu (court)
Par ville : nombre de mots, recopie, et tout fait écarté par prudence.

## Petite couronne (26/12/2026, 2e lot)
- Les 20 pages de Paris sont en ligne : lis aussi une page de Paris au choix pour ne pas la répéter. Liens `/depigeonnage/<voisine>` permis : arrondissements de Paris limitrophes et villes limitrophes de ce lot uniquement :
  creteil, vitry-sur-seine, saint-maur-des-fosses, champigny-sur-marne, ivry-sur-seine, villejuif, boulogne-billancourt, nanterre, asnieres-sur-seine, colombes, courbevoie, rueil-malmaison, levallois-perret, issy-les-moulineaux,
  saint-denis, montreuil, aubervilliers, aulnay-sous-bois, drancy, noisy-le-grand.
- **Hors de Paris** : l'amende de 135 € et le nombre de 23 000 pigeons sont des données de la Ville de Paris. Ne les applique jamais à une autre commune. Pour le nourrissage : article 120 du règlement sanitaire départemental, sans montant.
  Les 12 kg de fientes par an et l'acidité restent citables (« selon la Ville de Paris »).
- Promesses déjà retirées à Paris, à ne pas écrire : escalier ou trottoir protégé, sacs doublés, perçages regroupés, balcon témoin, remise pour une pose groupée, dépose et repose du filet, grille de cheminée, passage « tous les jours », vitrines couvertes,
  photos avant/après fournies, fiche technique remise. La garantie de pose est d'**un an**.
- **Hauteur, confirmé par le propriétaire le 26/12/2026** : l'équipe fait elle-même les toits et les façades, en plus des balcons, fenêtres et cours. On peut l'écrire clairement (« nous intervenons aussi sur les toitures et les façades, sur devis »).
  Le moyen d'accès reste « étudié au devis, nacelle si besoin » : ni cordiste, ni échafaudage, ni étage maximum, ni délai.
