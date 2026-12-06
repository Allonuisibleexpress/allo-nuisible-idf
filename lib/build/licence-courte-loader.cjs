// Remplace la bannière de licence de 5 lignes répétée dans chaque icône lucide-react
// par une mention d'une ligne (licence ISC conservée). Sinon les fichiers JS livrés
// gardent des dizaines de commentaires multilignes et sont signalés « non minimisés ».
module.exports = function (source) {
  return source.replace(
    /\/\*\*\s*\n\s*\*\s*@license (lucide-react v[\d.]+) - ISC[\s\S]*?\*\//,
    '/*! $1 | ISC */'
  )
}
