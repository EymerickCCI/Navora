<script setup lang="ts">
import HeroFinancement from '@/components/financement/HeroFinancement.vue'
import SolutionsFinancement from '@/components/financement/SolutionsFinancement.vue'
import SimulateurFinancement from '@/components/financement/SimulateurFinancement.vue'
import ParcoursFinancement from '@/components/financement/ParcoursFinancement.vue'
import FaqFinancement from '@/components/financement/FaqFinancement.vue'
import BandeauPhoto from '@/components/ui/BandeauPhoto.vue'
import BoutonBase from '@/components/ui/BoutonBase.vue'
</script>

<template>
  <HeroFinancement />
  <SolutionsFinancement />
  <SimulateurFinancement />
  <ParcoursFinancement />
  <FaqFinancement />
  <BandeauPhoto surtitre="Conseil" titre-id="conseil-titre" image="/images/Navire de luxe NAVORA 68 au coucher du soleil.png">
    Un conseiller dédié, <em>du devis à la livraison.</em>
    <template #actions>
      <BoutonBase to="/contact?objet=rendez-vous" class="py-4">Prendre rendez-vous</BoutonBase>
    </template>
  </BandeauPhoto>
</template>
