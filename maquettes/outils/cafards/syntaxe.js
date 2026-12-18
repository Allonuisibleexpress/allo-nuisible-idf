// Contrôle de syntaxe TypeScript des fichiers lib/refonte-cafards-villes/*.ts (node maquettes/outils/cafards/syntaxe.js)
const ts = require('typescript'); const fs = require('fs'); const path = require('path')
const D = path.join(__dirname, '../../../lib/refonte-cafards-villes'); let n = 0
for (const f of fs.readdirSync(D).filter((x) => x.endsWith('.ts'))) {
  const src = fs.readFileSync(path.join(D, f), 'utf8')
  const r = ts.transpileModule(src, { reportDiagnostics: true, fileName: f })
  for (const d of r.diagnostics || []) { n++; const p = d.file ? d.file.getLineAndCharacterOfPosition(d.start) : { line: -1 }; console.log(f, 'ligne', p.line + 1, ts.flattenDiagnosticMessageText(d.messageText, ' ')) }
}
console.log(n ? n + ' erreur(s)' : 'syntaxe OK')
