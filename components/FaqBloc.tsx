import FaqLien from '@/components/FaqLien'
import type { CtxFaq } from '@/lib/faq-liens'
// Bloc FAQ réutilisable avec ses données structurées FAQPage (toutes les pages du site doivent avoir une FAQ, 09/11/2026).
const card = { background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.08)' }

export default function FaqBloc({ titre, intro, items, fond = '#111', schema = true, page, ctx }: {
  titre: string; intro?: string; items: { q: string; a: string }[]; fond?: string; schema?: boolean; page?: string; ctx?: CtxFaq
}) {
  if (!items.length) return null
  const jsonLd = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }
  return (
    <section className="py-14 md:py-20 px-4" style={{ background: fond }}>
      {schema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />}
      <div className="max-w-3xl mx-auto">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-white mb-3 text-center">{titre}</h2>
        {intro && <p className="text-white/55 text-center mb-8">{intro}</p>}
        <div className={`space-y-3 ${intro ? '' : 'mt-8'}`}>
          {items.map((f, i, liste) => (
            <details key={f.q} className="k-fd group" >
              <summary className="k-fq">
                {f.q}<span className="k-fx">+</span>
              </summary>
              <p className="k-fr">{f.a}</p>
              <FaqLien wa={i === liste.length - 1} q={f.q} a={f.a} ctx={{ page, ...ctx }} />
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
