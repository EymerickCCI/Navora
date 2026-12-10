<script setup lang="ts">
const coordonnees = [
  { titre: 'Chantier & showroom', lignes: ['Quai des Bauliers', '17000 La Rochelle'] },
  { titre: 'Téléphone', lignes: ['+33 5 00 00 00 00'], lien: 'tel:+33500000000' },
  { titre: 'E-mail', lignes: ['contact@navora.example'], lien: 'mailto:contact@navora.example' },
  { titre: 'Horaires', lignes: ['Lun. - ven. · 9 h - 18 h', 'Samedi sur rendez-vous'] },
]
</script>

<template>
  <div>
    <dl>
      <div v-for="bloc in coordonnees" :key="bloc.titre" class="border-t border-white/12 py-6">
        <dt class="text-[11px] font-medium uppercase tracking-[0.2em] text-gold">{{ bloc.titre }}</dt>
        <dd class="mt-3 flex flex-col gap-2">
          <a v-if="bloc.lien" :href="bloc.lien" class="transition-colors hover:text-gold">{{ bloc.lignes[0] }}</a>
          <template v-else>
            <span v-for="ligne in bloc.lignes" :key="ligne">{{ ligne }}</span>
          </template>
        </dd>
      </div>
    </dl>

    <figure class="mt-4 border border-white/12 bg-ocean">
      <svg viewBox="0 0 400 260" class="h-auto w-full" role="img" aria-labelledby="plan-titre">
        <title id="plan-titre">Plan d'accès : le chantier NAVORA, quai des Bauliers, au bord de l'océan à La Rochelle</title>
        <path d="M0 260 V0 H300 C290 60 330 70 320 110 C305 165 250 170 240 215 C235 240 220 250 210 260 Z" fill="#0B1929" fill-opacity="0.35" />
        <g stroke="#8A929B" stroke-opacity="0.25">
          <path d="M70 0 L95 260" /><path d="M150 0 L160 200" /><path d="M0 60 L280 80" /><path d="M0 150 L250 135" />
          <path d="M20 40 C120 50 200 70 260 120" stroke-opacity="0.5" />
        </g>
        <path d="M300 0 C290 60 330 70 320 110 C305 165 250 170 240 215 C235 240 220 250 210 260" fill="none" stroke="#C6A15B" stroke-opacity="0.6" />
        <g stroke="#8A929B" stroke-opacity="0.3">
          <path d="M330 150 H390" /><path d="M300 190 H380" /><path d="M320 225 H390" />
        </g>
        <circle cx="262" cy="122" r="14" fill="#C6A15B" fill-opacity="0.2" />
        <circle cx="262" cy="122" r="5" fill="#C6A15B" />
        <text x="280" y="114" fill="#FFFFFF" font-size="10" font-family="Inter, sans-serif" letter-spacing="1">NAVORA</text>
        <text x="280" y="128" fill="#8A929B" font-size="8" font-family="Inter, sans-serif">Quai des Bauliers</text>
        <text x="20" y="245" fill="#8A929B" font-size="8" font-family="Inter, sans-serif" letter-spacing="2">LA ROCHELLE</text>
        <text x="340" y="245" fill="#8A929B" font-size="8" font-family="Inter, sans-serif" letter-spacing="2">OCÉAN</text>
      </svg>
    </figure>
  </div>
</template>
