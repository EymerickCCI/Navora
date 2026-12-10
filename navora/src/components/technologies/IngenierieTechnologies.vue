<script setup lang="ts">
import { chiffres } from '@/data/technologies'
</script>

<template>
  <section class="bg-ivory py-18 text-navy lg:py-30" aria-labelledby="ingenierie-titre">
    <div class="mx-auto max-w-[1440px] px-6 lg:px-20">
      <div class="grid gap-8 lg:grid-cols-12 lg:gap-8">
        <p class="flex items-center gap-4 text-xs font-medium uppercase tracking-[0.2em] text-gold-deep lg:col-span-4 lg:pt-4">
          <span class="h-px w-10 bg-gold-deep" aria-hidden="true"></span>
          Ingénierie
        </p>
        <h2
          id="ingenierie-titre"
          class="font-serif text-[34px] font-light leading-[1.15] lg:col-span-8 lg:text-[53px]"
          data-aos="fade-up"
        >
          Chaque NAVORA est conçu comme un ensemble :
          <em class="text-gold-deep">la coque, la propulsion et le confort</em>
          sont dessinés ensemble, pas assemblés après coup.
        </h2>
      </div>

      <dl class="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 lg:mt-20 lg:grid-cols-4 lg:gap-8">
        <div
          v-for="(chiffre, index) in chiffres"
          :key="chiffre.legende"
          class="flex flex-col border-t border-navy pt-8"
          data-aos="fade-up"
          :data-aos-delay="index * 100"
        >
          <dt class="order-last mt-3 text-sm text-slate-deep">{{ chiffre.legende }}</dt>
          <dd class="font-serif font-light leading-none">
            <span class="text-[56px] lg:text-[88px]">{{ chiffre.valeur }}</span>
            <em class="ml-1 text-2xl lg:text-3xl">{{ chiffre.unite }}</em>
          </dd>
        </div>
      </dl>

      <p class="mt-14 text-sm text-slate-deep">
        Valeurs indicatives, mesurées sur NAVORA 55 en conditions calmes. Marque fictive - données pédagogiques.
      </p>
    </div>
  </section>
</template>
