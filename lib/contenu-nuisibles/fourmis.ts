// Fourmis : contenu approfondi de la page service /services/fourmis (refonte du 18/12/2026, audit 3 sites).
// Protocole de l'entreprise : identification de l'espèce, pistes suivies jusqu'au nid, gel appât qui atteint
// la reine (tuer la reine = détruire la colonie), traitement direct du nid quand il est accessible, injection
// dans le bois pour les fourmis charpentières, colmatage. Résultat en général sous 48 h (affirmation confirmée).
// Chiffres : Wikipédia (espèces), UC IPM (université de Californie), université du Kentucky, service-public.fr.
// Tapinoma magnum : présence NON confirmée en Île-de-France (précision du gérant), ne pas l'affirmer.
import type { ContenuFamille } from '@/components/ContenuNuisible'

export const CONTENU_FOURMIS: ContenuFamille = {
  observation: {
    titres: ['Avant tout traitement des fourmis {a} : notre technicien remonte la piste jusqu’au nid'],
    intros: [
      'Une fourmi seule ne dit rien. **Une piste, si.** Avant de déposer la moindre goutte de produit chez vous {a}, notre technicien identifie l’espèce, suit les ouvrières jusqu’à leur point d’entrée et cherche le nid. **Le devis est gratuit** et c’est cette enquête qui décide du traitement : on ne traite pas une fourmi pharaon comme une fourmi noire des jardins.',
    ],
    points: [
      ['Identifier l’espèce, loupe en main|Taille, couleur, nombre de nœuds à la taille, comportement : le technicien observe les **ouvrières** pour savoir à qui il a affaire. Une ouvrière de **fourmi noire des jardins** mesure 3 à 5 mm, une **fourmi pharaon** 1,5 à 2,5 mm et elle est jaune pâle, une **fourmi charpentière** dépasse souvent le centimètre. Chaque espèce a ses goûts (sucre, protéines, graisses) : **le bon appât dépend de cette identification**.'],
      ['Suivre la piste, sans l’effacer|Les fourmis tracent des **pistes chimiques** (phéromones) entre le nid et la nourriture. Le technicien les suit le long des plinthes, des joints de carrelage, des câbles et des tuyaux. C’est pour cela que nous vous demandons de **ne pas laver ni pulvériser les pistes** avant notre passage : elles nous mènent droit à la colonie.'],
      ['Trouver la porte d’entrée|Seuil de porte-fenêtre, **passage de tuyau sous l’évier**, fissure de façade, gaine électrique, bouche d’aération : l’université du Kentucky conseille de **remonter les fourmis vues à l’intérieur jusqu’à leur point d’entrée**. Nous notons chaque passage, il servira au traitement puis au colmatage.'],
      ['Repérer ce qui les attire|Sucre, miel, fruits, **croquettes du chien ou du chat**, poubelle, siphon humide : le technicien regarde ce que les ouvrières viennent chercher. Une fourmi qui va vers le sucre et une fourmi qui va vers la graisse ne prendront pas le même **gel appât**.'],
      ['Inspecter le bois et l’humidité|Petits tas de **sciure** sous une poutre, une huisserie ou une terrasse, bois qui sonne creux, fuite ancienne : ce sont les signes d’une **fourmi charpentière**. Elle ne mange pas le bois, elle y creuse ses galeries, surtout dans le **bois humide**. Le technicien cherche aussi l’origine de l’humidité.'],
      ['Faire le tour de l’extérieur|Pied de façade, **dessous des dalles de terrasse**, jardinières, pelouse, plantes couvertes de **pucerons** : beaucoup de colonies vivent dehors et entrent seulement pour manger. Savoir si le nid est **dedans ou dehors** change complètement le traitement.'],
    ],
    conclusion: [
      'À la fin de l’inspection, vous savez **quelle fourmi** est chez vous, **par où elle entre** et **où se trouve le nid**. Le technicien vous explique la méthode retenue avant de commencer, et le prix reste celui annoncé : **dès 120 € TTC**, le reste sur devis.',
    ],
  },
  methodes: {
    titres: ['Traitement des fourmis {a} : nos 4 méthodes pour atteindre la reine'],
    intros: [
      'Une colonie de fourmis se reconstitue tant que **la reine pond**. Toutes nos méthodes de traitement visent donc le même but : **atteindre la reine et le couvain**, même quand le nid est invisible. **Tuer la reine, c’est détruire la colonie.** Voici ce que fait notre **exterminateur de fourmis**, technicien titulaire du **Certibiocide**, méthode par méthode, chez vous {a}.',
    ],
    items: [
      {
        nom: 'Gel appât',
        titres: ['Le gel appât : les ouvrières rapportent elles-mêmes le traitement à la reine'],
        paras: [
          ['C’est la méthode de référence contre les fourmis à l’intérieur. Le technicien dépose de **petites gouttes de gel appât** sur les pistes, près des points d’entrée et dans les recoins où les ouvrières passent : derrière les plinthes, sous l’évier, au dos des meubles de cuisine, dans les gaines. Le produit est **appliqué en petites quantités, hors de portée** des enfants et des animaux, selon l’étiquette.'],
          ['Tout repose sur un comportement des fourmis : elles **partagent la nourriture de bouche à bouche** (la trophallaxie). L’université de Californie (programme UC IPM) le résume : l’appât est transmis aux autres ouvrières, aux larves et aux reines, et il doit être **à action lente** pour que les ouvrières aient le temps de le rapporter au nid. Un insecticide qui tue sur le coup ne remonte jamais jusqu’à la reine.'],
          ['Les premiers jours, vous verrez parfois **plus de fourmis** autour des gouttes : c’est bon signe, elles se servent. L’université du Kentucky le note aussi : l’activité augmente d’abord autour de l’appât puis retombe quand la colonie décline. Chez nos clients, le **résultat est en général visible sous 48 h** ; l’élimination complète d’une grosse colonie demande plus de temps, et la **garantie d’un an** couvre ce délai.'],
          ['En **immeuble**, le gel appât est la seule méthode adaptée à la **fourmi pharaon**. Ses colonies comptent plusieurs reines et se multiplient par **bourgeonnement** : attaquées au spray, elles se divisent et fondent des nids satellites dans les cloisons, puis chez les voisins. Le technicien pose alors l’appât dans toutes les pièces touchées, y compris la salle de bains et les placards techniques, et vous conseille de prévenir le syndic si d’autres logements sont concernés.'],
        ],
        etapes: [
          ['Choix de l’appât selon l’espèce : **sucré ou protéiné**, parfois les deux en même temps.'],
          ['Gouttes posées **le long** des pistes, jamais en travers, pour ne pas les couper.'],
          ['Consigne écrite : **ne pas laver ni pulvériser** autour des gouttes pendant quelques jours.'],
          ['Contrôle et nouveau dépôt si l’appât est entièrement consommé.'],
        ],
        lien: { href: '/blog/fourmis-dans-la-cuisine-se-debarrasser', label: 'Fourmis dans la cuisine : que faire en attendant le technicien' },
      },
      {
        nom: 'Nid et barrière',
        titres: ['Nid de fourmis au jardin, sous la terrasse ou au pied du mur : traitement direct et barrière'],
        paras: [
          ['Quand le nid est **accessible**, sous une dalle, au pied d’une façade, dans une jardinière ou dans la pelouse, le technicien le traite **directement dans les galeries** avec un insecticide professionnel. C’est la méthode la plus rapide sur une colonie bien localisée, à condition d’avoir trouvé **le vrai nid** : une colonie peut avoir plusieurs nids reliés entre eux.'],
          ['Le technicien peut compléter par un **traitement en barrière** le long des seuils, des appuis de fenêtre et des passages de canalisations, là où les ouvrières entrent. Attention : l’UC IPM rappelle qu’une pulvérisation autour des fondations **tue les ouvrières qui sortent, pas la colonie ni les reines**. La barrière ne remplace donc jamais l’appât ou le traitement du nid : elle les complète.'],
          ['Dans les **pavillons** de la petite couronne, c’est souvent la combinaison gagnante : gel appât à l’intérieur pour les ouvrières déjà entrées, traitement du nid dehors, barrière sur les points d’entrée. Nous laissons aussi les conseils d’aménagement utiles : végétation et paillage éloignés des murs, branches qui touchent la façade coupées.'],
          ['Les deux colonies les plus fréquentes dehors sont la **fourmi noire des jardins** (Lasius niger), dont une colonie compte de **5 000 à 15 000 individus** selon la saison d’après Wikipédia, et les petites fourmis brun foncé du genre **Tetramorium**, qui nichent volontiers sous les dalles et les pavés. La première essaime en **juillet et août**, souvent en fin de journée après un orage : c’est le moment où l’on découvre des centaines d’ailés sur la terrasse, et où le nid se repère le plus facilement.'],
        ],
        etapes: [
          ['Repérage des **entrées du nid** : joints de dalles, petits monticules de terre, fissures du soubassement.'],
          ['Application **dans les galeries**, zone tenue à l’écart des enfants et des animaux le temps indiqué par le technicien.'],
          ['Barrière ciblée sur les **seuils et passages** de tuyaux, pas sur tout le jardin.'],
        ],
      },
      {
        nom: 'Bois',
        titres: ['Fourmis charpentières : injection dans les galeries du bois et correction de l’humidité'],
        paras: [
          ['La **fourmi charpentière** (genre Camponotus) est la plus grande de nos fourmis : en France, les ouvrières de **Camponotus ligniperda** mesurent de 7 à 15 mm et la reine environ 19 mm. Elle **ne mange pas le bois**, contrairement aux termites, mais elle y creuse ses galeries. Elle s’installe de préférence dans le **bois humide ou abîmé** : poutre près d’une fuite, encadrement de fenêtre, lame de terrasse, souche.'],
          ['Le technicien localise les galeries grâce à la **sciure** rejetée (petits tas fins sous la boiserie), aux trous d’évacuation et aux ouvrières. Il **injecte** ensuite un insecticide professionnel directement dans les galeries, là où vivent la reine et le couvain, et traite les pistes qui mènent au bois.'],
          ['Sans correction de l’humidité, le bois reste attirant pour une nouvelle colonie. Nous vous indiquons **l’origine probable** de l’humidité (gouttière, fuite, joint de douche, condensation) et les bois à remplacer. Pour Camponotus ligniperda, l’essaimage a lieu surtout **entre mai et juin**, parfois jusqu’en août : des grandes fourmis ailées qui sortent d’une boiserie à cette période sont un signal d’alerte. En cas de doute entre fourmis et termites, l’inspection tranche : l’université du Kentucky rappelle que les ailés de fourmis ont une **taille étranglée**, des **antennes coudées** et des ailes avant plus longues que les ailes arrière, alors que les termites ont une taille épaisse et des ailes égales.'],
        ],
        etapes: [
          ['Repérage de la **sciure** et des trous d’évacuation, sondage du bois.'],
          ['**Injection** dans les galeries, au plus près du nid.'],
          ['Conseils sur l’**humidité** et les bois abîmés à remplacer.'],
        ],
        lien: { href: '/fourmis', label: 'Les 11 types de fourmis et leurs reines' },
      },
      {
        nom: 'Prévention',
        titres: ['Colmatage, rangement et suivi : fermer la porte aux colonies suivantes'],
        paras: [
          ['Une fois la colonie éliminée, il reste à **fermer les entrées**. L’université du Kentucky recommande de calfeutrer autour des **seuils de porte, des fenêtres et des passages de tuyaux et de câbles**. Le technicien vous montre les points précis à reboucher : joint de silicone, mastic, grille fine sur une aération, bas de porte.'],
          ['Le rangement compte autant que le produit : **sucre, miel, céréales et croquettes** dans des boîtes hermétiques, gamelles retirées la nuit, poubelle fermée, miettes essuyées. L’UC IPM conseille d’essuyer à l’**eau savonneuse** les fourmis qui entrent pour effacer leur piste odorante : utile **après** le traitement, mais à éviter autour des gouttes de gel pendant qu’il agit.'],
          ['Dans une **cuisine**, les points sensibles sont toujours les mêmes : le dessous de l’évier où passent les canalisations, l’arrière du lave-vaisselle et du réfrigérateur, la plinthe sous le plan de travail, le placard à épices et à sucre. Un joint de silicone refait autour d’un passage de tuyau ferme souvent la principale porte d’entrée. Quand le nid est dehors, une simple **bande de mastic** sous le seuil de la porte-fenêtre peut suffire à couper la piste une fois la colonie traitée.'],
          ['Pour les **restaurants, boulangeries, cuisines collectives** et commerces alimentaires, nous proposons un passage hors des heures de service, un **plan de lutte** écrit et une **attestation d’intervention** à présenter lors d’un contrôle. Le droit européen de l’hygiène alimentaire (paquet hygiène, règlement 852/2004) demande en effet une lutte efficace contre les organismes nuisibles ([plan de lutte d’un restaurant](/blog/restaurant-plan-lutte-nuisibles)).'],
        ],
        etapes: [
          ['Liste des **points d’entrée** à colmater, remise au client.'],
          ['Conseils de **rangement** adaptés à l’espèce (sucre, gras ou protéines).'],
          ['Passage de contrôle si besoin, **garantie d’un an**.'],
        ],
        lien: { href: '/professionnels', label: 'Nos interventions pour les professionnels' },
      },
    ],
  },
  signes: {
    titres: ['Fourmis {a} : 6 signes qui ne trompent pas'],
    intros: [
      'Quelques fourmis égarées en été ne justifient pas toujours un **traitement**. Ces six signes, en revanche, montrent qu’une **colonie est installée** chez vous ou juste à côté, et qu’il est temps d’appeler une **entreprise de désinsectisation** avant qu’elle ne grossisse.',
    ],
    points: [
      ['Une file continue vers la cuisine|Une **piste régulière**, toujours au même endroit, qui revient chaque jour après le ménage : les ouvrières suivent une trace chimique vers une source de nourriture. Le nid est proche, dans un mur, sous le carrelage ou au pied de la façade.'],
      ['Des fourmis ailées à l’intérieur|Les ailés sont les **futures reines et les mâles**. S’ils sortent d’une plinthe ou d’une fissure **dans la maison**, l’université du Kentucky le dit clairement : c’est le signe qu’un **nid est présent** à l’intérieur. Voir aussi notre article sur les [fourmis volantes dans la maison](/blog/fourmis-volantes-maison).'],
      ['De la sciure sous une boiserie|Un petit tas de **sciure fine** sous une poutre, un chambranle ou une lame de terrasse, parfois mêlé de débris d’insectes : c’est la signature d’une **fourmi charpentière** qui creuse ses galeries dans le bois.'],
      ['Des fourmis minuscules et jaunâtres, même en hiver|De très petites fourmis **jaune pâle** près des points d’eau, des prises ou des plinthes, actives en plein hiver dans un **immeuble chauffé** : on pense à la **fourmi pharaon**. Ne pulvérisez rien, sa colonie se divise quand on l’attaque.'],
      ['Des petits monticules entre les dalles|De la terre ou du sable fin qui remonte entre les **joints de dalles**, au pied d’un mur ou d’une marche : les ouvrières évacuent la terre de leurs galeries. Le nid est juste dessous.'],
      ['Des plantes couvertes de pucerons|Des fourmis qui montent et descendent d’un rosier ou d’un arbuste **couvert de pucerons** : elles les protègent pour récolter leur **miellat**. La **fourmi noire des jardins** est connue pour cet élevage, et la colonie finit souvent par entrer dans la maison.'],
    ],
  },
  risques: {
    titres: ['Pourquoi il ne faut pas laisser une colonie de fourmis s’installer'],
    cartes: [
      { t: 'Hygiène des aliments et des lieux de soins', v: ['Les ouvrières passent de la poubelle au plan de travail et **souillent les denrées**. Le risque est pris au sérieux en **milieu de soins** : selon une enquête de 1984 citée par Wikipédia, **un hôpital sur dix** en Angleterre était infesté par la **fourmi pharaon**. Dans un restaurant ou une cuisine collective, une infestation peut aussi poser problème lors d’un **contrôle d’hygiène**.'] },
      { t: 'Le bois de la maison abîmé', v: ['La **fourmi charpentière** ne mange pas le bois mais elle le **creuse** pour y loger sa colonie. L’UC IPM précise qu’elle peut causer des **dégâts importants**. L’université du Kentucky note qu’une colonie met souvent **des années** avant de produire des ailés : quand ils apparaissent, les galeries existent depuis longtemps. Plus on attend, plus il y a de bois à remplacer.'] },
      { t: 'Une colonie qui se divise et s’étend', v: ['Certaines espèces, comme la **fourmi pharaon**, se multiplient par **bourgeonnement** : des groupes d’ouvrières partent avec de jeunes reines fonder de **nouveaux nids**. Un insecticide en spray accélère cette dispersion, dans votre logement puis chez les voisins. En **immeuble**, un foyer non traité devient vite l’affaire de toute la copropriété.'] },
    ],
  },
  erreurs: {
    titres: ['Fourmis {a} : les 6 erreurs qui relancent l’infestation'],
    items: [
      ['Pulvériser une bombe insecticide|Le spray tue les ouvrières visibles, **jamais la reine**. L’université du Kentucky résume l’erreur la plus courante : ne traiter que les fourmis qu’on voit. Les fumigènes font pire : très peu de produit pénètre dans les fissures, et les insectes **s’enfoncent plus loin** dans les murs.'],
      ['Compter sur le vinaigre ou le marc de café|Le **vinaigre blanc** efface la piste chimique pour quelques heures, le **marc de café** ou la cannelle peuvent les détourner un temps. Mais aucun de ces remèdes n’atteint **le nid ni la reine** : la colonie trace une nouvelle piste un peu plus loin, et le problème se déplace au lieu de disparaître.'],
      ['Laver les pistes autour du gel|Pendant que l’appât agit, nettoyer ou pulvériser autour des gouttes **empêche les ouvrières de s’en nourrir**. L’université du Kentucky le recommande explicitement : aucun insecticide ni produit ménager autour des appâts. Attendez la fin du traitement pour reprendre le grand ménage.'],
      ['Mélanger appât du commerce et spray|Poser une boîte appât puis pulvériser à côté, c’est **annuler l’appât**. Et un appât mal choisi (sucré pour une fourmi qui cherche des protéines) reste intact pendant que la colonie grossit. C’est souvent après ces essais qu’on appelle un exterminateur, face à une colonie **déjà divisée**.'],
      ['Oublier l’humidité et le bois abîmé|Traiter des **fourmis charpentières** sans réparer la fuite ou remplacer le bois pourri, c’est laisser la place libre à la colonie suivante. Le traitement doit toujours être suivi de la **correction de l’humidité**.'],
      ['Laisser la nourriture à disposition|Gamelles pleines toute la nuit, sucre dans un paquet ouvert, poubelle sans couvercle : tant que les ouvrières trouvent à manger **facilement**, l’appât est moins attractif et la colonie reste. Le rangement fait partie du traitement.'],
    ],
  },
  garantie: {
    accroches: ['Les fourmis reviennent dans l’année ? **Nous revenons, sans frais.**'],
    texte: 'Notre **société de désinsectisation** garantit ses traitements contre les fourmis {a} pendant **1 an**, avec un **résultat en général visible sous 48 h**. Pour un résultat durable, suivez nos consignes : ne pas laver autour des gouttes de gel pendant qu’il agit, ranger les aliments sucrés, colmater les entrées signalées par le technicien.',
  },
  quiPaie: {
    titres: ['Fourmis {a} : qui doit payer le traitement ?'],
    intros: [
      'Locataire, propriétaire, syndic ou exploitant : la réponse dépend de **votre statut** et de **l’origine** des fourmis. Voici les règles générales, à vérifier selon votre bail et votre règlement de copropriété {a}.',
    ],
    cartes: [
      { t: 'Vous êtes locataire', v: ['Selon service-public.fr, un logement décent est un logement qui **n’est pas infesté par des animaux nuisibles** ou des parasites. Si une colonie était déjà là **à votre arrivée** ou vient d’un défaut du bâtiment (fissures, bois pourri, fuite), prévenez le bailleur **par écrit**, avec photos et date. Une invasion passagère liée à l’usage courant reste en général à votre charge.'], court: 'Colonie présente **à l’arrivée** ou liée au bâti : écrivez au bailleur.' },
      { t: 'Propriétaire ou copropriété', v: ['Le propriétaire fait traiter son logement et corrige les causes liées au bâti (humidité, bois abîmé, fissures). Si les fourmis viennent des **parties communes** (cour, local poubelles, gaines, caves) ou touchent **plusieurs logements**, c’est au **syndic** d’organiser, avec une entreprise de traitement des nuisibles, une intervention coordonnée : traiter un seul appartement laisse la colonie passer chez le voisin.'], court: 'Parties communes ou plusieurs logements : le **syndic** organise le traitement.' },
      { t: 'Restaurant, commerce alimentaire', v: ['L’**exploitant** est responsable de la lutte contre les nuisibles dans ses locaux : le paquet hygiène européen (règlement 852/2004) s’applique à tous les exploitants du secteur alimentaire. Nous intervenons **hors des heures de service**, avec un plan de lutte, un registre et une **attestation d’intervention**.'], court: 'L’**exploitant** fait traiter, avec plan de lutte et attestation.' },
    ],
    lien: '/blog/nuisibles-location-copropriete-qui-paie',
    note: 'Informations générales, qui ne remplacent pas un conseil juridique. Sources : service-public.fr (logement décent) ; règlement (CE) n° 852/2004 (paquet hygiène).',
  },
}
