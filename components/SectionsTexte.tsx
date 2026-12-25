// Texte long par sections (H2, H3, listes, tableaux, encadrés, photos), 25/12/2026 : rendu serveur, styles dans globals.css.
// Utilisé par les pages professionnels et par le complément des pages services.
import { enrichi } from '@/components/ArticleService'
import type { BlocPro } from '@/lib/pros/types'

const ancre = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60)
const TONS = { warn: 'pro-alerte', ok: 'pro-ok', info: 'pro-info' } as const

function Bloc({ b }: { b: BlocPro }) {
  if (b.t === 'h3') return <h3 className="pro-h3">{b.x}</h3>
  if (b.t === 'p') return <p>{enrichi(b.x)}</p>
  if (b.t === 'ul') return <ul className="pro-ul">{b.items.map((x) => <li key={x}>{enrichi(x)}</li>)}</ul>
  if (b.t === 'ol') return <ol className="pro-ol">{b.items.map((x) => <li key={x}>{enrichi(x)}</li>)}</ol>
  if (b.t === 'callout') return <div className={`pro-note ${TONS[b.tone]}`}><p className="font-black text-white mb-1">{b.title}</p><p>{enrichi(b.x)}</p></div>
  if (b.t === 'img') return (
    <figure className="pro-img">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={b.src} alt={b.alt} loading="lazy" />
      <figcaption>{enrichi(b.legende)}{b.credit && <> <span className="text-white/60">Photo : {b.page ? <a href={b.page} rel="noopener" className="underline">{b.credit}</a> : b.credit}{b.licence ? `, ${b.licence}` : ''}.</span></>}</figcaption>
    </figure>
  )
  if (b.t === 'table') return (
    <div className="pro-table"><table>
      <thead><tr>{b.head.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr></thead>
      <tbody>{b.rows.map((r, i) => <tr key={i}>{r.map((c, j) => j === 0 ? <th key={j} scope="row">{enrichi(c)}</th> : <td key={j}>{enrichi(c)}</td>)}</tr>)}</tbody>
    </table></div>
  )
  return null
}

export default function SectionsTexte({ blocs, milieu }: { blocs: BlocPro[]; milieu?: React.ReactNode }) {
  // Une section par H2, en alternant les fonds
  const sections: { h: string; blocs: BlocPro[] }[] = []
  for (const b of blocs) {
    if (b.t === 'h2') sections.push({ h: b.x, blocs: [] })
    else sections[sections.length - 1]?.blocs.push(b)
  }
  const m = Math.ceil(sections.length / 2)
  return (
    <>
      {sections.map((s, i) => (
        <section key={s.h} id={ancre(s.h)} className={`py-12 md:py-16 px-4 scroll-mt-20 ${i % 2 ? 'bg-[#0d0d0d]' : 'bg-[#111]'}`}>
          <div className="max-w-3xl mx-auto pro-texte">
            <h2>{s.h}</h2>
            {s.blocs.map((b, k) => <Bloc key={k} b={b} />)}
          </div>
          {milieu && i + 1 === m && <div className="mt-10">{milieu}</div>}
        </section>
      ))}
    </>
  )
}
