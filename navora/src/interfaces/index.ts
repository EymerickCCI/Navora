export type ModelId = 'navora-42' | 'navora-55' | 'navora-68'

export interface Yacht {
  id: ModelId; name: string; length: number; basePrice: number
  guests: number; cabins: number; maxSpeed: number; range: number
  category: string; tagline: string; description: string; image: string; gallery: string[]
}

export interface Option { id: string; label: string; price: number; image?: string; hex?: string }
