import type { Option } from '@/interfaces'

export const couleurs: Option[] = [
  { id: 'blanc', label: 'Blanc', price: 0, hex: '#F2F0EA' },
  { id: 'bleu-marine', label: 'Bleu marine', price: 0, hex: '#1F3350' },
  { id: 'gris', label: 'Gris', price: 0, hex: '#6E7681' },
  { id: 'champagne', label: 'Champagne', price: 0, hex: '#CDBB97' },
]

export const motorisations: Option[] = [
  { id: 'standard', label: 'Standard', price: 0 },
  { id: 'performance', label: 'Performance', price: 25_000 },
  { id: 'premium', label: 'Premium', price: 45_000 },
]

export const amenagements: Option[] = [
  { id: 'contemporain', label: 'Contemporain', price: 0 },
  { id: 'prestige', label: 'Prestige', price: 12_000 },
  { id: 'excellence', label: 'Excellence', price: 25_000 },
]

export const equipements: Option[] = [
  { id: 'audio', label: 'Système audio', price: 3_500 },
  { id: 'climatisation', label: 'Climatisation avancée', price: 5_000 },
  { id: 'solaire', label: 'Panneaux solaires', price: 8_000 },
  { id: 'gps', label: 'GPS professionnel', price: 4_500 },
]
