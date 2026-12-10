<script setup lang="ts">
import { ref } from 'vue'
import { Plus } from 'lucide-vue-next'
import { questions } from '@/data/financement'

const ouverte = ref<number | null>(0)

function basculer(index: number) {
  ouverte.value = ouverte.value === index ? null : index
}
</script>

<template>
  <section class="bg-ivory py-18 text-navy lg:py-30" aria-labelledby="faq-titre">
    <div class="mx-auto grid max-w-[1440px] gap-10 px-6 lg:grid-cols-12 lg:gap-8 lg:px-20">
      <div class="lg:col-span-4">
        <p class="text-xs font-medium uppercase tracking-[0.2em] text-gold-deep">Questions fréquentes</p>
        <h2 id="faq-titre" class="mt-6 font-serif text-[34px] font-light leading-[1.15] lg:text-[53px]">
          Bon à <em class="text-gold-deep">savoir.</em>
        </h2>
      </div>

      <div class="lg:col-span-8">
        <div class="border-b border-navy/12">
          <div v-for="(item, index) in questions" :key="item.question" class="border-t border-navy/12">
            <h3>
              <button
                :id="`faq-q-${index}`"
                type="button"
                class="flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left font-serif text-2xl transition-colors hover:text-gold-deep"
                :aria-expanded="ouverte === index"
                :aria-controls="`faq-r-${index}`"
                @click="basculer(index)"
              >
                {{ item.question }}
                <Plus
                  :size="18"
                  :stroke-width="1.25"
                  class="shrink-0 text-gold-deep transition-transform duration-300"
                  :class="ouverte === index ? 'rotate-45' : ''"
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              :id="`faq-r-${index}`"
              role="region"
              :aria-labelledby="`faq-q-${index}`"
              class="grid transition-[grid-template-rows] duration-300"
              :class="ouverte === index ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
            >
              <p class="overflow-hidden pr-10 leading-relaxed text-slate-deep" :class="ouverte === index ? 'pb-6' : ''">
                {{ item.reponse }}
              </p>
            </div>
          </div>
        </div>
        <p class="mt-8 text-sm text-slate-deep">
          Un crédit vous engage et doit être remboursé. Vérifiez vos capacités de remboursement avant de vous engager.
        </p>
      </div>
    </div>
  </section>
</template>
