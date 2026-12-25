// Fabrique les index des contenus écrits un fichier par page. Usage : node maquettes/outils/contenu-25-12/index.mjs
import { readdirSync, writeFileSync } from 'node:fs'
const l = (d) => readdirSync(d).filter((f) => f.endsWith('.ts') && !['index.ts', 'types.ts'].includes(f)).map((f) => f.slice(0, -3)).sort()
const imp = (s, i, pre) => `import ${pre}${i} from './${s}'`
const T = '// Fichier fabriqué par maquettes/outils/contenu-25-12/index.mjs : ne pas modifier à la main.\n'
const ORDRE = ['restaurants', 'hotels', 'commerces-alimentaires', 'coproprietes', 'ehpad', 'ecoles', 'creches', 'bureaux', 'entrepots', 'pharmacies', 'musees', 'universites', 'piscines', 'banques']
let s = l('lib/pros').sort((a, b) => (ORDRE.indexOf(a) + 1 || 99) - (ORDRE.indexOf(b) + 1 || 99))
writeFileSync('lib/pros/index.ts', `${T}import type { FichePro } from './types'\n${s.map((x, i) => imp(x, i, 'p')).join('\n')}\n\nexport const SECTEURS_PRO: FichePro[] = [${s.map((_, i) => 'p' + i).join(', ')}]\nexport const secteurPro = (slug: string) => SECTEURS_PRO.find((s) => s.slug === slug)\n`)
s = l('lib/service-complement')
writeFileSync('lib/service-complement/index.ts', `${T}import type { ComplementService } from './types'\n${s.map((x, i) => imp(x, i, 'c')).join('\n')}\n\nexport const COMPLEMENTS_SERVICE: Record<string, ComplementService | undefined> = {${s.map((x, i) => ` '${x}': c${i}`).join(',')} }\n`)
s = l('app/blog/nouveaux')
writeFileSync('app/blog/nouveaux/index.ts', `${T}import type { Article } from '../articles'\n${s.map((x, i) => imp(x, i, 'a')).join('\n')}\n\nexport const ARTICLES_NOUVEAUX: Article[] = [${s.map((_, i) => 'a' + i).join(', ')}]\n`)
s = l('lib/blog-complements')
writeFileSync('lib/blog-complements/index.ts', `${T}import type { ComplementArticle } from './types'\n${s.map((x, i) => imp(x, i, 'b')).join('\n')}\n\nexport const COMPLEMENTS_BLOG: Record<string, ComplementArticle | undefined> = {${s.map((x, i) => ` '${x}': b${i}`).join(',')} }\n`)
const v = ['acariens', 'anthrenes'].flatMap((f) => l('lib/villes-textile/' + f).map((x) => `${f}/${x}`))
writeFileSync('lib/villes-textile/index.ts', `${T}import type { FicheTextile } from './types'\n${v.map((x, i) => imp(x, i, 'v')).join('\n')}\n\nconst FICHES: Record<string, FicheTextile | undefined> = {\n${v.map((x, i) => `  '/${x}': v${i},\n`).join('')}}\nexport const ficheTextile = (chemin: string) => FICHES[chemin]\n`)
