// Lit un fichier TypeScript de contenu (export default) et l'affiche en JSON.
const ts = require('typescript'), fs = require('fs')
const src = fs.readFileSync(process.argv[2], 'utf8')
const r = ts.transpileModule(src, { reportDiagnostics: true, compilerOptions: { module: 'commonjs', target: 'es2020' } })
if (r.diagnostics.length) { console.error(r.diagnostics.map((d) => 'ligne ' + (src.slice(0, d.start).split('\n').length) + ' : ' + ts.flattenDiagnosticMessageText(d.messageText, ' ')).join('\n')); process.exit(2) }
const m = { exports: {} }
new Function('module', 'exports', 'require', r.outputText)(m, m.exports, (n) => { throw new Error('import interdit : ' + n) })
process.stdout.write(JSON.stringify(m.exports.default))
