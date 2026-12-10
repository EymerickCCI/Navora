export interface ResultatFinancement {
  capital: number
  mensualite: number
  coutTotal: number
  interets: number
}

// Mensualité d'un prêt à taux fixe : M = C × r / (1 - (1 + r)^-n), avec r = taux / 12 / 100
export function calculerFinancement(prix: number, apport: number, mois: number, tauxAnnuel: number): ResultatFinancement {
  const capital = Math.max(prix - apport, 0)
  if (capital === 0 || mois <= 0) return { capital: 0, mensualite: 0, coutTotal: 0, interets: 0 }

  const r = tauxAnnuel / 12 / 100
  const mensualite = r === 0 ? capital / mois : (capital * r) / (1 - Math.pow(1 + r, -mois))
  const coutTotal = mensualite * mois

  return { capital, mensualite, coutTotal, interets: coutTotal - capital }
}
