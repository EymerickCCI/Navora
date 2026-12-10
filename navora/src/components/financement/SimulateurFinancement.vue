<script setup lang="ts">
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { Chart, DoughnutController, ArcElement, Tooltip } from 'chart.js'
import { calculerFinancement } from '@/composables/finance'
import { useConfigurator } from '@/composables/configurateur'
import { yachts } from '@/data/yacht'
import { formatPrix, formatNombre } from '@/utils/format'

Chart.register(DoughnutController, ArcElement, Tooltip)

const route = useRoute()
const { total, yacht } = useConfigurator()
const prixUrl = Number(route.query.prix)
const depuisConfig = !(prixUrl > 0)

const prix = ref(depuisConfig ? total.value : prixUrl)
const apport = ref(Math.round((prix.value * 0.2) / 1000) * 1000)
const duree = ref(180)
const taux = ref(4.2)

const durees = [60, 120, 180, 240]

const raccourcis = computed(() => [
  { label: `Ma configuration`, valeur: total.value },
  ...yachts.map((y) => ({ label: y.name, valeur: y.basePrice })),
])

function choisirPrix(valeur: number) {
  prix.value = valeur
  apport.value = Math.round((valeur * 0.2) / 1000) * 1000
}

watch(prix, (p) => {
  if (apport.value > p) apport.value = p
})

const resultat = computed(() => calculerFinancement(prix.value, apport.value, duree.value, taux.value))
const pourcentageApport = computed(() => (prix.value > 0 ? Math.round((apport.value / prix.value) * 100) : 0))
const sansCredit = computed(() => resultat.value.capital === 0)

const canvas = ref<HTMLCanvasElement | null>(null)
let graphique: Chart<'doughnut'> | null = null

const legende = computed(() => [
  { label: 'Apport', valeur: Math.min(apport.value, prix.value), couleur: '#8A929B' },
  { label: 'Capital emprunté', valeur: resultat.value.capital, couleur: '#C6A15B' },
  { label: 'Intérêts', valeur: resultat.value.interets, couleur: '#F5F3EE' },
])

onMounted(() => {
  if (!canvas.value) return
  graphique = new Chart(canvas.value, {
    type: 'doughnut',
    data: {
      labels: legende.value.map((l) => l.label),
      datasets: [{ data: legende.value.map((l) => l.valeur), backgroundColor: legende.value.map((l) => l.couleur), borderWidth: 0 }],
    },
    options: {
      cutout: '78%',
      responsive: true,
      maintainAspectRatio: true,
      animation: { duration: 400 },
      plugins: { tooltip: { callbacks: { label: (c) => ` ${c.label} : ${formatPrix(c.parsed)}` } } },
    },
  })
})

watch(legende, (l) => {
  if (!graphique) return
  graphique.data.datasets[0]!.data = l.map((x) => x.valeur)
  graphique.update()
})

onBeforeUnmount(() => graphique?.destroy())
</script>

<template>
  <section id="simulateur" class="scroll-mt-20 bg-navy py-18 text-white lg:py-30" aria-labelledby="simulateur-titre">
    <div class="mx-auto grid max-w-[1440px] gap-14 px-6 lg:grid-cols-12 lg:gap-8 lg:px-20">
      <div class="lg:col-span-5">
        <p class="text-xs font-medium uppercase tracking-[0.2em] text-gold">Simulateur</p>
        <h2 id="simulateur-titre" class="mt-6 font-serif text-[34px] font-light leading-[1.15] lg:text-[53px]">
          Votre {{ depuisConfig ? yacht.name : 'NAVORA' }},<br /><em>mois après mois.</em>
        </h2>
        <p class="mt-6 max-w-md leading-relaxed text-slate">
          Ajustez le prix, l'apport, la durée et le taux. {{ depuisConfig ? 'Le prix est repris de votre configuration.' : '' }}
        </p>

        <div class="mt-12 flex flex-col gap-10">
          <div>
            <div class="flex items-baseline justify-between gap-4">
              <label for="sim-prix" class="text-[11px] font-medium uppercase tracking-[0.2em] text-slate">Prix HT</label>
              <span class="font-serif text-2xl">{{ formatPrix(prix) }}</span>
            </div>
            <input id="sim-prix" v-model.number="prix" type="range" min="100000" max="2000000" step="5000" class="mt-4 w-full accent-gold" />
            <div class="mt-4 flex flex-wrap gap-2">
              <button
                v-for="r in raccourcis"
                :key="r.label"
                type="button"
                class="cursor-pointer border px-3 py-1.5 text-xs transition-colors"
                :class="prix === r.valeur ? 'border-gold text-gold' : 'border-white/12 text-white/70 hover:border-white/40'"
                @click="choisirPrix(r.valeur)"
              >
                {{ r.label }}
              </button>
            </div>
          </div>

          <div>
            <div class="flex items-baseline justify-between gap-4">
              <label for="sim-apport" class="text-[11px] font-medium uppercase tracking-[0.2em] text-slate">
                Apport <span class="normal-case tracking-normal">({{ pourcentageApport }} %)</span>
              </label>
              <span class="font-serif text-2xl">{{ formatPrix(apport) }}</span>
            </div>
            <input id="sim-apport" v-model.number="apport" type="range" min="0" :max="prix" step="5000" class="mt-4 w-full accent-gold" />
          </div>

          <fieldset>
            <legend class="text-[11px] font-medium uppercase tracking-[0.2em] text-slate">Durée</legend>
            <div class="mt-4 grid grid-cols-4 gap-2">
              <label
                v-for="d in durees"
                :key="d"
                class="cursor-pointer border py-3 text-center text-sm transition-colors has-checked:border-gold has-checked:text-gold has-focus-visible:outline has-focus-visible:outline-gold"
                :class="duree === d ? '' : 'border-white/12 text-white/70 hover:border-white/40'"
              >
                <input v-model.number="duree" type="radio" name="duree" :value="d" class="sr-only" />
                {{ d / 12 }} ans
              </label>
            </div>
          </fieldset>

          <div>
            <div class="flex items-baseline justify-between gap-4">
              <label for="sim-taux" class="text-[11px] font-medium uppercase tracking-[0.2em] text-slate">Taux nominal annuel</label>
              <span class="font-serif text-2xl">{{ formatNombre(taux, 1) }} %</span>
            </div>
            <input id="sim-taux" v-model.number="taux" type="range" min="0" max="10" step="0.1" class="mt-4 w-full accent-gold" />
          </div>
        </div>
      </div>

      <div class="bg-ocean p-6 sm:p-12 lg:col-span-6 lg:col-start-7" aria-live="polite">
        <p class="text-[11px] font-medium uppercase tracking-[0.2em] text-slate">Mensualité estimée</p>
        <p class="mt-4 font-serif font-light leading-none">
          <span class="text-[56px] lg:text-[80px]">{{ formatPrix(resultat.mensualite) }}</span>
          <span class="ml-2 font-sans text-sm text-slate">/ mois</span>
        </p>
        <p v-if="sansCredit" class="mt-4 text-sm text-gold">L'apport couvre le prix : aucun crédit n'est nécessaire.</p>

        <div class="mt-10 grid items-center gap-10 sm:grid-cols-2">
          <div class="relative mx-auto w-full max-w-[220px]">
            <canvas ref="canvas" role="img" aria-label="Répartition entre apport, capital emprunté et intérêts"></canvas>
            <div class="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
              <span class="text-[10px] uppercase tracking-[0.2em] text-slate">Coût total</span>
              <span class="mt-1 font-serif text-2xl">{{ formatPrix(apport + resultat.coutTotal) }}</span>
            </div>
          </div>
          <dl class="text-sm">
            <div v-for="item in legende" :key="item.label" class="flex items-center justify-between gap-4 border-t border-white/12 py-3">
              <dt class="flex items-center gap-3 text-slate">
                <span class="size-2.5 rounded-full" :style="{ backgroundColor: item.couleur }" aria-hidden="true"></span>
                {{ item.label }}
              </dt>
              <dd class="font-medium">{{ formatPrix(item.valeur) }}</dd>
            </div>
            <div class="flex justify-between gap-4 border-t border-white/12 py-3">
              <dt class="text-slate">Coût du crédit</dt>
              <dd class="font-medium">{{ formatPrix(resultat.coutTotal) }}</dd>
            </div>
          </dl>
        </div>

        <p class="mt-10 border-t border-white/12 pt-6 text-sm text-slate">
          Simulation indicative, ne constitue pas une offre de financement. Hors assurance.
        </p>
      </div>
    </div>
  </section>
</template>
