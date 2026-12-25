// Lit plusieurs fichiers de contenu en une fois : { fichier: contenu | { __erreur } }
const ts = require('typescript'), fs = require('fs'), out = {}
for (const f of fs.readFileSync(0, 'utf8').split('\n').filter(Boolean)) {
  try {
    const src = fs.readFileSync(f, 'utf8')
    const r = ts.transpileModule(src, { reportDiagnostics: true, compilerOptions: { module: 'commonjs', target: 'es2020' } })
    if (r.diagnostics.length) throw new Error(r.diagnostics.map((d) => 'ligne ' + src.slice(0, d.start).split('\n').length + ' : ' + ts.flattenDiagnosticMessageText(d.messageText, ' ')).join('\n'))
    const m = { exports: {} }
    new Function('module', 'exports', 'require', r.outputText)(m, m.exports, (n) => { throw new Error('import interdit : ' + n) })
    out[f] = m.exports.default
  } catch (e) { out[f] = { __erreur: e.message } }
}
process.stdout.write(JSON.stringify(out))
