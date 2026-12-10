<script setup lang="ts">
import { liensNavigation } from '@/components/layout/navigation'

const annee = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-white/10 bg-navy text-sm text-slate">
    <div class="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-3">
      <div>
        <p class="font-serif text-2xl tracking-[0.3em] text-white">NAVORA</p>
        <p class="mt-4 max-w-xs leading-relaxed">
          Yachts de 13 à 21 mètres, dessinés pour naviguer loin, dans le calme.
        </p>
      </div>

      <nav aria-label="Navigation du pied de page">
        <p class="mb-4 text-xs uppercase tracking-widest text-white">Navigation</p>
        <ul class="flex flex-col gap-2">
          <li><RouterLink to="/" class="hover:text-gold">Accueil</RouterLink></li>
          <li v-for="lien in liensNavigation" :key="lien.to">
            <RouterLink :to="lien.to" class="hover:text-gold">{{ lien.label }}</RouterLink>
          </li>
        </ul>
      </nav>

      <div>
        <p class="mb-4 text-xs uppercase tracking-widest text-white">Chantier NAVORA</p>
        <address class="not-italic leading-relaxed">
          Quai des Constructeurs<br />
          La Rochelle, France<br />
          contact@navora.example
        </address>
      </div>
    </div>

    <div class="border-t border-white/10">
      <div class="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6 text-xs md:flex-row md:justify-between">
        <p>© {{ annee }} NAVORA — Marque fictive — projet pédagogique.</p>
        <p>Crédits photo : visuels générés pour le projet NAVORA.</p>
      </div>
    </div>
  </footer>
</template>
