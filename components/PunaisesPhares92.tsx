// Bloc de liens vers les pages punaises de lit phares du 92 (11/12/2026, demande de l'utilisateur : « un maximum de liens vers
// mes pages punaises de lit dans le 92, surtout Boulogne-Billancourt, les villes les plus riches et les plus peuplées, et un bon
// maillage autour de La Défense »). Affiché sur les pages du 92 des autres nuisibles et sur les pages département du 92.
import { ArrowRight } from 'lucide-react'
import { VILLES_PUNAISES } from '@/lib/villes-punaises'
import { BOULOGNE, AUTOUR_DEFENSE, GRANDES_92, PHARES_92 } from '@/lib/phares-92'

const nomDe = (slug: string) => VILLES_PUNAISES.find((v) => v.slug === slug)?.nom
const ville = (slug: string) => { const n = nomDe(slug); return n ? { slug, nom: n } : null }

export default function PunaisesPhares92({ exclure, fond = '#0a0a0a' }: { exclure?: string; fond?: string }) {
  const b = exclure === BOULOGNE ? null : ville(BOULOGNE)
  const defense = AUTOUR_DEFENSE.filter((s) => s !== exclure).map(ville).filter((v): v is { slug: string; nom: string } => !!v)
  const grandes = GRANDES_92.filter((s) => s !== exclure).map(ville).filter((v): v is { slug: string; nom: string } => !!v)
  if (!b && !defense.length && !grandes.length) return null
  // Les autres villes du 92 en rotation (4 par page), pour qu'elles gardent aussi des liens
  const autres = VILLES_PUNAISES.filter((v) => v.code === '92' && !PHARES_92.includes(v.slug) && v.slug !== exclure).sort((x, y) => x.slug.localeCompare(y.slug))
  let hh = 0; for (const ch of exclure ?? 'dep') hh = (hh * 31 + ch.charCodeAt(0)) >>> 0
  const d = autres.length ? hh % autres.length : 0
  const tour = [...autres.slice(d), ...autres.slice(0, d)].slice(0, exclure ? 4 : autres.length)
  return (
    <section className="py-12 px-4" style={{ background: fond }}>
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-xl md:text-2xl font-black text-white mb-2">Punaises de lit dans les Hauts-de-Seine : Boulogne-Billancourt, La Défense et nos grandes villes</h2>
        <p className="text-white/60 text-sm mb-6 max-w-3xl mx-auto">Traitement des punaises de lit par cryogénie, vapeur sèche ou insecticide, deux passages, garantie d’un an : nos pages détaillées pour les grandes villes du 92.</p>
        {b && (
          <a href={`/punaises-de-lit/${b.slug}`} className="inline-flex items-center gap-2 rounded-full px-6 py-3 mb-6 text-base font-black text-white" style={{ background: 'rgba(232,68,26,0.18)', border: '1px solid rgba(232,68,26,0.5)' }}>
            Punaises de lit à Boulogne-Billancourt <ArrowRight className="w-4 h-4" />
          </a>
        )}
        {defense.length > 0 && (
          <div className="mb-5">
            <h3 className="text-base font-black text-white mb-3">Autour de La Défense</h3>
            <div className="flex flex-wrap justify-center gap-2">
              {defense.map((v) => (
                <a key={v.slug} href={`/punaises-de-lit/${v.slug}`} className="ln-pastille">Punaises de lit à {v.nom}</a>
              ))}
            </div>
          </div>
        )}
        {grandes.length > 0 && (
          <div className="mb-5">
            <h3 className="text-base font-black text-white mb-3">Nos autres grandes villes du 92</h3>
            <div className="flex flex-wrap justify-center gap-2">
              {grandes.map((v) => (
                <a key={v.slug} href={`/punaises-de-lit/${v.slug}`} className="ln-pastille">Punaises de lit à {v.nom}</a>
              ))}
            </div>
          </div>
        )}
        {tour.length > 0 && (
          <div className="mb-5">
            <h3 className="text-base font-black text-white mb-3">Et aussi dans le 92</h3>
            <div className="flex flex-wrap justify-center gap-2">
              {tour.map((v) => (
                <a key={v.slug} href={`/punaises-de-lit/${v.slug}`} className="ln-pastille">Punaises de lit à {v.nom}</a>
              ))}
            </div>
          </div>
        )}
        <a href="/punaises-de-lit/hauts-de-seine" className="inline-flex items-center gap-2 text-sm font-bold underline underline-offset-4" style={{ color: '#F0562A' }}>
          Toutes nos villes : punaises de lit dans les Hauts-de-Seine <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </section>
  )
}
