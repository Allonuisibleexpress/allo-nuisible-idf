// 29/12/2026 : tableau « Les logements de <Ville> » sur les pages dératisation, guêpes et frelons (audit IDF / Express).
// Chiffres du recensement 2023 de l'Insee (lib/logements-insee.ts, relevés par l'API publique Melodi), comparés au
// département. Aucun chiffre estimé : une ville sans donnée n'a pas de tableau. Les phrases dépendent des chiffres.
import { LOGEMENTS, LOGEMENTS_DEP, type Logements } from '@/lib/logements-insee'
import { deVille } from '@/lib/videos-proches'

type Famille = 'rats' | 'guepes' | 'frelons'
const DEP: Record<string, string> = { '75': 'Paris', '77': 'Seine-et-Marne', '78': 'Yvelines', '91': 'Essonne', '92': 'Hauts-de-Seine', '93': 'Seine-Saint-Denis', '94': 'Val-de-Marne', '95': 'Val-d’Oise' }
const nf = (n: number) => n.toLocaleString('fr-FR').replace(/\u202f/g, '\u00a0')
const pc = (a: number, b: number) => (b ? (100 * a) / b : 0)
const fp = (x: number) => `${(x < 10 ? x.toFixed(1) : String(Math.round(x))).replace('.', ',').replace(',0', '')}\u00a0%`

const TITRE: Record<Famille, (de: string, a: string) => string> = {
  rats: (_, a) => `Rats et souris : dans quels logements vit-on ${a} ?`,
  guepes: (de) => `Où les guêpes trouvent un toit : les logements ${de} en chiffres`,
  frelons: (de) => `Maisons, combles, immeubles : le bâti ${de} face aux frelons`,
}

function phrases(f: Famille, l: Logements, nom: string, a: string): string[] {
  const m = pc(l.maisons, l.total), v = pc(l.avant1946, l.dates), A = a.charAt(0).toUpperCase() + a.slice(1)
  const n = (x: number) => (x < 25 ? 0 : x < 60 ? 1 : 2)
  const bati = {
    rats: [
      `${A}, les appartements dominent : ${fp(pc(l.appartements, l.total))} des logements. Un traitement efficace regarde donc la cave, la gaine technique et le local à déchets de l’immeuble, pas seulement la cuisine où vous avez vu le rongeur.`,
      `${A}, maisons (${fp(m)}) et appartements se côtoient. En pavillon, nous cherchons l’entrée au ras du sol, au garage et sous la toiture ; en immeuble, par la cave et les gaines.`,
      `${A}, ${fp(m)} des logements sont des maisons. Les accès à contrôler sont dehors : bas de porte de garage, grille d’aération, passage de tuyaux, abri de jardin et tas de bois.`,
    ],
    guepes: [
      `${A}, ${fp(pc(l.appartements, l.total))} des logements sont des appartements : le nid se découvre surtout dans un caisson de volet roulant, sous un appui de fenêtre ou en toiture commune. Prévenez alors le gardien ou le syndic, car l’accès passe par lui.`,
      `${A}, les maisons représentent ${fp(m)} des logements : cabanon, dessous de tuile et haie côté pavillons, caisson de volet et toiture commune côté immeubles.`,
      `${A}, ${fp(m)} des logements sont des maisons, avec toiture, abri de jardin et pelouse : trois endroits à regarder dès les premiers va-et-vient d’insectes.`,
    ],
    frelons: [
      `${A}, ${fp(pc(l.appartements, l.total))} des logements sont en immeuble. Le nid visible depuis une fenêtre se trouve alors dans un arbre de la résidence ou de la rue : c’est la copropriété, ou la commune pour un arbre public, qui décide de l’intervention.`,
      `${A}, ${fp(m)} des logements sont des maisons. Les deux cas se présentent : comble ou cheminée d’un pavillon, grand arbre au pied d’un immeuble.`,
      `${A}, ${fp(m)} des logements sont des maisons : combles, conduit de cheminée, abri et arbres du jardin sont les premiers endroits que le technicien contrôle.`,
    ],
  }[f][n(m)]
  const w = v < 12 ? 0 : v < 35 ? 1 : 2
  const age = {
    rats: [
      `Le parc est récent (${fp(v)} des résidences principales datent d’avant 1946) : les passages se cherchent autour des réseaux, des gaines et des parkings.`,
      `${fp(v)} des résidences principales datent d’avant 1946 : planchers creux, caves et canalisations anciennes y laissent des passages à reboucher après le traitement.`,
      `${fp(v)} des résidences principales datent d’avant 1946. Dans ce bâti ancien, reboucher les passages compte autant que capturer les rongeurs.`,
    ],
    guepes: [
      `Avec ${fp(v)} de résidences principales d’avant 1946, le bâti est surtout récent : bardage, joint de façade et coffre de volet sont les entrées à vérifier.`,
      `${fp(v)} des résidences principales datent d’avant 1946 : tuiles déplacées et murs en pierre offrent des cavités où un nid reste invisible du dehors.`,
      `${fp(v)} des résidences principales datent d’avant 1946 : vieux murs, toitures reprises et anciens conduits multiplient les cavités, et le nid ne se voit pas toujours.`,
    ],
    frelons: [
      `Peu de bâti ancien ici, ${fp(v)} des résidences principales datent d’avant 1946. Regardez d’abord dehors : avancée de toit, arbres et haies, abri de jardin.`,
      `${fp(v)} des résidences principales datent d’avant 1946 : leurs greniers et conduits inutilisés méritent un coup d’œil au printemps.`,
      `${fp(v)} des résidences principales datent d’avant 1946 : greniers ouverts et cheminées sans grille y sont des abris de choix pour une reine au printemps.`,
    ],
  }[f][w]
  const vac = pc(l.vacants, l.total)
  const vide = vac >= 6 ? { rats: `Les logements vacants (${fp(vac)}) comptent aussi : un appartement vide au-dessus ou à côté peut abriter les rongeurs que vous entendez.`, guepes: `Avec ${fp(vac)} de logements vacants, un nid peut grossir tout l’été derrière des volets que personne n’ouvre.`, frelons: `Avec ${fp(vac)} de logements vacants, un nid peut grandir une saison entière dans un grenier où personne ne monte.` }[f] : ''
  return [bati, [age, vide].filter(Boolean).join(' ')]
}

// Nombre puis part : l'un sous l'autre sur téléphone
const Cellule = ({ v: [n, p] }: { v: [string, string?] }) => <><span className="whitespace-nowrap">{n}</span>{p && <>{' '}<span className="block sm:inline whitespace-nowrap">({p})</span></>}</>

export default function LogementsVille({ slug, nom, a, famille }: { slug: string; nom: string; a: string; famille: Famille }) {
  const l = LOGEMENTS[slug]
  if (!l) return null
  const paris = l.code.startsWith('75')
  const d = LOGEMENTS_DEP[l.code.slice(0, 2)]
  const lignes: [string, (x: Logements) => [string, string?]][] = [
    ['Logements au total', (x) => [nf(x.total)]],
    ['Maisons', (x) => [nf(x.maisons), fp(pc(x.maisons, x.total))]],
    ['Appartements', (x) => [nf(x.appartements), fp(pc(x.appartements, x.total))]],
    ['Logements vacants', (x) => [nf(x.vacants), fp(pc(x.vacants, x.total))]],
    ['Résidences principales d’avant 1946', (x) => [nf(x.avant1946), fp(pc(x.avant1946, x.dates))]],
    ['Résidences principales construites depuis 1991', (x) => [nf(x.depuis1991), fp(pc(x.depuis1991, x.dates))]],
  ]
  return (
    <section className="py-14 md:py-20 px-4" style={{ background: '#0b0b0b' }}>
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-xs font-black uppercase tracking-[.15em] mb-2" style={{ color: '#F0562A' }}>Chiffres officiels</p>
        <h2 className="text-2xl md:text-4xl font-black text-white leading-tight mb-6">{TITRE[famille](deVille(nom), a)}</h2>
        <div className="overflow-x-auto rounded-2xl mb-6 cs-carte">
          <table className="w-full text-left text-sm md:text-base">
            <caption className="sr-only">Logements {deVille(nom)} comparés {paris ? 'à Paris entier' : `au département (${DEP[l.code.slice(0, 2)]})`}, recensement 2023</caption>
            <thead><tr className="text-white">
              <th scope="col" className="p-3 md:p-4 font-black">Recensement 2023</th>
              <th scope="col" className="p-3 md:p-4 font-black" style={{ color: '#F0562A' }}>{nom}</th>
              {d && <th scope="col" className="p-3 md:p-4 font-black">{DEP[l.code.slice(0, 2)]}</th>}
            </tr></thead>
            <tbody>
              {lignes.map(([t, g]) => (
                <tr key={t} className="border-t border-white/10 align-top">
                  <th scope="row" className="p-3 md:p-4 text-white font-bold">{t}</th>
                  <td className="p-3 md:p-4 text-white/85"><Cellule v={g(l)} /></td>
                  {d && <td className="p-3 md:p-4 text-white/65"><Cellule v={g(d)} /></td>}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="space-y-4 text-white/75 leading-relaxed">
          {phrases(famille, l, nom, a).map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
        </div>
        <p className="text-xs text-white/60 mt-5">Source : <a href={`https://www.insee.fr/fr/statistiques/2011101?geo=COM-${l.code}`} rel="noopener" className="underline">Insee, recensement de la population 2023, dossier complet {deVille(nom)}</a></p>
      </div>
    </section>
  )
}
