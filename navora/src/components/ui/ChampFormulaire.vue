<script setup lang="ts">
// Champ de formulaire avec label, message d'erreur et v-model
const modele = defineModel<string>({ default: '' })

defineProps<{
  id: string
  label: string
  type?: string
  erreur?: string
  requis?: boolean
  multiligne?: boolean
}>()
</script>

<template>
  <div class="flex flex-col gap-2">
    <label :for="id" class="text-xs uppercase tracking-widest text-slate-deep">
      {{ label }}<span v-if="requis" class="text-gold-deep"> *</span>
    </label>
    <textarea
      v-if="multiligne"
      :id="id"
      v-model="modele"
      rows="5"
      class="border bg-white px-4 py-3 text-navy outline-none focus:border-gold-deep"
      :class="erreur ? 'border-red-700' : 'border-navy/20'"
      :aria-invalid="!!erreur"
      :aria-describedby="erreur ? `${id}-erreur` : undefined"
    />
    <input
      v-else
      :id="id"
      v-model="modele"
      :type="type ?? 'text'"
      class="border bg-white px-4 py-3 text-navy outline-none focus:border-gold-deep"
      :class="erreur ? 'border-red-700' : 'border-navy/20'"
      :aria-invalid="!!erreur"
      :aria-describedby="erreur ? `${id}-erreur` : undefined"
    />
    <p v-if="erreur" :id="`${id}-erreur`" class="text-sm text-red-700">{{ erreur }}</p>
  </div>
</template>
