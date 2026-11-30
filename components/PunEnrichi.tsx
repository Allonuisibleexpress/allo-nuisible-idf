// Sections d'enrichissement des pages punaises de lit refondues (28/11/2026), sur le modèle de components/RefonteEnrichi.tsx
// (dératisation) : l'essentiel en 7 points (réponse directe, citable par les IA), les signes en photos, le comparatif des
// méthodes, et ce qu'il faut faire en attendant. Intros et sous-titres en 3 versions selon la ville pour éviter le texte
// identique. Faits déjà publiés et sourcés (EPA, université du Kentucky, stop-punaises.gouv.fr, Anses). Pas de tiret long.
import { Check } from 'lucide-react'
import { enrichi } from '@/components/ArticleService'
import { MAIRIES } from '@/lib/mairies'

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
    `**Urgence** : intervention 7j/7, en général rapide, sans majoration le soir, le week-end ni les jours fériés.`,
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
  { src: '/piqures/piqures-punaises-poignet-en-ligne.jpg', t: 'Les piqûres', x: 'Boutons qui grattent, en général alignés ou groupés, sur les zones découvertes la nuit.', credit: 'Oliver Arend', licence: 'CC BY-SA 3.0', page: 'https://commons.wikimedia.org/wiki/File:Bed_bug_bites_around_left_wrist.jpg' },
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

// ── Ajouts du 28/11/2026 (demande de l'utilisateur : plus de contenu, liens vers la page département et la page service,
// inspiration de la structure d'Express : pourquoi nous choisir, garantie, professionnels, prévention, contact mairie) ──
type Dep = { slug: string; dans: string }

export function PunLiensCles({ slug, a, dep }: Ctx & { dep?: Dep }) {
  const intro = choix(slug, 81, [`Tout ce qu’il faut savoir pour traiter les punaises de lit ${a}, en un coup d’œil :`, `Nos pages utiles pour vous débarrasser des punaises de lit ${a} :`, `Avant d’aller plus loin, les pages qui répondent à vos questions ${a} :`])
  const liens: [string, string][] = [
    ['/services/punaises-de-lit', 'Traitement des punaises de lit en Île-de-France'],
    ...(dep ? [[`/punaises-de-lit/${dep.slug}`, `Punaises de lit ${dep.dans} : toutes nos villes`] as [string, string]] : []),
    ['/tarifs/punaises-de-lit', 'Prix d’un traitement des punaises de lit'],
    ['/services/cryogenie-punaises-de-lit', 'Cryogénie : traitement sans insecticide'],
    ['/blog/preparer-logement-traitement-punaises-de-lit', 'Préparer son logement avant le traitement'],
    ['/barometre-des-nuisibles-punaises-de-lit-deratisation-2026', 'Baromètre des nuisibles 2026 : les chiffres'],
  ]
  return (
    <nav aria-label="Pages utiles punaises de lit" className="px-4 pb-10" style={{ background: '#080808' }}>
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-white/70 mb-4">{intro}</p>
        <ul className="flex flex-wrap justify-center gap-2 list-none p-0 m-0">
          {liens.map(([href, l]) => (
            <li key={href}><a href={href} className="inline-block rounded-full px-4 py-2 text-sm font-bold text-white/90 hover:text-white hover:bg-white/10" style={{ border: '1px solid rgba(232,68,26,0.45)' }}>{l}</a></li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

export function PunPourquoi({ slug, a, cp }: Ctx) {
  const ou = cp ? `${a} (${cp})` : a
  const titre = choix(slug, 243, [`Pourquoi choisir notre société de désinsectisation ${ou} ?`, `Exterminateur de punaises de lit ${ou} : pourquoi nous faire confiance`, `Ce qui fait la différence ${ou} : notre engagement contre les punaises de lit`])
  const raisons = [
    { t: 'Prix connu avant de venir', x: 'Dès **290 € TTC** pour un studio ou un T1, devis gratuit sur photo ou par téléphone. Pas de supplément découvert sur place, pas de majoration le soir, le week-end ni les jours fériés.' },
    { t: 'Deux passages toujours inclus', x: 'Le second passage, 10 à 15 jours après, élimine les jeunes punaises sorties des œufs. C’est ce qui évite de payer deux fois.' },
    { t: 'Avec ou sans insecticide', x: '**Cryogénie** et **vapeur sèche** sans produit, **insecticide professionnel** ciblé quand l’infestation l’exige : la méthode est choisie avec vous, selon le logement et les occupants.' },
    { t: 'Techniciens certifiés Certibiocide', x: 'La certification obligatoire pour utiliser des insecticides professionnels, uniquement des produits autorisés en France. Jamais de produit interdit.' },
    { t: 'Garantie 1 an et attestation', x: 'Si les punaises reviennent pendant la garantie, nous revenons. L’**attestation d’intervention** sert auprès du bailleur, du syndic, de l’assurance ou d’une plateforme de location.' },
    { t: 'Basés à côté, à Saint-Maurice', x: `Notre équipe est installée à Saint-Maurice (94) : nous connaissons les logements du secteur et intervenons ${a} 7j/7, en général rapidement.` },
  ]
  return (
    <section className="py-14 md:py-20 px-4" style={{ background: '#0d0d0d' }}>
      <div className="max-w-5xl mx-auto text-center">
        {surtitre('Nos engagements')}
        <h2 className="text-2xl md:text-4xl font-black text-white leading-tight mb-10">{titre}</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
          {raisons.map((r) => (
            <div key={r.t} className="rounded-2xl p-5" style={card}>
              <h3 className="text-white font-black mb-2">{r.t}</h3>
              <p className="text-white/70 text-sm leading-relaxed">{enrichi(r.x)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function PunGarantie({ slug, a }: Ctx) {
  const titre = choix(slug, 729, [`Si les punaises de lit reviennent ${a} : notre garantie 1 an`, `Punaises de lit de retour ${a} ? Ce que couvre notre garantie`, `Garantie 1 an ${a} : que se passe-t-il si les punaises reviennent ?`])
  return (
    <section className="py-14 md:py-20 px-4" style={{ background: '#080808' }}>
      <div className="max-w-4xl mx-auto text-center">
        {surtitre('Garantie')}
        <h2 className="text-2xl md:text-4xl font-black text-white leading-tight mb-6">{titre}</h2>
        <div className="space-y-4 text-white/75 leading-relaxed text-left md:text-center">
          <p>{enrichi('Un retour de punaises après un traitement vient presque toujours de l’une de ces trois causes : un **second passage manqué** ou une préparation incomplète, une **réinfestation par un logement voisin**, ou des punaises **ramenées de l’extérieur** (voyage, meuble d’occasion, transports). Nos traitements sont **garantis 1 an** : si des punaises réapparaissent dans les zones traitées, prévenez-nous, nous revenons constater et traiter.')}</p>
          <p>{enrichi('Pour que la garantie joue pleinement, suivez nos consignes de préparation, continuez à dormir dans votre lit entre les deux passages et signalez-nous tout signe nouveau rapidement. En immeuble, si les voisins sont touchés, un traitement coordonné avec le **syndic** ou le **bailleur** évite les allers-retours. Voir [pourquoi les punaises reviennent et combien de temps pour s’en débarrasser](/blog/punaises-de-lit-combien-de-temps-pour-s-en-debarrasser).')}</p>
        </div>
      </div>
    </section>
  )
}

export function PunPros({ slug, a }: Ctx) {
  const titre = choix(slug, 2187, [`Hôtels, locations, bailleurs ${a} : traitement des punaises de lit pour les professionnels`, `Professionnels ${a} : hôtels, résidences, locations courte durée`, `Punaises de lit en établissement ${a} : notre offre pour les professionnels`])
  const pros = [
    { t: 'Hôtels et résidences', x: 'Intervention discrète, chambre par chambre, en dehors des arrivées. Nous inspectons aussi les chambres voisines, les goulottes et les têtes de lit : voir [la cachette filmée dans un hôtel de Paris 1er](/blog/punaises-de-lit-introuvables-goulotte-hotel).' },
    { t: 'Locations courte durée', x: 'Traitement rapide entre deux séjours, attestation pour la plateforme ou l’assurance, conseils pour les draps et les housses. Voir [punaises de lit en location courte durée](/blog/punaises-de-lit-airbnb-location-courte-duree).' },
    { t: 'Bailleurs, syndics, foyers', x: 'Traitement de plusieurs logements, vérification des appartements voisins, attestation pour chaque logement, et cryogénie dans les établissements accueillant des enfants ([notre intervention dans un foyer](/blog/cryogenie-punaises-de-lit-foyer-enfants)). Voir [nos contrats pour les professionnels](/professionnels).' },
  ]
  return (
    <section className="py-14 md:py-20 px-4" style={{ background: '#0d0d0d' }}>
      <div className="max-w-5xl mx-auto text-center">
        {surtitre('Professionnels')}
        <h2 className="text-2xl md:text-4xl font-black text-white leading-tight mb-10">{titre}</h2>
        <div className="grid md:grid-cols-3 gap-4 text-left">
          {pros.map((p) => (
            <div key={p.t} className="rounded-2xl p-5" style={card}>
              <h3 className="text-white font-black mb-2">{p.t}</h3>
              <p className="text-white/70 text-sm leading-relaxed">{enrichi(p.x)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function PunPrevention({ slug, a }: Ctx) {
  const titre = choix(slug, 6561, [`Éviter le retour des punaises de lit ${a} : nos conseils de prévention`, `Prévenir les punaises de lit ${a} : voyages, meubles, transports`, `Ne plus jamais ramener de punaises de lit ${a} : 6 réflexes`])
  const conseils = [
    '**Au retour de voyage**, ouvrez la valise sur un sol carrelé, loin des chambres, et lavez tout le linge à 60 °C ou passez-le au sèche-linge.',
    '**À l’hôtel**, posez la valise sur un porte-bagages métallique et inspectez la tête de lit et les coutures du matelas avant de vous installer.',
    '**Meuble, matelas ou canapé d’occasion** : inspection à la lampe avant de le monter chez vous ; ne récupérez jamais un matelas sur le trottoir.',
    '**Dans les transports**, ne posez pas votre sac par terre ni sur les sièges ([punaises de lit dans les transports](/blog/punaises-de-lit-transports-en-commun)).',
    '**Housse intégrale** sur le matelas après un traitement, à garder plusieurs mois.',
    '**Inspection régulière** du lit si vous voyagez en général ou recevez beaucoup : coutures, lattes, tête de lit.',
  ]
  return (
    <section className="py-14 md:py-20 px-4" style={{ background: '#080808' }}>
      <div className="max-w-4xl mx-auto text-center">
        {surtitre('Prévention')}
        <h2 className="text-2xl md:text-4xl font-black text-white leading-tight mb-8">{titre}</h2>
        <ul className="grid md:grid-cols-2 gap-3 text-left list-none p-0 m-0">
          {conseils.map((c) => <li key={c.slice(0, 20)} className="rounded-2xl p-4 text-white/75 leading-relaxed" style={card}>{enrichi(c)}</li>)}
        </ul>
        <p className="mt-6 text-white/70">{enrichi('Pour comprendre d’où elles viennent : [comment attrape-t-on des punaises de lit ?](/blog/comment-attrape-t-on-des-punaises-de-lit) et [punaises de lit au cinéma](/blog/punaises-de-lit-cinema).')}</p>
      </div>
    </section>
  )
}

export function PunMairie({ slug, a, note }: Ctx & { note?: string }) {
  const m = MAIRIES[slug]
  if (!m) return null
  return (
    <section className="pb-14 px-4" style={{ background: '#0d0d0d' }}>
      <div className="max-w-2xl mx-auto rounded-2xl p-6 text-center" style={{ background: 'rgba(232,68,26,0.08)', border: '1px solid rgba(232,68,26,0.3)' }}>
        <h3 className="text-white font-black text-lg mb-2">Joindre la {m.mairie.charAt(0).toLowerCase() + m.mairie.slice(1)}</h3>
        <p className="text-white/75 text-sm leading-relaxed">{m.mairie}, {m.adresse}. Téléphone : <a href={`tel:+33${m.tel.replace(/\s/g, '').slice(1)}`} className="underline font-bold">{m.tel}</a>. <a href={m.site} target="_blank" rel="noopener noreferrer nofollow" className="underline" style={{ color: O }}>Site de la mairie</a>.</p>
        <p className="text-white/60 text-xs mt-3">{note ?? 'La mairie et l’ARS peuvent orienter en cas de logement indigne ; le traitement d’un logement reste à la charge du propriétaire ou de l’occupant. Info logement indigne : 0806 706 806.'}</p>
      </div>
    </section>
  )
}
