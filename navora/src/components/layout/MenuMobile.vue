<script setup lang="ts">
import { X } from 'lucide-vue-next'
import { liensNavigation } from '@/components/layout/navigation'

defineProps<{ ouvert: boolean }>()
const emit = defineEmits<{ fermer: [] }>()
</script>

<template>
  <Transition
    enter-active-class="transition-opacity duration-300"
    enter-from-class="opacity-0"
    leave-active-class="transition-opacity duration-200"
    leave-to-class="opacity-0"
  >
    <div
      v-if="ouvert"
      class="fixed inset-0 z-50 flex flex-col bg-navy px-6 lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      @keydown.esc="emit('fermer')"
    >
      <div class="flex h-20 items-center justify-between">
        <span class="font-serif text-2xl tracking-[0.3em]">NAVORA</span>
        <button type="button" class="p-2" aria-label="Fermer le menu" @click="emit('fermer')">
          <X :size="26" :stroke-width="1.5" />
        </button>
      </div>

      <nav class="mt-10" aria-label="Navigation mobile">
        <ul class="flex flex-col gap-6">
          <li v-for="lien in liensNavigation" :key="lien.to">
            <RouterLink :to="lien.to" class="font-serif text-3xl text-white hover:text-gold" active-class="!text-gold">
              {{ lien.label }}
            </RouterLink>
          </li>
        </ul>
      </nav>

      <RouterLink
        to="/configurateur"
        class="mt-auto mb-10 block bg-gold px-5 py-4 text-center text-xs font-medium uppercase tracking-widest text-navy"
      >
        Configurer mon yacht
      </RouterLink>
    </div>
  </Transition>
</template>
