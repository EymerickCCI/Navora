import { jsPDF } from 'jspdf'
import type { Yacht, Option } from '@/interfaces'
import { formatNombre } from '@/utils/format'

export interface DonneesFiche {
  yacht: Yacht
  couleur: Option
  lignes: { poste: string; choix: string; prix: number }[]
  optionsTotal: number
  total: number
}

const NAVY: [number, number, number] = [11, 25, 41]
const GOLD: [number, number, number] = [138, 106, 46]
const SLATE: [number, number, number] = [90, 100, 112]

// Intl ajoute des espaces insécables fines que les polices de base de jsPDF n'affichent pas
const euros = (n: number) => `${formatNombre(Math.round(n)).replace(/\s/g, ' ')} EUR`

// Charge la photo et la réduit en JPEG pour garder un PDF léger
async function chargerImage(src: string): Promise<string | null> {
  try {
    const img = new Image()
    img.src = src
    await img.decode()
    const canvas = document.createElement('canvas')
    canvas.width = 1200
    canvas.height = Math.round((img.height / img.width) * 1200)
    canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height)
    return canvas.toDataURL('image/jpeg', 0.82)
  } catch {
    return null
  }
}

export async function genererFichePdf(d: DonneesFiche) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' })
  const marge = 18
  const largeur = 210 - marge * 2
  let y = 0

  // En-tête navy avec le logo
  doc.setFillColor(...NAVY)
  doc.rect(0, 0, 210, 30, 'F')
  doc.setDrawColor(198, 161, 91)
  doc.setLineWidth(0.4)
  doc.line(marge, 17, marge + 8, 17)
  doc.circle(marge + 4, 15.5, 2.2, 'S')
  doc.setFont('times', 'normal')
  doc.setFontSize(18)
  doc.setTextColor(255, 255, 255)
  doc.text('N A V O R A', marge + 12, 18)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(8)
  doc.setTextColor(198, 161, 91)
  doc.text('FICHE DE CONFIGURATION', 210 - marge, 18, { align: 'right' })

  // Titre
  y = 46
  doc.setFont('times', 'normal')
  doc.setFontSize(28)
  doc.setTextColor(...NAVY)
  doc.text(`Votre ${d.yacht.name}`, marge, y)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(9)
  doc.setTextColor(...SLATE)
  doc.text(`${d.yacht.category} · ${formatNombre(d.yacht.length, 1)} m · générée le ${new Date().toLocaleDateString('fr-FR')}`, marge, y + 7)

  // Photo
  y += 14
  const photo = await chargerImage(d.yacht.image)
  if (photo) {
    const h = largeur * (941 / 1672)
    doc.addImage(photo, 'JPEG', marge, y, largeur, h)
    y += h + 10
  }

  // Caractéristiques
  const caracteristiques = [
    ['Longueur', `${formatNombre(d.yacht.length, 1)} m`],
    ['Cabines', String(d.yacht.cabins)],
    ['Invités', String(d.yacht.guests)],
    ['Vitesse max.', `${d.yacht.maxSpeed} noeuds`],
    ['Autonomie', `${d.yacht.range} milles`],
  ]
  const col = largeur / caracteristiques.length
  caracteristiques.forEach(([label, valeur], i) => {
    const x = marge + i * col
    doc.setFontSize(7)
    doc.setTextColor(...SLATE)
    doc.text(label!.toUpperCase(), x, y)
    doc.setFont('times', 'normal')
    doc.setFontSize(14)
    doc.setTextColor(...NAVY)
    doc.text(valeur!, x, y + 7)
    doc.setFont('helvetica', 'normal')
  })
  y += 18

  // Détail tarifaire
  doc.setFontSize(7)
  doc.setTextColor(...GOLD)
  doc.text('DÉTAIL TARIFAIRE HT', marge, y)
  y += 4
  const ligne = (poste: string, choix: string, prix: string, gras = false) => {
    doc.setDrawColor(220, 220, 220)
    doc.setLineWidth(0.2)
    doc.line(marge, y, marge + largeur, y)
    y += 6
    doc.setFont('helvetica', gras ? 'bold' : 'normal')
    doc.setFontSize(9)
    doc.setTextColor(...SLATE)
    doc.text(poste, marge, y)
    doc.setTextColor(...NAVY)
    doc.text(choix, marge + 45, y)
    doc.text(prix, marge + largeur, y, { align: 'right' })
    y += 3
  }
  ligne('Modèle', d.yacht.name, euros(d.yacht.basePrice))
  for (const l of d.lignes) ligne(l.poste, l.choix, l.prix ? `+ ${euros(l.prix)}` : 'Inclus')
  ligne('Total options', '', euros(d.optionsTotal), true)

  // Total
  y += 6
  doc.setFillColor(...NAVY)
  doc.rect(marge, y, largeur, 22, 'F')
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(7)
  doc.setTextColor(198, 161, 91)
  doc.text('PRIX TOTAL HT', marge + 8, y + 9)
  doc.setFont('times', 'normal')
  doc.setFontSize(20)
  doc.setTextColor(255, 255, 255)
  doc.text(euros(d.total), marge + largeur - 8, y + 14, { align: 'right' })

  // Pied de page
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(7)
  doc.setTextColor(...SLATE)
  doc.text('Prix indicatifs hors taxes, hors transport et mise à l\'eau. NAVORA - marque fictive, projet pédagogique.', marge, 287)

  doc.save(`NAVORA-${d.yacht.id}-configuration.pdf`)
}
