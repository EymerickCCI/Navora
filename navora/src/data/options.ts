import type { Option } from '@/interfaces'

export const couleurs: Option[] = [
  { id: 'blanc', label: 'Blanc', price: 0, hex: '#F2F0EA' },
  { id: 'bleu-marine', label: 'Bleu marine', price: 0, hex: '#1F3350' },
  { id: 'gris', label: 'Gris', price: 0, hex: '#6E7681' },
  { id: 'champagne', label: 'Champagne', price: 0, hex: '#CDBB97' },
]

export const motorisations: Option[] = [
  { id: 'standard', label: 'Standard', price: 0, description: 'Deux moteurs diesel, le juste équilibre entre vitesse et sobriété.' },
  { id: 'performance', label: 'Performance', price: 25_000, description: 'Puissance accrue et réponse plus vive, pour les traversées rapides.' },
  { id: 'premium', label: 'Premium', price: 45_000, description: 'Motorisation la plus puissante, joystick d\'accostage et insonorisation renforcée.' },
]

export const amenagements: Option[] = [
  { id: 'contemporain', label: 'Contemporain', price: 0, description: 'Chêne clair, tissus lin et laine, lignes épurées.' },
  { id: 'prestige', label: 'Prestige', price: 12_000, description: 'Noyer, cuir pleine fleur et éclairage indirect.' },
  { id: 'excellence', label: 'Excellence', price: 25_000, description: 'Teck massif, cuir sur mesure et finitions laiton brossé.' },
]

export const equipements: Option[] = [
  { id: 'audio', label: 'Système audio', price: 3_500, description: 'Son haute fidélité dans le salon et au cockpit.' },
  { id: 'climatisation', label: 'Climatisation avancée', price: 5_000, description: 'Régulation indépendante dans chaque cabine.' },
  { id: 'solaire', label: 'Panneaux solaires', price: 8_000, description: 'Intégrés au hard-top, pour rester au mouillage sans groupe.' },
  { id: 'gps', label: 'GPS professionnel', price: 4_500, description: 'Cartographie, radar et pilote automatique couplés.' },
]
