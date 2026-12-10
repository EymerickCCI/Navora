<script setup lang="ts">
import { ref } from 'vue'
import { ArrowRight, Download, RotateCcw } from 'lucide-vue-next'
import BoutonBase from '@/components/ui/BoutonBase.vue'
import { useConfigurator } from '@/composables/configurateur'
import { genererFichePdf } from '@/utils/pdf'
import { formatPrix } from '@/utils/format'

const { yacht, couleur, lines, optionsTotal, total, reset } = useConfigurator()

const enCours = ref(false)
async function telecharger() {
  enCours.value = true
  try {
    await genererFichePdf({ yacht: yacht.value, couleur: couleur.value, lignes: lines.value, optionsTotal: optionsTotal.value, total: total.value })
  } finally {
    enCours.value = false
  }
}
</script>

<template>
  <div>
    <table class="w-full text-left text-sm">
      <caption class="sr-only">Détail tarifaire de votre configuration</caption>
      <thead>
        <tr class="text-[11px] uppercase tracking-[0.2em] text-slate">
          <th scope="col" class="pb-4 font-medium">Poste</th>
          <th scope="col" class="pb-4 font-medium">Choix</th>
          <th scope="col" class="pb-4 text-right font-medium">Prix HT</th>
        </tr>
      </thead>
      <tbody>
        <tr class="border-t border-white/12">
          <th scope="row" class="py-4 pr-4 font-normal text-slate">Modèle</th>
          <td class="py-4 pr-4">{{ yacht.name }}</td>
          <td class="py-4 text-right whitespace-nowrap">{{ formatPrix(yacht.basePrice) }}</td>
        </tr>
        <tr v-for="(ligne, i) in lines" :key="i" class="border-t border-white/12">
          <th scope="row" class="py-4 pr-4 font-normal text-slate">{{ ligne.poste }}</th>
          <td class="py-4 pr-4">{{ ligne.choix }}</td>
          <td class="py-4 text-right whitespace-nowrap">{{ ligne.prix ? `+ ${formatPrix(ligne.prix)}` : 'Inclus' }}</td>
        </tr>
      </tbody>
      <tfoot>
        <tr class="border-t border-white/40">
          <th scope="row" colspan="2" class="py-4 font-medium">Total options</th>
          <td class="py-4 text-right font-medium whitespace-nowrap">{{ formatPrix(optionsTotal) }}</td>
        </tr>
      </tfoot>
    </table>

    <div class="mt-8 bg-ocean p-6 sm:p-8">
      <p class="text-[11px] font-medium uppercase tracking-[0.2em] text-slate">Prix total HT</p>
      <p class="mt-6 font-serif text-[48px] font-light leading-none sm:text-[64px]">{{ formatPrix(total) }}</p>
    </div>

    <div class="mt-8 flex flex-col gap-3">
      <BoutonBase :to="{ path: '/contact', query: { model: yacht.id, objet: 'devis' } }" class="py-4">
        Demander un devis <ArrowRight :size="16" :stroke-width="1.25" aria-hidden="true" />
      </BoutonBase>
      <BoutonBase :to="{ path: '/financement', query: { prix: total }, hash: '#simulateur' }" variante="secondaire" class="py-4">
        Financer cette configuration
      </BoutonBase>
    </div>

    <div class="mt-6 flex flex-wrap items-center justify-between gap-4">
      <button
        type="button"
        class="flex cursor-pointer items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-gold transition-opacity hover:opacity-80 disabled:cursor-wait disabled:opacity-50"
        :disabled="enCours"
        @click="telecharger"
      >
        <Download :size="16" :stroke-width="1.25" aria-hidden="true" />
        {{ enCours ? 'Génération…' : 'Télécharger la fiche PDF' }}
      </button>
      <button
        type="button"
        class="flex cursor-pointer items-center gap-2 text-xs uppercase tracking-[0.2em] text-slate transition-colors hover:text-white"
        @click="reset"
      >
        <RotateCcw :size="14" :stroke-width="1.25" aria-hidden="true" /> Recommencer
      </button>
    </div>
  </div>
</template>
