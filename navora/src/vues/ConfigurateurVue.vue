<script setup lang="ts">
import { ref, watch, nextTick } from 'vue'
import { ArrowLeft, ArrowRight, Check } from 'lucide-vue-next'
import EtapesConfigurateur from '@/components/configurateur/EtapesConfigurateur.vue'
import VisuelConfigurateur from '@/components/configurateur/VisuelConfigurateur.vue'
import ChoixOptions from '@/components/configurateur/ChoixOptions.vue'
import RecapConfigurateur from '@/components/configurateur/RecapConfigurateur.vue'
import { useConfigurator, etapes } from '@/composables/configurateur'
import { yachts } from '@/data/yacht'
import { couleurs, motorisations, amenagements, equipements } from '@/data/options'
import { formatPrix, formatNombre } from '@/utils/format'

const props = defineProps<{ model?: string }>()

const { state, yacht, couleur, optionsTotal, total, setModel, toggleEquipment, next, prev } = useConfigurator()

// Arrivée depuis /configurateur/navora-55 : modèle présélectionné, on passe directement à la couleur
watch(
  () => props.model,
  (id) => {
    if (!id) return
    setModel(id)
    if (state.step === 1) state.step = 2
  },
  { immediate: true },
)

const intro: Record<number, { titre: string; texte: string }> = {
  1: { titre: 'Votre modèle', texte: 'Trois longueurs, une même carène et le même soin. Choisissez la base de votre NAVORA.' },
  2: { titre: 'Couleur de coque', texte: 'Une laque bi-composant appliquée à la main, en six couches. Le pont et les superstructures restent en blanc.' },
  3: { titre: 'Motorisation', texte: 'Toutes nos motorisations sont montées sur silentblocs et acceptent le carburant HVO.' },
  4: { titre: 'Aménagement intérieur', texte: "Essences, cuirs et tissus sont choisis à l'atelier, avec vous, lors d'un rendez-vous dédié." },
  5: { titre: 'Équipements', texte: 'Ajoutez les équipements qui comptent pour votre programme de navigation. Plusieurs choix possibles.' },
}

// Au changement d'étape : focus sur le titre (lecteurs d'écran) et retour en haut en mobile
const titre = ref<HTMLElement | null>(null)
watch(
  () => state.step,
  async () => {
    await nextTick()
    titre.value?.focus({ preventScroll: true })
    if (window.innerWidth < 1024) window.scrollTo({ top: 0, behavior: 'smooth' })
  },
)
</script>

<template>
  <div class="pt-20">
    <EtapesConfigurateur />

    <div class="grid lg:grid-cols-12">
      <div :class="state.step === 6 ? 'lg:col-span-6' : 'lg:col-span-7'">
        <div class="lg:sticky lg:top-20">
          <VisuelConfigurateur />
        </div>
      </div>

      <section
        class="px-6 py-10 pb-36 sm:px-16 lg:py-16 lg:pb-16"
        :class="state.step === 6 ? 'lg:col-span-6' : 'lg:col-span-5'"
        aria-labelledby="etape-titre"
      >
        <p class="text-[11px] font-medium uppercase tracking-[0.2em] text-slate">Étape {{ state.step }} sur {{ etapes.length }}</p>
        <h1 id="etape-titre" ref="titre" tabindex="-1" class="mt-4 font-serif text-4xl font-light outline-none lg:text-5xl">
          {{ state.step === 6 ? `Votre ${yacht.name}` : intro[state.step]!.titre }}
        </h1>
        <p v-if="state.step < 6" class="mt-5 leading-relaxed text-slate">{{ intro[state.step]!.texte }}</p>
        <p v-else class="mt-5 text-sm text-slate">Configuration enregistrée sur cet appareil. Vous pouvez revenir la modifier à tout moment.</p>

        <div class="mt-10">
          <!-- 1. Modèle -->
          <fieldset v-if="state.step === 1">
            <legend class="sr-only">Modèle</legend>
            <div class="flex flex-col gap-3">
              <label
                v-for="item in yachts"
                :key="item.id"
                class="flex cursor-pointer items-center gap-5 border p-5 transition-colors has-focus-visible:outline has-focus-visible:outline-gold"
                :class="state.model === item.id ? 'border-gold bg-white/[0.04]' : 'border-white/12 hover:border-white/40'"
              >
                <input type="radio" name="modele" :value="item.id" :checked="state.model === item.id" class="sr-only" @change="setModel(item.id)" />
                <span class="flex-1">
                  <span class="block font-serif text-2xl">{{ item.name }}</span>
                  <span class="mt-1 block text-sm text-slate">
                    {{ item.category }} · {{ formatNombre(item.length, 0) }} m · {{ item.guests }} invités
                  </span>
                </span>
                <span class="text-right text-sm" :class="state.model === item.id ? 'text-gold' : 'text-slate'">
                  dès {{ formatPrix(item.basePrice) }}
                </span>
              </label>
            </div>
          </fieldset>

          <!-- 2. Couleur -->
          <fieldset v-else-if="state.step === 2">
            <div class="flex items-baseline justify-between gap-4">
              <legend class="text-xs font-medium uppercase tracking-[0.2em] text-white">Teinte</legend>
              <p class="text-sm text-slate">{{ couleur.label }} · {{ couleur.price ? `+ ${formatPrix(couleur.price)}` : 'Inclus' }}</p>
            </div>
            <div class="mt-6 flex flex-wrap gap-5">
              <label v-for="c in couleurs" :key="c.id" class="group flex cursor-pointer flex-col items-center gap-3">
                <input v-model="state.color" type="radio" name="couleur" :value="c.id" class="peer sr-only" />
                <span
                  class="flex size-16 items-center justify-center rounded-full border p-1 transition-colors peer-focus-visible:outline peer-focus-visible:outline-gold"
                  :class="state.color === c.id ? 'border-gold' : 'border-transparent group-hover:border-white/40'"
                >
                  <span class="size-full rounded-full border border-white/20" :style="{ backgroundColor: c.hex }"></span>
                </span>
                <span class="text-xs" :class="state.color === c.id ? 'text-gold' : 'text-slate'">{{ c.label }}</span>
              </label>
            </div>
          </fieldset>

          <!-- 3 à 5. Options -->
          <ChoixOptions
            v-else-if="state.step === 3"
            :options="motorisations"
            nom="motorisation"
            legende="Motorisation"
            :selection="state.engine"
            @choisir="state.engine = $event"
          />
          <ChoixOptions
            v-else-if="state.step === 4"
            :options="amenagements"
            nom="amenagement"
            legende="Ambiance"
            :selection="state.interior"
            @choisir="state.interior = $event"
          />
          <ChoixOptions
            v-else-if="state.step === 5"
            :options="equipements"
            nom="equipements"
            legende="Équipements"
            multiple
            :selection="state.equipments"
            @choisir="toggleEquipment"
          />

          <!-- 6. Récapitulatif -->
          <RecapConfigurateur v-else />
        </div>

        <!-- Prix + navigation (desktop) -->
        <div v-if="state.step < 6" class="mt-14 hidden border-t border-white/12 pt-10 lg:block">
          <p class="text-[11px] font-medium uppercase tracking-[0.2em] text-slate">Prix total HT</p>
          <p class="mt-4 font-serif text-[64px] font-light leading-none" aria-live="polite">{{ formatPrix(total) }}</p>
          <p class="mt-4 text-sm text-slate">Modèle {{ formatPrix(yacht.basePrice) }} · options + {{ formatPrix(optionsTotal) }}</p>
          <div class="mt-10 flex flex-wrap items-center gap-4">
            <button
              v-if="state.step > 1"
              type="button"
              class="inline-flex cursor-pointer items-center gap-3 border border-white/40 px-6 py-4 text-xs font-medium uppercase tracking-[0.2em] transition-colors hover:border-gold hover:text-gold"
              @click="prev"
            >
              <ArrowLeft :size="16" :stroke-width="1.25" aria-hidden="true" /> Précédent
            </button>
            <button
              type="button"
              class="inline-flex cursor-pointer items-center gap-3 border border-gold bg-gold px-6 py-4 text-xs font-medium uppercase tracking-[0.2em] text-navy transition-colors hover:bg-transparent hover:text-gold"
              @click="next"
            >
              Suivant <ArrowRight :size="16" :stroke-width="1.25" aria-hidden="true" />
            </button>
            <p class="text-sm text-slate">Ensuite : {{ etapes[state.step] }}</p>
          </div>
        </div>
        <button
          v-else
          type="button"
          class="mt-6 hidden cursor-pointer items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] transition-colors hover:text-gold lg:inline-flex"
          @click="prev"
        >
          <ArrowLeft :size="16" :stroke-width="1.25" aria-hidden="true" /> Précédent
        </button>

        <p class="mt-12 text-xs text-slate">Prix indicatifs hors taxes, hors transport et mise à l'eau.</p>
      </section>
    </div>

    <!-- Barre collée en bas (mobile) : total + navigation -->
    <div class="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-white/12 bg-navy/95 px-6 py-4 backdrop-blur lg:hidden">
      <div class="flex-1">
        <p class="text-[10px] font-medium uppercase tracking-[0.2em] text-slate">Total HT</p>
        <p class="font-serif text-2xl leading-tight" aria-live="polite">{{ formatPrix(total) }}</p>
      </div>
      <button
        type="button"
        class="flex size-12 cursor-pointer items-center justify-center border border-white/40 disabled:opacity-30"
        :disabled="state.step === 1"
        aria-label="Étape précédente"
        @click="prev"
      >
        <ArrowLeft :size="16" :stroke-width="1.25" aria-hidden="true" />
      </button>
      <button
        v-if="state.step < 6"
        type="button"
        class="flex h-12 cursor-pointer items-center gap-2 bg-gold px-5 text-xs font-medium uppercase tracking-[0.2em] text-navy"
        @click="next"
      >
        Suivant <ArrowRight :size="16" :stroke-width="1.25" aria-hidden="true" />
      </button>
      <span v-else class="flex h-12 items-center gap-2 px-2 text-xs uppercase tracking-[0.2em] text-gold">
        <Check :size="16" :stroke-width="1.25" aria-hidden="true" /> Terminé
      </span>
    </div>
  </div>
</template>
