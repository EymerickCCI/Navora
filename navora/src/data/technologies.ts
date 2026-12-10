export interface Chiffre { valeur: string; unite: string; legende: string }

// x et y : position de la pastille sur le profil du yacht, en % de la largeur et de la hauteur
export interface Systeme { numero: string; nom: string; titre: string; texte: string; points: string[]; x: number; y: number }

export interface Engagement { titre: string; texte: string }

export const chiffres: Chiffre[] = [
  { valeur: '42', unite: 'dB', legende: 'au salon à 20 nœuds' },
  { valeur: '-18', unite: '%', legende: 'de consommation en croisière' },
  { valeur: '90', unite: '%', legende: 'de roulis en moins' },
  { valeur: '30', unite: 'ans', legende: 'de durée de vie visée' },
]

export const systemes: Systeme[] = [
  {
    numero: '01',
    nom: 'Carène à redans',
    titre: 'Carène à redans',
    texte:
      "Deux redans transversaux injectent de l'air sous la coque : moins de traînée, une assiette plus stable et une consommation réduite à vitesse de croisière.",
    points: ['Assiette constante de 0 à 30 nœuds', 'Passage dans le clapot sans tossage', 'Carène commune aux trois modèles'],
    x: 64,
    y: 86,
  },
  {
    numero: '02',
    nom: 'Moteurs suspendus',
    titre: 'Moteurs suspendus',
    texte:
      'Les moteurs reposent sur des silentblocs à double étage, dans un compartiment isolé par 80 mm de laine minérale et des membranes acoustiques.',
    points: ['Échappements immergés à basse vitesse', "Lignes d'arbre sur paliers élastiques", 'Accès moteur par trappe de cockpit'],
    x: 20,
    y: 72,
  },
  {
    numero: '03',
    nom: 'Gyroscope',
    titre: 'Stabilisation gyroscopique',
    texte:
      'Un gyroscope logé sous le salon réduit le roulis au mouillage comme en route. Il se lance depuis le poste de pilotage en quelques minutes.',
    points: ["Roulis réduit jusqu'à 90 %", 'Silencieux, sans appendice sous la coque', 'De série sur le NAVORA 68'],
    x: 44,
    y: 76,
  },
  {
    numero: '04',
    nom: 'Pilotage intégré',
    titre: 'Pilotage intégré',
    texte:
      "Un seul écran pour la navigation, la vidéo, l'énergie et les alarmes. Un joystick d'accostage et le positionnement dynamique rendent les manœuvres de port sereines.",
    points: ["Joystick d'accostage", 'Positionnement dynamique', "Suivi à distance depuis l'application"],
    x: 55,
    y: 33,
  },
  {
    numero: '05',
    nom: 'Isolation acoustique',
    titre: 'Isolation acoustique',
    texte:
      'Planchers flottants, vitrages feuilletés et cloisons doublées : le bruit des moteurs ne monte pas dans les espaces de vie. 42 dB au salon à 20 nœuds.',
    points: ['Planchers flottants sur plots élastomère', 'Vitrages feuilletés acoustiques', 'Cloisons doublées entre les cabines'],
    x: 60,
    y: 48,
  },
]

export const engagements: Engagement[] = [
  {
    titre: 'Carburant HVO',
    texte: 'Toutes nos motorisations acceptent le HVO, un carburant renouvelable qui réduit fortement les émissions.',
  },
  {
    titre: 'Hybride en 2027',
    texte: "Une version hybride parallèle du NAVORA 55 permettra d'entrer et sortir du port en mode électrique.",
  },
  {
    titre: 'Matériaux tracés',
    texte: 'Bois certifiés, résines biosourcées pour les contre-moules, cuirs tannés en Europe.',
  },
]
