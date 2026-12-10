<script setup lang="ts">
import LienTexte from '@/components/ui/LienTexte.vue'

const etapes = [
  {
    numero: '01',
    titre: 'Coques infusées sous vide',
    texte: 'Une stratification plus légère et plus rigide, contrôlée pièce par pièce.',
  },
  {
    numero: '02',
    titre: 'Menuiseries façonnées sur place',
    texte: "Chêne, noyer ou teck, ajustés à bord plutôt qu'en série.",
  },
  {
    numero: '03',
    titre: 'Selleries cousues main',
    texte: "Cuirs traités pour l'air salin, surpiqûres au fil de lin.",
  },
]
</script>

<template>
  <section class="bg-ivory text-navy" aria-labelledby="savoir-faire-titre">
    <div class="mx-auto grid max-w-[1440px] gap-10 px-6 py-18 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-20 lg:px-20 lg:py-30">
      <!-- Titre + introduction -->
      <div class="lg:col-span-5 lg:pt-8" data-aos="fade-up">
        <p class="text-xs font-medium uppercase tracking-[0.2em] text-gold-deep">
          Savoir-faire <span class="text-slate-deep">(04)</span>
        </p>
        <h2 id="savoir-faire-titre" class="mt-6 font-serif text-[34px] font-light leading-[1.15] lg:text-[53px]">
          Le temps long<br />
          <em>du chantier.</em>
        </h2>
        <p class="mt-6 leading-relaxed text-slate-deep lg:text-lg">
          Quatorze mois séparent la première pièce de la mise à l'eau.
          <span class="hidden lg:inline">Entre les deux, une quarantaine de métiers travaillent sous le même toit.</span>
        </p>

        <!-- Citation (desktop : dans la colonne de gauche) -->
        <figure class="mt-14 hidden lg:block">
          <blockquote class="font-serif text-[28px] italic leading-snug">
            <span class="text-gold-deep">«</span> On ne finit pas un yacht, on le règle jusqu'à ce qu'il se taise.
            <span class="text-gold-deep">»</span>
          </blockquote>
          <figcaption class="mt-6 text-sm text-slate-deep">Chef d'atelier, menuiserie de bord</figcaption>
        </figure>
        <LienTexte to="/technologies" clair class="mt-12 max-lg:hidden">Visiter le chantier</LienTexte>
      </div>

      <!-- Composition de deux photos -->
      <div
        class="relative -mr-6 aspect-[366/420] lg:col-span-6 lg:col-start-7 lg:mr-0 lg:aspect-[624/700]"
        data-aos="fade-up"
        data-aos-delay="150"
      >
        <img
          src="/images/Yacht vue aérienne.png"
          alt="Vue aérienne du pont en teck d'un NAVORA"
          class="absolute top-0 right-0 h-[76%] w-[82%] bg-navy object-cover object-[12%_50%] lg:h-[80%] lg:w-[86%]"
          loading="lazy"
        />
        <img
          src="/images/Navire de luxe NAVORA 68 au coucher du soleil.png"
          alt="Essai en mer d'un NAVORA 68 au coucher du soleil"
          class="absolute top-[60%] left-0 h-[40%] w-[52%] border-8 border-ivory object-cover object-right lg:top-[57%] lg:h-[43%] lg:w-[46%]"
          loading="lazy"
        />
        <p class="absolute top-[83%] right-0 left-[56%] hidden text-sm leading-relaxed text-slate-deep lg:block">
          Noyer massif ajusté à bord, puis essais en mer au large de l'île de Ré avant chaque livraison.
        </p>
      </div>

      <!-- Citation (mobile : sous les photos) -->
      <blockquote class="font-serif text-2xl italic leading-snug lg:hidden">
        <span class="text-gold-deep">«</span> On ne finit pas un yacht, on le règle jusqu'à ce qu'il se taise.
        <span class="text-gold-deep">»</span>
      </blockquote>

      <!-- Trois étapes -->
      <ol class="grid border-b border-navy lg:col-span-12 lg:grid-cols-3 lg:gap-8 lg:border-b-0">
        <li
          v-for="(etape, index) in etapes"
          :key="etape.numero"
          class="grid grid-cols-[56px_1fr] border-t border-navy py-6 lg:block lg:pt-10"
          data-aos="fade-up"
          :data-aos-delay="index * 120"
        >
          <span class="font-serif text-4xl font-light text-gold-deep lg:text-5xl" aria-hidden="true">{{ etape.numero }}</span>
          <div>
            <h3 class="font-serif text-[22px] leading-tight lg:mt-6 lg:text-[28px]">{{ etape.titre }}</h3>
            <p class="mt-2 text-sm leading-relaxed text-slate-deep lg:mt-4">{{ etape.texte }}</p>
          </div>
        </li>
      </ol>

      <LienTexte to="/technologies" clair class="lg:hidden">Visiter le chantier</LienTexte>
    </div>
  </section>
</template>
