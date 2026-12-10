import { reactive, computed, watch } from 'vue'

const KEY = 'navora-config'
const state = reactive(JSON.parse(localStorage.getItem(KEY) ?? 'null') ?? {
  model: 'navora-42', color: 'blanc', engine: 'standard', interior: 'contemporain', equipments: [] as string[], step: 1,
})

watch(state, (s) => localStorage.setItem(KEY, JSON.stringify(s)), { deep: true })

export function useConfigurator() {
  // computed : yacht, optionsTotal, total, lines (détail tarifaire)
  // actions : setModel, toggleEquipment, next, prev, goTo, reset
  return { state /* , ... */ }
}