import type { ModelId, Yacht } from '@/interfaces'

// Longueur en mètres, vitesse en nœuds, autonomie en milles nautiques, prix en € HT
export const yachts: Yacht[] = [
  {
    id: 'navora-42',
    name: 'NAVORA 42',
    length: 13,
    basePrice: 420_000,
    guests: 8,
    cabins: 2,
    maxSpeed: 36,
    range: 250,
    category: 'Day-boat',
    tagline: 'Le day-boat des criques.',
    description: "Vif et compact : deux cabines, un cockpit ouvert sur l'eau, taillé pour les escapades à la journée.",
    image: '/images/Navora 42 au coucher du soleil.png',
    gallery: ['/images/Navora 42 au coucher du soleil.png', '/images/Plan horizontal.png', '/images/Yacht vue aérienne.png'],
  },
  {
    id: 'navora-55',
    name: 'NAVORA 55',
    length: 17,
    basePrice: 780_000,
    guests: 10,
    cabins: 3,
    maxSpeed: 34,
    range: 300,
    category: 'Croisière',
    tagline: "Le point d'équilibre de la gamme.",
    description: "Le point d'équilibre de la gamme : trois cabines, un fly-bridge abrité, une semaine d'autonomie entre deux escales.",
    image: '/images/Navora 55 au coucher du soleil.png',
    gallery: ['/images/Navora 55 au coucher du soleil.png', '/images/Plan horizontal 2.png', '/images/Yacht vue aérienne 2.png'],
  },
  {
    id: 'navora-68',
    name: 'NAVORA 68',
    length: 21,
    basePrice: 1_250_000,
    guests: 12,
    cabins: 4,
    maxSpeed: 30,
    range: 420,
    category: 'Grande croisière',
    tagline: 'Le vaisseau amiral.',
    description: "Le vaisseau amiral : quatre cabines, un pont supérieur ouvert et l'autonomie pour traverser sans escale.",
    image: '/images/Navire de luxe NAVORA 68 au coucher du soleil.png',
    gallery: ['/images/Navire de luxe NAVORA 68 au coucher du soleil.png', '/images/Plan horizontal 3.png', '/images/Yacht vue aérienne.png'],
  },
]

export function trouverYacht(id: string): Yacht | undefined {
  return yachts.find((yacht) => yacht.id === (id as ModelId))
}
