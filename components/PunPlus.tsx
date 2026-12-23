// Compléments des pages punaises de lit par ville (23/12/2026) : lib/punaises-plus/<slug>.ts. Rendu côté serveur.
import { enrichi } from '@/components/ArticleService'
import { SIGNES_PHOTOS } from '@/components/PunEnrichi'
import { urlInsee, type PunPlus } from '@/lib/punaises-plus/type'

const O = '#F0562A'
const H = ({ sur, titre, intro }: { sur: string; titre: string; intro?: string }) => (
  <>
    <p className="k-sur" style={{ color: O }}>{sur}</p>
    <h2 className="text-2xl md:text-4xl font-black text-white leading-tight mb-4">{titre}</h2>
    {intro && <p className="text-white/70 max-w-3xl mx-auto leading-relaxed mb-8">{enrichi(intro)}</p>}
  </>
)
const S = ({ id, bg = '#080808', children }: { id?: string; bg?: string; children: React.ReactNode }) => (
  <section id={id} className="py-14 md:py-20 px-4 scroll-mt-20" style={{ background: bg }}><div className="max-w-5xl mx-auto text-center">{children}</div></section>
)
// Sur téléphone, chaque ligne devient une fiche (l'intitulé de colonne vient de data-l, en CSS)
const LAB = "before:content-[attr(data-l)] before:block before:text-[11px] before:font-bold before:uppercase before:tracking-wide before:text-white/50 md:before:hidden"
const Table = ({ legende, head, rows }: { legende: string; head: string[]; rows: string[][] }) => (
  <div className="rounded-2xl overflow-hidden text-left cs-carte">
    <table className="w-full text-sm block md:table">
      <caption className="sr-only">{legende}</caption>
      <thead className="hidden md:table-header-group"><tr className="text-white" style={{ background: 'rgba(232,68,26,0.12)' }}>{head.map((x) => <th key={x} scope="col" className="p-3 font-black">{x}</th>)}</tr></thead>
      <tbody className="block md:table-row-group">{rows.map((r) => (
        <tr key={r[0]} className="block md:table-row align-top p-4 md:p-0" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
          {r.map((c, i) => i === 0 ? <th key={i} scope="row" className="block md:table-cell pb-2 md:p-3 font-bold text-white text-base md:text-sm">{c}</th> : <td key={i} data-l={head[i]} className={`block md:table-cell pb-2 md:p-3 text-white/75 leading-relaxed ${LAB}`}>{enrichi(c)}</td>)}
        </tr>
      ))}</tbody>
    </table>
  </div>
)

export function PlusSignes({ p }: { p: PunPlus }) {
  return (
    <S id="signes" bg="#0d0d0d">
      <H sur="Reconnaître" titre={p.signes.titre} intro={p.signes.intro} />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
        {SIGNES_PHOTOS.map((s, i) => (
          <figure key={s.t} className="rounded-2xl overflow-hidden m-0 cs-carte">
            <img src={s.src} alt={`${s.t} : signe de punaises de lit`} loading="lazy" decoding="async" width={600} height={450} className="w-full object-cover" style={{ aspectRatio: '4 / 3', background: '#111' }} />
            <figcaption className="p-4">
              <p className="text-white font-black mb-1">{s.t}</p>
              <p className="k-p7">{enrichi(p.signes.items[i])}</p>
              <p className="mt-2 text-[11px] text-white/50">Photo : {s.credit}, <a href={s.page} target="_blank" rel="noopener noreferrer" className="underline">{s.licence}</a></p>
            </figcaption>
          </figure>
        ))}
      </div>
    </S>
  )
}
export const PlusChiffres = ({ p }: { p: PunPlus }) => (
  <S id="chiffres-ville">
    <H sur="Les chiffres vérifiés" titre={p.chiffres.titre} intro={p.chiffres.intro} />
    <Table legende={p.chiffres.titre} head={[p.source?.tete ?? 'Ce que mesure l’Insee', 'Valeur', 'Ce que cela change face aux punaises']} rows={p.chiffres.lignes.map((l) => [l.i, `**${l.v}**`, l.x])} />
    <p className="k-p7 mt-5 max-w-3xl mx-auto">{enrichi(p.chiffres.note)}</p>
    <p className="text-white/55 text-xs mt-2">Source : <a className="underline" target="_blank" rel="noopener noreferrer" href={p.source?.url ?? urlInsee(p.code)}>{p.source?.label ?? `Insee, dossier complet, ${p.code.startsWith('DEP-') ? `département ${p.code.slice(4)}` : `commune ${p.code}`}`}</a>.</p>
  </S>
)
export const PlusLogements = ({ p }: { p: PunPlus }) => (
  <S id="logements" bg="#0d0d0d">
    <H sur="Votre logement" titre={p.logements.titre} intro={p.logements.intro} />
    <Table legende={p.logements.titre} head={['Votre situation', 'Où elles se cachent', 'Traitement conseillé', 'À préparer']} rows={p.logements.lignes.map((l) => [l.l, l.risque, l.methode, l.preparer])} />
    <p className="k-p7 mt-5 max-w-3xl mx-auto">{enrichi(p.logements.fin)}</p>
  </S>
)
export const PlusGuide = ({ p }: { p: PunPlus }) => (
  <S id="guide-ville">
    <H sur="Le guide de la ville" titre={p.guide.titre} intro={p.guide.intro} />
    <div className="max-w-3xl mx-auto space-y-10">
      {p.guide.blocs.map((b) => (
        <div key={b.t}>
          <h3 className="text-lg md:text-xl font-black text-white mb-3">{b.t}</h3>
          {b.paras.map((x) => <p key={x.slice(0, 30)} className="text-white/75 leading-relaxed mb-4">{enrichi(x)}</p>)}
        </div>
      ))}
    </div>
  </S>
)
const Cartes = ({ l, num }: { l: { t: string; x: string }[]; num?: boolean }) => (
  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
    {l.map((e, i) => (
      <div key={e.t} className="rounded-2xl p-5 cs-carte">
        <h3 className="text-white font-black mb-2">{num && <span style={{ color: O }}>{i + 1}. </span>}{e.t}</h3>
        <p className="k-p7">{enrichi(e.x)}</p>
      </div>
    ))}
  </div>
)
export const PlusCalendrier = ({ p }: { p: PunPlus }) => (
  <S id="calendrier" bg="#0d0d0d"><H sur="Jour après jour" titre={p.calendrier.titre} intro={p.calendrier.intro} /><Cartes l={p.calendrier.etapes} num /></S>
)
export const PlusChoisir = ({ p }: { p: PunPlus }) => (
  <S id="choisir"><H sur="Bien choisir" titre={p.choisir.titre} intro={p.choisir.intro} /><Cartes l={p.choisir.criteres} /></S>
)
