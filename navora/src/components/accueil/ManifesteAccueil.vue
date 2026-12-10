<script setup lang="ts">
import SymboleNavora from '@/components/ui/SymboleNavora.vue'

const principes = [
  {
    numero: 'I',
    titre: 'Retenue',
    texte: "Des lignes tendues, sans ornement superflu. Ce qui n'apporte rien en mer n'a pas sa place à bord.",
  },
  {
    numero: 'II',
    titre: 'Endurance',
    texte: 'Des coques pensées pour durer trente ans, et des saisons entières loin des pontons.',
  },
  {
    numero: 'III',
    titre: 'Silence',
    texte: 'Moteurs suspendus, isolation, menuiseries ajustées : un yacht qui se tait.',
  },
]
</script>

<template>
  <section id="manifeste" class="bg-ivory py-18 text-navy lg:py-30" aria-labelledby="manifeste-titre">
    <div class="mx-auto max-w-[1440px] px-6 lg:px-20">
      <div class="flex items-center gap-6">
        <p class="text-xs font-medium uppercase tracking-[0.2em] text-gold-deep">Manifeste</p>
        <span class="h-px flex-1 bg-navy/12" aria-hidden="true"></span>
        <span class="text-sm text-slate-deep">(01)</span>
      </div>

      <h2
        id="manifeste-titre"
        class="mt-10 font-serif text-[44px] font-light leading-[1.1] lg:mt-16 lg:text-[88px] lg:leading-[1.05]"
        data-aos="fade-up"
      >
        L'essentiel,<br />
        <span class="block pl-10 md:pl-24 lg:pl-[230px]">
          <em class="text-gold-deep">plutôt que</em> le spectaculaire.
        </span>
      </h2>

      <div class="mt-10 grid gap-10 lg:mt-24 lg:grid-cols-12 lg:gap-8">
        <figure class="relative -mx-6 lg:col-span-6 lg:mx-0" data-aos="fade-up">
          <img
            src="/images/Navora 42 au coucher du soleil.png"
            alt="Un yacht NAVORA 42 au large, face au soleil couchant"
            class="aspect-[13/12] h-full w-full object-cover object-right lg:aspect-[624/680]"
            loading="lazy"
          />
          <figcaption class="absolute bottom-0 left-0 bg-navy px-6 py-4">
            <span class="block text-[11px] font-medium uppercase tracking-[0.2em] text-gold">Île de Ré · 6 h 40</span>
            <span class="mt-1 block text-sm text-white">Essai en mer du NAVORA 42</span>
          </figcaption>
        </figure>

        <div class="lg:col-span-5 lg:col-start-8 lg:pt-16" data-aos="fade-up" data-aos-delay="150">
          <p class="text-lg leading-relaxed">
            Chaque décision se mesure à l'aune du temps passé à bord. Nous construisons peu, et lentement : chaque
            NAVORA porte le nom de son propriétaire dans la quille.
          </p>

          <ol class="mt-10 border-t border-navy/12">
            <li
              v-for="principe in principes"
              :key="principe.numero"
              class="grid grid-cols-[56px_1fr] border-b border-navy/12 py-6 lg:grid-cols-[96px_1fr] lg:py-8"
            >
              <span class="font-serif text-3xl italic text-gold-deep" aria-hidden="true">{{ principe.numero }}</span>
              <div>
                <h3 class="font-serif text-[28px] leading-tight">{{ principe.titre }}</h3>
                <p class="mt-2 text-[15px] leading-relaxed text-slate-deep">{{ principe.texte }}</p>
              </div>
            </li>
          </ol>

          <p class="mt-8 flex items-center gap-4 font-serif text-2xl italic text-slate-deep">
            <SymboleNavora class="text-gold-d eep" />
            <span>L'atelier NAVORA<span class="hidden sm:inline">, La Rochelle</span></span>
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
