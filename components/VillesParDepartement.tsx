// Accueil : toutes nos villes, département par département (29/11/2026, demande de l'utilisateur : maillage « dans tous les sens »,
// pas seulement vers le 94). La page d'accueil, la plus forte du site, relie désormais chaque page ville dératisation et punaises
// de lit de chaque département, et chaque page département. Les listes sont dans des <details> : visibles par Google, repliées
// pour le visiteur. 06/12/2026 : ajout des pages guêpes et frelons (refonte terminée), qui ne recevaient aucun lien de l'accueil.
import { VILLES_DERATISATION } from '@/lib/villes-deratisation'
import { VILLES_PUNAISES } from '@/lib/villes-punaises'
import { VILLES_FRELONS, frelonsIndexee } from '@/lib/villes-frelons'
import { codePostal } from '@/lib/codes-postaux'

const DEPS: { code: string; slug: string; nom: string; dans: string }[] = [
  { code: '75', slug: 'paris', nom: 'Paris', dans: 'à Paris' },
  { code: '92', slug: 'hauts-de-seine', nom: 'Hauts-de-Seine (92)', dans: 'dans les Hauts-de-Seine' },
  { code: '94', slug: 'val-de-marne', nom: 'Val-de-Marne (94)', dans: 'dans le Val-de-Marne' },
  { code: '93', slug: 'seine-saint-denis', nom: 'Seine-Saint-Denis (93)', dans: 'en Seine-Saint-Denis' },
  { code: '91', slug: 'essonne', nom: 'Essonne (91)', dans: 'en Essonne' },
  { code: '78', slug: 'yvelines', nom: 'Yvelines (78)', dans: 'dans les Yvelines' },
  { code: '77', slug: 'seine-et-marne', nom: 'Seine-et-Marne (77)', dans: 'en Seine-et-Marne' },
  { code: '95', slug: 'val-d-oise', nom: 'Val-d’Oise (95)', dans: 'dans le Val-d’Oise' },
]
const DEP_PAGES = new Set(['paris', 'hauts-de-seine', 'val-de-marne', 'seine-saint-denis', 'essonne', 'yvelines', 'seine-et-marne', 'val-d-oise'])
const depDe = (slug: string) => (slug.startsWith('paris-') ? '75' : codePostal(slug).slice(0, 2))
const tri = <T extends { nom: string }>(l: T[]) => [...l].sort((a, b) => a.nom.localeCompare(b.nom, 'fr', { numeric: true }))


export default function VillesParDepartement() {
  return (
    <section className="py-16 md:py-20 px-4" style={{ background: '#0a0a0a', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-xs font-black uppercase tracking-[.15em] mb-3" style={{ color: '#F0562A' }}>Toute l’Île-de-France</p>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4 leading-tight">
            Dératisation, punaises de lit, guêpes et frelons : <span style={{ color: '#F0562A' }}>toutes nos villes</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">Paris, Hauts-de-Seine, Val-de-Marne et grande couronne : choisissez votre département, puis votre ville.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {DEPS.map((d) => {
            const derat = tri(VILLES_DERATISATION.filter((v) => depDe(v.slug) === d.code))
            const pun = tri(VILLES_PUNAISES.filter((v) => depDe(v.slug) === d.code))
            const fr = tri(VILLES_FRELONS.filter((v) => frelonsIndexee(v.slug) && depDe(v.slug) === d.code))
            if (!derat.length && !pun.length && !fr.length) return null
            return (
              <details key={d.code} className="rounded-2xl p-5 group" style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <summary className="cursor-pointer list-none flex items-center justify-between gap-3">
                  <span className="text-white font-black text-lg">{d.nom}</span>
                  <span className="text-xs font-bold text-white/60">{derat.length + pun.length + fr.length} pages ▾</span>
                </summary>
                <div className="mt-4 space-y-5 text-left">
                  {derat.length > 0 && (
                    <div>
                      <h3 className="text-sm font-black text-white mb-2">
                        {DEP_PAGES.has(d.slug) ? <a href={`/deratisation/${d.slug}`} className="underline underline-offset-4 decoration-white/30 hover:decoration-white">Dératisation {d.dans}</a> : `Dératisation ${d.dans}`}
                      </h3>
                      <div className="flex flex-wrap gap-1.5">
                        {derat.map((v) => (
                          <a key={v.slug} href={`/deratisation/${v.slug}`} className="ln-puce">{v.nom}</a>
                        ))}
                      </div>
                    </div>
                  )}
                  {pun.length > 0 && (
                    <div>
                      <h3 className="text-sm font-black text-white mb-2">
                        {DEP_PAGES.has(d.slug) ? <a href={`/punaises-de-lit/${d.slug}`} className="underline underline-offset-4 decoration-white/30 hover:decoration-white">Punaises de lit {d.dans}</a> : `Punaises de lit ${d.dans}`}
                      </h3>
                      <div className="flex flex-wrap gap-1.5">
                        {pun.map((v) => (
                          <a key={v.slug} href={`/punaises-de-lit/${v.slug}`} className="ln-puce">{v.nom}</a>
                        ))}
                      </div>
                    </div>
                  )}
                  {fr.length > 0 && (
                    <div>
                      <h3 className="text-sm font-black text-white mb-2">
                        <a href={`/destruction-nid-frelon/${d.slug}`} className="underline underline-offset-4 decoration-white/30 hover:decoration-white">Nid de guêpes et de frelons {d.dans}</a>
                      </h3>
                      <div className="flex flex-wrap gap-1.5">
                        {fr.map((v) => (
                          <a key={v.slug} href={`/destruction-nid-frelon/${v.slug}`} className="ln-puce">{v.nom}</a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </details>
            )
          })}
        </div>
      </div>
    </section>
  )
}
