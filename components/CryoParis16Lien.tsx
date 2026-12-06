// 04/12/2026 (demande de l'utilisateur) : chantier de Paris 16e, tout le logement traité par cryogénie, sans produits chimiques ni biocide.
// Lien texte vers le récit, sur la page punaises de Paris 16e, les pages Paris et les communes voisines.
import { ARTICLE_CRYO_TETE_DE_LIT, ARTICLE_VAPEUR_PARIS_16 } from '@/lib/photos-chantiers'

export const VOISINES_PARIS_16 = ['boulogne-billancourt', 'neuilly-sur-seine', 'issy-les-moulineaux', 'levallois-perret', 'saint-cloud', 'suresnes', 'puteaux', 'sevres', 'courbevoie']

export default function CryoParis16Lien({ a, ici = false }: { a: string; ici?: boolean }) {
  return (
    <section className="px-4 py-10" style={{ background: '#0b0b0b' }}>
      <div className="max-w-3xl mx-auto text-center rounded-2xl p-6" style={{ background: 'rgba(232,68,26,0.06)', border: '1px solid rgba(232,68,26,0.25)' }}>
        <h2 className="text-xl md:text-2xl font-black text-white mb-3">
          {ici ? 'Punaises de lit à Paris 16e : tout un logement traité par cryogénie, sans produits chimiques' : `Traitement des punaises de lit sans produits chimiques ni biocide ${a} : notre chantier de Paris 16e`}
        </h2>
        <p className="text-white/70 leading-relaxed">
          Chez une cliente du 16e arrondissement, notre exterminateur a traité <strong className="text-white">tout le logement par cryogénie</strong> : lit, tête de lit en bois, sommier, meubles, plinthes et fentes, avec de la <strong className="text-white">neige carbonique à −78 °C</strong>. <strong className="text-white">Aucun produit chimique, aucun insecticide, aucun biocide</strong> : un traitement écologique des punaises de lit, 2 passages inclus, dès 290 € TTC, garantie 1 an.{ici ? '' : ` La même méthode est proposée ${a}.`}
        </p>
        <a href={ARTICLE_CRYO_TETE_DE_LIT} className="inline-block mt-4 font-bold underline underline-offset-2" style={{ color: '#F0562A' }}>
          Cryogénie à Paris 16e : le récit et la vidéo du traitement sans produit chimique
        </a>
        <p className="text-white/70 leading-relaxed mt-4">
          Toujours dans le 16e, une tête de lit en bois et un sommier à lattes traités à la <strong className="text-white">vapeur sèche</strong>, lame par lame : là encore, <strong className="text-white">zéro produit chimique, zéro biocide</strong>.
        </p>
        <a href={ARTICLE_VAPEUR_PARIS_16} className="inline-block mt-2 font-bold underline underline-offset-2" style={{ color: '#F0562A' }}>
          Vapeur sèche à Paris 16e : la vidéo du traitement sans produit chimique
        </a>
      </div>
    </section>
  )
}
