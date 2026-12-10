<script setup lang="ts">
import { Check } from 'lucide-vue-next'
import { useConfigurator, etapes } from '@/composables/configurateur'

const { state, goTo } = useConfigurator()
</script>

<template>
  <nav class="border-b border-white/12 bg-navy" aria-label="Étapes de la configuration">
    <ol class="mx-auto hidden max-w-[1440px] grid-cols-6 gap-6 px-20 lg:grid">
      <li v-for="(etape, index) in etapes" :key="etape">
        <button
          type="button"
          class="flex w-full cursor-pointer items-center gap-3 border-b-2 py-6 text-xs font-medium uppercase tracking-[0.2em] transition-colors"
          :class="
            index + 1 === state.step
              ? 'border-gold text-gold'
              : index + 1 < state.step
                ? 'border-white/12 text-white hover:text-gold'
                : 'border-white/12 text-white/50 hover:text-white'
          "
          :aria-current="index + 1 === state.step ? 'step' : undefined"
          @click="goTo(index + 1)"
        >
          <Check v-if="index + 1 < state.step" :size="14" :stroke-width="1.5" aria-hidden="true" />
          <span v-else class="font-normal">{{ String(index + 1).padStart(2, '0') }}</span>
          {{ etape }}
        </button>
      </li>
    </ol>

    <div class="px-6 py-4 lg:hidden">
      <div class="flex items-center justify-between text-xs">
        <p class="font-medium uppercase tracking-[0.2em] text-gold">
          {{ String(state.step).padStart(2, '0') }} · {{ etapes[state.step - 1] }}
        </p>
        <p class="text-slate">Étape {{ state.step }} sur {{ etapes.length }}</p>
      </div>
      <ol class="mt-4 grid grid-cols-6 gap-2">
        <li v-for="(etape, index) in etapes" :key="etape">
          <button
            type="button"
            class="block h-6 w-full cursor-pointer"
            :aria-label="`Étape ${index + 1} : ${etape}`"
            :aria-current="index + 1 === state.step ? 'step' : undefined"
            @click="goTo(index + 1)"
          >
            <span
              class="block h-0.5 w-full"
              :class="index + 1 === state.step ? 'bg-gold' : index + 1 < state.step ? 'bg-white' : 'bg-white/20'"
            ></span>
          </button>
        </li>
      </ol>
    </div>
  </nav>
</template>
