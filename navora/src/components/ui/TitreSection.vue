<script setup lang="ts">
// Surtitre + titre de section ; "clair" = section sur fond ivoire
withDefaults(defineProps<{ surtitre?: string; titre: string; clair?: boolean; niveau?: 'h1' | 'h2' }>(), {
  clair: false,
  niveau: 'h2',
})
</script>

<template>
  <div>
    <p
      v-if="surtitre"
      class="mb-4 text-xs uppercase tracking-[0.25em]"
      :class="clair ? 'text-gold-deep' : 'text-gold'"
    >
      {{ surtitre }}
    </p>
    <component
      :is="niveau"
      class="font-serif text-4xl leading-tight md:text-5xl"
      :class="clair ? 'text-navy' : 'text-white'"
    >
      {{ titre }}
    </component>
    <div v-if="$slots.default" class="mt-6 max-w-2xl leading-relaxed" :class="clair ? 'text-slate-deep' : 'text-slate'">
      <slot />
    </div>
  </div>
</template>
