import type { Yacht } from '@/interfaces'

// 780000 → « 780 000 € »
export function formatPrix(montant: number): string {
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(montant)
}

// 4.1 → « 4,1 » ; 1400 → « 1 400 »
export function formatNombre(valeur: number, decimales = 0): string {
  return valeur.toLocaleString('fr-FR', { minimumFractionDigits: decimales, maximumFractionDigits: decimales })
}

// Fiche technique complète d'un modèle, dans l'ordre d'affichage
export function ficheTechnique(yacht: Yacht) {
  return [
    { label: 'Longueur', valeur: `${formatNombre(yacht.length, 1)} m` },
    { label: 'Largeur', valeur: `${formatNombre(yacht.width, 1)} m` },
    { label: "Tirant d'eau", valeur: `${formatNombre(yacht.draft, 1)} m` },
    { label: 'Déplacement', valeur: `${yacht.displacement} t` },
    { label: 'Cabines', valeur: `${yacht.cabins}${yacht.crewCabin ? ' + équipage' : ''}` },
    { label: 'Couchages', valeur: `${yacht.berths}${yacht.crewBerths ? ` + ${yacht.crewBerths}` : ''}` },
    { label: 'Vitesse max.', valeur: `${yacht.maxSpeed} nœuds` },
    { label: 'Croisière', valeur: `${yacht.cruiseSpeed} nœuds` },
    { label: 'Autonomie', valeur: `${yacht.range} milles` },
    { label: 'Carburant', valeur: `${formatNombre(yacht.fuel)} l` },
  ]
}
