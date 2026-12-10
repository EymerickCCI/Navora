<script setup lang="ts">
import { ref, computed } from 'vue'
import { Check } from 'lucide-vue-next'
import ProfilYacht from '@/components/configurateur/ProfilYacht.vue'
import { systemes } from '@/data/technologies'

const actif = ref(0)
const systeme = computed(() => systemes[actif.value]!)
</script>

<template>
  <section id="anatomie" class="bg-navy py-18 text-white lg:py-30" aria-labelledby="anatomie-titre">
    <div class="mx-auto max-w-[1440px] px-6 lg:px-20">
      <div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p class="text-xs font-medium uppercase tracking-[0.2em] text-gold">Anatomie</p>
          <h2 id="anatomie-titre" class="mt-6 font-serif text-[34px] font-light leading-[1.15] lg:text-[53px]">
            Ce qui se cache <em>sous la ligne.</em>
          </h2>
        </div>
        <p class="max-w-sm leading-relaxed text-slate">
          Cinq systèmes, un même objectif : naviguer longtemps, sans bruit et sans fatigue. Touchez un repère pour l'explorer.
        </p>
      </div>

      <div class="relative mx-auto mt-14 max-w-5xl lg:mt-20">
        <ProfilYacht couleur="#1F3350" titre="Profil d'un NAVORA 55 avec ses cinq systèmes" class="text-white" />
        <button
          v-for="(item, index) in systemes"
          :key="item.numero"
          type="button"
          class="absolute flex size-8 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-gold text-[11px] font-medium transition-colors lg:size-11 lg:text-xs"
          :class="index === actif ? 'bg-gold text-navy' : 'bg-navy text-gold hover:bg-ocean'"
          :style="{ left: `${item.x}%`, top: `${item.y}%` }"
          :aria-label="`${item.numero} - ${item.nom}`"
          :aria-pressed="index === actif"
          @click="actif = index"
        >
          <span v-if="index === actif" class="absolute inset-0 animate-ping rounded-full border border-gold opacity-40" aria-hidden="true"></span>
          {{ item.numero }}
        </button>
        <div class="mt-6 flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-slate" aria-hidden="true">
          <span class="h-3 w-px bg-slate"></span>
          <span class="h-px flex-1 bg-slate/60"></span>
          <span>NAVORA 55 · 17,0 m</span>
          <span class="h-px flex-1 bg-slate/60"></span>
          <span class="h-3 w-px bg-slate"></span>
        </div>
      </div>

      <div class="mt-14 grid grid-cols-2 gap-x-6 sm:grid-cols-3 lg:grid-cols-5 lg:gap-8" role="group" aria-label="Systèmes">
        <button
          v-for="(item, index) in systemes"
          :key="item.numero"
          type="button"
          class="cursor-pointer border-t py-5 text-left transition-colors"
          :class="index === actif ? 'border-gold' : 'border-white/12 hover:border-white/40'"
          :aria-pressed="index === actif"
          @click="actif = index"
        >
          <span class="block text-xs text-gold">{{ item.numero }}</span>
          <span class="mt-2 block font-serif text-xl lg:text-2xl" :class="index === actif ? 'text-white' : 'text-white/70'">
            {{ item.nom }}
          </span>
        </button>
      </div>

      <Transition
        mode="out-in"
        enter-active-class="transition duration-300"
        enter-from-class="opacity-0 translate-y-2"
        leave-active-class="transition duration-150"
        leave-to-class="opacity-0"
      >
        <div :key="systeme.numero" class="mt-10 grid gap-8 border-t border-white/12 pt-10 lg:grid-cols-12 lg:gap-8" aria-live="polite">
          <div class="lg:col-span-6">
            <p class="text-xs font-medium uppercase tracking-[0.2em] text-gold">{{ systeme.numero }}</p>
            <h3 class="mt-4 font-serif text-4xl font-light lg:text-5xl">{{ systeme.titre }}</h3>
            <p class="mt-6 leading-relaxed text-slate lg:text-lg">{{ systeme.texte }}</p>
          </div>
          <ul class="flex flex-col gap-4 lg:col-span-5 lg:col-start-8 lg:pt-10">
            <li v-for="point in systeme.points" :key="point" class="flex items-start gap-4 border-b border-white/12 pb-4">
              <Check :size="16" :stroke-width="1.25" class="mt-1 shrink-0 text-gold" aria-hidden="true" />
              {{ point }}
            </li>
          </ul>
        </div>
      </Transition>
    </div>
  </section>
</template>
