<script setup lang="ts">
import LienTexte from '@/components/ui/LienTexte.vue'
import { solutions } from '@/data/financement'
</script>

<template>
  <section class="bg-ivory py-18 text-navy lg:py-30" aria-labelledby="solutions-titre">
    <div class="mx-auto max-w-[1440px] px-6 lg:px-20">
      <div class="grid gap-8 lg:grid-cols-12">
        <p class="flex items-center gap-4 text-xs font-medium uppercase tracking-[0.2em] text-gold-deep lg:col-span-4 lg:pt-4">
          <span class="h-px w-10 bg-gold-deep" aria-hidden="true"></span>
          Solutions
        </p>
        <h2 id="solutions-titre" class="font-serif text-[34px] font-light leading-[1.15] lg:col-span-8 lg:text-[53px]" data-aos="fade-up">
          Trois façons d'acquérir, <em class="text-gold-deep">une même tranquillité.</em>
        </h2>
      </div>

      <ul class="mt-14 grid gap-14 lg:mt-20 lg:grid-cols-3 lg:gap-8">
        <li
          v-for="(solution, index) in solutions"
          :key="solution.titre"
          class="flex flex-col border-t border-navy pt-8"
          data-aos="fade-up"
          :data-aos-delay="index * 100"
        >
          <span class="font-serif text-3xl italic text-gold-deep" aria-hidden="true">{{ solution.numero }}</span>
          <h3 class="mt-4 font-serif text-[28px] leading-tight">{{ solution.titre }}</h3>
          <p class="mt-4 leading-relaxed text-slate-deep">{{ solution.texte }}</p>
          <dl class="mt-8 text-sm">
            <div v-for="detail in solution.details" :key="detail.label" class="flex justify-between gap-4 border-t border-navy/12 py-3">
              <dt class="text-slate-deep">{{ detail.label }}</dt>
              <dd class="text-right font-medium">{{ detail.valeur }}</dd>
            </div>
          </dl>
          <LienTexte to="/contact?objet=financement" clair class="mt-6">En savoir plus</LienTexte>
        </li>
      </ul>
    </div>
  </section>
</template>
