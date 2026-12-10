export type ModelId = 'navora-42' | 'navora-55' | 'navora-68'

// Longueurs en mètres, vitesses en nœuds, autonomie en milles, déplacement en tonnes, carburant en litres, prix en € HT
export interface Yacht {
  id: ModelId; name: string; category: string
  length: number; width: number; draft: number; displacement: number
  cabins: number; crewCabin: boolean; berths: number; crewBerths: number; guests: number
  maxSpeed: number; cruiseSpeed: number; range: number; fuel: number
  basePrice: number
  tagline: string; description: string; lead: string; details: string; features: string[]
  image: string; gallery: string[]
}

export interface Option { id: string; label: string; price: number; description?: string; image?: string; hex?: string }
