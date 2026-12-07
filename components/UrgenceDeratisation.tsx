// Section « urgence, exterminateur, société de dératisation » (28/11/2026, demande de l'utilisateur : intégrer les mots-clés
// urgence, traitement, société de dératisation, exterminateur… sur toutes les pages dératisation, en bonne quantité, sans spam).
// Chaque paragraphe existe en 3 versions, choisies selon la ville (même principe que lib/faq-longue-traine.ts), pour éviter
// le texte identique d'une page à l'autre. Faits déjà publiés et sourcés (Ville de Paris : reproduction dès 8 semaines).
// Pages centrées (règle du site). Pas de tiret long.
import { Siren, ShieldCheck, Clock, SprayCan } from 'lucide-react'
import { enrichi } from '@/components/ArticleService'

const h = (s: string) => s.split('').reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7)
const maj = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const card = { background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.08)' }

// perso : titre et paragraphes écrits pour la ville (07/12/2026), à la place des trois versions communes
type P = { slug: string; a: string; cp?: string; perso?: { titre: string; paras: string[] } }

export default function UrgenceDeratisation({ slug, a, cp, perso }: P) {
  const k = h(slug)
  const v = <T,>(x: T[], n: number) => x[Math.floor(k / n) % x.length]
  const ou = cp ? `${a} (${cp})` : a

  const titre = v([
    `Urgence dératisation ${ou} : exterminateur de rats et souris 7j/7`,
    `Dératisation en urgence ${ou} : votre exterminateur de rats`,
    `Rats et souris ${ou} : l'intervention d'urgence de notre société de dératisation`,
  ], 1)

  const urgence = v([
    `Un rat dans la cuisine, des souris dans la chambre d'un enfant, des rongeurs dans les réserves d'un restaurant : ce sont des **urgences**. Notre **société de dératisation** intervient ${a} **7 jours sur 7**, en général **le jour même**, sans majoration le soir, le week-end ni les jours fériés. Le **dératiseur** arrive avec tout le matériel pour poser un premier **traitement** dès la visite.`,
    `Quand les rats sont dans le logement, il ne faut pas attendre : une femelle surmulot peut se reproduire dès **8 semaines** (Ville de Paris). Pour une **dératisation en urgence** ${a}, appelez-nous ou envoyez une photo : notre **entreprise de dératisation** vous donne un créneau rapidement, **7j/7**, au même tarif le soir et le week-end.`,
    `Bruits dans le plafond la nuit, crottes sur le plan de travail, rat aperçu dans la cour : ${a}, nous traitons ces appels **en priorité**. En **urgence**, notre **dératiseur** se déplace en général **le jour même**, 7j/7, avec postes sécurisés et pièges, pour freiner l'infestation dès le premier passage.`,
  ], 3)

  const exterminateur = v([
    `On nous appelle en général **exterminateur de rats** : notre métier consiste surtout à trouver d'où viennent les rongeurs. **Élimination des rats et des souris**, recherche des accès, rebouchage, puis contrôle : c'est ce qui distingue une **société de dératisation** sérieuse d'un simple passage de produit.`,
    `**Exterminateur**, **dératiseur**, **société de dératisation** : quel que soit le nom, ce qui compte est la méthode. Nous assurons l'**élimination des rats et des souris** par postes d'appâtage sécurisés, pièges ou [piège Ekomille sans raticide](/services/deratisation-ecologique), puis nous bouchons les passages pour éviter leur retour.`,
    `Choisir un **exterminateur de rats** ${a}, c'est choisir une **entreprise de dératisation** certifiée **Certibiocide**, qui annonce son prix avant de venir, assure l'**élimination des rongeurs** avec des produits autorisés et remet une **attestation**. C'est notre engagement, à chaque intervention.`,
  ], 9)

  const traitement = v([
    `Le **traitement anti-rats** se fait en plusieurs temps : diagnostic, pose du dispositif, contrôle des consommations, puis **désinfection** des zones souillées si besoin. Particuliers, copropriétés, syndics, bailleurs et commerces : nous adaptons le **traitement** au lieu, avec un [contrat de suivi pour les professionnels](/professionnels).`,
    `Un **traitement contre les rats** efficace ne s'arrête pas aux appâts : nous fermons les accès (trous autour des tuyaux, soupiraux, bas de portes), revenons contrôler, puis proposons la [désinfection après dératisation](/services/desinfection) quand une cave ou un local a été très fréquenté.`,
    `Notre **traitement des rongeurs** suit toujours le même fil : identifier rat ou souris, poser le bon dispositif, contrôler jusqu'à l'arrêt des consommations, reboucher. Si vous ne voulez aucun poison, le [traitement sans raticide](/services/deratisation-ecologique) est possible, et la **désinfection** est proposée en complément.`,
  ], 27)

  const points = [
    { icon: Siren, t: v(['Urgence 7j/7', 'Intervention en urgence', 'Dératiseur disponible 7j/7'], 81), x: 'En général le jour même, sans majoration le soir, le week-end ni les jours fériés.' },
    { icon: SprayCan, t: v(['Traitement dès 120 €', 'Traitement anti-rats dès 120 €', 'Dératisation dès 120 €'], 243), x: 'Prix annoncé avant de venir, garantie 1 an. Voir [nos prix](/tarifs/deratisation).' },
    { icon: ShieldCheck, t: v(['Élimination et rebouchage', 'Élimination des rongeurs', 'Accès rebouchés'], 729), x: 'Postes sécurisés, pièges ou méthode sans raticide, puis fermeture des passages.' },
    { icon: Clock, t: v(['Désinfection dès 150 €', 'Désinfection après rats', 'Nettoyage et désinfection'], 2187), x: 'Caves, locaux, combles souillés : désinfection proposée après la dératisation.' },
  ]

  return (
    <section className="py-14 md:py-20 px-4" style={{ background: '#0d0d0d' }}>
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-xs font-black uppercase tracking-[.15em] mb-3" style={{ color: '#F0562A' }}>Urgence · Traitement · Élimination</p>
        <h2 className="text-2xl md:text-4xl font-black text-white leading-tight mb-6">{perso?.titre ?? maj(titre)}</h2>
        <div className="space-y-4 text-white/75 leading-relaxed text-base md:text-lg">
          {perso ? perso.paras.map((x) => <p key={x.slice(0, 30)}>{enrichi(x)}</p>) : (
            <>
              <p>{enrichi(urgence)}</p>
              <p>{enrichi(exterminateur)}</p>
              <p>{enrichi(traitement)}</p>
            </>
          )}
        </div>
        <ul className="grid sm:grid-cols-2 gap-4 mt-10 text-left list-none p-0 m-0">
          {points.map((p) => (
            <li key={p.t} className="rounded-2xl p-5 flex gap-3" style={card}>
              <p.icon className="w-6 h-6 flex-shrink-0 mt-0.5" style={{ color: '#F0562A' }} aria-hidden="true" />
              <div>
                <h3 className="text-white font-black mb-1">{p.t}</h3>
                <p className="text-white/70 text-sm leading-relaxed">{enrichi(p.x)}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
