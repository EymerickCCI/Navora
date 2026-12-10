<script setup lang="ts">
import { parcours } from '@/data/financement'
</script>

<template>
  <section class="bg-ocean py-18 text-white lg:py-30" aria-labelledby="parcours-titre">
    <div class="mx-auto max-w-[1440px] px-6 lg:px-20">
      <p class="text-xs font-medium uppercase tracking-[0.2em] text-gold">Le parcours</p>
      <h2 id="parcours-titre" class="mt-6 font-serif text-[34px] font-light leading-[1.15] lg:text-[53px]">
        Quatre étapes, <em>un seul interlocuteur.</em>
      </h2>

      <ol class="mt-14 grid gap-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-8">
        <li v-for="(etape, index) in parcours" :key="etape.titre" data-aos="fade-up" :data-aos-delay="index * 100">
          <div class="flex items-center gap-4" aria-hidden="true">
            <span class="size-2 shrink-0 rounded-full bg-gold"></span>
            <span class="h-px flex-1 bg-white/12"></span>
          </div>
          <p class="mt-5 text-xs text-gold">{{ String(index + 1).padStart(2, '0') }}</p>
          <h3 class="mt-3 font-serif text-[28px] leading-tight">{{ etape.titre }}</h3>
          <p class="mt-4 text-sm leading-relaxed text-slate">{{ etape.texte }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>
