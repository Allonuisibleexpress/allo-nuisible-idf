// 12/12/2026 : liste des pages « Destruction de nid de guêpes à [ville] » (lib/villes-guepes.ts), sur la page service
// guêpes et frelons et sur les pages département frelons. Ne s'affiche que s'il existe au moins une page.
import { VILLES_GUEPES } from '@/lib/villes-guepes'
import { parNom } from '@/lib/tri-villes'
import { DEPS, DEPS_GUEPES } from '@/lib/departements-services'

export default function ListeVillesGuepes({ code, dans }: { code?: string; dans?: string }) {
  const villes = parNom(VILLES_GUEPES.filter((v) => !code || v.code === code))
  if (!villes.length) return null
  // 13/12/2026 : lien vers la page guêpes du département quand elle existe
  const deps = DEPS_GUEPES.filter((d) => !code || DEPS[d].code === code)
  return (
    <section className="py-12 px-4" style={{ background: '#0b0b0b' }} aria-labelledby="villes-guepes">
      <div className="max-w-5xl mx-auto text-center">
        <h2 id="villes-guepes" className="text-xl md:text-2xl font-black text-white mb-2">Destruction de nid de guêpes{dans ? ` ${dans}` : ''} : <span style={{ color: '#F0562A' }}>nos pages par ville</span></h2>
        <p className="text-white/60 mb-6 max-w-2xl mx-auto">Coffre de volet roulant, tuiles, trou de mur, pelouse : chaque page détaille les nids de guêpes propres à la ville et notre intervention.</p>
        <div className="flex flex-wrap justify-center gap-2">
          {villes.map((v) => (
            <a key={v.slug} href={`/destruction-nid-guepes/${v.slug}`} className="rounded-full px-4 py-2 text-sm text-white/80 hover:text-white" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)' }}>
              Nid de guêpes {v.a}
            </a>
          ))}
        </div>
        {deps.length > 0 && (
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            {deps.map((d) => (
              <a key={d} href={`/destruction-nid-guepes/${d}`} className="rounded-full px-5 py-2.5 text-sm font-bold text-white" style={{ background: 'rgba(232,68,26,0.15)', border: '1px solid rgba(232,68,26,0.45)' }}>
                Destruction de nid de guêpes {DEPS[d].dans} ({DEPS[d].code}) : la page du département
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
