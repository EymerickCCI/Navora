<script setup lang="ts">
import { ref, computed } from 'vue'
import { ArrowLeft, ArrowRight } from 'lucide-vue-next'
import BoutonBase from '@/components/ui/BoutonBase.vue'
import { yachts } from '@/data/yacht'
import { formatPrix } from '@/utils/format'

// Le NAVORA 55 est affiché par défaut, comme sur la maquette
const indexActif = ref(1)
const yacht = computed(() => yachts[indexActif.value]!)
const numero = computed(() => yacht.value.name.replace('NAVORA ', ''))
const position = computed(() => String(indexActif.value + 1).padStart(2, '0'))
const total = String(yachts.length).padStart(2, '0')

const caracteristiques = computed(() => [
  { label: 'Longueur', valeur: `${yacht.value.length} m` },
  { label: 'Vitesse', valeur: `${yacht.value.maxSpeed} nds` },
  { label: 'Cabines', valeur: `${yacht.value.cabins}` },
  { label: 'Autonomie', valeur: `${yacht.value.range} mn` },
])

function precedent() {
  indexActif.value = (indexActif.value - 1 + yachts.length) % yachts.length
}
function suivant() {
  indexActif.value = (indexActif.value + 1) % yachts.length
}
</script>

<template>
  <section class="relative overflow-hidden bg-navy text-white" aria-labelledby="gamme-titre">
    <!-- Photo de fond (desktop) -->
    <div class="absolute inset-0 hidden lg:block" aria-hidden="true">
      <Transition
        enter-active-class="transition-opacity duration-700"
        enter-from-class="opacity-0"
        leave-active-class="transition-opacity duration-700 absolute inset-0"
        leave-to-class="opacity-0"
      >
        <img
          :key="yacht.id"
          :src="yacht.image"
          alt=""
          class="absolute inset-0 h-full w-full origin-bottom-right scale-125 object-cover object-right-bottom"
          loading="lazy"
        />
      </Transition>
      <div class="absolute inset-0 bg-navy/40"></div>
      <div class="absolute inset-x-0 top-0 h-1/2 bg-linear-to-b from-navy via-navy/70 to-transparent"></div>
      <div class="absolute inset-0 bg-linear-to-r from-navy/80 via-navy/30 to-transparent"></div>
      <div class="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-navy/90 to-transparent"></div>
    </div>

    <div class="relative mx-auto flex max-w-[1440px] flex-col px-6 py-18 lg:min-h-[1240px] lg:px-20 lg:py-30">
      <!-- En-tête + onglets des modèles -->
      <div class="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p class="text-xs font-medium uppercase tracking-[0.2em] text-gold">
            La gamme <span class="text-slate">(02)</span>
          </p>
          <h2 id="gamme-titre" class="mt-6 font-serif text-[34px] font-light leading-[1.15] lg:text-[53px]">
            Trois longueurs,<br />
            <em>une même écriture.</em>
          </h2>
        </div>

        <div class="grid grid-cols-3 lg:flex lg:gap-14" role="group" aria-label="Choisir un modèle">
          <button
            v-for="(modele, index) in yachts"
            :key="modele.id"
            type="button"
            class="cursor-pointer border-b pb-4 text-left transition-colors"
            :class="index === indexActif ? 'border-white text-white lg:border-gold' : 'border-transparent text-slate/70 hover:text-white'"
            :aria-pressed="index === indexActif"
            @click="indexActif = index"
          >
            <span class="block font-serif text-4xl font-light lg:text-5xl">{{ modele.name.replace('NAVORA ', '') }}</span>
            <span class="mt-1 block text-[10px] font-medium uppercase tracking-[0.2em]">{{ modele.length }} m</span>
          </button>
        </div>
      </div>

      <!-- Photo (mobile) -->
      <div class="relative -mx-6 mt-10 aspect-[390/440] lg:hidden" aria-hidden="true">
        <img :src="yacht.image" alt="" class="h-full w-full object-cover object-right" loading="lazy" />
        <div class="absolute inset-x-0 top-0 h-1/4 bg-linear-to-b from-navy to-transparent"></div>
        <div class="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-navy to-transparent"></div>
        <span class="chiffre-filigrane absolute bottom-0 left-6 text-[120px]">{{ numero }}</span>
      </div>

      <!-- Grand numéro en filigrane (desktop) -->
      <span class="chiffre-filigrane absolute top-[38%] right-16 hidden text-[320px] lg:block" aria-hidden="true">{{ numero }}</span>

      <!-- Fiche du modèle actif -->
      <div class="mt-8 flex flex-col gap-10 lg:mt-auto lg:flex-row lg:items-end lg:justify-between" aria-live="polite">
        <div class="lg:max-w-[460px]">
          <p class="text-xs font-medium uppercase tracking-[0.2em] text-gold">{{ position }} · {{ yacht.category }}</p>
          <h3 class="mt-6 font-serif text-5xl font-light lg:text-[72px]">{{ yacht.name }}</h3>
          <p class="mt-4 leading-relaxed text-white/85">{{ yacht.description }}</p>

          <dl class="mt-8 grid grid-cols-2 border-t border-white/12 lg:grid-cols-4">
            <div
              v-for="(carac, index) in caracteristiques"
              :key="carac.label"
              class="border-white/12 py-4 max-lg:border-b max-lg:odd:border-r max-lg:odd:pr-4 max-lg:even:pl-4 lg:px-4 lg:first:pl-0 lg:not-first:border-l"
              :class="{ 'lg:pr-4': index < 3 }"
            >
              <dt class="text-[10px] uppercase tracking-[0.2em] text-slate">{{ carac.label }}</dt>
              <dd class="mt-2 font-serif text-2xl">{{ carac.valeur }}</dd>
            </div>
          </dl>

          <div class="mt-8 flex flex-col-reverse gap-6 lg:flex-row lg:items-center lg:gap-8">
            <BoutonBase :to="`/configurateur/${yacht.id}`" class="py-4">Configurer le {{ numero }}</BoutonBase>
            <p class="flex items-baseline gap-2 text-sm text-slate">
              Dès <span class="font-serif text-3xl text-white">{{ formatPrix(yacht.basePrice) }}</span> HT
            </p>
          </div>
        </div>

        <!-- Navigation précédent / suivant -->
        <div class="flex items-center justify-between gap-6 lg:justify-end">
          <p class="text-sm text-white/85">{{ position }} / {{ total }}</p>
          <div class="flex gap-2">
            <button
              type="button"
              class="flex size-14 cursor-pointer items-center justify-center border border-white/40 transition-colors hover:border-gold hover:text-gold"
              aria-label="Modèle précédent"
              @click="precedent"
            >
              <ArrowLeft :size="16" :stroke-width="1.25" />
            </button>
            <button
              type="button"
              class="flex size-14 cursor-pointer items-center justify-center border border-white/40 transition-colors hover:border-gold hover:text-gold"
              aria-label="Modèle suivant"
              @click="suivant"
            >
              <ArrowRight :size="16" :stroke-width="1.25" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.chiffre-filigrane {
  font-family: var(--font-serif);
  font-weight: 300;
  line-height: 1;
  color: transparent;
  -webkit-text-stroke: 1px rgb(255 255 255 / 0.35);
  pointer-events: none;
}
</style>
