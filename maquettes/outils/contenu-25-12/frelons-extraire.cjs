// Repère, dans lib/refonte-frelons.ts, les paragraphes identiques sur au moins 4 villes et prépare les lots de réécriture.
const ts = require('typescript'), fs = require('fs'), path = require('path')
const [, , sortie, nbLots = '5'] = process.argv
const F = 'lib/refonte-frelons.ts', s = fs.readFileSync(F, 'utf8')
const sf = ts.createSourceFile(F, s, 99, true), occ = []
const estTexte = (n) => ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)
const ville = (n) => { let v = null; for (let p = n; p; p = p.parent) if (ts.isPropertyAssignment(p) && ts.isObjectLiteralExpression(p.initializer) && /^[a-z0-9-]+$/.test(p.name.text || '')) v = p; return v }
const visite = (n) => { if (estTexte(n) && n.text.split(' ').length >= 14) { const v = ville(n); const nom = n.parent.name && n.parent.name.text; if (v && nom !== 'label') occ.push({ n, v, nom }) } ts.forEachChild(n, visite) }
visite(sf)
const c = {}; for (const o of occ) c[o.n.text] = (c[o.n.text] || 0) + 1
const V = {}
for (const o of occ) if (c[o.n.text] >= 4) (V[o.v.name.text] = V[o.v.name.text] || { noeud: o.v, l: [] }).l.push({ texte: o.n.text, cle: o.nom || 'paragraphe' })
const slugs = Object.keys(V).sort(); console.log(slugs.length, 'villes', slugs.reduce((a, k) => a + V[k].l.length, 0), 'passages')
const taille = Math.ceil(slugs.length / +nbLots)
for (let i = 0; i < +nbLots; i++) {
  const d = path.join(sortie, 'lot-' + (i + 1)); fs.mkdirSync(d, { recursive: true })
  for (const k of slugs.slice(i * taille, (i + 1) * taille)) {
    const page = []; const t = (n) => { if (estTexte(n)) { if (n.text.split(' ').length > 6 && c[n.text] === undefined || c[n.text] < 4) page.push(n.text) } ts.forEachChild(n, t) }; t(V[k].noeud)
    fs.writeFileSync(path.join(d, k + '.json'), JSON.stringify({ ville: k, a_reecrire: V[k].l, page_propre_a_la_ville: page }, null, 1))
  }
}
