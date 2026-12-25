// Remet les textes réécrits dans lib/refonte-frelons.ts. Même repérage que frelons-extraire.cjs (texte commun à au moins 4 villes).
const ts = require('typescript'), fs = require('fs'), path = require('path')
const [, , D] = process.argv, F = 'lib/refonte-frelons.ts', s = fs.readFileSync(F, 'utf8'), sf = ts.createSourceFile(F, s, 99, true)
const R = {}
for (const l of fs.readdirSync(D).filter((x) => x.startsWith('lot-'))) for (const f of fs.readdirSync(path.join(D, l))) if (f.endsWith('.json') && !f.endsWith('.out.json')) {
  const o = path.join(D, l, f.replace('.json', '.out.json')); if (!fs.existsSync(o)) continue
  R[f.slice(0, -5)] = { a: JSON.parse(fs.readFileSync(path.join(D, l, f))).a_reecrire, b: JSON.parse(fs.readFileSync(o)), i: 0 }
}
const estTexte = (n) => ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)
const ville = (n) => { let v = null; for (let p = n; p; p = p.parent) if (ts.isPropertyAssignment(p) && ts.isObjectLiteralExpression(p.initializer) && /^[a-z0-9-]+$/.test(p.name.text || '')) v = p; return v }
const occ = []; const visite = (n) => { if (estTexte(n)) { const v = ville(n), r = v && R[v.name.text]; if (r && r.i < r.a.length && r.a[r.i].texte === n.text && (n.parent.name && n.parent.name.text) !== 'label') { occ.push([n.getStart(), n.end, r.b[r.i]]); r.i++ } } ts.forEachChild(n, visite) }
visite(sf)
for (const [k, r] of Object.entries(R)) if (r.i !== r.a.length) throw new Error(k + ' : ' + r.i + '/' + r.a.length)
let t = s; for (const [a, b, x] of occ.sort((x, y) => y[0] - x[0])) t = t.slice(0, a) + JSON.stringify(x) + t.slice(b)
fs.writeFileSync(F, t); console.log(occ.length, 'passages remplacés dans', Object.keys(R).length, 'villes')
