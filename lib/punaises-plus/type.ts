// Compléments des pages « Punaises de lit + ville » (23/12/2026, demande de l'utilisateur : pages plus longues, moins de
// texte répété, tableaux et chiffres de la ville). Un fichier par ville dans ce dossier ; index.ts est généré par
// maquettes/outils/punaises-plus/index.py. Chiffres : Insee, dossier complet de la commune (RP 2023, tourisme 2026).
export type LigneChiffre = { i: string; v: string; x: string }
export type PunPlus = {
  maj: string
  code: string // code Insee, pour la source
  source?: { tete: string; label: string; url: string } // sans fiche Insee (La Défense)
  signes: { titre: string; intro: string; items: string[] } // 6 légendes, ordre : adulte, larves, œufs, taches, piqûres, foyer
  chiffres: { titre: string; intro: string; lignes: LigneChiffre[]; note: string }
  logements: { titre: string; intro: string; lignes: { l: string; risque: string; methode: string; preparer: string }[]; fin: string }
  guide: { titre: string; intro: string; blocs: { t: string; paras: string[] }[] }
  calendrier: { titre: string; intro: string; etapes: { t: string; x: string }[] }
  choisir: { titre: string; intro: string; criteres: { t: string; x: string }[] }
  faq: { q: string; a: string }[]
}
// code : « 77284 » pour une commune, « DEP-77 » pour un département
export const urlInsee = (code: string) => `https://www.insee.fr/fr/statistiques/2011101?geo=${code.startsWith('DEP-') ? '' : 'COM-'}${code}`
export const sourceInseeCommune = (code: string, nom: string) => ({ label: `Insee, dossier complet, ${nom} (${code.replace('DEP-', '')}) : logement, ménages, emménagements (RP 2023), hôtels au 1er janvier 2026`, url: urlInsee(code) })
