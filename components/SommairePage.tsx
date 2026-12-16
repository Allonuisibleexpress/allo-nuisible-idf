'use client'
// Sommaire « Dans cette page » (22/11/2026, refait le 16/12/2026 à la demande de l'utilisateur, qui trouvait les anciennes
// pastilles mal structurées et les libellés coupés : « Une ville entre Seine, cités », « Avant / après »…).
// Un seul composant pour tout le site (app/layout.tsx) : il lit les titres H2 de la page, leur donne une ancre et affiche
// un vrai sommaire numéroté, en deux colonnes, juste sous « En bref » (ou sous le haut de page).
// Libellés : thème reconnu (« Prix », « Le déroulement »…) sur les pages services, villes et départements ; titre complet
// sur les articles du blog ; sinon le titre lui-même, sans nom de ville ni code postal, jamais coupé au milieu d'une idée.
// Les listes de liens (villes, articles, guides) et les appels à l'action de fin de page ne figurent pas au sommaire.
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { usePathname } from 'next/navigation'

type Entree = { id: string; label: string }

const EXCLURE = /^en bref$|liens rapides|^nos services$|zones couvertes|demandez votre devis|on intervient dès|appelez-nous|dans votre secteur|nos articles|tous nos articles|aller plus loin|à lire aussi|nos guides|toutes nos villes|par ville|par département|villes les plus demandées|nos autres interventions|nos autres services|autres interventions|autour de saint-maurice|autour de chez vous|nos pages près|trouvez votre ville|tous nos arrondissements|les prix des autres nuisibles|dans (le|la|les|l’|l')\s?[A-ZÉ][^:]*: (toutes nos villes|[A-ZÉ])/i

const THEMES: [RegExp, string][] = [
  [/en vidéo|vidéos?\b/i, 'Notre intervention en vidéo'],
  [/devis gratuit|le prix avant/i, 'Devis gratuit'],
  [/l.essentiel|points clés|à retenir|en résumé/i, 'L’essentiel'],
  [/quel prix|^prix|combien coûte/i, 'Prix'],
  [/qui paie|qui fait quoi|qui doit agir|qui contacter|à qui revient/i, 'Qui paie, qui fait quoi'],
  [/vos questions|questions fréquentes|^questions|foire aux questions/i, 'Questions'],
  [/fait confiance|ce que disent nos clients|avis clients|ils en parlent/i, 'Avis clients'],
  [/nos chantiers|chantier/i, 'Nos chantiers'],
  [/garantie|de retour|reviennent/i, 'Notre garantie'],
  [/^urgence|en urgence|: urgence/i, 'Intervention en urgence'],
  [/signes/i, 'Les signes qui alertent'],
  [/reconna|identifier/i, 'Les reconnaître'],
  [/erreurs|faux pas/i, 'Les erreurs à éviter'],
  [/soi-même/i, 'Faire soi-même ou appeler un pro'],
  [/situations|cas que nous/i, 'Les situations que nous traitons'],
  [/en attendant|avant notre|préparer|préparation/i, 'Préparer l’intervention'],
  [/après (la|le|l’|l')/i, 'Après l’intervention'],
  [/prévenir|prévention|réflexes|éviter le retour|bons gestes/i, 'Prévenir le retour'],
  [/comment ça se passe|comment se passe|déroulement|déroulé|étape par étape|notre intervention|intervention contre/i, 'Le déroulement'],
  [/deux passages|2 passages/i, 'Pourquoi deux passages'],
  [/écologique|sans insecticide|sans aucun biocide|sans produit/i, 'Version sans biocide'],
  [/conséquences|si on attend/i, 'Si on attend'],
  [/ne pas confondre/i, 'Ne pas confondre'],
  [/raisons|nous distingue|pourquoi nous|pourquoi choisir|font appel à nous|nous appellent|nous choisissent|nous confient/i, 'Pourquoi nous choisir'],
  [/quel traitement|comment nous traitons|nos méthodes|notre traitement|traitement anti|une technique pour chaque|quel matériel/i, 'Nos méthodes de traitement'],
  [/œuf, larve|stades|cycle de vie/i, 'Œuf, larve, adulte'],
  [/quartier par quartier|où nous intervenons/i, 'Quartier par quartier'],
  [/calendrier|saison par saison/i, 'Saison par saison'],
  [/professionnels|bailleurs, syndics/i, 'Professionnels, bailleurs, syndics'],
  [/hôtel|location meublée|foyer/i, 'Hôtels, locations, foyers'],
  [/mairie/i, 'La mairie'],
]
// Sur le blog, les titres sont écrits pour être lus : on les garde tels quels, sauf ces deux blocs communs
const THEMES_BLOG = new Set(['Questions', 'Avis clients'])
const METIER = /punaise|\brats?\b|souris|cafard|blatte|fourmi|guêpe|frelon|chenille|pigeon|puce|acarien|anthrène|dératis|désinsect|traitement|société|entreprise|exterminateur|dératiseur|\bnids?\b|nuisible|urgence|prix/i
const QUESTION = /comment|pourquoi|quel|qui |où |combien|faut|est-ce|peut/i
const LIEU = /^(?!(?:Vos|Nos|Notre|Votre|Le|La|Les|Un|Une|Des|Ce|Cette)\b)[A-ZÉÈÊÎÔ][\wÀ-ÿ’'-]*(?:[\s-][A-ZÉÈÊÎÔ0-9][\wÀ-ÿ’'-]*)*$/
const PETITS = /^(de|du|des|d’|d'|à|au|aux|le|la|les|l’|l'|et|ou|en|pour|par|avec|sur|notre|nos|votre|vos|un|une|ce|ces|qui|que|dans|se|son|sa|ses|leur|leurs|contre)$/i

const sansCode = (t: string) => t.replace(/\s*\((?:\d{2}|\d{5})\)/g, '')
const sansLieu = (t: string) => sansCode(t)
  .replace(/\s+(?:à|au|aux|en)\s+(?!Allo\b)(?:Île-de-France|[A-ZÉÈÊÎÔ][\wÀ-ÿ’'-]*(?:[\s-](?:sur|sous|le|la|les|lès|de|du|des|en|l’|l'|d’|d')?[\s-]?[A-ZÉÈÊÎÔ0-9][\wÀ-ÿ’'-]*)*)/g, '')
  .replace(/\s+([,:?])/g, (_m, c: string) => (c === ',' ? ',' : ' ' + c))
  .replace(/,(?=\S)/g, ', ')
  .replace(/\s+/g, ' ')
  .trim()

// Appel à l'action de fin de page (« Cafards à Ivry-sur-Seine ? », « Un nid de guêpes chez vous ? ») : pas au sommaire
function estAppel(texte: string): boolean {
  if (!/\?$/.test(texte)) return false
  const c = sansLieu(texte)
  return c.split(/\s+/).length <= 7 && (METIER.test(c) || /^(des|un|une)\b/i.test(c)) && !QUESTION.test(c)
}

function libelle(texte: string, blog: boolean): string {
  let t = sansLieu(texte)
  // « Cergy : quel matériel… » : le nom de la ville en tête ne sert à rien dans le sommaire
  if (!blog) {
    const i = t.indexOf(':')
    if (i > 0 && LIEU.test(t.slice(0, i).trim()) && !METIER.test(t.slice(0, i))) t = t.slice(i + 1).trim()
    // « Créteil, ville de passages : métro… » : même chose quand la ville est suivie d'une virgule
    const v = t.indexOf(', ')
    if (v > 0 && LIEU.test(t.slice(0, v).trim()) && !METIER.test(t.slice(0, v)) && /^(ville|commune|cité|arrondissement|village|quartier|bourg)\b/i.test(t.slice(v + 2))) t = t.slice(v + 2).trim()
    t = t.charAt(0).toUpperCase() + t.slice(1)
  }
  for (const [re, l] of THEMES) if (re.test(t) && (!blog || THEMES_BLOG.has(l))) return l
  let x = t
  if (!blog && x.includes(':')) {
    const i = x.indexOf(':')
    const avant = x.slice(0, i).trim(), apres = x.slice(i + 1).trim()
    const na = avant.split(/\s+/).length, nb = apres.split(/\s+/).length
    if (METIER.test(avant) && nb >= 2 && na <= 9 && !(nb <= 3 && METIER.test(apres))) x = apres
    else if (nb <= 3 && METIER.test(apres)) x = avant
  }
  // Une question suivie d'une précision : on garde la question
  const q = x.indexOf('?')
  if (q > 0 && q < x.length - 1) x = x.slice(0, q + 1)
  if (x.length > 80) {
    let k = -1
    for (const sep of [' : ', ', ', ' et ', ' ou ']) { const i = x.lastIndexOf(sep, 80); if (i > 20) { k = i; break } }
    if (k > 0) x = x.slice(0, k)
    else { const m = x.slice(0, 80).split(' '); m.pop(); x = m.join(' ') }
    const mots = x.split(' ')
    while (mots.length > 2 && PETITS.test(mots[mots.length - 1])) mots.pop()
    x = mots.join(' ')
  }
  x = x.replace(/[.…\s:,]+$/, '')
  return x.charAt(0).toUpperCase() + x.slice(1)
}

const ancre = (t: string) =>
  t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60)

const VISIBLES = 12

export default function SommairePage() {
  const chemin = usePathname()
  const [cible, setCible] = useState<HTMLElement | null>(null)
  const [entrees, setEntrees] = useState<Entree[]>([])
  const [ouvert, setOuvert] = useState(false)
  const [blog, setBlog] = useState(false)

  useEffect(() => {
    const main = document.querySelector('main')
    if (!main) return
    const blog = /^\/blog\/[^/]+$/.test(chemin ?? '')
    const vus = new Set<string>()
    const ids = new Set<string>()
    const liste: Entree[] = []
    Array.from(main.querySelectorAll('h2')).forEach((h) => {
      if (h.closest('form, footer, [data-sans-sommaire], [data-sommaire]')) return
      const texte = (h.textContent ?? '').replace(/\s+/g, ' ').trim()
      if (!texte || EXCLURE.test(texte) || estAppel(texte)) return
      const label = h.dataset.sommaire || libelle(texte, blog) // libellé précis fourni par la page (data-sommaire), sinon calculé
      if (!label || vus.has(label)) return
      vus.add(label)
      if (!h.id) {
        let id = ancre(texte) || 'partie'
        let n = 2
        while (ids.has(id) || document.getElementById(id)) id = `${ancre(texte)}-${n++}`
        h.id = id
      }
      ids.add(h.id)
      h.style.scrollMarginTop = '130px'
      // Espace insécable devant « ? », « : », « ! » : la ponctuation ne part jamais seule à la ligne
      liste.push({ id: h.id, label: label.replace(/ ([?:!;])/g, '\u00a0$1') })
    })
    if (liste.length < 4) return
    // Emplacement : juste après la section « En bref », sinon après le haut de page
    const enBref = Array.from(main.querySelectorAll('h2, p')).find((e) => (e.textContent ?? '').trim() === 'En bref')
    const apres = (enBref?.closest('section') as HTMLElement | null) ?? (main.querySelector(':scope > section') as HTMLElement | null)
    if (!apres?.parentElement) return
    const conteneur = document.createElement('div')
    conteneur.setAttribute('data-sommaire', '')
    apres.parentElement.insertBefore(conteneur, apres.nextSibling)
    setEntrees(liste.slice(0, 30))
    setOuvert(false)
    setBlog(blog)
    setCible(conteneur)
    return () => { conteneur.remove(); setCible(null) }
  }, [chemin])

  if (!cible || !entrees.length) return null
  const affichees = ouvert ? entrees : entrees.slice(0, VISIBLES)
  const reste = entrees.length - VISIBLES
  return createPortal(
    <nav aria-labelledby="titre-sommaire" className="px-4 py-10" style={{ background: '#0b0b0b' }}>
      <div className="max-w-4xl mx-auto rounded-2xl p-6 md:p-8" style={{ background: '#121212', border: '1px solid rgba(255,255,255,0.10)' }}>
        <div className="text-center mb-6">
          <p className="text-xs font-black uppercase tracking-[.2em] mb-1" style={{ color: '#F0562A' }}>Sommaire</p>
          <h2 id="titre-sommaire" data-sans-sommaire className="text-xl md:text-2xl font-black text-white m-0">Dans cette page</h2>
        </div>
        {/* Colonnes CSS : lecture de haut en bas (01 à 06 à gauche, puis à droite). Le numéro est dessiné par CSS
            (attribut data-n) pour que le texte du lien, lu par Google, reste le titre seul. */}
        <ol id="liste-sommaire" className={`list-none m-0 p-0 text-left gap-x-10 ${affichees.length > 6 && !blog ? 'sm:columns-2' : ''} ${blog ? 'max-w-2xl mx-auto' : ''}`}>
          {affichees.map((e, i) => (
            <li key={e.id} className="break-inside-avoid border-b" style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
              <a href={`#${e.id}`} data-n={String(i + 1).padStart(2, '0')}
                className="group flex items-baseline gap-3 py-2.5 text-[15px] leading-snug text-white/90 hover:text-white before:content-[attr(data-n)] before:shrink-0 before:w-7 before:text-sm before:font-black before:tabular-nums before:text-[#F0562A]">
                <span className="font-semibold underline-offset-4 decoration-[#F0562A] group-hover:underline">{e.label}</span>
              </a>
            </li>
          ))}
        </ol>
        {reste > 0 && (
          <div className="text-center mt-5">
            <button type="button" onClick={() => setOuvert((o) => !o)} aria-expanded={ouvert} aria-controls="liste-sommaire"
              className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-bold text-white transition-colors hover:bg-white/10"
              style={{ border: '1px solid rgba(255,255,255,0.18)' }}>
              {ouvert ? 'Réduire le sommaire' : `Voir les ${reste} autres parties`}
            </button>
          </div>
        )}
      </div>
    </nav>,
    cible,
  )
}
