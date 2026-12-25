// Allègement des pages après la construction (25/12/2026).
// Next.js écrit le contenu de chaque page deux fois : une fois en HTML, une fois en données (« self.__next_f ») pour que
// React reprenne la page dans le navigateur. Pour tout ce qui n'est pas interactif (textes, tableaux, photos, icônes),
// cette seconde copie ne sert à rien : on la remplace par un élément vide marqué « contenu déjà en place »
// (dangerouslySetInnerHTML), que React laisse tel quel. Les parties interactives (menu, vidéos, formulaires, avis) restent
// entières. Les fichiers .rsc (navigation interne) ne sont pas touchés. En cas de doute sur une page, elle est laissée telle quelle.
// Lancé automatiquement par « npm run build ».
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'

const RACINE = join(process.cwd(), '.next/server/app')
// Composants client dont l'affichage ne change jamais : ils comptent comme du contenu fixe
const FIXES = [/components\/icones\.tsx$/, /components\/PestIcons\.tsx$/, /client\/image-component\.js$/]
// Éléments toujours laissés à React
const GARDES = new Set(['html', 'head', 'body', 'link', 'meta', 'title', 'script', 'style', 'input', 'textarea', 'select', 'option', 'form', 'video', 'audio', 'iframe', 'base', 'template', 'noscript'])
const VIDES = new Set(['img', 'br', 'hr', 'source', 'track', 'wbr', 'col', 'area', 'embed', 'param'])

function fichiers(d, ext, out = []) {
  for (const e of readdirSync(d, { withFileTypes: true })) {
    const p = join(d, e.name)
    if (e.isDirectory()) fichiers(p, ext, out)
    else if (e.name.endsWith(ext)) out.push(p)
  }
  return out
}

// Numéros des modules « fixes », lus dans les manifestes de la construction
const idsFixes = new Set()
for (const f of fichiers(RACINE, '_client-reference-manifest.js')) {
  const t = readFileSync(f, 'utf8')
  const j = JSON.parse(t.slice(t.indexOf(']=') + 2).replace(/;\s*$/, ''))
  for (const [chemin, m] of Object.entries(j.clientModules)) if (FIXES.some((r) => r.test(chemin.split('?')[0]))) idsFixes.add(String(m.id))
}
if (!idsFixes.size) throw new Error('alleger-pages : modules fixes introuvables')

const RE = /<script>self\.__next_f\.push\(\[1,("(?:[^"\\]|\\.)*")\]\)<\/script>/g

function lireLignes(texte) {
  const b = Buffer.from(texte, 'utf8')
  const lignes = []
  let i = 0
  while (i < b.length) {
    const d = b.indexOf(58, i) // « : »
    if (d < 0) break
    const id = b.toString('utf8', i, d)
    if (!/^[0-9a-f]*$/.test(id)) throw new Error('ligne inconnue')
    if (b[d + 1] === 84) { // T<longueur hexadécimale>,texte
      const v = b.indexOf(44, d)
      const n = parseInt(b.toString('utf8', d + 2, v), 16)
      lignes.push({ id, type: 'T', brut: b.toString('utf8', i, v + 1 + n) })
      i = v + 1 + n
      if (b[i] === 10) throw new Error('texte inattendu')
    } else {
      let f = b.indexOf(10, d)
      if (f < 0) f = b.length
      const brut = b.toString('utf8', i, f) + '\n'
      const c = brut.slice(id.length + 1)
      lignes.push({ id, type: /^[A-Z]/.test(c) ? c[0] : 'J', brut, contenu: c.trimEnd() })
      i = f + 1
    }
  }
  return lignes
}

function alleger(html) {
  const morceaux = [...html.matchAll(RE)]
  if (!morceaux.length) return null
  const flux = morceaux.map((m) => JSON.parse(m[1])).join('')
  const lignes = lireLignes(flux)
  const par = new Map(lignes.map((l) => [l.id, l]))
  const fixe = new Set()
  for (const l of lignes) if (l.type === 'I') { const j = JSON.parse(l.contenu.slice(1)); if (idsFixes.has(String(j[0]))) fixe.add(l.id) }
  const vus = new Map()

  const reference = (s) => /^\$L?([0-9a-f]+)$/.exec(s)?.[1]
  const estElement = (n) => Array.isArray(n) && n[0] === '$' && n.length >= 4
  function ligneFixe(id) {
    if (vus.has(id)) return vus.get(id)
    vus.set(id, false)
    const l = par.get(id)
    const r = !l ? false : l.type === 'T' ? true : l.type === 'J' ? estFixe(JSON.parse(l.contenu)) : false
    vus.set(id, r)
    return r
  }
  // Vrai si rien d'interactif ne se trouve dans ce morceau de page
  function estFixe(n) {
    if (typeof n === 'string') {
      if (n[0] !== '$' || n[1] === '$' || n === '$undefined') return true
      const id = reference(n)
      return id ? ligneFixe(id) : false
    }
    if (n === null || typeof n !== 'object') return true
    if (estElement(n)) {
      const t = n[1]
      if (typeof t !== 'string') return false
      if (t === '$1' || t[0] !== '$') { if (GARDES.has(t)) return false }
      else { const id = reference(t); if (!id || !fixe.has(id)) return false }
      return estFixe(n[3])
    }
    if (Array.isArray(n)) return n.every(estFixe)
    return Object.values(n).every(estFixe)
  }
  const contenuHtml = (e) => e[3].dangerouslySetInnerHTML !== undefined
  function reduire(n) {
    if (estElement(n)) {
      const [d, t, k, p] = n
      if (typeof t === 'string' && t[0] !== '$') {
        // Données pour Google (JSON-LD) et styles en ligne : le texte est déjà dans le HTML
        if ((t === 'script' && p.type === 'application/ld+json' && contenuHtml(n)) || (t === 'style' && contenuHtml(n) && !p.href)) return [d, t, k, { ...p, dangerouslySetInnerHTML: { __html: '' } }]
        if (!GARDES.has(t) && estFixe(n)) return VIDES.has(t) ? [d, t, k, {}] : [d, t, k, { dangerouslySetInnerHTML: { __html: '' } }]
      }
      return [d, t, k, reduire(p)]
    }
    if (Array.isArray(n)) return n.map(reduire)
    if (n && typeof n === 'object') return Object.fromEntries(Object.entries(n).map(([a, b]) => [a, reduire(b)]))
    return n
  }

  for (const l of lignes) if (l.type === 'J') l.neuf = JSON.stringify(reduire(JSON.parse(l.contenu)))
  // On ne garde que les lignes encore utilisées depuis la racine
  const garder = new Set()
  const pile = ['0']
  while (pile.length) {
    const id = pile.pop()
    if (garder.has(id)) continue
    garder.add(id)
    const l = par.get(id)
    if (l?.neuf) for (const m of l.neuf.matchAll(/"\$[A-Z]?([0-9a-f]+)"/g)) if (par.has(m[1])) pile.push(m[1])
  }
  const sortie = lignes.filter((l) => l.type === 'H' || garder.has(l.id)).map((l) => (l.neuf ? `${l.id}:${l.neuf}\n` : l.brut)).join('')
  const js = JSON.stringify(sortie).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029')

  let i = 0
  let out = ''
  for (const m of morceaux) {
    out += html.slice(i, m.index)
    if (!i) out += FILET + `<script>self.__next_f.push([1,${js}])</script>`
    i = m.index + m[0].length
  }
  return out + html.slice(i)
}

// Filet de sécurité : si React devait redessiner toute la page (extension du navigateur, traduction automatique), les
// éléments allégés reviendraient vides. Ce petit script le détecte et remet le contenu d'origine, élément par élément.
const FILET = `<script>(function(){var m=document.querySelector('main');if(!m)return;var h=document.body.innerHTML,o=new MutationObserver(function(){var n=document.querySelector('main');if(!n||n===m)return;o.disconnect();var v=new DOMParser().parseFromString('<body>'+h,'text/html').body;(function r(a,b){for(var i=0;i<b.children.length;i++){var x=a.children[i],y=b.children[i];if(!x||x.tagName!==y.tagName||x.tagName==='SCRIPT')continue;if(!y.firstChild&&!y.attributes.length){for(var k=0;k<x.attributes.length;k++)y.setAttribute(x.attributes[k].name,x.attributes[k].value);y.innerHTML=x.innerHTML}else r(x,y)}})(v,document.body)});o.observe(document,{childList:true,subtree:true})})()</script>`

let avant = 0, apres = 0, faits = 0
const ignores = []
for (const f of fichiers(RACINE, '.html')) {
  const html = readFileSync(f, 'utf8')
  avant += html.length
  let neuf = null
  try { neuf = alleger(html) } catch (e) { ignores.push(`${relative(RACINE, f)} (${e.message})`) }
  if (neuf && neuf.length < html.length) { writeFileSync(f, neuf); faits++; apres += neuf.length } else apres += html.length
}
console.log(`Allègement : ${faits} pages, ${(avant / faits / 1024).toFixed(0)} -> ${(apres / faits / 1024).toFixed(0)} Ko en moyenne`)
if (ignores.length) console.log(`Pages laissées telles quelles : ${ignores.length}\n${ignores.slice(0, 5).join('\n')}`)
