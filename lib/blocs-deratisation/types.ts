// Textes écrits à la main pour chaque ville (07/12/2026, demande de l'utilisateur après l'audit : « les pages
// dératisation sont trop semblables, je veux du contenu original »). Mesure du 07/12 : 59 à 71 % du texte d'une page
// était commun à dix autres pages au moins (FAQ, 6 signes, méthode selon le lieu, dératiser soi-même, urgence,
// l'essentiel, en bref). Quand une ville a un fichier lib/blocs-deratisation/<slug>.json, la page affiche ces textes
// à la place des blocs communs. Un fichier par ville, rien de recopié d'une ville à l'autre, aucun fait inventé
// (seulement les faits déjà sourcés du dossier de la ville). Contrôle : maquettes/outils/derat-blocs/verif.py.
export type BlocsDerat = {
  maj: string // date d'écriture (ISO), affichée comme date de mise à jour de la page
  enBref: string[] // 5 lignes sous le titre
  essentiel: string[] // 7 points clés
  signes: { intro: string; items: { t: string; x: string }[] } // 6 signes, dans l'ordre : crottes, trous, terriers, bruits, traces grasses, objets rongés
  urgence: { titre: string; paras: string[] } // 3 paragraphes
  intervention: { t: string; x: string }[] // 4 étapes
  lieux: { intro: string; items: { t: string; x: string }[] } // 7 lieux, dans l'ordre : appartement, maison et jardin, cave et parking, copropriété, restaurant et commerce, entrepôt et bureaux, désinfection
  soiMeme: { intro: string; vous: string[]; quand: string } // 5 gestes
  eco: string // dératisation sans biocide, pour la ville
  pourquoi: { titre: string; paras: string[] } // 3 paragraphes : pourquoi des rats dans cette ville (géographie, bâti, activités), faits du dossier seulement
  saisons: { titre: string; intro: string; items: { t: string; x: string }[] } // 4 saisons : hiver, printemps, été, automne
  erreurs: { titre: string; intro: string; items: { t: string; x: string }[] } // 5 erreurs qui font durer l'infestation
  apres: { titre: string; intro: string; items: { t: string; x: string }[] } // 5 lieux : prévention après le traitement
  prix: string // texte simple (ni gras ni lien), au-dessus du tableau des prix
  cas?: { t: string; x: string }[] // facultatif : 5 cas rencontrés, remplace la section « Dératiseur à … : les cas » de la refonte
  quiFait?: string[] // facultatif : 2 ou 3 paragraphes, remplace le texte de la section « qui fait quoi » (titre et contact de la mairie gardés)
  faq: { q: string; a: string }[] // 20 questions, toute la FAQ de la page
}
