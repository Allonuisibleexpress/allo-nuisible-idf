// Dossier local d'une page punaises de lit refondue (28/11/2026) : société de désinsectisation, chiffres sourcés, la ville
// quartier par quartier avec photos, intervention en 2 passages, cas fréquents, qui paie. Données : lib/refonte-punaises.ts.
// Même présentation que components/RefonteDeratisation.tsx. Pages centrées. Pas de tiret long.
import { MapPin } from 'lucide-react'
import { enrichi } from '@/components/ArticleService'
import type { RefontePun, BlocPun } from '@/lib/refonte-punaises'
import { Check } from 'lucide-react'

const card = { background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.08)' }
const surtitre = (t: string) => <p className="text-xs font-black uppercase tracking-[.15em] mb-3" style={{ color: '#F0562A' }}>{t}</p>
const lien = 'font-bold underline underline-offset-4'

export function PunSociete({ r, sur = 'Votre société de désinsectisation' }: { r: RefontePun; sur?: string }) {
  return (
    <section className="py-14 md:py-20 px-4" style={{ background: '#0d0d0d' }}>
      <div className="max-w-4xl mx-auto text-center">
        {surtitre(sur)}
        <h2 className="text-2xl md:text-4xl font-black text-white leading-tight mb-6">{r.societe.titre}</h2>
        <div className="space-y-4 text-white/75 leading-relaxed text-base md:text-lg">
          {r.societe.paras.map((p) => <p key={p.slice(0, 30)}>{enrichi(p)}</p>)}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10 text-left">
          {r.chiffres.map((c) => (
            <figure key={c.valeur} className="rounded-2xl p-5 flex flex-col m-0" style={card}>
              <p className="text-3xl font-black mb-2" style={{ color: '#F0562A' }}>{c.valeur}</p>
              <p className="text-white/80 text-sm leading-relaxed flex-1">{c.texte}</p>
              <figcaption className="mt-3 text-[11px] text-white/60">Source : <a href={c.source.url} target="_blank" rel="noopener noreferrer" className="underline">{c.source.label}</a></figcaption>
            </figure>
          ))}
        </div>
        {r.blocs ? <p className="mt-8 text-white/75 leading-relaxed">{enrichi(r.blocs.barometre)}</p> : <p className="mt-8 text-white/75 leading-relaxed">Coût, profils touchés, cycle, produits interdits : tous les chiffres sourcés sur les punaises de lit sont dans notre <a href="/barometre-des-nuisibles-punaises-de-lit-deratisation-2026#punaises-ampleur" className={lien} style={{ color: '#F0562A' }}>Baromètre des nuisibles 2026</a>.</p>}
      </div>
    </section>
  )
}

export function PunQuartiers({ r }: { r: RefontePun }) {
  return (
    <section className="py-14 md:py-20 px-4" style={{ background: '#080808' }}>
      <div className="max-w-5xl mx-auto text-center">
        {surtitre('Le terrain')}
        <h2 className="text-2xl md:text-4xl font-black text-white leading-tight mb-4">{r.quartiers.titre}</h2>
        <p className="text-white/70 max-w-3xl mx-auto leading-relaxed mb-10">{enrichi(r.quartiers.intro)}</p>
        <div className="space-y-8 text-left">
          {r.quartiers.zones.map((z) => (
            <article key={z.nom} className={`rounded-2xl overflow-hidden ${z.photo ? 'md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]' : ''}`} style={card}>
              {z.photo && (
                <figure className="m-0">
                  <picture>
                    <source media="(min-width: 1024px)" srcSet={z.photo.src} />
                    <img src={z.photo.src.replace(/\/([^/]+\.jpe?g)$/i, '/mini/$1')} alt={z.photo.alt} loading="lazy" decoding="async" width={800} height={600} className="w-full h-full object-cover" style={{ aspectRatio: '4 / 3', background: '#111' }} />
                  </picture>
                  <figcaption className="px-4 py-2 text-[11px] text-white/60">
                    {enrichi(z.photo.legende)} Photo : {z.photo.credit}, <a href={z.photo.page} target="_blank" rel="noopener noreferrer" className="underline">{z.photo.licence}</a>, Wikimedia Commons
                  </figcaption>
                </figure>
              )}
              <div className="p-6 md:p-7">
                <h3 className="flex items-center gap-2 text-lg md:text-xl font-black text-white mb-3"><MapPin className="w-5 h-5 flex-shrink-0" style={{ color: '#F0562A' }} aria-hidden="true" />{z.nom}</h3>
                <p className="text-white/75 leading-relaxed">{enrichi(z.texte)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function PunIntervention({ r }: { r: RefontePun }) {
  return (
    <section className="py-14 md:py-20 px-4" style={{ background: '#0d0d0d' }}>
      <div className="max-w-5xl mx-auto text-center">
        {surtitre('Étape par étape')}
        <h2 className="text-2xl md:text-4xl font-black text-white leading-tight mb-10">{r.intervention.titre}</h2>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left list-none p-0 m-0">
          {r.intervention.etapes.map((e, i) => (
            <li key={e.t} className="rounded-2xl p-5" style={card}>
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full font-black text-white mb-3" style={{ background: '#B8330D' }}>{i + 1}</span>
              <h3 className="text-white font-black mb-2">{e.t}</h3>
              <p className="text-white/70 text-sm leading-relaxed">{enrichi(e.x)}</p>
            </li>
          ))}
        </ol>
        {r.blocs ? <p className="mt-8 text-white/75 leading-relaxed">{enrichi(r.blocs.interventionNote)}</p> : <p className="mt-8 text-white/75 leading-relaxed">Voyez nos traitements sur le terrain : <a href="/nos-interventions" className={lien} style={{ color: '#F0562A' }}>nos interventions en vidéo</a>, et le détail de la <a href="/services/cryogenie-punaises-de-lit" className={lien} style={{ color: '#F0562A' }}>cryogénie contre les punaises de lit</a>.</p>}
      </div>
    </section>
  )
}

export function PunCas({ r }: { r: RefontePun }) {
  return (
    <section className="py-14 md:py-20 px-4" style={{ background: '#080808' }}>
      <div className="max-w-4xl mx-auto text-center">
        {surtitre('Ce que nous voyons le plus')}
        <h2 className="text-2xl md:text-4xl font-black text-white leading-tight mb-10">{r.cas.titre}</h2>
        <div className="space-y-4 text-left">
          {r.cas.cas.map((c) => (
            <div key={c.t} className="rounded-2xl p-5 md:p-6" style={card}>
              <h3 className="text-white font-black text-lg mb-2">{c.t}</h3>
              <p className="text-white/75 leading-relaxed">{enrichi(c.x)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function PunQuiPaie({ r }: { r: RefontePun }) {
  return (
    <section className="py-14 md:py-20 px-4" style={{ background: '#0d0d0d' }}>
      <div className="max-w-4xl mx-auto text-center">
        {surtitre('Les bons interlocuteurs')}
        <h2 className="text-2xl md:text-4xl font-black text-white leading-tight mb-6">{r.quiPaie.titre}</h2>
        <div className="space-y-4 text-white/75 leading-relaxed">
          {r.quiPaie.paras.map((p) => <p key={p.slice(0, 30)}>{enrichi(p)}</p>)}
        </div>
      </div>
    </section>
  )
}

export function PunLocal({ r }: { r: RefontePun }) {
  if (!r.local) return null
  return (
    <section className="py-14 md:py-20 px-4" style={{ background: '#080808' }}>
      <div className="max-w-4xl mx-auto text-center">
        {surtitre('La ville en pratique')}
        <h2 className="text-2xl md:text-4xl font-black text-white leading-tight mb-6">{r.local.titre}</h2>
        <div className="space-y-4 text-white/75 leading-relaxed text-left md:text-center">
          {r.local.paras.map((p) => <p key={p.slice(0, 30)}>{enrichi(p)}</p>)}
        </div>
      </div>
    </section>
  )
}

// Bloc écrit pour la ville (29/11/2026) : remplace les blocs génériques communs quand r.blocs existe.
export function PunBloc({ b, sur, bg = '#080808' }: { b: BlocPun; sur: string; bg?: string }) {
  return (
    <section className="py-14 md:py-20 px-4" style={{ background: bg }}>
      <div className="max-w-5xl mx-auto text-center">
        {surtitre(sur)}
        <h2 className="text-2xl md:text-4xl font-black text-white leading-tight mb-6">{b.titre}</h2>
        {b.intro && <p className="text-white/75 max-w-3xl mx-auto leading-relaxed mb-8">{enrichi(b.intro)}</p>}
        {b.paras && <div className="max-w-4xl mx-auto space-y-4 text-white/75 leading-relaxed text-left md:text-center mb-6">{b.paras.map((p) => <p key={p.slice(0, 40)}>{enrichi(p)}</p>)}</div>}
        {b.items && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
            {b.items.map((i) => (
              <div key={i.t} className="rounded-2xl p-5" style={card}>
                <h3 className="text-white font-black mb-2">{i.t}</h3>
                <p className="text-white/70 text-sm leading-relaxed">{enrichi(i.x)}</p>
              </div>
            ))}
          </div>
        )}
        {b.liste && <ul className="grid md:grid-cols-2 gap-3 text-left list-none p-0 m-0">{b.liste.map((c) => <li key={c.slice(0, 40)} className="rounded-2xl p-4 text-white/75 leading-relaxed" style={card}>{enrichi(c)}</li>)}</ul>}
        {b.note && <p className="mt-6 text-white/70 leading-relaxed">{enrichi(b.note)}</p>}
      </div>
    </section>
  )
}

export function PunEssentielVille({ r }: { r: RefontePun }) {
  if (!r.blocs) return null
  return (
    <section className="py-12 md:py-16 px-4" style={{ background: '#080808' }}>
      <div className="max-w-3xl mx-auto rounded-2xl p-6 md:p-8" style={{ background: 'rgba(232,68,26,0.07)', border: '1px solid rgba(232,68,26,0.25)' }}>
        <h2 className="text-xl md:text-2xl font-black text-white mb-5 text-center leading-snug">{r.blocs.essentiel.titre}</h2>
        <ul className="space-y-3 list-none p-0 m-0">
          {r.blocs.essentiel.points.map((p) => (
            <li key={p.slice(0, 30)} className="flex items-start gap-2.5 text-white/85 leading-relaxed"><Check className="w-4 h-4 mt-1.5 flex-shrink-0" style={{ color: '#F0562A' }} aria-hidden="true" /><span>{enrichi(p)}</span></li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function PunAttenteVille({ r, sur = 'Avant le traitement' }: { r: RefontePun; sur?: string }) {
  if (!r.blocs) return null
  const t = r.blocs.attente
  return (
    <section className="py-14 md:py-20 px-4" style={{ background: '#0d0d0d' }}>
      <div className="max-w-4xl mx-auto text-center">
        {surtitre(sur)}
        <h2 className="text-2xl md:text-4xl font-black text-white leading-tight mb-8">{t.titre}</h2>
        <div className="grid md:grid-cols-2 gap-4 text-left">
          {([['À faire', t.faire], ['À éviter', t.eviter]] as [string, string[]][]).map(([h, l]) => (
            <div key={h} className="rounded-2xl p-6" style={card}>
              <h3 className="text-white font-black text-lg mb-3">{h}</h3>
              <ul className="space-y-2 list-none p-0 m-0">{l.map((x) => <li key={x.slice(0, 40)} className="text-white/75 leading-relaxed">• {enrichi(x)}</li>)}</ul>
            </div>
          ))}
        </div>
        <p className="mt-6 text-white/70">{enrichi(t.note)}</p>
      </div>
    </section>
  )
}
