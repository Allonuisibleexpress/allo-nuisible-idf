// Pages cafards refondues (18/12/2026) : « Reconnaître votre cafard » en 4 photos (blatte germanique, blatte orientale,
// oothèque, jeunes). Photos Wikimedia Commons déjà publiées sur le blog, crédit et licence affichés. Page centrée.
import { enrichi } from '@/components/ArticleService'
import type { RefontePun } from '@/lib/refonte-punaises'

const card = { background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.08)' }

export function CafEspeces({ r }: { r: RefontePun }) {
  if (!r.especes) return null
  const e = r.especes
  return (
    <section className="py-14 md:py-20 px-4" style={{ background: '#0d0d0d' }}>
      <div className="max-w-5xl mx-auto text-center">
        <p className="text-xs font-black uppercase tracking-[.15em] mb-3" style={{ color: '#F0562A' }}>Identifier le nuisible</p>
        <h2 className="text-2xl md:text-4xl font-black text-white leading-tight mb-4">{e.titre}</h2>
        <p className="text-white/70 max-w-3xl mx-auto leading-relaxed mb-10">{enrichi(e.intro)}</p>
        <div className="grid sm:grid-cols-2 gap-6 text-left">
          {e.items.map((it) => (
            <article key={it.nom} className="rounded-2xl overflow-hidden flex flex-col" style={card}>
              <figure className="m-0">
                <img src={it.photo.src.replace(/\/([^/]+\.jpe?g)$/i, '/mini/$1')} alt={it.photo.alt} loading="lazy" decoding="async" width={800} height={600} className="w-full object-cover" style={{ aspectRatio: '4 / 3', background: '#111' }} />
                <figcaption className="px-4 py-2 text-[11px] text-white/60">
                  {enrichi(it.photo.legende)} Photo : {it.photo.credit}, <a href={it.photo.page} target="_blank" rel="noopener noreferrer" className="underline">{it.photo.licence}</a>, Wikimedia Commons
                </figcaption>
              </figure>
              <div className="p-6">
                <h3 className="text-lg md:text-xl font-black text-white mb-3">{it.nom}</h3>
                <p className="text-white/75 leading-relaxed">{enrichi(it.texte)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
