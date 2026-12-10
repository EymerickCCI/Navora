export interface Solution { numero: string; titre: string; texte: string; details: { label: string; valeur: string }[] }
export interface EtapeParcours { titre: string; texte: string }
export interface Question { question: string; reponse: string }

export const solutions: Solution[] = [
  {
    numero: 'I',
    titre: 'Crédit maritime',
    texte: 'Vous êtes propriétaire dès la livraison. La solution la plus simple pour un usage privé.',
    details: [
      { label: 'Durée', valeur: '5 à 20 ans' },
      { label: 'Apport', valeur: 'dès 20 %' },
      { label: 'Pour', valeur: 'particuliers' },
    ],
  },
  {
    numero: 'II',
    titre: "Location avec option d'achat",
    texte: "Des loyers maîtrisés et la liberté de lever l'option, de restituer ou de changer de modèle en fin de contrat.",
    details: [
      { label: 'Durée', valeur: '3 à 10 ans' },
      { label: 'Apport', valeur: 'premier loyer majoré' },
      { label: 'Pour', valeur: 'particuliers' },
    ],
  },
  {
    numero: 'III',
    titre: 'Crédit-bail professionnel',
    texte: "Pour les sociétés et l'usage mixte. Le traitement comptable et fiscal se valide avec votre conseil.",
    details: [
      { label: 'Durée', valeur: '4 à 12 ans' },
      { label: 'Apport', valeur: 'selon dossier' },
      { label: 'Pour', valeur: 'sociétés' },
    ],
  },
]

export const parcours: EtapeParcours[] = [
  { titre: 'Simulation', texte: 'Estimez votre mensualité en ligne, à partir de votre configuration.' },
  { titre: 'Rendez-vous', texte: 'Un conseiller étudie votre projet avec vous, au chantier ou en visio.' },
  { titre: 'Étude du dossier', texte: 'Nos partenaires bancaires répondent en trois semaines environ.' },
  { titre: 'Signature & livraison', texte: 'Le financement est débloqué au rythme de la construction.' },
]

export const questions: Question[] = [
  {
    question: 'Quel apport minimum faut-il prévoir ?',
    reponse:
      "En crédit maritime, nos partenaires demandent en général 20 % du prix. En location avec option d'achat, un premier loyer majoré remplace l'apport.",
  },
  {
    question: "Puis-je financer les options et l'équipement ?",
    reponse:
      "Oui. Le financement porte sur le prix total de votre configuration : motorisation, aménagement et équipements compris.",
  },
  {
    question: 'Le yacht sert-il de garantie ?',
    reponse:
      "Le plus souvent, oui : le prêteur inscrit une hypothèque maritime sur le navire, levée à la fin du remboursement.",
  },
  {
    question: 'Peut-on rembourser par anticipation ?',
    reponse:
      "Oui, partiellement ou en totalité. Des indemnités peuvent s'appliquer selon le contrat, votre conseiller vous les précise avant signature.",
  },
  {
    question: 'Quels documents préparer ?',
    reponse:
      "Une pièce d'identité, vos trois derniers avis d'imposition, vos relevés de compte récents et, pour une société, les derniers bilans.",
  },
]
