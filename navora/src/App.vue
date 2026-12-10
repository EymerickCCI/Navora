<script setup lang="ts">
import { watch, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import AOS from 'aos'
import AppHeader from '@/components/layout/AppHeader.vue'
import AppFooter from '@/components/layout/AppFooter.vue'

// Recalcule les animations AOS après chaque changement de page
const route = useRoute()
watch(
  () => route.fullPath,
  async () => {
    await nextTick()
    AOS.refreshHard()
  },
)
</script>

<template>
  <AppHeader />
  <main id="contenu">
    <RouterView />
  </main>
  <AppFooter />
</template>
