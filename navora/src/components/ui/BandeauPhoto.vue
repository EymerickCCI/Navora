<script setup lang="ts">
// Bandeau d'appel à l'action sur photo assombrie (titre et boutons passés en slots)
defineProps<{ surtitre: string; image: string; titreId: string }>()
</script>

<template>
  <section class="relative overflow-hidden bg-navy text-white" :aria-labelledby="titreId">
    <img
      :src="image"
      alt=""
      class="absolute inset-0 h-full w-full origin-bottom-right scale-125 object-cover object-right-bottom"
      loading="lazy"
    />
    <div class="absolute inset-0 bg-navy/75" aria-hidden="true"></div>
    <div class="absolute inset-0 bg-linear-to-r from-navy/90 via-navy/50 to-transparent" aria-hidden="true"></div>

    <div class="relative mx-auto flex min-h-[480px] max-w-[1440px] flex-col justify-end px-6 py-18 lg:min-h-[560px] lg:justify-center lg:px-20">
      <p class="text-xs font-medium uppercase tracking-[0.2em] text-gold">{{ surtitre }}</p>
      <h2 :id="titreId" class="mt-6 max-w-3xl font-serif text-[34px] font-light leading-[1.15] lg:text-[64px]">
        <slot />
      </h2>
      <div class="mt-10 flex flex-col gap-4 sm:flex-row">
        <slot name="actions" />
      </div>
    </div>
  </section>
</template>
