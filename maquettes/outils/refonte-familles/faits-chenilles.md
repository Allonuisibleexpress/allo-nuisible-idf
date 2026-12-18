# Faits autorisés : pages « Chenilles processionnaires à [ville] » refondues (18/12/2026)

Sources et photos : `lib/refonte-chenilles-commun.ts` (mettre dans `sources` chaque constante citée).
Tous les chiffres ci-dessous ont été lus le 18/12/2026 sur la page de la source indiquée. Rien d'autre n'est autorisé :
pas de chiffre de mémoire, pas de nombre de poils précis (aucune source officielle lisible n'en donne un), pas de
profondeur d'enfouissement chiffrée, pas de nombre de cas recensés (les pages de l'Anses n'ont pas pu être lues).

## 0. Ce que le site affirme déjà sur l'entreprise (à réutiliser tel quel, rien de plus)
- **Prix** (app/tarifs/Client.tsx, app/services/chenilles-processionnaires/page.tsx, components/UrgenceNuisible.tsx) :
  **dès 89 € TTC** pour un nid accessible (retrait et destruction du nid) ; **149 € TTC** pour un nid en hauteur, à la
  **perche télescopique** ; grand arbre (nacelle), copropriété, résidences et espaces verts : **sur devis** (selon la
  hauteur et le nombre de nids). Le prix varie avec la hauteur de l'arbre, le nombre de nids, pin ou chêne. Inclus :
  retrait et destruction des nids, équipement contre les poils urticants, conseils pour l'année suivante. Devis gratuit.
  Aucun autre prix.
- **Garantie** : 1 an (UrgenceNuisible, entrée chenilles ; la garantie de 3 mois ne concerne que guêpes et frelons).
- **Délai** : « rapidement, 7j/7 » (UrgenceNuisible). Aucun délai chiffré.
- **Méthodes annoncées** (service, FAQ `lib/faq-services.ts` clé `chenilles-processionnaires`, UrgenceNuisible) :
  diagnostic (pin ou chêne, comptage des nids, arbres touchés, accès) ; **retrait et destruction des nids** (de
  préférence en hiver pour le pin, avant la descente ; au printemps et en été pour le chêne), destruction sécurisée pour
  que les poils ne se dispersent pas ; **écopièges** (colliers sur le tronc) posés avant la descente des chenilles ;
  **pièges à phéromones** l'été contre les papillons qui pondent ; conseils et suivi (calendrier pour l'année suivante,
  **nichoirs à mésanges**, choix des essences). Techniciens équipés : **combinaison, gants, masque et lunettes**.
- **Pas de Bacillus thuringiensis** : produit phytosanitaire soumis au Certiphyto, non confirmé pour l'entreprise
  (commentaires de app/services/chenilles-processionnaires/page.tsx et lib/villes-chenilles.ts). On peut dire qu'il existe
  (sources ci-dessous), jamais que l'entreprise l'utilise.
- **Chantier réel** : Versailles (78), retrait de nids à la perche télescopique dans un pin puis dans des cèdres, sans
  nacelle, en vidéo (`/chantiers/chenilles-processionnaires-retrait-nids-video.mp4`). Seul chantier chenilles à citer.
- **FAQ du service déjà publiée** (ne pas reprendre ces questions) : reconnaître les chenilles ; sont-elles dangereuses ;
  quand intervenir ; enlever un nid soi-même ; que faire en cas de contact.
- Faits généraux de l'entreprise (CONSIGNES des autres familles) : base à Saint-Maurice (94), 7j/7 soirs et week-ends,
  devis gratuit sur photo (WhatsApp) ou au 07 68 07 72 19, attestation d'intervention pour un syndic ou un bailleur.
- **Classement IGN des pins** : la surface de forêt de pins de chaque commune vient de la **BD Forêt V2 de l'IGN**
  (couche WFS `LANDCOVER.FORESTINVENTORY.V2:formation_vegetale`), calculée le 31/10/2026 et classée dans
  `maquettes/villes-pins-ile-de-france.csv` (265 communes : Fontainebleau 4 461 ha en tête ; dans le 94 : Santeny 9,4 ha,
  Boissy-Saint-Léger 6,6 ha, Marolles-en-Brie 3,6 ha, La Queue-en-Brie 2,6 ha, Sucy-en-Brie 2,3 ha ; Paris 4,9 ha ; le 92
  n'a aucune forêt de pins recensée, ses bois sont des bois de chênes). La valeur est stockée dans
  `lib/donnees-locales.ts` (`pinsHa`) et affichée par `ficheChenilles()` (lib/fiche-nuisible.ts : « La BD Forêt de l'IGN
  recense environ X ha de forêts de pins », ou, à 0 ha, « nids sur des pins isolés, jardins, résidences, alignements ») et
  par `components/ContexteLocal.tsx` (« Selon l'inventaire forestier de l'IGN… », source « IGN, inventaire forestier »).
  Réutiliser seulement la valeur `pinsHa` de la ville (ou la ligne du CSV), arrondie comme sur le site. Source : `IGN_BDFORET`.

## 1. Reconnaître les deux espèces
- Processionnaire du pin : chenille de quelques millimètres à **40 mm**, brunâtre avec des taches rougeâtres.
  Processionnaire du chêne : jusqu'à **50 mm**, jaunâtre avec une ligne foncée sur le dos. Corps fortement velu.
  Source : `ARS_IDF_DEPLIANT` (mêmes tailles : `SANTE_FR`).
- Processionnaire du pin : brun noirâtre avec des taches rougeâtres, jusqu'à 40 mm aux stades 4 et 5 ; papillon de
  **35 à 40 mm** d'envergure. Source : `WIKI_PIN`.
- Processionnaire du chêne : **25 à 35 mm** au dernier stade, couleur gris argenté ; poils microscopiques d'environ
  **200 microns** groupés en touffes urticantes. Source : `WIKI_CHENE`.
- Les chenilles mesurent de **2 à 4 cm** et se déplacent en file, d'où leur nom. Source : `PARIS_CHENILLES`.
- Le pin : nids de soie blanche **au bout des branches**, bien exposés au soleil ; pins noir, sylvestre, maritime, parfois
  cèdres. Le chêne : vit uniquement sur les chênes, nids **plaqués contre le tronc ou les grosses branches**.
  Source : `ARS_IDF`.
- Préférence de ponte : pins noirs, puis pin maritime, pin sylvestre, pin d'Alep, et en dernier lieu cèdres ou autres
  conifères ; les papillons se dirigent vers les silhouettes d'arbres sur fond clair, d'où des chenilles concentrées sur
  les **lisières et les arbres isolés**. Source : `DSF_PIN`.
- Chêne : se nourrit exclusivement de chênes ; plaques denses sur les grosses branches « charpentières » ; un nid abrite
  des **centaines de chenilles**. Source : `WIKI_CHENE`.

## 2. Cycle et calendrier
- Calendrier régional à privilégier (Île-de-France) : période à risque **de janvier à mai sous les pins**, **d'avril à
  juillet sous les chênes** ; « de janvier à juillet, restons vigilants ». Source : `ARS_IDF_DEPLIANT` et `ARS_IDF`.
- Pin : papillons de nuit de **fin juin à mi-août** selon les secteurs ; une femelle peut parcourir **quelques
  kilomètres** pour trouver un arbre. Source : `DSF_PIN`.
- Pin : œufs en paquets de **150 à 220** ; éclosion **30 à 45 jours** après la ponte ; cinq mues ; nid d'hiver construit
  dès les premiers froids de **novembre** ; descente en procession au printemps (**mars-avril**). Source : `WIKI_PIN`.
- Pin : éclosion **5 à 6 semaines** après la ponte (ponte de juin à septembre) ; chenilles au sol **entre février et
  avril** pour s'enterrer. Source : `ARS_ARA`.
- Pin : développement des chenilles de **4 à 8 mois** en **5 stades** ; colonies de **200 individus en moyenne** à
  l'éclosion (fin juillet à fin septembre) ; nid définitif dès les premiers froids, tourné vers le soleil (« véritable
  radiateur solaire ») ; à la fin du 5e stade, procession vers un sol chaud et meuble, enfouissement à **quelques
  centimètres**, en mars-avril en général ; la chrysalide peut rester au repos **un an de plus** si le développement a été
  long. Source : `DSF_PIN`.
- Pin : les populations passent par des pics de **1 à 3 ans**, séparés de périodes calmes de **5 à 8 ans** ; une
  défoliation, même totale, ne tue pas l'arbre. Source : `DSF_PIN`.
- Pin : progression vers le nord depuis les années soixante, notamment en Île-de-France (mentionnée en **2010**) ;
  dispersion jusqu'à **5 à 6 km** du lieu de naissance en milieu ouvert. Source : `WIKI_PIN`.
- Chêne : œufs pondus en **juillet**, éclosion au printemps suivant ; nymphose **dans le nid en juin**, papillon le mois
  suivant ; pullulations possibles **4 ou 5 années** de suite. Source : `WIKI_CHENE`. Les chenilles du chêne ne
  descendent pas au sol pour s'enterrer. Source : `ARS_ARA`.
- À Paris : processions du pin de la fin de l'hiver jusqu'à **fin avril ou début mai** ; chêne : premières processions
  entre **mai et mi-juillet**, rares au sol, le risque vient surtout du vent et des nids. Processionnaire du pin présente
  dans les bois de Boulogne et de Vincennes, les cimetières extra-muros et tous les arrondissements à des degrés
  variables ; processionnaire du chêne seulement dans les **bois de Boulogne et de Vincennes**. Source : `PARIS_CHENILLES`.
- 18 mai : journée des chenilles processionnaires. Source : `WIKI_PIN`.

## 3. Poils urticants
- Poils présents du **3e au 5e stade**, dans les cocons, les nids et les sites d'enfouissement ; ils restent irritants
  **plusieurs années**, y compris dans les **nids vides**. Source : `ARS_IDF`.
- Soies invisibles à l'œil nu, qui persistent dans l'environnement (cocons, nids). Source : `ARS_IDF_DEPLIANT`.
- Pin : soies dès le 3e stade, potentiel urticant pouvant durer plusieurs années ; effets possibles **sans contact
  direct**, les soies étant portées par le vent. Source : `SANTE_FR`.
- Pin : poils au 3e stade, **un mois et demi après l'éclosion** ; nid dangereux à manipuler, même vide. Source : `WIKI_PIN`.
- **Des centaines de milliers** de poils par chenille ; pouvoir urticant jusqu'à **plusieurs mois** après le départ des
  chenilles. Source : `ARS_ARA` (l'ARS Île-de-France parle de « millions » sans chiffre : ne pas écrire de nombre précis).
- Chêne : poils portés par l'air sur **plusieurs dizaines à centaines de mètres**. Source : `WIKI_CHENE`.

## 4. Risques pour l'humain et les animaux
- Peau : éruption, démangeaisons intenses, urticaire ; voies respiratoires : irritation, toux, gêne ; yeux :
  conjonctivite, lésions graves si un poil s'y loge. Source : `ARS_IDF`.
- Délais : peau, réaction dans les **8 heures** ; yeux, conjonctivite après **1 à 4 heures** ; ingestion :
  hypersalivation, vomissements, douleurs abdominales. Source : `SANTE_FR`.
- Peau : éruption en **une à douze heures**, symptômes pouvant durer **10 à 18 jours**. Source : `ARS_ARA`.
- Animaux (chiens, chats, chevaux) : atteintes graves de la **langue** et des muqueuses, risque de **nécrose**, soins
  urgents. Source : `ARS_IDF` et `ARS_IDF_DEPLIANT`.
- Chien : une atteinte de la langue peut aller jusqu'à la nécrose ; frotter aggrave l'état. Source : `WIKI_PIN`.
- Signes chez l'animal : salivation importante, gonflement, difficultés respiratoires, atteinte de la langue ou des yeux ;
  garder son chien en laisse près des zones infestées. Source : `PREF78_RAMBOUILLET`.

## 5. Réglementation
- Le **décret n° 2022-686 du 25 avril 2022** ajoute la processionnaire du pin et la processionnaire du chêne à la liste
  des espèces dont la prolifération est nuisible à la santé humaine. Source : `SANTE_FR`, `PARIS_CHENILLES`,
  `SENAT_DECRET` (liste de l'article **D. 1338-1** du code de la santé publique : `SENAT_DECRET`).
- Code de la santé publique, articles **L. 1338-1 à L. 1338-5** et **D. 1338-1 à R. 1338-10** ; loi du 26 janvier 2016,
  article 57 ; **article R. 1338-4** : dans un département où l'espèce est présente, le **préfet fixe par arrêté** les
  mesures de prévention ou de lutte. Source : `SANTE_FR` (le préfet fixe les modalités : `SENAT_DECRET`).
- Le **maire** fait appliquer la réglementation sur sa commune (article **R. 1338-8**), met en œuvre les mesures dans
  les zones de sa compétence et peut nommer des référents ; l'EPCI ou l'EPT peut aussi nommer des référents. Arbres du
  domaine public : agents communaux formés et équipés ; **arbres privés : entreprise spécialisée** ou professionnel
  qualifié. Ces espèces sont indigènes : le but est de réduire le risque sanitaire, pas d'éliminer l'espèce. Source : `ARS_IDF`.
- La destruction peut être imposée en cas d'impact sanitaire manifeste (exemples cités : cour d'école, parc municipal) ;
  fermeture temporaire possible de lieux fortement infestés. Source : `SENAT_DECRET`.
- Exemple de fermeture : arrêté préfectoral des Yvelines n° 2026-044 du **29 mai 2026**, partie de la **forêt de
  Rambouillet** fermée au public jusqu'au **1er juin 2026 inclus** pour une prolifération exceptionnelle de
  processionnaires du chêne (Rambouillet, Vieille-Église-en-Yvelines, Sonchamp, Clairefontaine-en-Yvelines, La
  Celle-les-Bordes, Le Perray-en-Yvelines, Les Bréviaires). Source : `PREF78_RAMBOUILLET`.
- Exemple dans le 94 : à **Fresnes**, l'arrêté municipal n° 2026-206 du **30 juin 2026** oblige propriétaires,
  copropriétaires, syndics, bailleurs, gestionnaires et occupants à une **surveillance régulière** ; en cas
  d'infestation à risque, le propriétaire fait procéder à un traitement adapté par une **entreprise spécialisée** ; le
  maire peut mettre en demeure. Source : `FRESNES_ARRETE` (ne pas généraliser à d'autres communes : chaque commune a ou
  non son propre arrêté).
- Signalement : **ne cite aucun site ni aucune application de signalement par son nom** (règle du site : aucune
  plateforme nommée). Écris « la mairie » et, au besoin, « l’ARS Île-de-France rappelle qu’un dispositif national de
  signalement existe » (`ARS_IDF`) ; observatoire national depuis **juin 2021** (`ARS_ARA`).

## 6. Méthodes de lutte reconnues
- Lutte mécanique : détruire les nids **dès qu'ils sont visibles, avant les processions**, sur des arbres de faible
  taille ou accessibles, en se protégeant des poils ; aucune lutte n'empêche une nouvelle pullulation. Source : `DSF_PIN`.
- Échenillage (retrait des nids) chaque hiver et **pièges à gouttière** sur les troncs, en prévention et quand le
  retrait est impossible ; nids du chêne détruits en fin de printemps ou début d'été dans les lieux ouverts au public ;
  pin planté seulement si l'exposition du public est faible. Source : `PARIS_CHENILLES`.
- Collerette autour du tronc qui dirige les chenilles vers un sac rempli de terre ; échenillage après une nuit fraîche ;
  pièges à phéromones qui capturent les **papillons mâles** ; gîtes à chauves-souris (elles chassent les papillons).
  Source : `WIKI_PIN`.
- Colliers d'interception autour des pins et nichoirs à mésanges, cités comme mesures de prévention. Source : `SENAT_DECRET`.
- Pièges à phéromones posés autour des arbres en **août** ; pièges sur les troncs ; nichoirs à mésanges. Source : `ARS_ARA`.
- Mésanges : une mésange peut manger jusqu'à **500 chenilles par jour** ; nichoirs installés au Pré Catelan et à
  Bagatelle. Source : `PARIS_CHENILLES`. Mésanges charbonnières : chenilles âgées (stades L4-L5) ; un nichoir tous les
  **30 m** dans une expérience belge. Source : `WIKI_PIN`.
- Bacillus thuringiensis var. kurstaki contre les jeunes chenilles (`WIKI_PIN`, `WIKI_CHENE`), appliqué avant les
  processions (`ARS_ARA`). **L'entreprise ne le propose pas** : le citer seulement comme méthode qui existe.
- Recours à des professionnels certifiés fortement recommandé. Source : `SANTE_FR`.
- Vocabulaire interdit pour ces méthodes : jamais « naturel », « écologique », « bio », « sans danger », « non toxique »,
  « inoffensif », « sans risque ». Écrire « sans insecticide » ou « mécanique » quand c'est exact (retrait des nids,
  écopièges, nichoirs).

## 7. Conduite à tenir
- Ne pas s'approcher ni toucher les chenilles ou leur nid ; éviter de se promener sous les pins de janvier à mai et sous
  les chênes d'avril à juillet, vêtements longs ; ne pas se frotter les yeux, se laver les mains, douche et vêtements
  changés en cas d'exposition ; près d'arbres infestés, laver fruits et légumes du jardin et ne pas faire sécher de linge.
  Source : `ARS_IDF_DEPLIANT`.
- Urgence (détresse respiratoire, réaction allergique grave) : **15 ou 112** ; autres réactions : médecin ou centre
  antipoison ; **centre antipoison : 01 40 05 48 48**. Source : `ARS_IDF_DEPLIANT` (**114** pour les personnes sourdes et
  malentendantes : `SANTE_FR`).
- Animal exposé : le manipuler avec des gants, vétérinaire ou centre antipoison vétérinaire (**04 78 87 10 40** ou
  **02 40 68 77 40**, 7 jours sur 7, de 8 h 30 à minuit). Source : `ARS_IDF_DEPLIANT`.
- Ne pas balayer, tondre ni déplacer une procession ; vêtements lavés **au-dessus de 60 °C** ; ruban adhésif pour
  retirer les poils de la peau. Source : `ARS_ARA`.
- Après exposition : douche en rinçant bien les cheveux, vêtements lavés aussitôt. Source : `SANTE_FR`.
- Ne pas toucher les chenilles, nids ou cocons, **même morts** ; rester sur les sentiers balisés en forêt. Source :
  `PREF78_RAMBOUILLET`.

## 8. Photos communes (déjà publiées et créditées sur le site)
`PH_PROCESSION` (procession du pin au sol, Tuscia, CC BY-SA 4.0), `PH_NID_PIN` (nid d'hiver au bout d'une branche de pin,
Tylwyth Eldar, CC BY-SA 4.0), `PH_CHENE_NID` (chenilles du chêne sur leur nid plaqué contre l'écorce, G.Hagedorn,
CC BY-SA 3.0), `PH_CHENE_TRONC` (procession du chêne sur un tronc, Luc hoogenstein, CC BY-SA 4.0). Écrire
`{ ...PH_NID_PIN, legende: '…' }` avec une légende propre à la ville.
