<script setup lang="ts">
import { ref, computed } from 'vue'
import { ArrowRight } from 'lucide-vue-next'
import BoutonBase from '@/components/ui/BoutonBase.vue'
import LienTexte from '@/components/ui/LienTexte.vue'
import ProfilYacht from '@/components/configurateur/ProfilYacht.vue'
import { couleurs } from '@/data/options'
import { trouverYacht } from '@/data/yacht'
import { formatPrix } from '@/utils/format'

const yacht = trouverYacht('navora-55')!
const couleurId = ref('gris')
const couleur = computed(() => couleurs.find((c) => c.id === couleurId.value)!)

const etapes = ['Modèle', 'Couleur', 'Motorisation', 'Intérieur', 'Équipements', 'Récapitulatif']
</script>

<template>
  <section class="overflow-hidden bg-ocean text-white" aria-labelledby="configurateur-titre">
    <div class="mx-auto grid max-w-[1440px] items-center gap-10 px-6 py-18 lg:grid-cols-12 lg:gap-8 lg:px-20 lg:py-30">
      <div class="lg:col-span-5">
        <p class="text-xs font-medium uppercase tracking-[0.2em] text-gold">
          Configurateur <span class="text-slate">(05)</span>
        </p>
        <h2 id="configurateur-titre" class="mt-6 font-serif text-[34px] font-light leading-[1.15] lg:text-[53px]">
          Composez le vôtre,<br />
          <em>option par option.</em>
        </h2>
        <p class="mt-6 leading-relaxed text-slate">
          <span class="hidden lg:inline">Six étapes, un prix mis à jour à chaque choix, une fiche PDF à emporter.</span>
          Essayez une teinte de coque :
        </p>

        <!-- Pastilles de teinte -->
        <div class="mt-8 flex gap-3" role="radiogroup" aria-label="Teinte de coque">
          <button
            v-for="teinte in couleurs"
            :key="teinte.id"
            type="button"
            role="radio"
            class="flex size-[60px] cursor-pointer items-center justify-center rounded-full border transition-colors"
            :class="teinte.id === couleurId ? 'border-gold' : 'border-transparent hover:border-white/40'"
            :aria-checked="teinte.id === couleurId"
            :aria-label="teinte.label"
            @click="couleurId = teinte.id"
          >
            <span class="size-[46px] rounded-full border border-white/20" :style="{ backgroundColor: teinte.hex }"></span>
          </button>
        </div>
        <p class="mt-4 text-sm text-slate" aria-live="polite">
          <span class="font-medium text-white">{{ couleur.label }}</span>
          · {{ couleur.price > 0 ? `+ ${formatPrix(couleur.price)}` : 'Sans supplément' }}
        </p>

        <div class="mt-10 hidden flex-col items-start gap-8 lg:flex">
          <BoutonBase to="/configurateur" class="py-4">
            Configurer mon yacht <ArrowRight :size="16" :stroke-width="1.25" aria-hidden="true" />
          </BoutonBase>
          <LienTexte to="/financement">Simuler un financement</LienTexte>
        </div>
      </div>

      <!-- Profil SVG + cote -->
      <div class="lg:col-span-7 lg:-mr-20" data-aos="fade-up">
        <ProfilYacht :couleur="couleur.hex" :titre="`${yacht.name}, coque ${couleur.label}`" class="text-white" />
        <div class="mt-4 flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-slate lg:mr-20" aria-hidden="true">
          <span class="h-3 w-px bg-slate"></span>
          <span class="h-px flex-1 bg-slate/60"></span>
          <span>{{ yacht.name }} · {{ yacht.length.toFixed(1).replace('.', ',') }} m</span>
          <span class="h-px flex-1 bg-slate/60"></span>
          <span class="h-3 w-px bg-slate"></span>
        </div>
        <ol class="mt-8 hidden flex-wrap gap-x-7 gap-y-2 text-sm text-slate lg:flex">
          <li v-for="(etape, index) in etapes" :key="etape">
            <span class="text-gold">{{ String(index + 1).padStart(2, '0') }}</span>
            <span class="ml-1.5" :class="index === 1 ? 'text-white' : ''">{{ etape }}</span>
          </li>
        </ol>
      </div>

      <div class="flex flex-col gap-8 lg:hidden">
        <BoutonBase to="/configurateur" class="py-4">Configurer mon yacht</BoutonBase>
        <LienTexte to="/financement">Simuler un financement</LienTexte>
      </div>
    </div>
  </section>
</template>
