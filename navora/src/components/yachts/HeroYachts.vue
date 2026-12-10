<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import { yachts } from '@/data/yacht'
import { formatNombre } from '@/utils/format'

const longueurMax = Math.max(...yachts.map((yacht) => yacht.length))

</script>

<template>
  <section class="relative overflow-hidden bg-navy text-white" aria-labelledby="yachts-titre">
    <div class="mx-auto max-w-[1440px] px-6 pt-32 pb-12 lg:px-20 lg:pt-44 lg:pb-20">
      <p class="flex items-center gap-4 text-xs font-medium uppercase tracking-[0.2em] text-gold">
        <span class="h-px w-10 bg-gold" aria-hidden="true"></span>
        La gamme
      </p>
      <h1 id="yachts-titre" class="mt-8 font-serif text-[44px] font-light leading-[1.05] lg:text-[96px]">
        Trois yachts,<br />
        <em class="text-gold">une seule exigence.</em>
      </h1>
      <p class="mt-8 max-w-xl leading-relaxed text-white/85 lg:text-lg">
        De 13 à 21 mètres, une même carène et la même attention au détail. Choisissez la longueur qui correspond à votre
        façon de naviguer.
      </p>

      <nav class="mt-12 lg:mt-20" aria-label="Accès aux modèles">
        <ul class="grid lg:grid-cols-3 lg:gap-8">
          <li v-for="(yacht, index) in yachts" :key="yacht.id" data-aos="fade-up" :data-aos-delay="index * 120">
            <div class="hidden h-36 items-end lg:flex" aria-hidden="true">
              <img
                :src="yacht.gallery[1]"
                alt=""
                class="mix-blend-screen"
                :style="{ width: `${(yacht.length / longueurMax) * 100}%` }"
                loading="lazy"
              />
            </div>
            <RouterLink
              :to="{ hash: `#${yacht.id}` }"
              class="group flex items-baseline gap-4 border-t border-white/20 py-5 transition-colors hover:border-gold"
            >
              <span class="text-xs text-gold">{{ String(index + 1).padStart(2, '0') }}</span>
              <span class="font-serif text-2xl">{{ yacht.name }}</span>
              <span class="text-xs text-slate">{{ formatNombre(yacht.length, 1) }} m</span>
              <ArrowRight
                :size="16"
                :stroke-width="1.25"
                class="ml-auto self-center transition-transform group-hover:translate-y-0.5 lg:group-hover:translate-x-1"
                aria-hidden="true"
              />
            </RouterLink>
          </li>
        </ul>
      </nav>
    </div>
  </section>
</template>
