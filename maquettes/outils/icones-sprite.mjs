// Fabrique public/icones.svg et components/icones.tsx (24/12/2026) : une seule feuille d'icônes, mise en cache par le navigateur,
// au lieu de réécrire chaque dessin dans chaque page. Lancer depuis la racine : node maquettes/outils/icones-sprite.mjs
// Une icône nouvelle importée depuis '@/components/icones' : l'ajouter à EN_PLUS, relancer, puis augmenter VERSION.
import fs from 'node:fs'
import path from 'node:path'
const VERSION = 1
const EN_PLUS = []
const L = 'node_modules/lucide-react/dist/esm/'
const noms = new Set(EN_PLUS)
const parcours = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => {
  const p = path.join(d, e.name)
  if (e.isDirectory()) return parcours(p)
  if (!p.endsWith('.tsx') || p === 'components/icones.tsx') return
  for (const m of fs.readFileSync(p, 'utf8').matchAll(/import \{([^}]*)\} from ['"](?:lucide-react|@\/components\/icones)['"]/g))
    m[1].split(',').map((x) => x.trim().split(' as ')[0]).filter((x) => x && !x.startsWith('type ')).forEach((x) => noms.add(x))
})
parcours('components'); parcours('app')
const index = fs.readFileSync(L + 'lucide-react.js', 'utf8')
const liste = [...noms].sort()
const sym = liste.map((n) => {
  const m = index.match(new RegExp(`export \\{[^}]*default as ${n}[,\\s][^}]*\\} from '\\./icons/([^']+)'`))
  if (!m) throw new Error('icône inconnue : ' + n)
  const src = fs.readFileSync(L + 'icons/' + m[1], 'utf8')
  const noeuds = Function('return ' + src.match(/createLucideIcon\("[^"]+", (\[[\s\S]*\])\);/)[1])()
  return `<symbol id="${n}" viewBox="0 0 24 24">${noeuds.map(([t, { key, ...a }]) => `<${t} ${Object.entries(a).map(([k, v]) => `${k}="${v}"`).join(' ')}/>`).join('')}</symbol>`
})
fs.writeFileSync('public/icones.svg', `<svg xmlns="http://www.w3.org/2000/svg">${sym.join('')}</svg>\n`)
fs.writeFileSync('components/icones.tsx', `'use client'
// Fichier fabriqué par maquettes/outils/icones-sprite.mjs (24/12/2026) : ne pas modifier à la main.
// Les dessins (lucide, licence ISC) sont dans public/icones.svg, chargé une fois puis gardé en cache ; la page n'écrit plus
// qu'une courte référence par icône. Composants client : la charge RSC de Next.js ne contient pas le SVG.
import type { CSSProperties, SVGProps } from 'react'

type P = SVGProps<SVGSVGElement> & { size?: number }
const ic = (n: string) => function Icone({ size, className, style, ...p }: P) {
  const s: CSSProperties | undefined = size ? { width: size, height: size, ...style } : style
  return <svg className={className ? \`ic \${className}\` : 'ic'} style={s} aria-hidden="true" {...p}><use href={\`/icones.svg?v=${VERSION}#\${n}\`} /></svg>
}

export type LucideIcon = ReturnType<typeof ic>

${liste.map((n) => `export const ${n} = ic('${n}')`).join('\n')}
`)
console.log(liste.length, 'icônes,', fs.statSync('public/icones.svg').size, 'octets')
