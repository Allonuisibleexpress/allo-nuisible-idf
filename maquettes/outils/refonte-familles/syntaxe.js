// Contrôle de syntaxe des fichiers refondus d'une famille : node syntaxe.js <dossier relatif à la racine, ex. lib/refonte-souris-villes>
const ts = require('typescript'); const fs = require('fs'); const path = require('path')
const R = path.join(__dirname, '../../..'); const D = path.join(R, process.argv[2]); let n = 0
const fichiers = fs.readdirSync(D).filter((x) => x.endsWith('.ts')).map((f) => path.join(D, f))
if (process.argv[3]) fichiers.push(path.join(R, process.argv[3]))
for (const f of fichiers) {
  const r = ts.transpileModule(fs.readFileSync(f, 'utf8'), { reportDiagnostics: true, fileName: path.basename(f) })
  for (const d of r.diagnostics || []) { n++; const p = d.file ? d.file.getLineAndCharacterOfPosition(d.start) : { line: -1 }; console.log(path.basename(f), 'ligne', p.line + 1, ts.flattenDiagnosticMessageText(d.messageText, ' ')) }
}
console.log(n ? n + ' erreur(s)' : 'syntaxe OK')
