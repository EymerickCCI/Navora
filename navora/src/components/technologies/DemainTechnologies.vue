<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import BoutonBase from '@/components/ui/BoutonBase.vue'
import { engagements } from '@/data/technologies'
</script>

<template>
  <section class="bg-ivory py-18 text-navy lg:py-30" aria-labelledby="demain-titre">
    <div class="mx-auto max-w-[1440px] px-6 lg:px-20">
      <div class="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p class="text-xs font-medium uppercase tracking-[0.2em] text-gold-deep">Demain</p>
          <h2 id="demain-titre" class="mt-6 font-serif text-[34px] font-light leading-[1.15] lg:text-[53px]">
            Prêts pour <em class="text-gold-deep">la mer qui vient.</em>
          </h2>
        </div>
        <BoutonBase to="/configurateur" class="self-start py-4 lg:self-auto">
          Configurer mon yacht <ArrowRight :size="16" :stroke-width="1.25" aria-hidden="true" />
        </BoutonBase>
      </div>

      <ul class="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-3 lg:gap-8">
        <li
          v-for="(engagement, index) in engagements"
          :key="engagement.titre"
          class="border-t border-navy pt-8"
          data-aos="fade-up"
          :data-aos-delay="index * 100"
        >
          <h3 class="font-serif text-[28px] leading-tight">{{ engagement.titre }}</h3>
          <p class="mt-4 leading-relaxed text-slate-deep">{{ engagement.texte }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>
