<script setup lang="ts">
import { CircleAlert, Check } from 'lucide-vue-next'

// Champ du design system : une ligne, un label qui remonte au focus ou quand le champ est rempli
const modele = defineModel<string>({ default: '' })

defineProps<{
  id: string
  label: string
  type?: string
  erreur?: string
  valide?: boolean
  requis?: boolean
  multiligne?: boolean
  autocomplete?: string
}>()

const emit = defineEmits<{ blur: [] }>()
</script>

<template>
  <div>
    <div class="relative">
      <!-- placeholder=" " permet de savoir si le champ est vide (peer-placeholder-shown) -->
      <textarea
        v-if="multiligne"
        :id="id"
        v-model="modele"
        rows="4"
        placeholder=" "
        class="peer w-full resize-y border-b bg-transparent pt-7 pb-2 text-navy outline-none transition-colors focus:border-gold-deep"
        :class="erreur ? 'border-erreur' : valide ? 'border-succes' : 'border-navy/30'"
        :required="requis"
        :aria-invalid="!!erreur"
        :aria-describedby="erreur ? `${id}-message` : undefined"
        @blur="emit('blur')"
      />
      <input
        v-else
        :id="id"
        v-model="modele"
        :type="type ?? 'text'"
        :autocomplete="autocomplete"
        placeholder=" "
        class="peer w-full border-b bg-transparent pt-7 pb-2 text-navy outline-none transition-colors focus:border-gold-deep"
        :class="erreur ? 'border-erreur' : valide ? 'border-succes' : 'border-navy/30'"
        :required="requis"
        :aria-invalid="!!erreur"
        :aria-describedby="erreur ? `${id}-message` : undefined"
        @blur="emit('blur')"
      />
      <label
        :for="id"
        class="pointer-events-none absolute top-0 left-0 text-[11px] font-medium uppercase tracking-[0.2em] transition-all peer-placeholder-shown:top-7 peer-placeholder-shown:text-base peer-placeholder-shown:font-normal peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-placeholder-shown:text-slate-deep peer-focus:top-0 peer-focus:text-[11px] peer-focus:font-medium peer-focus:uppercase peer-focus:tracking-[0.2em] peer-focus:text-gold-deep"
        :class="erreur ? 'text-erreur' : 'text-slate-deep'"
      >
        {{ label }}<span v-if="!requis" class="normal-case tracking-normal"> (facultatif)</span>
      </label>
    </div>
    <p v-if="erreur" :id="`${id}-message`" class="mt-2 flex items-center gap-2 text-sm text-erreur">
      <CircleAlert :size="14" :stroke-width="1.25" aria-hidden="true" /> {{ erreur }}
    </p>
    <p v-else-if="valide" class="mt-2 flex items-center gap-2 text-sm text-succes">
      <Check :size="14" :stroke-width="1.25" aria-hidden="true" /> Vérifié
    </p>
  </div>
</template>
