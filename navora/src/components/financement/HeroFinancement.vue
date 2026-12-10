<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import BoutonBase from '@/components/ui/BoutonBase.vue'
</script>

<template>
  <section class="relative overflow-hidden bg-navy text-white" aria-labelledby="financement-titre">
    <img
      src="/images/Navora 55 au coucher du soleil.png"
      alt=""
      class="absolute inset-0 h-full w-full origin-bottom-right scale-125 object-cover object-right-bottom"
    />
    <div class="absolute inset-0 bg-navy/70" aria-hidden="true"></div>
    <div class="absolute inset-0 bg-linear-to-r from-navy/90 via-navy/50 to-transparent" aria-hidden="true"></div>

    <div class="relative mx-auto flex min-h-[640px] max-w-[1440px] flex-col justify-center px-6 pt-32 pb-18 lg:min-h-[720px] lg:px-20 lg:pt-40 lg:pb-24">
      <p class="flex items-center gap-4 text-xs font-medium uppercase tracking-[0.2em] text-gold">
        <span class="h-px w-10 bg-gold" aria-hidden="true"></span>
        Financement
      </p>
      <h1 id="financement-titre" class="mt-8 font-serif text-[44px] font-light leading-[1.05] lg:text-[88px]">
        Financer votre NAVORA,<br />
        <em class="text-gold">sereinement.</em>
      </h1>
      <p class="mt-8 max-w-xl leading-relaxed text-white/85 lg:text-lg">
        Nos conseillers travaillent avec des banques spécialisées dans le financement maritime. Une solution adaptée à
        chaque projet, particulier ou professionnel.
      </p>
      <div class="mt-10 flex flex-col gap-4 sm:flex-row">
        <BoutonBase :to="{ hash: '#simulateur' }" class="py-4">
          Simuler mon financement <ArrowRight :size="16" :stroke-width="1.25" aria-hidden="true" />
        </BoutonBase>
        <BoutonBase to="/contact?objet=rendez-vous" variante="secondaire" class="py-4">Parler à un conseiller</BoutonBase>
      </div>
    </div>
  </section>
</template>
