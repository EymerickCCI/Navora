<script setup lang="ts">
import BoutonBase from '@/components/ui/BoutonBase.vue'
import BandeauPhoto from '@/components/ui/BandeauPhoto.vue'
</script>

<template>
  <BandeauPhoto surtitre="Essai en mer" titre-id="essai-titre" image="/images/Navire de luxe NAVORA 68 au coucher du soleil.png">
    Venez prendre la mer <em>à La Rochelle.</em>
    <template #actions>
      <BoutonBase :to="{ path: '/contact', query: { objet: 'essai' } }" class="py-4">Réserver un essai</BoutonBase>
      <BoutonBase to="/contact" variante="secondaire" class="py-4 text-white max-sm:hidden">Nous contacter</BoutonBase>
    </template>
  </BandeauPhoto>
</template>
