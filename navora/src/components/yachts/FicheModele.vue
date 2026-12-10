<script setup lang="ts">

import { computed } from 'vue'
import { ArrowRight, Check } from 'lucide-vue-next'
import type { Yacht } from '@/interfaces'
import BoutonBase from '@/components/ui/BoutonBase.vue'
import LienTexte from '@/components/ui/LienTexte.vue'
import { ficheTechnique, formatPrix } from '@/utils/format'

const props = defineProps<{ yacht: Yacht; position: number; theme: 'navy' | 'ivoire' | 'ocean' }>()

const clair = computed(() => props.theme === 'ivoire')
const numero = computed(() => props.yacht.name.replace('NAVORA ', ''))
const caracteristiques = computed(() => ficheTechnique(props.yacht))

const couleurs = computed(() =>
  clair.value
    ? { fond: 'bg-ivory text-navy', accent: 'text-gold-deep', doux: 'text-slate-deep', filet: 'border-navy/12' }
    : {
        fond: props.theme === 'ocean' ? 'bg-ocean text-white' : 'bg-navy text-white',
        accent: 'text-gold',
        doux: 'text-slate',
        filet: 'border-white/12',
      },
)
</script>

<template>
  <section :id="yacht.id" class="py-18 lg:py-30" :class="couleurs.fond" :aria-labelledby="`${yacht.id}-titre`">
    <div class="mx-auto max-w-[1440px] px-6 lg:px-20">
      <div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p class="text-xs font-medium uppercase tracking-[0.2em]" :class="couleurs.accent">
            {{ String(position).padStart(2, '0') }} · {{ yacht.category }}
          </p>
          <h2 :id="`${yacht.id}-titre`" class="mt-4 font-serif text-5xl font-light lg:mt-6 lg:text-[88px] lg:leading-none">
            NAVORA <em :class="couleurs.accent">{{ numero }}</em>
          </h2>
        </div>
        <p class="lg:pb-2 lg:text-right">
          <span class="block text-sm" :class="couleurs.doux">À partir de</span>
          <span class="mt-1 inline-flex items-baseline gap-2">
            <span class="font-serif text-4xl font-light">{{ formatPrix(yacht.basePrice) }}</span>
            <span class="text-xs" :class="couleurs.doux">HT</span>
          </span>
        </p>
      </div>

      <figure class="relative mt-10 overflow-hidden bg-navy" data-aos="fade-up">
        <img
          :src="yacht.image"
          :alt="`${yacht.name} au coucher du soleil`"
          class="aspect-[2/1] w-full origin-bottom-right scale-125 object-cover object-right-bottom lg:aspect-[1280/640]"
          loading="lazy"
        />
        <span class="chiffre-filigrane absolute -bottom-[0.12em] right-4 text-[140px] lg:right-8 lg:text-[300px]" aria-hidden="true">
          {{ numero }}
        </span>
      </figure>

      <div class="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-8">
        <div class="lg:col-span-5">
          <p class="text-lg font-medium leading-relaxed">{{ yacht.lead }}</p>
          <p class="mt-6 leading-relaxed" :class="couleurs.doux">{{ yacht.details }}</p>
          <ul class="mt-8 flex flex-col gap-3">
            <li v-for="atout in yacht.features" :key="atout" class="flex items-start gap-4">
              <Check :size="16" :stroke-width="1.25" class="mt-1 shrink-0" :class="couleurs.accent" aria-hidden="true" />
              {{ atout }}
            </li>
          </ul>
        </div>

        <dl class="grid lg:col-span-6 lg:col-start-7 lg:grid-cols-2 lg:gap-x-8">
          <div
            v-for="carac in caracteristiques"
            :key="carac.label"
            class="flex items-baseline justify-between border-t py-4"
            :class="couleurs.filet"
          >
            <dt class="text-sm" :class="couleurs.doux">{{ carac.label }}</dt>
            <dd class="font-serif text-xl">{{ carac.valeur }}</dd>
          </div>
        </dl>
      </div>

      <div class="mt-12 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-8">
        <BoutonBase :to="`/configurateur/${yacht.id}`" class="py-4">
          Configurer le {{ numero }} <ArrowRight :size="16" :stroke-width="1.25" aria-hidden="true" />
        </BoutonBase>
        <BoutonBase :to="{ path: '/contact', query: { model: yacht.id, objet: 'brochure' } }" variante="secondaire" class="py-4">
          Recevoir la brochure
        </BoutonBase>
        <LienTexte :to="{ path: '/contact', query: { model: yacht.id, objet: 'essai' } }" :clair="clair">
          Réserver un essai
        </LienTexte>
      </div>
    </div>
  </section>
</template>

<style scoped>
.chiffre-filigrane {
  font-family: var(--font-serif);
  font-weight: 300;
  font-style: italic;
  line-height: 1;
  color: transparent;
  -webkit-text-stroke: 1px rgb(255 255 255 / 0.45);
  pointer-events: none;
}
</style>
