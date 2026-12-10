<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import BoutonBase from '@/components/ui/BoutonBase.vue'

const modeles = [
  { numero: '01', slug: 'navora-42', nom: 'NAVORA 42', longueur: '13 m' },
  { numero: '02', slug: 'navora-55', nom: 'NAVORA 55', longueur: '17 m' },
  { numero: '03', slug: 'navora-68', nom: 'NAVORA 68', longueur: '21 m' },
]
</script>

<template>
  <section class="relative flex min-h-svh flex-col overflow-hidden bg-navy" aria-labelledby="hero-titre">
    <img
      src="/images/Navora 55 au coucher du soleil.png" alt=""
      class="absolute inset-0 h-full w-full origin-bottom-right scale-125 object-cover object-right-bottom"
      fetchpriority="high"
    />
    <div class="absolute inset-0 bg-navy/45" aria-hidden="true"></div>
    <div class="absolute inset-0 bg-linear-to-r from-navy/85 via-navy/40 to-transparent" aria-hidden="true"></div>
    <div class="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-navy/90 to-transparent" aria-hidden="true"></div>

    <div class="relative mx-auto flex w-full max-w-[1440px] flex-1 items-end px-6 pt-32 pb-12 lg:items-center lg:px-20 lg:pb-20">
      <div class="w-full max-w-2xl">
        <p class="flex items-center gap-4 text-xs font-medium uppercase tracking-[0.2em] text-gold">
          <span class="h-px w-12 bg-gold" aria-hidden="true"></span>
          Nouveau  NAVORA 55
        </p>

        <h1 id="hero-titre" class="mt-8 font-serif text-[44px] font-light leading-[1.05] text-white md:text-7xl lg:text-[96px]">
          L'horizon,<br />
          <em class="text-gold">à votre mesure.</em>
        </h1>

        <p class="mt-8 max-w-md text-base leading-relaxed text-white/85 md:text-lg">
          Trois yachts de 13 à 21 mètres, dessinés avec retenue et construits à la main pour naviguer longtemps, et loin.
        </p>

        <div class="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
          <BoutonBase to="/configurateur" class="py-4">
            Configurer mon yacht
            <ArrowRight :size="16" :stroke-width="1.25" aria-hidden="true" />
          </BoutonBase>
          <BoutonBase to="/yachts" variante="secondaire" class="py-4 text-white">
            Découvrir la gamme
          </BoutonBase>
        </div>
      </div>
    </div>

    <div class="absolute right-20 bottom-40 hidden flex-col items-center gap-4 lg:flex" aria-hidden="true">
      <span class="text-[10px] uppercase tracking-[0.3em] text-white/60 [writing-mode:vertical-rl]">Défiler</span>
      <span class="h-20 w-px bg-white/40"></span>
    </div>

    <nav class="relative hidden border-t border-white/12 lg:block" aria-label="Accès rapide aux modèles">
      <ul class="grid grid-cols-3">
        <li v-for="modele in modeles" :key="modele.slug" class="border-white/12 not-last:border-r">
          <RouterLink
            :to="`/yachts/${modele.slug}`"
            class="group flex h-20 items-center gap-4 px-20 transition-colors hover:bg-white/5"
          >
            <span class="text-xs text-gold">{{ modele.numero }}</span>
            <span class="font-serif text-2xl text-white">{{ modele.nom }}</span>
            <span class="text-xs text-slate">{{ modele.longueur }}</span>
            <ArrowRight
              :size="16"
              :stroke-width="1.25"
              class="ml-auto text-white transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </RouterLink>
        </li>
      </ul>
    </nav>
  </section>
</template>
