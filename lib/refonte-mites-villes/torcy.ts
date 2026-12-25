// Mites à Torcy (25/12/2026). Angle : aller jusqu’au bout. À Torcy, un pont enjambe une avenue pour une route qui n’a jamais été achevée ; un traitement contre les mites abandonné en chemin ne mène nulle part non plus. La page montre où l’on s’arrête trop tôt, et comment finir.
// Faits sur la ville : maquettes/outils/derat-blocs/dossiers/torcy.txt et maquettes/outils/punaises-plus/insee.json ; faits sur les mites : lib/refonte-mites-commun.ts.
import type { RefontePun } from '@/lib/refonte-punaises'
import { geo, wiki, photoVille, PH_PYRALE, PH_PLODIA, PH_TINEOLA, PH_DEGATS, UKY_609, UKY_612, WIKI_TINEOLA, WIKI_PLODIA, WIKI_EN_PLODIA, EH_FROID, WIKI_PDB, REG_852, LOI_89, SP_DECENT, CHARGES_F947 } from '@/lib/refonte-mites-commun'

const GEO = geo('77468', 'Torcy')
const INSEE = { label: 'Insee, dossier complet, Torcy (77468) : logements par type et époque de construction, statut d’occupation, capacité hôtelière, RP 2023', url: 'https://www.insee.fr/fr/statistiques/2011101?geo=COM-77468' }

const fiche: RefontePun = {
  maj: '2026-12-25',
  accroche: 'À Torcy, un pont attend toujours la route pour laquelle on l’avait construit. Les travaux ont été commencés, jamais terminés. Contre les mites, c’est l’erreur la plus coûteuse : un placard trié à demi, un pull congelé une nuit, une armoire vidée mais pas aspirée. Nous reprenons le travail là où il s’est arrêté, et nous le menons au bout.',
  societe: {
    titre: 'Société de désinsectisation à Torcy (77200) : finir ce qui a été commencé contre les mites',
    paras: [
      'Quand on nous appelle, l’histoire a généralement déjà un premier chapitre. Vous avez jeté la farine, lavé les pulls, accroché un piège. Ces gestes ne sont pas inutiles, ils sont **incomplets**. Le rôle de notre **société de désinsectisation** est de regarder ce qui a été fait, de trouver l’étape qui manque, et de terminer. Dites-nous donc tout, y compris ce qui n’a pas marché.',
      'L’étape manquante dépend de l’insecte. Avec la **mite alimentaire**, il reste en général une denrée oubliée ou des cocons dans le bâti. Avec la **mite des vêtements**, il reste une matière animale que l’on n’a pas regardée : l’envers du tapis, un bonnet de feutre, une garniture de plume. Les **22 810 Torcéens** (Insee) vivent en appartement dans trois logements sur quatre ; l’endroit oublié s’y trouve plutôt dans un meuble que dans une dépendance.',
      'Notre base est à Saint-Maurice et l’A4 nous mène à Torcy, le week-end également. Les intervenants, titulaires du **Certibiocide**, commencent par confirmer l’espèce. Si l’on vous a mordu ou piqué, la mite est hors de cause ; orientez-vous vers la page [punaises de lit à Torcy](/punaises-de-lit/torcy). Si un sac de riz est percé et entouré de crottes noires, voyez la [dératisation à Torcy](/deratisation/torcy).',
    ],
  },
  chiffres: [
    { valeur: '57,5 %', texte: 'des résidences principales datent des années 1971 à 1990, celles de la ville nouvelle : des cuisines refaites depuis, sur des murs qui ont gardé leurs anciens perçages.', source: INSEE },
    { valeur: '75 %', texte: 'des logements sont des appartements (7 536 en 2023). Quand un voisin s’arrête à mi-chemin, l’immeuble entier peut en subir la suite.', source: INSEE },
    { valeur: '2 semaines', texte: 'au moins de congélation pour un textile infesté, entre −18 et −20 °C. Sortir le pull au bout d’une nuit, c’est s’arrêter au début du chemin.', source: EH_FROID },
    { valeur: '30 à 300 jours', texte: 'selon la chaleur et la nourriture, pour un cycle de mite alimentaire. Conclure au bout de dix jours, c’est conclure trop tôt.', source: WIKI_EN_PLODIA },
  ],
  quartiers: {
    titre: 'Mites à Torcy : dans chaque secteur, l’étape que l’on oublie',
    intro: 'La ville se partage en trois grands secteurs, le Vieux Torcy, l’Arche-Guédon et la ville nouvelle, avec une chaîne d’étangs à l’ouest. L’oubli n’y est pas le même. Voici celui que nous vérifions en premier.',
    zones: [
      {
        nom: 'Le Vieux Torcy et le Mail',
        texte: 'Au nord-ouest, le noyau ancien aligne des maisons de village avec cave et jardin. L’étape oubliée est **la dernière pièce**. On a trié la cuisine, rangé la chambre, puis on a renoncé devant la cave, parce qu’il était tard. Or c’est là que se trouvent, le cas échéant, un tapis enroulé ou un manteau de cuir. Nous commençons par ce que vous n’avez pas eu le courage d’ouvrir, et c’est dit sans reproche.',
        photo: photoVille('torcy', 'charmettes.jpg', 'La façade du château des Charmettes à Torcy', 'Le **château des Charmettes**, à Torcy : dans une maison ancienne, la recherche des mites se termine à la cave, pas à la porte de la cuisine.', 'Griolin', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_des_Charmettes.JPG'),
      },
      {
        nom: 'L’Arche-Guédon, Beauregard et les Gradins',
        texte: 'Des immeubles, des parties communes, plusieurs bailleurs. L’étape oubliée est **le voisin**. Une cuisine parfaitement traitée peut recevoir des papillons d’une autre, restée en l’état. Un signalement écrit au gestionnaire lui permet de proposer une visite groupée. Traiter deux ou trois logements dans la même période évite de recommencer sans fin dans un seul.',
      },
      {
        nom: 'La gare et la ville nouvelle',
        texte: 'Près du **RER A**, des appartements, des commerces, des bureaux. L’étape oubliée est **le perçage**. Dans une cuisine équipée, on essuie les étagères et l’on oublie les trous des taquets, la rainure du fond, la charnière. Une larve repue y a filé son cocon. L’aspirateur, muni de son embout fin, termine ce que l’éponge avait laissé.',
        photo: photoVille('torcy', 'gare.jpg', 'Le bâtiment vitré de la gare RER A de Torcy', 'La **gare de Torcy** : dans les cuisines d’appartement voisines, les perçages d’étagères gardent les cocons de mites après le ménage.', 'Eole99', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Gare_torcy.jpg'),
      },
      {
        nom: 'Le Carré Fleuri et le Belvédère',
        texte: 'Une résidence des années de la ville nouvelle, avec balcons et rangements. L’étape oubliée est **la remise en place**. Tout a été nettoyé, puis le paquet de pâtes entamé est revenu sur l’étagère, « parce qu’il avait l’air bon ». Le tri n’est achevé que lorsque chaque denrée sèche a changé d’emballage : contrôlée, transvasée, fermée.',
        photo: photoVille('torcy', 'carre-fleuri.jpg', 'La résidence du Carré Fleuri dans la ville nouvelle de Torcy', 'Le **Carré Fleuri** : une denrée remise dans son sachet d’origine peut relancer les mites après un tri réussi.', 'Griolin', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:La_r%C3%A9sidence_le_Carr%C3%A9_Fleuri.JPG'),
      },
      {
        nom: 'Les étangs et les coteaux',
        texte: 'Le long du **ru de Maubuée**, sept étangs se succèdent, et la verdure est proche des résidences. L’étape oubliée est **la saison suivante**. Un vêtement de promenade en laine, lavé une fois puis porté encore, se range sale en mai. Le travail de l’hiver est à refaire. Terminer, ici, veut dire laver après le dernier usage, pas après l’avant-dernier.',
        photo: photoVille('torcy', 'etang-segrais.jpg', 'L’étang du Segrais au coucher du soleil, entre Torcy et Lognes', 'L’**étang du Segrais** : au retour des dernières promenades, un lainage propre sous housse termine le travail contre les mites.', 'Benh LIEU SONG', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:%C3%89tang_du_Segrais_au_coucher_du_soleil.jpg'),
      },
    ],
  },
  especes: {
    titre: 'Mites à Torcy : ce qui prouve que l’affaire n’est pas terminée',
    intro: 'Un doute après un premier nettoyage ? Ces quatre photos montrent ce qu’il faut chercher : deux signes en cuisine, deux dans l’armoire.',
    items: [
      {
        nom: 'Un papillon bicolore vole encore',
        texte: '**Gris clair** du côté de la tête, **cuivré** du côté des pointes : c’est la mite alimentaire. Un seul individu peut sortir d’un ancien cocon. Plusieurs, soir après soir, signalent qu’une denrée a échappé au tri. Recommencez alors par les produits que vous aviez jugés sains.',
        photo: { ...PH_PYRALE, legende: 'La **mite alimentaire** : si elle réapparaît après un tri, une denrée infestée reste quelque part.' },
      },
      {
        nom: 'Un papillon mort de plus',
        texte: 'Un cadavre ancien et un cadavre récent se ressemblent. Pour savoir, **nettoyez l’endroit** et revenez une semaine plus tard. Rien de neuf : il datait d’avant. Un nouvel insecte au même endroit : le cycle continue, et l’étagère la plus proche mérite d’être démontée.',
        photo: { ...PH_PLODIA, legende: 'Une **mite alimentaire morte** : ôtez-la et surveillez l’endroit pour savoir si le cycle continue.' },
      },
      {
        nom: 'Un éclat doré dans l’armoire',
        texte: 'La **mite des vêtements** adulte ne mesure pas plus de 10 mm. Elle évite la lumière et ne se nourrit pas, mais une femelle peut laisser 40 à 50 œufs. La voir après un lavage général veut dire qu’une matière animale n’a pas été lavée : cherchez du côté du cuir, du feutre et des plumes.',
        photo: { ...PH_TINEOLA, legende: 'La **mite des vêtements** : après un grand lavage, elle désigne la pièce que l’on n’a pas lavée.' },
      },
      {
        nom: 'Un trou nouveau',
        texte: 'Prenez en photo les dégâts avant traitement, sinon vous ne saurez plus lesquels sont anciens. Un trou neuf s’accompagne de **soie** et de crottes teintées comme le tissu, près d’une couture ou d’un revers. Sans soie, avec des mues velues, la larve est celle d’un anthrène.',
        photo: { ...PH_DEGATS, legende: 'Des **trous de mites dans un lainage** : une photo avant traitement permet de repérer ensuite un dégât nouveau.' },
      },
    ],
  },
  local: {
    titre: 'Cinq façons de s’arrêter trop tôt contre les mites, dans un logement torcéen',
    paras: [
      '**S’arrêter au premier coupable.** On trouve un paquet plein de fils, on le jette, on respire. Mais les œufs éclosent en 2 à 14 jours et les larves mûres se déplacent : d’autres denrées peuvent déjà être touchées. Le premier coupable donne la permission de continuer, non celle de s’arrêter. **S’arrêter au papillon** revient au même : selon l’université du Kentucky, tuer les adultes ne résout rien si l’aliment infesté reste.',
      '**S’arrêter au milieu du froid.** Une nuit au congélateur ne suffit pas à un pull. English Heritage, qui veille sur des collections historiques, fixe un minimum de deux semaines, dans un emballage étanche et à un froid compris entre −18 et −20 °C. Sortir la pièce au bout de trois jours, pour récupérer de la place, annule l’effort et vous laisse croire que le froid ne marche pas.',
      '**S’arrêter quand le calme revient.** Chez la mite des vêtements, une génération occupe un mois dans le meilleur des cas, deux ans dans le plus lent. Un printemps sans trou nouveau ne prouve rien si le tapis de l’entrée n’a pas été retourné. En cuisine, la chaleur entretient les générations toute l’année : dès 20 °C environ, les papillons apparaissent.',
      '**S’arrêter au seuil du voisin.** Près de la moitié des ménages torcéens sont locataires (49,7 %, Insee) et 28,3 % habitent un logement social. Dans ce parc, le gestionnaire est un allié : il peut faire vérifier un palier entier. Lui donner des dates, des photos et la liste de vos propres contrôles accélère sa décision. Une cuisine propre dans un immeuble où la source demeure ailleurs reste une étape, pas une arrivée.',
    ],
  },
  intervention: {
    titre: 'Traitement contre les mites à Torcy (77200) : quatre étapes, et la dernière compte autant que la première',
    etapes: [
      { t: 'Faire le point', x: 'Vous racontez ce que vous avez déjà essayé et vous joignez des photos. Nous donnons le nom de l’insecte, l’étape qui semble manquer, et le prix : **120 € TTC** au moins pour une cuisine ou une penderie, un devis gratuit pour davantage ([tarif d’un traitement contre les mites](/tarifs/mites)).' },
      { t: 'Reprendre la recherche à zéro', x: 'Le technicien ne se fie pas au tri précédent. Il revoit les denrées gardées, les lainages remis en place, les volumes laissés de côté. Il en sort une liste courte : ce qui part, ce qui se soigne, ce qui est sain.' },
      { t: 'Traiter sans rien laisser', x: 'L’**aspiration** ouvre la voie dans les perçages et les bordures. La **vapeur sèche** complète sur les matériaux qui l’acceptent, le **froid** sur les textiles fragiles. Dans une fente profonde, un **insecticide professionnel** est appliqué avec mesure. Aucun produit n’approche la nourriture, la garde-robe ou le lit.' },
      { t: 'Vérifier la fin', x: 'Des **pièges à phéromones** témoignent de l’activité des mâles pendant les semaines suivantes. L’attestation est rédigée, et la **garantie d’un an** prend effet : si le résultat n’est pas là, un nouveau passage a lieu si besoin.' },
    ],
  },
  cas: {
    titre: 'Exterminateur de mites à Torcy (77200) : cinq travaux inachevés, situations types',
    cas: [
      { t: 'Le tri du dimanche soir', x: 'Situation type : la moitié haute des placards est impeccable, la moitié basse attendra « le week-end prochain ». Entre-temps, les larves du bas ont circulé et quelques-unes ont rejoint l’angle du plafond. Nous reprenons l’ensemble en une fois, socle compris, puis nous traitons les perçages du haut et du bas.' },
      { t: 'Le pull congelé trois jours', x: 'Imaginons un cardigan sorti trop tôt du congélateur et reposé sur la pile. Les trous reprennent. Le cardigan retourne au froid pour la durée complète, les voisins de pile sont nettoyés, l’étagère aspirée. Le traitement de l’armoire s’effectue pendant qu’elle est vide.' },
      { t: 'Le piège accroché depuis des mois', x: 'Dans ce cas imaginé, la plaquette est couverte de papillons et l’on s’étonne d’en voir encore. Le piège fait son travail, il compte des mâles. La source, un sac de semoule derrière la rangée de conserves, n’a jamais été cherchée. Sa découverte met fin à l’alimentation des larves.' },
      { t: 'L’appartement rendu trop vite', x: 'Un locataire part, l’agence fait passer l’éponge, le suivant voit voler trois papillons. Les cocons étaient dans les charnières. Placards ouverts, nous aspirons, traitons les fentes et remettons l’attestation : le nouveau bail peut commencer sur une base claire.' },
      { t: 'La chambre d’hôtel refermée', x: 'Une couverture en laine trouée est remplacée, la chambre relouée, le tapis de couloir oublié. La larve y vivait aussi. L’inspection s’étend aux chambres voisines et à la lingerie, entre deux séjours. Le devis précise les espaces concernés.' },
    ],
  },
  quiPaie: {
    titre: 'Traitement des mites à Torcy : qui paie, et jusqu’où va chacun ?',
    paras: [
      'L’occupant va jusqu’au bout de ses propres affaires. Denrées achetées, vêtements rangés, meuble récupéré : la recherche et le traitement sont à ses frais. Garder le logement propre et signaler tôt font partie du même effort.',
      'Le bailleur va jusqu’au bout de ses obligations. Nuisibles et parasites n’ont pas leur place dans un bien mis en location : la **loi du 6 juillet 1989** le dit à l’article 6, et l’administration retient ce point pour juger qu’un logement est décent. Si des mites vous précédaient, ne vous contentez pas d’un appel : écrivez, joignez des images datées, gardez une copie.',
      'La copropriété va jusqu’au bout de l’immeuble. Combles, locaux et circulations communes relèvent du **syndic**, et la désinsectisation de ces espaces peut entrer dans les charges récupérables auprès des locataires. Un désaccord ? Reprenez les cas décrits dans [qui paie quand un nuisible s’installe](/blog/nuisibles-location-copropriete-qui-paie).',
    ],
  },
  faq: [
    { q: 'J’ai déjà trié deux fois ma cuisine : que pouvez-vous faire de plus ?', a: 'Chercher ce qui n’a pas été trié : les perçages, le dessous des caissons, les denrées gardées dans une autre pièce, les décorations sèches. Racontez-nous vos deux essais en détail, avec les dates et les produits jetés. Nous comparons ensuite ce récit aux endroits où les papillons apparaissent. L’étape manquante se devine parfois dès le récit.' },
    { q: 'Quel est le tarif d’un traitement contre les mites à Torcy ?', a: 'Une seule pièce touchée, et le prix démarre à **120 € TTC**. Un logement complet, un commerce ou un hôtel reçoit un devis gratuit. Nos soirées et nos week-ends sont au même prix que les autres jours.' },
    { q: 'Mon voisin de l’Arche-Guédon ne veut pas traiter : que faire ?', a: 'Écrivez au bailleur ou au syndic en décrivant ce que vous observez et ce que vous avez fait. C’est à lui d’organiser une vérification. De votre côté, gardez vos denrées en bocaux : un papillon qui entre ne trouvera pas où pondre.' },
    { q: 'Combien de temps attendre avant de déclarer ma cuisine de Torcy débarrassée ?', a: 'Un cycle courant dure environ 50 jours et peut s’allonger selon les conditions. Patientez donc bien au-delà d’un mois, sans larve, sans fil et avec un piège qui reste vide. Tant que ces trois signes ne sont pas réunis, continuez à contrôler.' },
    { q: 'Je déménage du Carré Fleuri : mes mites vont-elles me suivre ?', a: 'Oui, si vous emportez leur nourriture. Finissez ou jetez les denrées ouvertes, lavez les lainages, contrôlez les tapis avant de charger les cartons. Un déménagement bien préparé peut être l’occasion d’en finir ; mal préparé, il déplace la source.' },
    { q: 'J’ai lavé tous mes pulls, pourquoi y a-t-il encore des trous ?', a: 'Le lavage agit sur le pull, pas sur l’armoire ni sur le tapis. Vérifiez aussi que le trou est récent : comparez avec une photo. S’il est neuf, une autre pièce de laine, de cuir ou de plume alimente toujours les larves.' },
    { q: 'Une nuit au congélateur est-elle utile pour une étole de soie ?', a: 'Non, la durée est trop courte. Il faut deux semaines au minimum, dans un emballage étanche, avec une température comprise entre −18 et −20 °C. Notez la date d’entrée sur le sac, cela évite de le sortir trop tôt.' },
    { q: 'Et pour un sachet de graines de tournesol ?', a: 'Quatre jours à −18 °C sont indiqués par l’université du Kentucky pour une petite quantité. Au-delà d’un petit sac, le froid met plus longtemps à gagner le centre ; mieux vaut jeter un grand sac infesté que de le soigner à moitié.' },
    { q: 'Puis-je garder un paquet voisin de celui qui était infesté ?', a: 'S’il était hermétique et ne montre ni fil ni amas, oui, après l’avoir transvasé dans un bocal que vous surveillerez. S’il était ouvert, plié ou en carton, jetez-le. Finir le tri coûte quelques paquets, le reprendre en coûte davantage.' },
    { q: 'Faut-il décrocher les bouquets secs et les couronnes d’épis ?', a: 'Oui, et les examiner au-dessus d’une feuille claire. Les larves peuvent vivre dans des épis et des fleurs séchées. Ce geste est l’un des plus oubliés, parce que l’on regarde les aliments et non le décor.' },
    { q: 'Mon tapis a été aspiré sur le dessus : est-ce suffisant ?', a: 'Non. Les larves occupent de préférence les bords et le dessous, protégés du passage. Retournez-le, aspirez l’envers et le sol qu’il recouvrait, puis soulevez les meubles qui le coincent. La vapeur sèche peut suivre si sa composition le permet.' },
    { q: 'À quel moment appeler un professionnel plutôt que d’insister ?', a: 'Dès que les signes persistent après un tri complet, que deux pièces sont touchées ou que vous ne trouvez pas la source. Un objet précieux, un logement à rendre ou un commerce justifient un appel sans attendre ces étapes.' },
    { q: 'Le piège que j’ai acheté est plein : est-ce bon signe ?', a: 'C’est un signe d’activité. Il retient des mâles ; les femelles pondent ailleurs et les larves poursuivent leur repas. Notez la date, la quantité, et cherchez la denrée. Sans cette recherche, un piège plein en appelle un autre.' },
    { q: 'Un placard en cèdre ou de vieilles boules peuvent-ils achever le travail ?', a: 'Non. Le cèdre s’avère rarement efficace selon l’université du Kentucky, et le paradichlorobenzène de certaines boules anciennes n’est plus admis comme biocide dans l’Union européenne depuis 2008. Le travail s’achève avec une source retirée et un meuble traité.' },
    { q: 'Les larves peuvent-elles rendre malade si l’on en a mangé sans le voir ?', a: 'On ne connaît pas de maladie transmise par la mite alimentaire. Cessez de consommer le produit et jetez-le. Si vous vous sentez mal ou si vous avez un terrain allergique, prenez l’avis d’un médecin ou d’un pharmacien.' },
    { q: 'Une mite des vêtements peut-elle donner des boutons ?', a: 'Elle ne pique pas. Chez certaines personnes, elle peut toutefois provoquer une réaction allergique. Des boutons au réveil orientent vers un autre insecte ; ne traitez pas l’armoire pour un problème de literie.' },
    { q: 'Reste-t-il un produit dans ma cuisine après le passage ?', a: 'Tout dépend du traitement choisi. L’aspiration et la vapeur sèche n’en laissent pas. Un insecticide, s’il est employé, demeure dans les fentes désignées, loin des plans de travail et des denrées. Le technicien vous dit quand ranger de nouveau.' },
    { q: 'Dois-je jeter mon armoire si elle a été infestée ?', a: 'Rarement. Une armoire vidée, aspirée dans ses angles et traitée dans ses fentes retrouve son usage. Le contenu décide davantage que le contenant : c’est lui qu’il faut laver, refroidir ou écarter avant de le remettre.' },
    { q: 'Vos techniciens vont-ils à Lognes, Noisiel et Vaires-sur-Marne ?', a: 'Oui, et chacune de ces voisines possède sa page : [mites à Lognes](/mites/lognes), [mites à Noisiel](/mites/noisiel), [mites à Vaires-sur-Marne](/mites/vaires-sur-marne). L’ensemble du [service contre les mites](/services/mites) est décrit à part.' },
    { q: 'Que vous envoyer pour ne pas repartir de zéro ?', a: 'Trois photos (l’insecte, la trace, la pièce) et la liste de vos essais : ce qui a été jeté, lavé, congelé, aspiré. Le tout au **07 68 07 72 19**, par WhatsApp, ou de vive voix. Nous vous rendons un prix et la suite à donner.' },
  ],
  faqComplete: true,
  sources: [
    GEO,
    INSEE,
    wiki('Torcy', 'secteurs de la ville, pont de la route inachevée, étangs, gare du RER A, Arche-Guédon, Vieux Torcy'),
    UKY_609,
    UKY_612,
    WIKI_TINEOLA,
    WIKI_PLODIA,
    WIKI_EN_PLODIA,
    EH_FROID,
    WIKI_PDB,
    REG_852,
    LOI_89,
    SP_DECENT,
    CHARGES_F947,
  ],
  blocs: {
    essentiel: {
      titre: 'Se débarrasser des mites à Torcy (77200) : 7 étapes, sans en sauter une',
      points: [
        '**Identifier** : aile grise et cuivrée en cuisine, dorée dans l’armoire.',
        '**Trouver la source** : une denrée, un lainage, un objet garni de plume ou de cuir.',
        '**Continuer après la première trouvaille** : il peut y en avoir une deuxième.',
        '**Traiter le meuble**, et pas seulement son contenu.',
        '**Respecter les durées** : quatre jours de froid pour un sachet de graines, deux semaines au moins pour la laine.',
        '**Connaître le prix avant** : une pièce dès 120 € TTC, le reste sur devis ([mites : nos tarifs](/tarifs/mites)).',
        '**Vérifier ensuite** : témoins à phéromones, garantie d’un an, réponse en urgence 7j/7.',
      ],
    },
    barometre: 'Nous indiquons l’origine de chaque donnée chiffrée dans la liste des sources, en bas. Deux articles permettent de mener son propre tri jusqu’à la fin : celui des [mites alimentaires, de leur arrivée à leur départ](/blog/mites-alimentaires-cuisine) et celui des [mites des vêtements](/blog/mites-vetements-origine-traitement-prevention).',
    interventionNote: 'Avez-vous bien fini l’étape « identifier » ? Les [différences entre les deux mites](/blog/mites-alimentaires-ou-mites-des-vetements-difference) se lisent en quelques minutes, et la page [identifier un nuisible](/identifier-nuisible) couvre les autres insectes.',
    methodes: {
      titre: 'Élimination des mites : où s’arrête chaque méthode, et laquelle prend la suite',
      intro: 'Une méthode n’échoue pas forcément : on lui demande parfois un travail qui n’est pas le sien. Voici la limite de chacune, et le relais prévu.',
      items: [
        { t: 'Le tri s’arrête à ce que l’on voit', x: 'Il supprime la source trouvée. Les larves parties dans le meuble lui échappent ; l’aspirateur prend la suite.' },
        { t: 'L’aspirateur s’arrête à la profondeur de l’embout', x: 'Il enlève cocons, larves et fibres accessibles. Au fond d’un capitonnage ou d’un tapis épais, c’est la chaleur qui continue.' },
        { t: 'La vapeur sèche s’arrête aux matières solides', x: 'Une soie, une fourrure ou un vernis fragile peuvent en souffrir. Ces objets passent au froid, qui les ménage.' },
        { t: 'Le froid s’arrête à la porte du congélateur', x: 'Il soigne l’objet emballé, pas la pièce où il était rangé. Le meuble et ses fentes reçoivent donc leur propre traitement.' },
        { t: 'L’insecticide s’arrête à la fente', x: 'Appliqué là où rien ne passe, il ne remplace ni le tri ni l’entretien. Les pièges à phéromones viennent clore la séquence, comme témoins.' },
      ],
    },
    pourquoi: {
      titre: 'Ce qui distingue notre société de désinsectisation à Torcy : aller au bout',
      items: [
        { t: 'Écouter vos essais', x: 'Ce que vous avez déjà fait nous fait gagner du temps, y compris quand cela n’a pas fonctionné.' },
        { t: 'Nommer avant d’agir', x: 'Mite alimentaire, mite des vêtements ou anthrène, l’espèce fixe le traitement.' },
        { t: 'Chiffrer clairement', x: 'Un montant avant la visite, le même en soirée et le week-end.' },
        { t: 'Choisir l’outil juste', x: 'Aspirateur, vapeur, froid, insecticide localisé : le technicien explique ce qui revient à chacun.' },
        { t: 'Rester discret', x: 'Un véhicule sans inscription se demande au moment du rendez-vous.' },
        { t: 'Suivre après le départ', x: 'Une attestation, des consignes simples, une année de garantie : le dossier n’est pas refermé dès la porte passée.' },
      ],
    },
    attente: {
      titre: 'En attendant le technicien à Torcy : ce qu’il faut finir, ce qu’il ne faut pas commencer',
      faire: [
        'Terminer le tri de **l’étagère entamée**, puis s’arrêter là.',
        'Descendre le **sac infesté**, noué, hors du logement.',
        'Noter la **date** des derniers papillons aperçus.',
        'Conserver à part les denrées **douteuses**, pour nous les montrer.',
        'Photographier les trous **déjà présents** dans les lainages.',
      ],
      eviter: [
        'Sortir un textile du **congélateur** avant la fin du délai.',
        'Superposer les **produits** achetés dans le même placard.',
        'Racheter des **provisions** avant le traitement du meuble.',
        'Se débarrasser d’un **tapis** en le posant dans un local commun.',
        'Décrocher le **piège** au premier soir tranquille.',
      ],
      note: 'Vous avez suivi toutes les étapes et trouvez encore des peaux velues sur la laine ? C’est un autre dossier, celui de [l’anthrène et de son traitement](/blog/anthrenes-origine-traitement).',
    },
    tarifsIntro: 'À Torcy, un prix se discute sur des faits : combien de pièces, quelle espèce, quelles étapes déjà franchies. Nous l’établissons sur photos, et vous savez à quoi il correspond avant de donner votre accord.',
    garantie: {
      titre: 'Un traitement garanti un an à Torcy : la dernière étape nous engage aussi',
      paras: [
        'Nous ne vous demandons pas de juger le résultat le lendemain. Un cocon ancien peut s’ouvrir, un mâle finir dans un piège. Notez ce que vous voyez, même quand il n’y a rien à noter. Suivez la tendance sur plusieurs semaines, à la même place et avec la même attention.',
        'Si elle ne baisse pas, si des fils se reforment ou si un lainage sain est percé à son tour, prévenez-nous. Pendant **une année complète**, nous reprenons le chantier à l’étape où il a buté, avec un autre traitement si besoin.',
      ],
    },
    pros: {
      titre: 'Hôtels, restaurants et commerces de Torcy : un traitement des mites mené jusqu’à la réserve',
      intro: 'L’Insee compte **cinq hôtels et 543 chambres** à Torcy, auxquels s’ajoutent les commerces du secteur de la gare. Dans une activité ouverte tous les jours, on repousse facilement la fin d’un nettoyage. Nous fixons avec vous une plage où il pourra être achevé.',
      items: [
        { t: 'Hôtels et résidences de tourisme', x: 'Chambre signalée, chambres voisines, couloir, lingerie : la vérification suit le linge et les tapis, pas seulement le numéro de la porte.' },
        { t: 'Restaurants', x: 'La réserve sèche est vidée par travées, chacune terminée avant la suivante. Le règlement (CE) n° 852/2004 oblige à disposer de méthodes contre les nuisibles.' },
        { t: 'Commerces alimentaires', x: 'Un retour de marchandise infestée se consigne à l’écart. Nous traitons l’emplacement avant l’arrivée du lot suivant.' },
        { t: 'Boutiques d’habillement et de maison', x: 'Laines, plumes et feutres reçus en carton sont ouverts sur une table claire. L’arrière-boutique fait partie de la visite, au même titre que le rayon.' },
      ],
    },
    prevention: {
      titre: 'Cinq habitudes pour que l’affaire des mites reste close à Torcy',
      items: [
        { t: 'Finir un paquet avant d’en ouvrir un autre', x: 'Une seule farine, une seule semoule : ce que l’on termine n’a pas le temps de se peupler.' },
        { t: 'Transvaser tout de suite', x: 'Le bocal se remplit au retour des courses. Remis à plus tard, le sachet reste sur l’étagère.' },
        { t: 'Laver au dernier usage', x: 'Le lainage que l’on ne portera plus de la saison part au lavage ou au pressing, puis sous housse.' },
        { t: 'Boucler le tour du logement', x: 'Deux fois par an, aspirez jusqu’à la dernière pièce, tapis retournés et meubles tirés.' },
        { t: 'Écrire la date', x: 'Sur le sac au congélateur, sur le bocal, sur la housse : une date vous dit si l’étape est terminée.' },
      ],
    },
    urgence: {
      titre: 'Urgence mites à Torcy (77200) : reprendre la main, 7j/7',
      paras: [
        'Des clients attendus ce soir, un état des lieux de sortie, une layette de laine mangée avant une naissance : quand l’échéance est proche, signalez l’**urgence** en premier. Nous répondons les soirs de semaine, les samedis et les dimanches sans majorer le prix.',
        'Le **07 68 07 72 19** suffit pour l’appel et pour les images. Notre **exterminateur** demande d’abord ce qui a déjà été tenté, vous évite les gestes en double et propose un rendez-vous à Torcy, avec le prix du traitement annoncé d’avance.',
      ],
    },
    mairieNote: 'Pour des mites dans un appartement, la **mairie de Torcy** n’est pas l’étape à suivre : prévenez le **bailleur** ou le **syndic**. Son service d’hygiène devient un recours quand un logement insalubre ou un local délaissé dégrade la situation de tout un immeuble.',
  },
}

export default fiche
