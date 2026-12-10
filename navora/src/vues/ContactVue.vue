<script setup lang="ts">
import CoordonneesContact from '@/components/contact/CoordonneesContact.vue'
import FormulaireContact from '@/components/contact/FormulaireContact.vue'
import RencontreContact from '@/components/contact/RencontreContact.vue'
</script>

<template>
  <section class="relative overflow-hidden bg-navy text-white" aria-labelledby="contact-titre">
    <img
      src="/images/Navora 42 au coucher du soleil.png"
      alt=""
      class="absolute inset-x-0 top-0 h-[640px] w-full origin-bottom-right scale-125 object-cover object-right-bottom lg:h-[720px]"
    />
    <div class="absolute inset-x-0 top-0 h-[640px] bg-navy/75 lg:h-[720px]" aria-hidden="true"></div>
    <div class="absolute inset-x-0 top-0 h-[640px] bg-linear-to-b from-transparent via-navy/40 to-navy lg:h-[720px]" aria-hidden="true"></div>

    <div class="relative mx-auto max-w-[1440px] px-6 pt-36 lg:px-20 lg:pt-52">
      <p class="flex items-center gap-4 text-xs font-medium uppercase tracking-[0.2em] text-gold">
        <span class="h-px w-10 bg-gold" aria-hidden="true"></span>
        Contact
      </p>
      <h1 id="contact-titre" class="mt-8 font-serif text-[44px] font-light leading-[1.05] lg:text-[88px]">
        Parlons de <em class="text-gold">votre projet.</em>
      </h1>
      <p class="mt-8 max-w-xl leading-relaxed text-white/85 lg:text-lg">
        Un devis, un essai en mer, une visite du chantier : un conseiller vous répond sous 48 heures ouvrées.
      </p>

      <div class="mt-16 grid gap-12 pb-18 lg:mt-28 lg:grid-cols-12 lg:gap-8 lg:pb-30">
        <div class="order-last lg:order-first lg:col-span-4">
          <CoordonneesContact />
        </div>
        <div class="-mx-6 sm:mx-0 lg:col-span-7 lg:col-start-6">
          <FormulaireContact />
        </div>
      </div>
    </div>
  </section>
  <RencontreContact />
</template>
