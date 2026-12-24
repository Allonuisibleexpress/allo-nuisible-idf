# Règles du 23/12/2026 (chenilles et souris) : prioritaires sur CONSIGNES-chenilles.md et CONSIGNES-souris.md
- `maj: '2026-12-23'`. N'écris que les fichiers de tes villes. Ni git, ni build, ni serveur, ni index.ts, ni autre fichier.
- **Données toutes prêtes** : `/private/tmp/claude-501/s/164254526589/scratchpad/inf/<famille>-<slug>.txt` (sortie d'infos.py + tableaux
  **Insee RP 2023** avec leur source prête à copier dans `sources`). Ne relance pas infos.py. Lis aussi le dossier `maquettes/outils/derat-blocs/dossiers/<slug>.txt`.
- Insee : 2 des 4 `chiffres` et plusieurs phrases viennent de ces tableaux (valeur exacte). Ils mesurent des logements, jamais des nuisibles, ni
  des jardins ou des arbres : ne pas laisser croire l'inverse (« 10 152 maisons » n'est pas « 10 152 jardins »).
- **Longueur : 5 000 mots écrits au moins** (le contrôle compte), sans remplissage. Recopie : viser moins de 6 %.
- **Mots interdits** (le contrôle cherche les lettres) : souvent, la plupart, nombreu, beaucoup, fréquent, majorit, presque toujours, volontiers,
  prix ferme, « — », « – », « tant d » (autant de, pourtant d, montant de, important de, constant d, distant de, restant de…).
- **Exemples inventés** : le titre ou l'introduction de `cas` les annonce comme « situations types » ou « cas types » ; jamais « visites »,
  « enquêtes » ou un récit qui passerait pour un vrai client. Seul chantier réel de chenilles à citer : Versailles (faits-chenilles.md).
- **Lieu précis** (parc, école, rue, résidence, immeuble) : n'affirme rien qui ne soit ni dans le dossier ni dans la fiche, même plausible (« ce parc est planté de
  pins », « caves communes »). Écris-le comme une vérification (« nous regardons si… »), légendes de photos comprises. Ne dis jamais qu'un lieu nommé est infesté.
- **Prestations confirmées** : logements, copropriétés, hôtels, restaurants et commerces, bureaux, foyers, Ehpad, péniches habitées. Écoles et crèches : seulement comme
  gestionnaires possibles d'un site (la page /professionnels les annonce). Rien sur cliniques, hôpitaux, véhicules, caravanes, bateaux de plaisance ; n'écris pas non plus qu'on ne les fait pas.
- **Promesses** : aucun délai chiffré, aucun « en priorité », « examiné en premier », ni suivi, relevé ou rapport que les consignes ne confirment pas.
- **Droit** : prudent. N'attribue pas d'obligation sans source ; conseille l'écrit daté puis l'ADIL ou le conciliateur ; jamais « payez puis envoyez la facture », ni suspendre un loyer.
- FAQ : la première phrase répond vraiment à la question. `tarifsIntro` et `mairieNote` : texte simple, ni `**` ni lien.
- Aucune phrase sur l'état du site (« pas encore de page… »), aucune société, média ou personne nommés, aucun concurrent même évoqué.
- Liens : seulement ceux de la fiche. Page département : seulement si la fiche ne la dit pas ABSENTE.
- **Contrôle** : `python3 maquettes/outils/refonte-familles/verif.py <famille> <tes slugs>` puis
  `~/.local/node-v22.23.3-darwin-arm64/bin/node maquettes/outils/refonte-familles/syntaxe.js lib/refonte-<famille>-villes`. Tous les imports utilisés doivent être déclarés
  (relis ta ligne d'import) ; ne lance pas tsc, il est fait après toi. Puis **relis chaque page en entier** : sens, accords, doublons, faits non sourcés.
- Scripts temporaires : dans le dossier temporaire, avec un slug de tes villes dans le nom.
- Compte rendu : 6 lignes au plus (mots, recopie, faits douteux écartés).
- **Pas de coulisses** : jamais « le dossier », « nos sources ne disent pas », « notre documentation », « nous ne l'inventons pas », « la photo de la fiche ». Si une information manque, n'en parle pas ou invite à vérifier.

# Ajouts du 24/12/2026 pour les PUCES (prioritaires sur CONSIGNES-puces.md)
- `maj: '2026-12-24'`. Fiches : `/private/tmp/claude-501/s/164254526589/scratchpad/inf/puces-<slug>.txt`.
- **Décision du propriétaire** : ne jamais conseiller ni laisser entendre qu'un produit du commerce (fumigène, bombe, poudre, collier, répulsif) peut suffire.
  On peut dire pourquoi un fumigène déçoit (`KENTUCKY_602`), sans inventer de reproche.
- Animal : son traitement relève du **vétérinaire**, nous ne le traitons pas. Aucun nom de médicament ni conseil de dose. Santé humaine : en cas de réaction, médecin ou pharmacien.
- Aucune promesse de prix en plus de « dès 120 € TTC pour un appartement », ni « second passage compris ou gratuit », ni règle de garantie en cas de vente ou de déménagement.
- Aucun récit présenté comme vrai (« nos clients de… », « nous avons vu… ») : « exemple type », « situation type », « imaginons ».
- Photos : **ouvre chaque photo choisie** (public/villes/<slug>/…) et vérifie que l'alt et la légende décrivent ce qu'on voit ; ne prends pas un hôpital ou une clinique.
- Angle de la section `local` et structure des paragraphes : propres à chaque ville. Sont déjà pris (94) les titres « X au quotidien : … » et « X au fil de l'année / des saisons : … » : n'en fais plus.
