<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Menu } from 'lucide-vue-next'
import MenuMobile from '@/components/layout/MenuMobile.vue'
import { liensNavigation } from '@/components/layout/navigation'

const route = useRoute()
const aDefile = ref(false)
const menuOuvert = ref(false)

const fondPlein = computed(() => aDefile.value || route.name !== 'accueil')

function surDefilement() {
  aDefile.value = window.scrollY > 40
}

onMounted(() => {
  surDefilement()
  window.addEventListener('scroll', surDefilement, { passive: true })
})
onUnmounted(() => window.removeEventListener('scroll', surDefilement))

watch(() => route.fullPath, () => (menuOuvert.value = false))

</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 transition-colors duration-300" :class="fondPlein ? 'bg-navy/95 border-b border-white/10' : 'bg-transparent'">
    <div class="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

      <RouterLink to="/" class="font-serif text-2xl tracking-[0.3em] text-white" aria-label="NAVORA, accueil">
        NAVORA
      </RouterLink>

      <nav class="hidden lg:block" aria-label="Navigation principale">
        <ul class="flex items-center gap-8 text-sm tracking-wide">
          <li v-for="lien in liensNavigation" :key="lien.to">
            <RouterLink :to="lien.to" class="text-white/80 transition-colors hover:text-gold" active-class="!text-gold">
              {{ lien.label }}
            </RouterLink>
          </li>
        </ul>
      </nav>

      <RouterLink to="/configurateur"
        class="hidden border border-gold bg-gold px-5 py-3 text-xs font-medium uppercase tracking-widest text-navy transition-colors hover:bg-transparent hover:text-gold lg:inline-block"
      >
        Configurer mon yacht
      </RouterLink>

      <button
        type="button"
        class="p-2 text-white lg:hidden"
        aria-label="Ouvrir le menu"
        :aria-expanded="menuOuvert"
        @click="menuOuvert = true"
      >
        <Menu :size="26" :stroke-width="1.5" />
      </button>
    </div>

    <MenuMobile :ouvert="menuOuvert" @fermer="menuOuvert = false" />
  </header>
</template>
