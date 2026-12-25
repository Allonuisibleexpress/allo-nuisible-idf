// Pages « Mites à [ville] » (25/12/2026). Une page n'existe que si son texte a été écrit pour la ville.
import type { RefontePun } from '@/lib/refonte-punaises'
import { VILLES_REFONTE_MITES } from '@/lib/refonte-mites-villes'
import { MITES_DEP } from '@/lib/refonte-mites-dep'

// Un lien vers une page mites qui n'est pas encore écrite devient du texte simple ; il redevient un lien dès que la page existe.
const existe = (s: string) => s in VILLES_REFONTE_MITES || s in MITES_DEP
const sansLienMort = (x: string) => x.replace(/\[([^\]]+)\]\(\/mites\/([a-z0-9-]+)\)/g, (tout, mot, s) => (existe(s) ? tout : mot))
function nettoyer<T>(v: T): T {
  if (typeof v === 'string') return sansLienMort(v) as T
  if (Array.isArray(v)) return v.map(nettoyer) as T
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, nettoyer(x)])) as T
  return v
}
export function refonteMites(slug: string): RefontePun | undefined {
  const r = VILLES_REFONTE_MITES[slug]
  return r && nettoyer(r)
}
export function refonteMitesDep(d: string): RefontePun | undefined {
  const r = MITES_DEP[d]
  return r && nettoyer(r)
}
