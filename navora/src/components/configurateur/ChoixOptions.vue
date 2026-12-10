<script setup lang="ts">
import { Check } from 'lucide-vue-next'
import type { Option } from '@/interfaces'
import { formatPrix } from '@/utils/format'

const props = defineProps<{ options: Option[]; nom: string; legende: string; multiple?: boolean; selection: string | string[] }>()
const emit = defineEmits<{ choisir: [id: string] }>()

const estChoisi = (id: string) => (Array.isArray(props.selection) ? props.selection.includes(id) : props.selection === id)
</script>

<template>
  <fieldset>
    <legend class="text-xs font-medium uppercase tracking-[0.2em] text-white">{{ legende }}</legend>
    <div class="mt-5 flex flex-col gap-3">
      <label
        v-for="option in options"
        :key="option.id"
        class="flex cursor-pointer items-start gap-4 border p-5 transition-colors has-focus-visible:outline has-focus-visible:outline-gold"
        :class="estChoisi(option.id) ? 'border-gold bg-white/[0.04]' : 'border-white/12 hover:border-white/40'"
      >
        <input
          :type="multiple ? 'checkbox' : 'radio'"
          :name="nom"
          :value="option.id"
          :checked="estChoisi(option.id)"
          class="sr-only"
          @change="emit('choisir', option.id)"
        />
        <span class="flex-1">
          <span class="block font-medium">{{ option.label }}</span>
          <span v-if="option.description" class="mt-1 block text-sm leading-relaxed text-slate">{{ option.description }}</span>
        </span>
        <span class="shrink-0 text-right text-sm" :class="estChoisi(option.id) ? 'text-gold' : 'text-slate'">
          {{ option.price ? `+ ${formatPrix(option.price)}` : 'Inclus' }}
        </span>
        <span
          class="mt-0.5 flex size-5 shrink-0 items-center justify-center border transition-colors"
          :class="[multiple ? '' : 'rounded-full', estChoisi(option.id) ? 'border-gold bg-gold text-navy' : 'border-white/30']"
          aria-hidden="true"
        >
          <Check v-if="estChoisi(option.id)" :size="12" :stroke-width="2" />
        </span>
      </label>
    </div>
  </fieldset>
</template>
