import { reactive, computed, watch } from 'vue'
import type { ModelId } from '@/interfaces'
import { yachts, trouverYacht } from '@/data/yacht'
import { couleurs, motorisations, amenagements, equipements } from '@/data/options'

export const etapes = ['Modèle', 'Couleur', 'Motorisation', 'Intérieur', 'Équipements', 'Récapitulatif'] as const

interface EtatConfig {
  model: ModelId
  color: string
  engine: string
  interior: string
  equipments: string[]
  step: number
}

const KEY = 'navora-config'
const defaut: EtatConfig = { model: 'navora-42', color: 'blanc', engine: 'standard', interior: 'contemporain', equipments: [], step: 1 }

// État déclaré hors de la fonction : il est partagé par tous les composants qui appellent useConfigurator()
const state = reactive<EtatConfig>({ ...defaut, ...JSON.parse(localStorage.getItem(KEY) ?? 'null') })

watch(state, (s) => localStorage.setItem(KEY, JSON.stringify(s)), { deep: true })

export function useConfigurator() {
  const yacht = computed(() => trouverYacht(state.model) ?? yachts[0]!)
  const couleur = computed(() => couleurs.find((c) => c.id === state.color) ?? couleurs[0]!)
  const motorisation = computed(() => motorisations.find((m) => m.id === state.engine) ?? motorisations[0]!)
  const amenagement = computed(() => amenagements.find((a) => a.id === state.interior) ?? amenagements[0]!)
  const equipementsChoisis = computed(() => equipements.filter((e) => state.equipments.includes(e.id)))

  // Détail tarifaire : une ligne par poste (les équipements une ligne chacun)
  const lines = computed(() => [
    { poste: 'Couleur de coque', choix: couleur.value.label, prix: couleur.value.price },
    { poste: 'Motorisation', choix: motorisation.value.label, prix: motorisation.value.price },
    { poste: 'Intérieur', choix: amenagement.value.label, prix: amenagement.value.price },
    ...equipementsChoisis.value.map((e, i) => ({ poste: i === 0 ? 'Équipements' : '', choix: e.label, prix: e.price })),
  ])

  const optionsTotal = computed(() => lines.value.reduce((somme, l) => somme + l.prix, 0))
  const total = computed(() => yacht.value.basePrice + optionsTotal.value)

  function setModel(id: string) {
    if (trouverYacht(id)) state.model = id as ModelId
  }
  function toggleEquipment(id: string) {
    const i = state.equipments.indexOf(id)
    if (i === -1) state.equipments.push(id)
    else state.equipments.splice(i, 1)
  }
  function goTo(step: number) {
    state.step = Math.min(Math.max(step, 1), etapes.length)
  }
  const next = () => goTo(state.step + 1)
  const prev = () => goTo(state.step - 1)
  function reset() {
    Object.assign(state, { ...defaut, equipments: [] })
  }

  return {
    state, yacht, couleur, motorisation, amenagement, equipementsChoisis,
    lines, optionsTotal, total,
    setModel, toggleEquipment, next, prev, goTo, reset,
  }
}
