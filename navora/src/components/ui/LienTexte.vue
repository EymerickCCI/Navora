<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

// Lien texte du design system : soulignement 24 % → 100 % au survol
withDefaults(defineProps<{ to: RouteLocationRaw; clair?: boolean }>(), { clair: false })
</script>

<template>
  <RouterLink
    :to="to"
    class="group inline-flex flex-col gap-3 text-xs font-medium uppercase tracking-[0.2em]"
    :class="clair ? 'text-gold-deep' : 'text-gold'"
  >
    <slot />
    <span
      class="h-px w-[24%] transition-all duration-300 group-hover:w-full"
      :class="clair ? 'bg-gold-deep' : 'bg-gold'"
      aria-hidden="true"
    ></span>
  </RouterLink>
</template>
