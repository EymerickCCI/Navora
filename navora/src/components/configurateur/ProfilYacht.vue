<script setup lang="ts">
withDefaults(defineProps<{ couleur?: string; titre?: string }>(), {
  couleur: '#F2F0EA',
  titre: 'Profil du yacht',
})
</script>

<template>
  <svg viewBox="0 0 720 190" class="h-auto w-full" role="img">
    <title>{{ titre }}</title>

    <!-- Ligne d'horizon / flottaison -->
    <line x1="0" y1="162" x2="720" y2="162" stroke="currentColor" stroke-opacity="0.25" />

    <!-- Arceau et mât -->
    <rect x="318" y="44" width="186" height="5" fill="#F5F3EE" stroke="#0B1929" stroke-opacity="0.3" stroke-width="0.75" />
    <line x1="410" y1="28" x2="410" y2="44" stroke="#0B1929" stroke-width="2" />

    <!-- Fly-bridge -->
    <path d="M296 74 L328 56 L474 56 L506 72 Z" fill="#F5F3EE" stroke="#0B1929" stroke-opacity="0.3" stroke-width="0.75" />

    <!-- Superstructure + vitrages -->
    <path d="M168 113 L250 74 L540 72 L612 96 Z" fill="#F5F3EE" stroke="#0B1929" stroke-opacity="0.3" stroke-width="0.75" />
    <path d="M262 84 L528 82 L570 94 L238 99 Z" fill="#0B1929" />

    <!-- Coque (couleur dynamique) -->
    <path class="coque" d="M40 118 L705 92 C701 128 682 150 650 162 L52 162 Z" :fill="couleur" />
    <path d="M52 146 L690 134" stroke="#0B1929" stroke-opacity="0.18" />
    <path d="M58 162 L650 162 C660 158 668 154 674 150 L56 156 Z" fill="#0B1929" fill-opacity="0.35" />

    <!-- Hublots -->
    <rect x="430" y="124" width="58" height="4" rx="2" fill="#0B1929" fill-opacity="0.85" />
    <rect x="500" y="121" width="54" height="4" rx="2" fill="#0B1929" fill-opacity="0.85" />
    <rect x="566" y="119" width="34" height="4" rx="2" fill="#0B1929" fill-opacity="0.85" />

    <!-- Reflets -->
    <g stroke="currentColor" stroke-opacity="0.15">
      <line x1="120" y1="172" x2="560" y2="172" />
      <line x1="200" y1="180" x2="480" y2="180" />
    </g>
  </svg>
</template>

<style scoped>
.coque {
  transition: fill 0.5s ease;
}
</style>
