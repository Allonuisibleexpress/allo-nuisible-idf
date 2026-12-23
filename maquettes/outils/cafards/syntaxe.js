// Contrôle de syntaxe TypeScript des fichiers lib/refonte-cafards-villes/*.ts et refonte-cafards-dep (node maquettes/outils/cafards/syntaxe.js)
const ts = require('typescript'); const fs = require('fs'); const path = require('path')
let n = 0
for (const D of ['villes', 'dep'].map((x) => path.join(__dirname, '../../../lib/refonte-cafards-' + x)))
for (const f of fs.readdirSync(D).filter((x) => x.endsWith('.ts'))) {
  const src = fs.readFileSync(path.join(D, f), 'utf8')
  const r = ts.transpileModule(src, { reportDiagnostics: true, fileName: f })
  for (const d of r.diagnostics || []) { n++; const p = d.file ? d.file.getLineAndCharacterOfPosition(d.start) : { line: -1 }; console.log(f, 'ligne', p.line + 1, ts.flattenDiagnosticMessageText(d.messageText, ' ')) }
}
console.log(n ? n + ' erreur(s)' : 'syntaxe OK')
