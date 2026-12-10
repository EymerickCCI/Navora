<script setup lang="ts">
import type { Yacht } from '@/interfaces'
import { yachts } from '@/data/yacht'

// Le modèle qui détient le record pour une caractéristique donnée
function record(cle: 'length' | 'maxSpeed' | 'range'): Yacht {
  return yachts.reduce((meilleur, yacht) => (yacht[cle] > meilleur[cle] ? yacht : meilleur))
}

const plusLong = record('length')
const plusRapide = record('maxSpeed')
const plusEndurant = record('range')

const chiffres = [
  {
    valeur: plusLong.length,
    unite: 'm',
    uniteCourte: 'm',
    label: 'Longueur',
    detail: `Hors tout, pour le ${plusLong.name}.`,
    modele: plusLong.name,
  },
  {
    valeur: plusRapide.maxSpeed,
    unite: 'nœuds',
    uniteCourte: 'nds',
    label: 'Vitesse de pointe',
    detail: `${plusRapide.name}, motorisation la plus puissante.`,
    modele: plusRapide.name,
  },
  {
    valeur: plusEndurant.range,
    unite: 'milles',
    uniteCourte: 'mn',
    label: 'Autonomie',
    detail: `À 22 nœuds de croisière, ${plusEndurant.name}.`,
    modele: plusEndurant.name,
  },
]
</script>

<template>
  <section class="relative overflow-hidden bg-linear-to-b from-navy to-ocean text-white" aria-labelledby="chiffres-titre">
    <img
      src="/images/Plan horizontal 3.png"
      alt=""
      class="pointer-events-none absolute right-0 bottom-6 w-[70%] opacity-15 mix-blend-screen lg:right-20 lg:w-[30%]"
      aria-hidden="true"
      loading="lazy"
    />

    <div class="relative mx-auto max-w-[1440px] px-6 py-18 lg:px-20 lg:py-24">
      <h2 id="chiffres-titre" class="text-xs font-medium uppercase tracking-[0.2em] text-gold">
        En chiffres <span class="text-slate">(03)</span>
      </h2>

      <dl class="mt-10 border-t border-white/12 lg:mt-16 lg:grid lg:grid-cols-3 lg:border-t-0">
        <div
          v-for="(chiffre, index) in chiffres"
          :key="chiffre.label"
          class="flex items-end justify-between border-b border-white/12 py-8 lg:flex-col lg:items-start lg:justify-start lg:border-b-0 lg:py-0"
          :class="index > 0 ? 'lg:border-l lg:pl-10' : ''"
          data-aos="fade-up"
          :data-aos-delay="index * 120"
        >
          <dt class="text-right lg:mt-4 lg:text-left">
            <span class="block text-xs font-semibold uppercase tracking-[0.2em]">{{ chiffre.label }}</span>
            <span class="mt-1 block text-[11px] uppercase tracking-[0.2em] text-slate lg:hidden">{{ chiffre.modele }}</span>
            <span class="mt-4 hidden text-sm text-white/70 lg:block">{{ chiffre.detail }}</span>
          </dt>
          <dd class="order-first font-serif font-light leading-none">
            <span class="text-[72px] lg:text-[120px]">{{ chiffre.valeur }}</span>
            <em class="ml-2 text-3xl lg:text-4xl">
              <span class="lg:hidden">{{ chiffre.uniteCourte }}</span>
              <span class="hidden lg:inline">{{ chiffre.unite }}</span>
            </em>
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>
