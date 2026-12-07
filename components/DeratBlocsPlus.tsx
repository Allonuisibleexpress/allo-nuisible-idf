// Sections écrites ville par ville pour les pages dératisation (07/12/2026, demande de l'utilisateur : contenu original,
// plus de mots que les concurrents, rien de recopié d'une ville à l'autre). Les textes viennent de lib/blocs-deratisation/<ville>.json.
// Pages centrées, pas de tiret long, orange #F0562A sur fond sombre.
import { CalendarDays, AlertTriangle, ShieldCheck } from 'lucide-react'
import { enrichi } from '@/components/ArticleService'
import type { BlocsDerat } from '@/lib/blocs-deratisation/types'

const card = { background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.08)' }
const surtitre = (t: string) => <p className="text-xs font-black uppercase tracking-[.15em] mb-3" style={{ color: '#F0562A' }}>{t}</p>

export function DeratPourquoi({ b }: { b: BlocsDerat }) {
  return (
    <section className="py-14 md:py-20 px-4" style={{ background: '#080808' }}>
      <div className="max-w-3xl mx-auto text-center">
        {surtitre('Comprendre')}
        <h2 className="text-2xl md:text-4xl font-black text-white leading-tight mb-6">{b.pourquoi.titre}</h2>
        <div className="space-y-4 text-white/75 leading-relaxed">
          {b.pourquoi.paras.map((x) => <p key={x.slice(0, 30)}>{enrichi(x)}</p>)}
        </div>
      </div>
    </section>
  )
}

function Cartes({ fond, sur, bloc, icone: Icone, colonnes }: { fond: string; sur: string; bloc: { titre: string; intro: string; items: { t: string; x: string }[] }; icone: typeof CalendarDays; colonnes: string }) {
  return (
    <section className="py-14 md:py-20 px-4" style={{ background: fond }}>
      <div className="max-w-5xl mx-auto text-center">
        {surtitre(sur)}
        <h2 className="text-2xl md:text-4xl font-black text-white leading-tight mb-4">{bloc.titre}</h2>
        <p className="text-white/70 max-w-3xl mx-auto leading-relaxed mb-10">{enrichi(bloc.intro)}</p>
        <div className={`grid gap-5 text-left ${colonnes}`}>
          {bloc.items.map((i) => (
            <article key={i.t} className="rounded-2xl p-5 md:p-6" style={card}>
              <h3 className="flex items-start gap-2 text-white font-black text-lg mb-2"><Icone className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: '#F0562A' }} aria-hidden="true" />{i.t}</h3>
              <p className="text-white/75 leading-relaxed text-sm md:text-base">{enrichi(i.x)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export const DeratSaisons = ({ b }: { b: BlocsDerat }) => <Cartes fond="#0d0d0d" sur="Toute l’année" bloc={b.saisons} icone={CalendarDays} colonnes="md:grid-cols-2" />
export const DeratErreurs = ({ b }: { b: BlocsDerat }) => <Cartes fond="#0b0b0b" sur="À éviter" bloc={b.erreurs} icone={AlertTriangle} colonnes="md:grid-cols-2" />
export const DeratApres = ({ b }: { b: BlocsDerat }) => <Cartes fond="#0d0d0d" sur="Prévention" bloc={b.apres} icone={ShieldCheck} colonnes="md:grid-cols-2" />
