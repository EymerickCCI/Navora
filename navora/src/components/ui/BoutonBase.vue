<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'

// Bouton réutilisable : lien interne (to) ou <button>
withDefaults(
  defineProps<{
    to?: RouteLocationRaw
    variante?: 'principal' | 'secondaire'
    type?: 'button' | 'submit'
  }>(),
  { variante: 'principal', type: 'button' },
)

const classes = {
  principal: 'bg-gold text-navy border-gold hover:bg-transparent hover:text-gold',
  secondaire: 'bg-transparent border-current hover:text-gold hover:border-gold',
}
</script>

<template>
  <RouterLink
    v-if="to"
    :to="to"
    class="inline-flex items-center justify-center gap-2 border px-6 py-3 text-xs font-medium uppercase tracking-widest transition-colors"
    :class="classes[variante]"
  >
    <slot />
  </RouterLink>
  <button
    v-else
    :type="type"
    class="inline-flex cursor-pointer items-center justify-center gap-2 border px-6 py-3 text-xs font-medium uppercase tracking-widest transition-colors disabled:cursor-not-allowed disabled:opacity-50"
    :class="classes[variante]"
  >
    <slot />
  </button>
</template>
