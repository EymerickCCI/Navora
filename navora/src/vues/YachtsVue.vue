<script setup lang="ts">
import HeroYachts from '@/components/yachts/HeroYachts.vue'
import FicheModele from '@/components/yachts/FicheModele.vue'
import ComparatifYachts from '@/components/yachts/ComparatifYachts.vue'
import BandeauPhoto from '@/components/ui/BandeauPhoto.vue'
import BoutonBase from '@/components/ui/BoutonBase.vue'
import { yachts } from '@/data/yacht'

const themes = ['navy', 'ivoire', 'ocean'] as const
</script>

<template>
  <HeroYachts />
  <FicheModele
    v-for="(yacht, index) in yachts"
    :key="yacht.id"
    :yacht="yacht"
    :position="index + 1"
    :theme="themes[index % themes.length]!"
  />
  <ComparatifYachts />
  <BandeauPhoto surtitre="Accompagnement" titre-id="accompagnement-titre" image="/images/Navora 55 au coucher du soleil.png">
    Pas encore décidé ? <em>Parlons-en à bord.</em>
    <template #actions>
      <BoutonBase :to="{ path: '/contact', query: { objet: 'rendez-vous' } }" class="py-4">Prendre rendez-vous</BoutonBase>
      <BoutonBase to="/configurateur" variante="secondaire" class="py-4 text-white">Configurer mon yacht</BoutonBase>
    </template>
  </BandeauPhoto>
</template>
