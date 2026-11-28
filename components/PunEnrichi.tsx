// Sections d'enrichissement des pages punaises de lit refondues (28/11/2026), sur le modèle de components/RefonteEnrichi.tsx
// (dératisation) : l'essentiel en 7 points (réponse directe, citable par les IA), les signes en photos, le comparatif des
// méthodes, et ce qu'il faut faire en attendant. Intros et sous-titres en 3 versions selon la ville pour éviter le texte
// identique. Faits déjà publiés et sourcés (EPA, université du Kentucky, stop-punaises.gouv.fr, Anses). Pas de tiret long.
import { Check } from 'lucide-react'
import { enrichi } from '@/components/ArticleService'

const card = { background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.08)' }
const O = '#F0562A'
const h = (s: string) => s.split('').reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7)
const surtitre = (t: string) => <p className="text-xs font-black uppercase tracking-[.15em] mb-3" style={{ color: O }}>{t}</p>
type Ctx = { slug: string; a: string; nom: string; cp?: string }
const choix = <T,>(slug: string, n: number, x: T[]) => x[Math.floor(h('pun' + slug) / n) % x.length]

export function PunEssentiel({ slug, a, cp }: Ctx) {
  const ou = cp ? `${a} (${cp})` : a
  const titre = choix(slug, 1, [`Punaises de lit ${ou} : l’essentiel en 7 points`, `Traitement des punaises de lit ${ou} : ce qu’il faut retenir`, `Punaises de lit ${ou} : les réponses en bref`])
  const points = [
    `**Prix** : dès **290 € TTC** pour un studio ou un T1, devis gratuit, prix annoncé avant de venir ([nos prix](/tarifs/punaises-de-lit)).`,
    `**Deux passages** toujours inclus, à **10 à 15 jours** d’intervalle, car les œufs éclosent en 7 à 15 jours.`,
    `**Méthodes** : cryogénie à environ −78 °C, vapeur sèche, insecticide professionnel ciblé, seuls ou combinés.`,
    `**Garantie 1 an** et **attestation d’intervention** pour le bailleur, le syndic ou l’assurance.`,
    `**Urgence** : intervention 7j/7, souvent rapide, sans majoration le soir, le week-end ni les jours fériés.`,
    `**Qui paie** : en location, en principe le **propriétaire** (loi du 6 juillet 1989, stop-punaises.gouv.fr).`,
    `**Techniciens certifiés Certibiocide**, entreprise basée à Saint-Maurice (94), à quelques minutes ${a}.`,
  ]
  return (
    <section className="py-12 md:py-16 px-4" style={{ background: '#080808' }}>
      <div className="max-w-3xl mx-auto rounded-2xl p-6 md:p-8" style={{ background: 'rgba(232,68,26,0.07)', border: '1px solid rgba(232,68,26,0.25)' }}>
        <h2 className="text-xl md:text-2xl font-black text-white mb-5 text-center leading-snug">{titre}</h2>
        <ul className="space-y-3 list-none p-0 m-0">
          {points.map((p) => (
            <li key={p.slice(0, 20)} className="flex items-start gap-2.5 text-white/85 leading-relaxed"><Check className="w-4 h-4 mt-1.5 flex-shrink-0" style={{ color: O }} aria-hidden="true" /><span>{enrichi(p)}</span></li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const SIGNES = [
  { src: '/identifier/cimex.jpg', t: 'La punaise adulte', x: '5 à 7 mm, brune, plate et ovale, brun-rouge après un repas de sang (EPA).', credit: 'CDC, Dr. Gary Alpert', licence: 'Domaine public', page: 'https://commons.wikimedia.org/wiki/File:Adult_bed_bug,_Cimex_lectularius.jpg' },
  { src: '/blog/larve-punaise-de-lit-gorgee.jpg', t: 'Les larves', x: 'De 1,5 à 4,5 mm, pâles, rouge vif après le repas : 5 stades avant l’âge adulte.', credit: 'NY State IPM Program at Cornell University', licence: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Bed_bug_nymph_after_a_blood_meal_(9789549934).jpg' },
  { src: '/blog/punaise-et-oeufs-dans-un-trou.jpg', t: 'Les œufs', x: 'Environ 1 mm, blanc nacré, collés dans les fentes, les coutures et les trous de vis.', credit: 'Thomas Oldani', licence: 'CC BY 3.0', page: 'https://commons.wikimedia.org/wiki/File:Bedbug_with_eggs.jpg' },
  { src: '/piqures/dejections-punaises-latte-sommier.jpg', t: 'Les taches noires', x: 'Déjections (sang digéré) sur les lattes, le matelas et la tête de lit : le signe le plus fiable.', credit: 'NY State IPM Program at Cornell University', licence: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Bed_Bug_Evidence.jpg' },
  { src: '/piqures/piqures-punaises-poignet-en-ligne.jpg', t: 'Les piqûres', x: 'Boutons qui grattent, souvent alignés ou groupés, sur les zones découvertes la nuit.', credit: 'Oliver Arend', licence: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Bed_bug_bites_around_left_wrist.jpg' },
  { src: '/blog/matelas-infeste-punaises.jpg', t: 'Le foyer', x: 'Punaises, mues et déjections regroupées dans le passepoil du matelas : c’est là qu’il faut traiter.', credit: 'NY State IPM Program at Cornell University', licence: 'CC BY 2.0', page: 'https://commons.wikimedia.org/wiki/File:Infested_Mattress_(11555822213).jpg' },
]

export function PunSignes({ slug, a }: Ctx) {
  const titre = choix(slug, 3, [`Les 6 signes de punaises de lit à repérer ${a}`, `Punaises de lit ${a} : 6 signes qui ne trompent pas`, `Comment savoir si vous avez des punaises de lit ${a} : 6 signes en photos`])
  return (
    <section className="py-14 md:py-20 px-4" style={{ background: '#0d0d0d' }}>
      <div className="max-w-5xl mx-auto text-center">
        {surtitre('Reconnaître')}
        <h2 className="text-2xl md:text-4xl font-black text-white leading-tight mb-4">{titre}</h2>
        <p className="text-white/70 max-w-3xl mx-auto leading-relaxed mb-10">{enrichi('Inspectez le lit à la lampe : coutures du matelas, lattes, tête de lit, plinthes. Un doute ? Envoyez-nous une photo, l’identification est gratuite. Plus de détails dans [à quoi ressemble une punaise de lit](/blog/punaise-de-lit-a-quoi-ca-ressemble).')}</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
          {SIGNES.map((s) => (
            <figure key={s.t} className="rounded-2xl overflow-hidden m-0" style={card}>
              <img src={s.src} alt={`${s.t} : signe de punaises de lit`} loading="lazy" decoding="async" width={600} height={450} className="w-full object-cover" style={{ aspectRatio: '4 / 3', background: '#111' }} />
              <figcaption className="p-4">
                <p className="text-white font-black mb-1">{s.t}</p>
                <p className="text-white/70 text-sm leading-relaxed">{s.x}</p>
                <p className="mt-2 text-[11px] text-white/50">Photo : {s.credit}, <a href={s.page} target="_blank" rel="noopener noreferrer nofollow" className="underline">{s.licence}</a></p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export function PunMethodes({ slug, a }: Ctx) {
  const titre = choix(slug, 9, [`Cryogénie, vapeur ou insecticide : quel traitement des punaises de lit ${a} ?`, `Quelle méthode contre les punaises de lit ${a} ? Le comparatif`, `Traitement des punaises de lit ${a} : comparer les méthodes`])
  const rows = [
    ['Cryogénie (neige carbonique, environ −78 °C)', 'Tue punaises et œufs au contact, sans produit, sans eau', 'Literie, meubles, appareils, foyers avec enfants', '[La cryogénie](/services/cryogenie-punaises-de-lit)'],
    ['Vapeur sèche (très chaude, peu humide)', 'Tue au contact, pénètre les coutures et le bois', 'Matelas, sommiers, canapés, plinthes', '[La vapeur sèche](/blog/vapeur-seche-punaises-de-lit)'],
    ['Insecticide professionnel (technicien Certibiocide)', 'Agit sur la durée dans les fentes', 'Infestation installée, plinthes, cadres de lit', '[Le traitement insecticide](/blog/punaises-de-lit-traitement-insecticide-appartement)'],
    ['Protocole mixte', 'Le meilleur des deux : contact immédiat et protection des fentes', 'La plupart des logements', '[Sans insecticide ou mixte ?](/blog/punaises-de-lit-sans-insecticide)'],
    ['Produits du commerce, fumigènes', 'Jugés inefficaces par l’État, dispersent les punaises', 'À éviter', '[Le danger du Sniper](/blog/insecticide-interdit-sniper-1000-danger)'],
  ]
  return (
    <section className="py-14 md:py-20 px-4" style={{ background: '#080808' }}>
      <div className="max-w-5xl mx-auto text-center">
        {surtitre('Le bon traitement')}
        <h2 className="text-2xl md:text-4xl font-black text-white leading-tight mb-8">{titre}</h2>
        <div className="overflow-x-auto rounded-2xl text-left" style={card}>
          <table className="w-full text-sm">
            <caption className="sr-only">Comparatif des traitements contre les punaises de lit</caption>
            <thead><tr className="text-white" style={{ background: 'rgba(232,68,26,0.12)' }}>{['Méthode', 'Ce qu’elle fait', 'Pour quoi', 'En savoir plus'].map((x) => <th key={x} scope="col" className="p-3 font-black">{x}</th>)}</tr></thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r[0]} className="align-top" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
                  <th scope="row" className="p-3 font-black text-white">{r[0]}</th>
                  <td className="p-3 text-white/75">{r[1]}</td>
                  <td className="p-3 text-white/75">{r[2]}</td>
                  <td className="p-3 text-white/75">{enrichi(r[3])}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-white/70 leading-relaxed">{enrichi('Dans la plupart des logements, nous combinons **cryogénie ou vapeur** sur la literie et un **insecticide ciblé** dans les fentes, en **2 passages**. Avec des enfants, des animaux ou une personne fragile, nous restons sans produit sur les lits.')}</p>
      </div>
    </section>
  )
}

export function PunEnAttendant({ slug, a }: Ctx) {
  const titre = choix(slug, 27, [`En attendant notre passage ${a} : les bons gestes`, `Punaises de lit ${a} : que faire avant l’arrivée du technicien ?`, `Les gestes qui aident le traitement ${a}`])
  const faire = ['Laver draps et vêtements à plus de **60 °C** ou **30 minutes au sèche-linge** (stop-punaises.gouv.fr).', 'Mettre ce qui ne se lave pas **72 heures au congélateur**, dans un sac fermé.', 'Ranger le linge propre dans des **sacs fermés**.', '**Aspirer** matelas, sommier, plinthes, puis jeter le sac fermé dehors.', '**Continuer à dormir dans son lit**.']
  const eviter = ['Pulvériser un **insecticide du commerce** ou un **fumigène**.', 'Dormir sur le **canapé** ou dans une autre pièce.', '**Jeter le matelas** avant le traitement.', 'Emporter ses affaires **chez un proche**.', 'Laver à **30 ou 40 °C**.']
  return (
    <section className="py-14 md:py-20 px-4" style={{ background: '#0d0d0d' }}>
      <div className="max-w-4xl mx-auto text-center">
        {surtitre('Avant le traitement')}
        <h2 className="text-2xl md:text-4xl font-black text-white leading-tight mb-8">{titre}</h2>
        <div className="grid md:grid-cols-2 gap-4 text-left">
          {[['À faire', faire], ['À éviter', eviter]].map(([t, l]) => (
            <div key={t as string} className="rounded-2xl p-6" style={card}>
              <h3 className="text-white font-black text-lg mb-3">{t as string}</h3>
              <ul className="space-y-2 list-none p-0 m-0">{(l as string[]).map((x) => <li key={x} className="text-white/75 leading-relaxed">• {enrichi(x)}</li>)}</ul>
            </div>
          ))}
        </div>
        <p className="mt-6 text-white/70">{enrichi('La check-list complète : [préparer son logement avant un traitement](/blog/preparer-logement-traitement-punaises-de-lit).')}</p>
      </div>
    </section>
  )
}
