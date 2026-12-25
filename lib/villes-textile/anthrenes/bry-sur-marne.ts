import type { FicheTextile } from '../types'

const fiche: FicheTextile = {
  maj: "2026-12-25",
  enBref: [
    "Pour se débarrasser des anthrènes à Bry-sur-Marne, le tri compte autant que le traitement : quatre tas suffisent (garder, laver, traiter, jeter).",
    "Les larves rongent les fibres animales au fond des meubles ; nous les éliminons par aspiration, chaleur ou froid, avec un appoint d’insecticide si le foyer est étendu.",
    "Le premier niveau de prix est de 120 € TTC (dès 120 €), devis gratuit, 1 an de garantie.",
    "Aucune piqûre à craindre, mais un risque d’irritation au contact des peaux laissées par les larves.",
    "Ce qui marque la ville : des maisons de famille à vider ou à rénover, et des professionnels de l’image qui conservent décors, costumes et collections.",
  ],
  blocs: [
    { t: "h2", x: "Un week-end pour trier : la méthode des quatre tas contre les anthrènes" },
    { t: "p", x: "Une succession, une vente, une chambre à refaire : à Bry, beaucoup d’infestations se révèlent au moment où l’on ouvre ce que l’on n’ouvrait plus. Ne traitez pas tout, ne jetez pas tout. Installez quatre zones dans une pièce **au sol dur et bien éclairée**, puis faites passer chaque textile par la même table d’examen. Deux jours suffisent pour une chambre et son placard ; une maison entière demande plusieurs séances." },
    { t: "table", head: ["Tas", "Ce qui y va", "Suite à donner"], rows: [
      ["Garder", "Coton, lin, synthétique propres et sans mues", "Ranger dans une boîte fermée"],
      ["Laver", "Lainages lavables, couettes, plaids", "Eau chaude ou pressing, le jour même"],
      ["Traiter", "Tapis, fauteuils, fourrures, objets fragiles", "Sac fermé, étiquette, attendre notre passage"],
      ["Jeter", "Feutre en poussière, tapis troué de part en part", "Double sac fermé avant la déchèterie"],
    ] },
    { t: "p", x: "Travaillez du plus clair au plus suspect, et terminez toujours la séance par un passage d’aspirateur. Le sac part à la poubelle extérieure aussitôt. Étiquetez avec la date et l’origine : « armoire du palier, 12 mars ». Dans un mois, vous saurez encore **quel meuble** était en cause, et le technicien aussi." },

    { t: "h2", x: "Lire une vieille armoire bryarde comme un indice" },
    { t: "p", x: "Un meuble ancien raconte son passé. Sous l’étagère, des grains fins et sombres sont des crottes ; dans l’angle, des dépouilles velues signalent plusieurs mues. Si elles sont **ternes et cassantes**, l’histoire est peut-être finie depuis des années. Si elles sont souples et accompagnées d’une larve qui bouge, le foyer est actif. La différence change tout le devis, d’où l’intérêt de photographier avant de nettoyer." },
    { t: "h3", x: "Les endroits que l’on oublie dans une maison à étages" },
    { t: "ul", items: [
      "Le soufflet entre le fond de l’armoire et le mur.",
      "La sous-face d’un tiroir garni de feutrine.",
      "Le coffre à jouets avec des poupées aux cheveux de laine.",
      "Le tapis glissé sous un parquet flottant, pour isoler.",
      "Le placard sous l’escalier, derrière l’aspirateur lui-même.",
      "La bibliothèque du bureau, rang du bas, contre le mur extérieur.",
    ] },
    { t: "p", x: "Les nids de rongeurs entrent aussi dans cette liste. Une ancienne galerie de souris garnie de poils et de tissu effiloché peut nourrir des larves longtemps après le départ des occupantes. Si vous trouvez des crottes en forme de grains de riz, lisez [souris à Bry-sur-Marne](/souris/bry-sur-marne) avant de refermer." },

    { t: "h2", x: "Avant travaux, avant vente, avant emménagement : le bon ordre" },
    { t: "p", x: "La tentation est de repeindre d’abord. C’est l’inverse qu’il faut faire. **Vider, aspirer, traiter, reboucher, puis décorer.** Un parquet poncé avant traitement répand les débris dans toute la maison ; une moquette neuve posée sur des larves leur offre un toit. Prévoyez notre passage quand les meubles sont sortis et que les plinthes sont encore accessibles, avant l’enduit." },
    { t: "p", x: "L’acheteur, lui, peut demander à soulever un coin de tapis pendant la visite. Les anthrènes ne menacent pas la charpente et ne figurent pas, à notre connaissance, parmi les diagnostics de vente habituels. Ils méritent toutefois d’être signalés, par simple honnêteté, si des tapis ou des meubles sont inclus. Une attestation de traitement récente **clôt vite la discussion**." },

    { t: "h2", x: "Déroulement de notre traitement à Bry" },
    { t: "p", x: "Le technicien prend connaissance de vos quatre tas et refait un contrôle rapide du tas « garder », celui où se cachent les mauvaises surprises. Il traite ensuite les meubles vides, puis les objets du troisième tas, et enfin le contour des pièces. Travailler sur une armoire **vide et ouverte** divise les recoins à inspecter. Voilà pourquoi votre week-end de tri fait gagner du temps et de l’argent." },
    { t: "h3", x: "Matières solides, matières fragiles" },
    { t: "p", x: "Tapis courant, assise en laine, moquette : la vapeur sèche convient. Soie, plume montée, cuir souple, passementerie : le froid de la neige carbonique, dosé à la main, abîme moins. Un objet unique, comme un uniforme ancien ou une tapisserie, peut aussi être confié à un restaurateur. Certains ateliers utilisent la **privation d’oxygène** : l’université de Californie décrit ce procédé, long de huit à vingt et un jours, pour les pièces qui ne supportent ni le chaud ni le froid. Nous ne le pratiquons pas, mais il faut savoir qu’il existe." },
    { t: "h3", x: "Faut-il un produit en plus ?" },
    { t: "p", x: "Souvent non, quand le tri a été bien fait. Un insecticide professionnel se justifie pour des plinthes scellées, une double épaisseur de plancher ou plusieurs étages touchés. Il est appliqué par un technicien Certibiocide, loin des textiles portés. Notre société de désinsectisation indique le nom du produit dans le rapport. Si vous souhaitez l’éviter, dites-le dès le devis : un parcours **sans biocide** se prépare autrement et demande un peu plus d’aspiration." },

    { t: "h2", x: "Costumes, décors, archives : les professionnels de l’image et de la culture" },
    { t: "p", x: "L’audiovisuel occupe une grande place à Bry, avec l’INA et huit plateaux de tournage. Un stock de costumes cumule les risques : laine, fourrure, plumes, plis serrés, longues attentes. Un accessoiriste peut réduire l’exposition avec trois règles simples. Tout arrivage passe par une **pièce tampon**. Chaque portant est aéré selon un calendrier. Des pièges numérotés, relevés toujours par la même personne, montrent où l’activité augmente." },
    { t: "p", x: "Nous pouvons mettre en place cette surveillance, traiter un local entre deux productions et remettre un rapport par zone. Les musées municipaux, les écoles et les bibliothèques ont des besoins proches ; nos recommandations sont sur la page [musées et collections](/professionnels/musees). Le prix est établi sur devis, pour un passage unique ou un suivi trimestriel." },

    { t: "h2", x: "Larves vivantes découvertes à l’instant : quoi faire, quoi éviter" },
    { t: "p", x: "Refermez le meuble, au lieu d’étaler son contenu sur le lit. Prélevez une larve avec un morceau de ruban adhésif. Changez de vêtements si vous avez manipulé beaucoup de peaux et lavez-vous les mains, car **les poils peuvent irriter**. Évitez trois erreurs : secouer un tapis au balcon, vaporiser un insecticide sur des vêtements, descendre un fauteuil infesté sur le trottoir sans l’emballer." },
    { t: "p", x: "Ensuite, contactez-nous. L’**urgence** réelle concerne un objet de valeur, un déménagement prévu ou un stock professionnel. Nous répondons à toute heure, week-end compris, au tarif normal. Pour comprendre à quel stade vous avez affaire, comparez avec les photos de notre guide [les stades de l’anthrène](/blog/cycle-de-vie-anthrene)." },

    { t: "h2", x: "Six mois, un an, deux ans : pourquoi il faut penser long" },
    { t: "p", x: "Le développement complet peut durer d’un à trois ans selon la température. Un contrôle unique après trois semaines n’a donc pas grande valeur. À **six mois**, rouvrez deux boîtes prises au hasard. À **un an**, refaites le tour des armoires avec la lampe. À **deux ans**, si rien n’est apparu, vous pouvez espacer. Une maison plus fraîche ralentit les larves, elle ne les tue pas : l’absence de dégât en hiver ne suffit pas à conclure." },
    { t: "p", x: "Ce qui ramène les anthrènes est rarement mystérieux. C’est le tas « on verra plus tard », celui que l’on repousse dans le garage. Donnez-lui une date limite. Un exterminateur intervient une fois ; un grenier clair et quelques caisses étanches protègent chaque jour. Les habitants d’en face ont aussi leur page : [anthrènes au Perreux-sur-Marne](/anthrenes/le-perreux-sur-marne)." },
  ],
  faq: [
    { q: "Nous vidons la maison de nos parents dans un mois : faut-il vous appeler avant ou après le tri ?", a: "Appelez avant pour un avis sur photos, puis faites-nous venir après le tri. Vous saurez ainsi quoi emballer et quoi garder à portée de main. Ne distribuez aucun tapis ni manteau à la famille tant qu’il n’a pas été contrôlé, sinon vous multipliez les foyers. Réservez une pièce propre aux objets vérifiés et gardez-en la porte fermée pendant toute l’opération." },
    { q: "Puis-je déposer un tapis infesté à la déchèterie ?", a: "Oui en principe, si vous l’emballez. Roulez-le velours vers l’intérieur, entourez-le d’un film et fermez les extrémités, afin que rien ne tombe dans la voiture ou chez les autres. Vérifiez auprès de la mairie les conditions d’accès et les horaires. Un don à une association est à exclure tant que l’objet n’a pas été traité. Aspirez le coffre en rentrant." },
    { q: "Mon fauteuil Voltaire est garni de crin : y a-t-il une solution ?", a: "Oui, mais elle demande un choix. Si seule la couverture est touchée, un traitement par le froid et une nouvelle étoffe peuvent suffire. Si la garniture est colonisée, un tapissier devra l’ouvrir et la remplacer. Montrez-nous le dessous du siège, sangles visibles. Nous vous dirons si un traitement a du sens avant la réfection, afin que l’atelier ne reçoive pas un meuble infesté." },
    { q: "Je suis costumier et je loue un box : proposez-vous un suivi régulier ?", a: "Oui, un contrat trimestriel prévoit quatre passages dans l’année, un contrat mensuel douze. Le contenu se définit avec vous : pose de pièges, relevé, traitement des portants, rapport. Un passage ponctuel reste possible avant une grosse livraison. Indiquez la surface, les matières et la rotation du stock dans votre demande. Le devis est gratuit et les horaires s’adaptent à vos tournages." },
    { q: "Les plinthes de ma maison sont d’origine : devrez-vous les arracher ?", a: "Non. Le technicien travaille d’abord avec un suceur étroit et la buse de vapeur au ras du joint. Déposer une plinthe n’est envisagé que si les larves viennent manifestement de derrière, et toujours avec votre accord. Un bois ancien peut se fendre, vous devez donc décider en connaissance de cause. Après traitement, un joint souple peint ferme la fente et facilite le ménage." },
    { q: "Comment distinguer une infestation ancienne d’une infestation en cours ?", a: "Nettoyez parfaitement une zone, puis déposez-y un carré de tissu blanc. Revenez trois ou quatre semaines plus tard. Des peaux fraîches ou de nouveaux grains sombres prouvent une activité. Rien du tout est bon signe, sans être une preuve définitive, vu la lenteur de ces insectes. Un piège collant placé au bord du mur complète l’observation. Gardez les photos des deux dates." },
    { q: "Un congélateur coffre suffit-il pour une fourrure de famille ?", a: "Il peut tuer les insectes si la température descend assez : l’université du Kentucky cite environ -18 °C pendant au moins une semaine. Emballez la fourrure, chassez l’air et laissez-la revenir doucement à température ambiante sans l’ouvrir. Demandez tout de même l’avis d’un fourreur, car un cuir sec ou ancien peut devenir cassant. Le froid ne répare pas les zones dégarnies." },
    { q: "Nous rénovons une maison des coteaux : que demander aux artisans ?", a: "Demandez-leur de ne pas recouvrir un ancien sol textile, de vider les doublages de leurs débris et de fermer les passages de gaines entre étages. Un électricien qui ouvre un plafond peut photographier ce qu’il y voit. Prévoyez une demi-journée libre entre la démolition et les enduits pour l’aspiration et le traitement. Une fois les murs refermés, tout devient plus compliqué." },
    { q: "Les larves peuvent-elles attaquer mes rideaux en coton ?", a: "Très peu. Le coton pur ne contient pas la protéine qu’elles digèrent. L’université du Kentucky précise que ces tissus sont rarement touchés, sauf s’ils sont mélangés à la laine ou souillés par de la nourriture et de la transpiration. Une doublure, un ruflette ou un molleton peuvent en revanche contenir une fibre animale. Lisez la composition avant d’écarter cette piste." },
    { q: "Qui prévenir si mes tapis étaient assurés ?", a: "Relisez d’abord votre contrat : les dommages causés par les insectes sont souvent traités à part, et seul l’assureur peut vous répondre. Faites des photos avant tout nettoyage, conservez les factures et l’objet lui-même. Notre rapport indique l’insecte identifié, les zones concernées et la date. Il constitue une pièce utile, sans garantir une prise en charge. Pour un tapis de valeur, ajoutez une estimation." },
  ],
  sources: [
    { label: "Université de Californie (UC IPM), Carpet Beetles, Pest Notes 7436", url: "https://ipm.ucanr.edu/PMG/PESTNOTES/pn7436.html" },
    { label: "Université du Kentucky, Carpet Beetles (ENTFACT-601)", url: "https://entomology.mgcafe.uky.edu/ef601" },
    { label: "Wikipedia (en), Varied carpet beetle", url: "https://en.wikipedia.org/wiki/Varied_carpet_beetle" },
    { label: "Wikipédia, Bry-sur-Marne (INA, studios, histoire)", url: "https://fr.wikipedia.org/wiki/Bry-sur-Marne" },
  ],
}

export default fiche
