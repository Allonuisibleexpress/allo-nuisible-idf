// Liens courts vers les 14 pages par secteur professionnel (maillage, 25/12/2026). Liste légère : le texte des fiches n'est pas chargé.
const SECTEURS: [string, string][] = [
  ['restaurants', 'Restaurants'], ['hotels', 'Hôtels'], ['commerces-alimentaires', 'Commerces alimentaires'], ['coproprietes', 'Copropriétés et syndics'], ['ehpad', 'Ehpad et résidences seniors'],
  ['ecoles', 'Écoles, collèges et lycées'], ['creches', 'Crèches'], ['bureaux', 'Bureaux'], ['entrepots', 'Entrepôts'], ['pharmacies', 'Pharmacies'], ['musees', 'Musées et archives'],
  ['universites', 'Universités et résidences étudiantes'], ['piscines', 'Piscines et salles de sport'], ['banques', 'Banques et agences'],
]
export default function LiensSecteursPro({ sauf, titre = 'Vous êtes un professionnel ? Votre secteur, vos obligations' }: { sauf?: string; titre?: string }) {
  return (
    <section className="py-12 px-4" style={{ background: '#111' }}>
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-xl md:text-2xl font-black text-white mb-5">{titre}</h2>
        <ul className="flex flex-wrap justify-center gap-2.5">
          {SECTEURS.filter(([s]) => s !== sauf).map(([s, nom]) => <li key={s}><a href={`/professionnels/${s}`} className="inline-block px-4 py-2 rounded-full text-sm font-semibold text-white/85 border border-white/15 hover:border-[#F0562A]">{nom}</a></li>)}
          <li><a href="/mairies-collectivites" className="inline-block px-4 py-2 rounded-full text-sm font-semibold text-white/85 border border-white/15 hover:border-[#F0562A]">Mairies et collectivités</a></li>
        </ul>
      </div>
    </section>
  )
}
