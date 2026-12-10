<script setup lang="ts">
import { ArrowDown } from 'lucide-vue-next'
import BoutonBase from '@/components/ui/BoutonBase.vue'
</script>

<template>
  <section class="relative overflow-hidden bg-navy text-white" aria-labelledby="technologies-titre">
    <img
      src="/images/Yacht vue aérienne 2.png"
      alt=""
      class="pointer-events-none absolute top-1/2 -right-[40%] w-[130%] -translate-y-1/4 opacity-20 mix-blend-screen lg:-right-[22%] lg:w-[68%] lg:-translate-y-1/2 lg:opacity-30"
      aria-hidden="true"
    />

    <div class="relative mx-auto flex min-h-[640px] max-w-[1440px] flex-col justify-center px-6 pt-32 pb-18 lg:min-h-[720px] lg:px-20 lg:pt-40 lg:pb-24">
      <p class="flex items-center gap-4 text-xs font-medium uppercase tracking-[0.2em] text-gold">
        <span class="h-px w-10 bg-gold" aria-hidden="true"></span>
        Technologies
      </p>
      <h1 id="technologies-titre" class="mt-8 font-serif text-[44px] font-light leading-[1.05] lg:text-[96px]">
        La technique,<br />
        <em class="text-gold">au service du silence.</em>
      </h1>
      <p class="mt-8 max-w-xl leading-relaxed text-white/85 lg:text-lg">
        Ce qui ne se voit pas fait la différence en mer : une carène qui porte, des moteurs que l'on n'entend pas, un yacht
        qui ne roule pas.
      </p>
      <div class="mt-10">
        <BoutonBase :to="{ hash: '#anatomie' }" class="py-4">
          Découvrir l'anatomie <ArrowDown :size="16" :stroke-width="1.25" aria-hidden="true" />
        </BoutonBase>
      </div>
    </div>
  </section>
</template>
