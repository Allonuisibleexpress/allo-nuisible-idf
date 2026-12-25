// Suite d'un article de blog existant (25/12/2026) : ajoutée à la fin de l'article, sans toucher au titre ni au début.
import type { Block } from '@/app/blog/articles'
export interface ComplementArticle { blocks: Block[]; faq: { q: string; a: string }[]; sources: { label: string; url: string }[] }
