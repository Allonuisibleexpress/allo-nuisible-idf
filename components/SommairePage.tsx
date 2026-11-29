'use client'
// Sommaire cliquable « Dans cette page » (22/11/2026, demande de l'utilisateur) : pastilles numérotées qui mènent
// directement à chaque partie de la page. Un seul composant pour tout le site (placé dans app/layout.tsx) :
// il lit les titres H2 de la page, leur donne une ancre, fabrique un libellé court et s'insère juste sous « En bref »
// (ou sous le haut de page). Les listes de liens (villes, articles, guides) et les appels à l'action sont ignorés.
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { usePathname } from 'next/navigation'

type Entree = { id: string; label: string }

// Titres à ne pas mettre dans le sommaire (listes de liens, formulaires, bas de page)
const IGNORER = /liens rapides|^nos services$|zones couvertes|demandez votre devis|on intervient dès|appelez-nous|^en bref$/i

// 29/11/2026 : pages ville punaises de lit refondues (/punaises-de-lit/<ville>) : sous-titres variés d'une ville à l'autre,
// règles appliquées en premier sur ces pages seulement, pour ne rien changer ailleurs.
const REGLES_PUN: [RegExp, string][] = [
  [/protocole en détail/i, 'Protocole'],
  [/ce que nous voyons à /i, 'Vie locale'],
  [/^(traitement (des )?)?punaises de lit (à|au|aux|dans) [^:]+: (l.essentiel|à retenir|en résumé|les points clés|en quelques lignes|ce qu.il faut (savoir|retenir)|à savoir|en bref|les réponses en bref)/i, 'L’essentiel'],
  [/^société de désinsectisation (à|au|aux) /i, 'Notre société'],
  [/au quotidien|en pratique :|ville de passages/i, 'Vie locale'],
  [/stades|de l.œuf|œuf, larve|reconnaissez-les à chaque|à chaque âge/i, 'Cycle de vie'],
  [/nos interventions,|nos interventions dans le village|quartier par quartier|où nous intervenons/i, 'Quartiers'],
  [/pourquoi nous|^pourquoi les|font confiance|nous appellent|nous choisissent|apprécient chez nous|confient|six raisons|six engagements|fait la différence|ce que vous apporte/i, 'Pourquoi nous'],
  [/en attendant|avant notre (venue|passage|arrivée|visite)|se préparer|quoi préparer|préparer la maison|que faire avant|avant le traitement|gestes qui aident/i, 'Préparation'],
  [/^urgence|: urgence|en urgence/i, 'Urgence'],
  [/éviter le retour|habitudes|réflexes|précautions|gestes pour|conseils|ne pas ramener|tenir les punaises/i, 'Prévention'],
  [/garantie|reviennent|revenues|de retour à|réapparition|réinfestation|reparaissent|réapparaissent|reprise d.infestation|retour des punaises/i, 'Garantie'],
  [/nos méthodes|nos techniques|techniques que nous|quelle méthode|bonne méthode|bonne technique|quelle technique|comment nous traitons les punaises|: comment nous traitons$|comparer les méthodes|le comparatif|comment choisir$|notre choix de méthode/i, 'Méthodes'],
  [/^exterminateur de punaises de lit/i, 'Cas fréquents'],
  [/^traitement des punaises de lit (à|au|aux) .*\(\d{5}\) :/i, 'Déroulement'],
]

// Libellés qui ne doivent apparaître qu'une fois même si la page a deux blocs de ce type
const UNIQUES = new Set(['Avis clients', 'Vidéos', 'Nos interventions en vidéo', 'Questions', 'Villes', 'Articles', 'Prix', 'Devis gratuit', 'Mairie', 'Autres services', 'Autour de chez vous', 'Guides'])

// Libellés courts, du plus précis au plus général (premier qui correspond)
const REGLES: [RegExp, string][] = [
  [/^l.essentiel/i, 'L’essentiel'],
  [/^nos guides/i, 'Guides'],
  [/vidéo/i, 'Vidéos'],
  [/dans votre secteur/i, 'Votre secteur'],
  [/professionnels/i, 'Professionnels'],
  [/comment nous éliminons|comment nous traitons/i, 'Traitement'],
  [/d.où viennent/i, 'Origine'],
  [/que mangent|ce qu.ils mangent/i, 'Alimentation'],
  [/où chercher/i, 'Où chercher'],
  [/chauffé|température/i, 'Chauffage'],
  [/prolifèrent/i, 'Prolifération'],
  [/empêcher|prévenir|prévention/i, 'Prévention'],
  [/mite ou|ou punaise de lit/i, 'Ne pas confondre'],
  [/articles|aller plus loin|à lire aussi/i, 'Articles'],
  [/nos guides|guides pour|guide sur/i, 'Guides'],
  [/toutes nos villes|par ville|villes les plus|trouvez votre ville|tous nos arrondissements/i, 'Villes'],
  [/par département/i, 'Départements'],
  [/autres interventions|nos autres/i, 'Autres services'],
  [/autour de/i, 'Autour de chez vous'],
  [/devis gratuit|le prix avant|devis sur mesure/i, 'Devis gratuit'],
  [/prix|tarif|dès \d/i, 'Prix'],
  [/qui doit agir|qui paie|qui contacter/i, 'Qui paie ?'],
  [/mairie/i, 'Mairie'],
  [/question/i, 'Questions'],
  [/confiance|nos clients|ils en parlent|avis/i, 'Avis clients'],
  [/sans insecticide|écologique|sans produit|sans aucun biocide/i, 'Sans produit chimique'],
  [/deux passages|2 passages/i, '2 passages'],
  [/préparer/i, 'Préparation'],
  [/erreurs/i, 'Erreurs à éviter'],
  [/piqûre/i, 'Piqûres'],
  [/signes/i, 'Signes'],
  [/conséquences|danger/i, 'Risques'],
  [/ne pas confondre|ou frelon|asiatique ou|reconna|identifier|chaque âge|chaque stade/i, 'Reconnaître'],
  [/saison/i, 'Saison'],
  [/hôtel|location|foyer/i, 'Hôtels, locations'],
  [/protocole|étape par étape|comment ça se passe|comment nous intervenons|notre intervention|pourquoi dératiser avant/i, 'Déroulement'],
  [/vapeur|cryogénie|comment nous traitons|traitement/i, 'Traitement'],
  [/situations|cas que nous|là où nous|les cas/i, 'Cas fréquents'],
  [/constatons|voyons|terrain|enquête|retour sur le chantier/i, 'Sur le terrain'],
  [/c'est quoi|c’est quoi|pourquoi les rats|ce qu.il faut savoir|ce que nous savons|guide complet/i, 'Comprendre'],
  [/photos|images/i, 'Photos'],
  [/chantier|avant \/ après/i, 'Nos interventions en vidéo'],
  [/à la traque/i, 'Nos services'],
  [/dans votre ville/i, 'Votre ville'],
  [/qui sommes-nous/i, 'Qui sommes-nous'],
  [/différence/i, 'Avant / après'],
  [/rendez-vous/i, 'Rendez-vous'],
  [/distingue|pourquoi choisir|pourquoi faire appel|une entreprise locale/i, 'Pourquoi nous'],
  [/nuisibles que nous traitons/i, 'Nuisibles traités'],
]

function libelle(texte: string, villePunaises = false): string {
  // Partie consacrée à la ville (« ce que nous voyons à Maisons-Alfort ») : « Pourquoi Maisons-Alfort »
  if (villePunaises) for (const [re, l] of REGLES_PUN) if (re.test(texte)) return l
  if (/(?:voyons à|savons de|savoir sur|ce qui est propre à) [A-ZÉÈÎ][^:,?]+$/.test(texte)) return 'Sur place'
  for (const [re, l] of REGLES) if (re.test(texte)) return l
  return court(texte)
}

// Libellé de secours (29/11/2026, refait : l'ancien coupait à 3 mots, « Ce qu’il faut », « Votre exterminateur certifié, ») :
// partie après « : », sans le nom de ville ni le code postal, entière si elle est courte, sinon coupée à une virgule ou à
// « et / ou / pour / avec », jamais terminée par un petit mot (de, à, notre…).
const PETITS = /^(de|du|des|d’|d'|à|au|aux|le|la|les|l’|l'|et|ou|en|pour|par|avec|sur|notre|nos|votre|vos|un|une|ce|ces|qui|que|dans|se|son|sa|ses|leur|leurs|plus|contre|près|d’un|d'un|d’une|d'une)$/i
export function court(texte: string): string {
  const net = (x: string) => x
    .replace(/\s*\((?:\d{2}|\d{5})\)/g, '')
    .replace(/[?!.…\s]+$/, '')
    .replace(/\s+(?:à|au|aux|en|dans l[ea]s?|dans l’|près d[e’']|autour d[e’'])\s*[A-ZÉÈÊÎÔÂÛ0-9][^:?!]*$/, '')
    .replace(/[?!.…\s]+$/, '').trim()
  let t = net(texte.includes(':') ? texte.split(':').slice(1).join(':') : texte)
  if (!t) t = net(texte.replace(/[:?!]+/g, ' '))
  if (t.split(/\s+/).length > 6) {
    for (const sep of [/[?!;]| – | - /, / et | ou | car | dont | pour | avec | de notre | de nos /, /,/]) {
      const k = t.search(sep)
      if (k > 0) { const c = t.slice(0, k).trim(); const n = c.split(/\s+/).length; if (n >= 2 && n <= 9) { t = c; break } }
    }
  }
  let mots = t.split(/\s+/)
  if (mots.length > 9) mots = mots.slice(0, 8)
  while (mots.length > 2 && PETITS.test(mots[mots.length - 1].replace(/[,;:]+$/, ''))) mots.pop()
  t = mots.join(' ').replace(/[,;:\s]+$/, '')
  return t.charAt(0).toUpperCase() + t.slice(1)
}

const ancre = (t: string) =>
  t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60)

export default function SommairePage() {
  const chemin = usePathname()
  const [cible, setCible] = useState<HTMLElement | null>(null)
  const [entrees, setEntrees] = useState<Entree[]>([])

  useEffect(() => {
    const main = document.querySelector('main')
    if (!main) return
    const vus = new Set<string>()
    const liste: Entree[] = []
    Array.from(main.querySelectorAll('h2')).forEach((h) => {
      if (h.closest('form, footer, [data-sans-sommaire]')) return
      const texte = (h.textContent ?? '').replace(/\s+/g, ' ').trim()
      if (!texte || IGNORER.test(texte)) return
      // Appel à l'action en fin de page (« Des rats à Maisons-Alfort ? ») : ignoré
      if (/\?$/.test(texte) && /^(des|un|une|nid de)\b/i.test(texte) && texte.split(' ').length < 9) return
      const label = h.dataset.sommaire || libelle(texte, /^\/punaises-de-lit\/(?!(paris|val-de-marne|hauts-de-seine|seine-saint-denis|essonne|yvelines|seine-et-marne|val-d-oise)$)[^/]+$/.test(chemin ?? '')) // libellé précis fourni par la page (data-sommaire), sinon calculé
      let label2 = label
      // Deux sous-titres, même règle : le second garde un libellé à lui, sauf pour les blocs qui se répètent naturellement
      if (vus.has(label2)) {
        if (UNIQUES.has(label2)) return
        const avant = texte.includes(':') ? texte.split(':')[0].trim() : ''
        label2 = [court(texte), avant, texte.replace(/[?!.]+$/, '').split(/\s+/).slice(0, 9).join(' ')].find((x) => x && !vus.has(x)) ?? ''
      }
      if (!label2 || vus.has(label2)) return
      // Appel à l'action final (« Souris à Vincennes ? ») réduit à un seul mot : ignoré
      if (/\?$/.test(texte) && !/\s/.test(label2)) return
      vus.add(label2)
      if (!h.id) h.id = ancre(texte)
      h.style.scrollMarginTop = '130px'
      liste.push({ id: h.id, label: label2 })
    })
    if (liste.length < 4) return
    // Emplacement : juste après la section « En bref », sinon après le haut de page
    const enBref = Array.from(main.querySelectorAll('h2, p')).find((e) => (e.textContent ?? '').trim() === 'En bref')
    const apres = (enBref?.closest('section') as HTMLElement | null) ?? (main.querySelector(':scope > section') as HTMLElement | null)
    if (!apres?.parentElement) return
    const conteneur = document.createElement('div')
    conteneur.setAttribute('data-sommaire', '')
    apres.parentElement.insertBefore(conteneur, apres.nextSibling)
    setEntrees(liste.slice(0, 24))
    setCible(conteneur)
    return () => { conteneur.remove(); setCible(null) }
  }, [chemin])

  if (!cible || !entrees.length) return null
  return createPortal(
    <nav aria-label="Dans cette page" className="px-4 py-8" style={{ background: '#0b0b0b' }}>
      <div className="max-w-5xl mx-auto text-center">
        <p className="text-xs font-black uppercase tracking-[.18em] mb-4" style={{ color: '#F0562A' }}>Dans cette page : cliquez pour y aller</p>
        <ol className="flex flex-wrap justify-center gap-2.5 list-none p-0 m-0">
          {entrees.map((e, i) => (
            <li key={e.id}>
              <a href={`#${e.id}`}
                className="group inline-flex items-center gap-2 rounded-full pl-1.5 pr-4 py-1.5 text-sm font-bold text-white transition-colors hover:bg-white/10"
                style={{ border: '1px solid rgba(255,255,255,0.14)', background: 'rgba(255,255,255,0.03)' }}>
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full text-[11px] font-black text-white" style={{ background: '#B8330D' }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                {e.label}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </nav>,
    cible,
  )
}
