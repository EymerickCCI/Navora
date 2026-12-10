<script setup lang="ts">
import type { Yacht } from '@/interfaces'
import LienTexte from '@/components/ui/LienTexte.vue'
import { yachts } from '@/data/yacht'
import { formatNombre, formatPrix } from '@/utils/format'

const lignes: { label: string; valeur: (yacht: Yacht) => string; prix?: boolean }[] = [
  { label: 'Longueur', valeur: (y) => `${formatNombre(y.length, 1)} m` },
  { label: 'Largeur', valeur: (y) => `${formatNombre(y.width, 1)} m` },
  { label: 'Cabines', valeur: (y) => `${y.cabins}${y.crewCabin ? ' + équipage' : ''}` },
  { label: 'Vitesse max.', valeur: (y) => `${y.maxSpeed} nœuds` },
  { label: 'Autonomie', valeur: (y) => `${y.range} milles` },
  { label: 'Prix de base HT', valeur: (y) => formatPrix(y.basePrice), prix: true },
]
</script>

<template>
  <section class="bg-ivory py-18 text-navy lg:py-30" aria-labelledby="comparatif-titre">
    <div class="mx-auto max-w-[1440px] px-6 lg:px-20">
      <div class="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p class="text-xs font-medium uppercase tracking-[0.2em] text-gold-deep">Comparer</p>
          <h2 id="comparatif-titre" class="mt-6 font-serif text-[34px] font-light leading-[1.15] lg:text-[53px]">
            La gamme <em>côte à côte.</em>
          </h2>
        </div>
        <LienTexte :to="{ path: '/contact', query: { objet: 'catalogue' } }" clair>Recevoir le catalogue complet</LienTexte>
      </div>

      <table class="mt-12 w-full table-fixed text-left lg:mt-16" data-aos="fade-up">
        <caption class="sr-only">Comparaison des caractéristiques des trois modèles NAVORA</caption>
        <colgroup>
          <col class="w-[28%] lg:w-[22%]" />
          <col v-for="yacht in yachts" :key="yacht.id" />
        </colgroup>
        <thead>
          <tr class="border-b border-navy">
            <td></td>
            <th v-for="yacht in yachts" :key="yacht.id" scope="col" class="pb-4 font-normal lg:pb-6">
              <RouterLink :to="{ hash: `#${yacht.id}` }" class="font-serif font-light transition-colors hover:text-gold-deep">
                <span class="block text-[10px] tracking-[0.2em] text-slate-deep lg:hidden">NAVORA</span>
                <span class="text-4xl lg:text-[40px]">
                  <span class="hidden lg:inline">NAVORA </span>{{ yacht.name.replace('NAVORA ', '') }}
                </span>
              </RouterLink>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="ligne in lignes" :key="ligne.label" class="border-b border-navy/12 last:border-b-0">
            <th scope="row" class="py-5 pr-2 align-top text-[10px] font-medium uppercase tracking-[0.2em] text-slate-deep lg:py-6 lg:text-xs">
              {{ ligne.label }}
            </th>
            <td
              v-for="yacht in yachts"
              :key="yacht.id"
              class="py-5 pr-2 align-top font-serif text-[17px] leading-snug lg:py-6 lg:text-[22px]"
              :class="{ 'text-gold-deep': ligne.prix }"
            >
              {{ ligne.valeur(yacht) }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
