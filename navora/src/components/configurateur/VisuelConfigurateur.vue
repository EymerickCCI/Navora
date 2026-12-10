<script setup lang="ts">
import ProfilYacht from '@/components/configurateur/ProfilYacht.vue'
import { useConfigurator } from '@/composables/configurateur'
import { formatNombre } from '@/utils/format'

const { state, yacht, couleur, motorisation, amenagement } = useConfigurator()
</script>

<template>
  <div class="bg-ivory px-6 py-10 text-navy sm:px-16 lg:py-16">
    <div class="flex items-baseline justify-between gap-4 text-sm">
      <p class="text-xs font-medium uppercase tracking-[0.2em] text-gold-deep">
        {{ yacht.name }} · {{ formatNombre(yacht.length, 0) }} m
      </p>
      <p class="text-right text-slate-deep max-sm:hidden">Coque {{ couleur.label }} · {{ motorisation.label }} · {{ amenagement.label }}</p>
    </div>

    <div class="relative mt-6 aspect-[16/9] overflow-hidden bg-navy">
      <Transition
        enter-active-class="transition-opacity duration-500"
        enter-from-class="opacity-0"
        leave-active-class="transition-opacity duration-500 absolute inset-0"
        leave-to-class="opacity-0"
      >
        <img
          :key="yacht.id"
          :src="yacht.image"
          :alt="`${yacht.name} au coucher du soleil`"
          class="h-full w-full origin-bottom-right scale-125 object-cover object-right-bottom"
        />
      </Transition>
    </div>

    <div class="mt-10">
      <ProfilYacht :couleur="couleur.hex" :titre="`Profil du ${yacht.name}, coque ${couleur.label}`" class="text-navy" />
      <div class="mt-3 flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-slate-deep" aria-hidden="true">
        <span class="h-3 w-px bg-slate-deep"></span>
        <span class="h-px flex-1 bg-slate-deep/50"></span>
        <span>{{ formatNombre(yacht.length, 1) }} m</span>
        <span class="h-px flex-1 bg-slate-deep/50"></span>
        <span class="h-3 w-px bg-slate-deep"></span>
      </div>
      <p class="mt-6 text-sm text-slate-deep">Plan de profil - coque {{ couleur.label.toLowerCase() }}</p>
    </div>

    <dl v-if="state.step === 6" class="mt-10 grid grid-cols-3 border-t border-navy/12">
      <div v-for="(item, i) in [
        { label: 'Longueur', valeur: `${formatNombre(yacht.length, 1)} m` },
        { label: 'Vitesse max.', valeur: `${yacht.maxSpeed} nœuds` },
        { label: 'Autonomie', valeur: `${yacht.range} milles` },
      ]" :key="item.label" class="flex flex-col pt-6" :class="i > 0 ? 'border-l border-navy/12 pl-4 sm:pl-6' : ''">
        <dt class="order-last text-[10px] font-medium uppercase tracking-[0.2em] text-slate-deep">{{ item.label }}</dt>
        <dd class="mb-2 font-serif text-2xl sm:text-3xl">{{ item.valeur }}</dd>
      </div>
    </dl>
  </div>
</template>
