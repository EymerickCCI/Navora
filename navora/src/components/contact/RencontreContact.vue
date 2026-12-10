<script setup lang="ts">
import LienTexte from '@/components/ui/LienTexte.vue'

const facons = [
  {
    titre: 'Visite du chantier',
    texte: "Découvrez l'atelier et les unités en construction, sur rendez-vous.",
    action: 'Planifier une visite',
    objet: 'visite',
  },
  {
    titre: 'Essai en mer',
    texte: "Deux heures à bord au départ de La Rochelle, d'avril à octobre.",
    action: 'Réserver un essai',
    objet: 'essai',
  },
  {
    titre: 'Rendez-vous en visio',
    texte: "Une première conversation à distance, avec votre configuration à l'écran.",
    action: 'Choisir un créneau',
    objet: 'visio',
  },
]
</script>

<template>
  <section class="bg-ocean py-18 text-white lg:py-30" aria-labelledby="rencontre-titre">
    <div class="mx-auto max-w-[1440px] px-6 lg:px-20">
      <p class="text-xs font-medium uppercase tracking-[0.2em] text-gold">Rencontrons-nous</p>
      <h2 id="rencontre-titre" class="mt-6 font-serif text-[34px] font-light leading-[1.15] lg:text-[53px]">
        Trois façons de <em>monter à bord.</em>
      </h2>

      <ul class="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-3 lg:gap-8">
        <li v-for="(facon, index) in facons" :key="facon.titre" class="border-t border-white/12 pt-8" data-aos="fade-up" :data-aos-delay="index * 100">
          <h3 class="font-serif text-[28px] leading-tight">{{ facon.titre }}</h3>
          <p class="mt-4 leading-relaxed text-slate">{{ facon.texte }}</p>
          <LienTexte :to="{ path: '/contact', query: { objet: facon.objet }, hash: '#formulaire' }" class="mt-6">
            {{ facon.action }}
          </LienTexte>
        </li>
      </ul>
    </div>
  </section>
</template>
