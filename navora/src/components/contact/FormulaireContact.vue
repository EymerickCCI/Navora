<script setup lang="ts">
import { reactive, ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { ArrowRight, Check, CircleAlert } from 'lucide-vue-next'
import ChampFormulaire from '@/components/ui/ChampFormulaire.vue'
import BoutonBase from '@/components/ui/BoutonBase.vue'
import { yachts, trouverYacht } from '@/data/yacht'

type Objet = 'devis' | 'essai' | 'financement' | 'autre'
type Champ = 'prenom' | 'nom' | 'email' | 'telephone' | 'message' | 'consentement'

const objets: { id: Objet; label: string }[] = [
  { id: 'devis', label: 'Demande de devis' },
  { id: 'essai', label: 'Essai en mer' },
  { id: 'financement', label: 'Financement' },
  { id: 'autre', label: 'Autre demande' },
]
const modeles = [...yachts.map((y) => ({ id: y.id as string, label: y.name })), { id: 'indecis', label: 'Pas encore décidé' }]

const formulaire = reactive({
  objet: 'devis' as Objet,
  modele: 'indecis',
  prenom: '',
  nom: '',
  email: '',
  telephone: '',
  message: '',
  consentement: false,
})


const route = useRoute()

function appliquerQuery() {
  const modele = typeof route.query.model === 'string' ? route.query.model : ''
  const objet = typeof route.query.objet === 'string' ? route.query.objet : ''
  const yacht = trouverYacht(modele)
  if (yacht) formulaire.modele = yacht.id

  const nomModele = yacht ? `du ${yacht.name}` : 'de la gamme NAVORA'
  const messages: Record<string, string> = {
    essai: `Je souhaite réserver un essai en mer ${yacht ? `à bord ${nomModele}` : ''}.`.replace(' .', '.'),
    brochure: `Je souhaite recevoir la brochure ${nomModele}.`,
    catalogue: 'Je souhaite recevoir le catalogue complet de la gamme NAVORA.',
    'rendez-vous': 'Je souhaite prendre rendez-vous avec un conseiller.',
    visite: 'Je souhaite planifier une visite du chantier.',
    visio: 'Je souhaite un premier rendez-vous en visio.',
  }

  if (objet === 'devis' || objet === 'essai' || objet === 'financement') formulaire.objet = objet
  else if (objet in messages) formulaire.objet = 'autre'

  const message = messages[objet]
  if (message && !formulaire.message) formulaire.message = message
}
watch(() => route.fullPath, appliquerQuery, { immediate: true })

const touches = reactive(new Set<Champ>())
const tentative = ref(false)

const erreurs = computed(() => {
  const e: Partial<Record<Champ, string>> = {}
  if (formulaire.prenom.trim().length < 2) e.prenom = 'Indiquez votre prénom.'
  if (formulaire.nom.trim().length < 2) e.nom = 'Indiquez votre nom.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formulaire.email.trim())) e.email = 'Saisissez une adresse e-mail valide.'
  if (formulaire.telephone.trim() && !/^\+?[\d\s.-]{9,}$/.test(formulaire.telephone.trim()))
    e.telephone = 'Saisissez un numéro de téléphone valide.'
  if (formulaire.message.trim().length < 10) e.message = 'Votre message doit contenir au moins 10 caractères.'
  if (!formulaire.consentement) e.consentement = 'Votre accord est nécessaire pour traiter la demande.'
  return e
})

function erreurDe(champ: Champ) {
  return touches.has(champ) || tentative.value ? erreurs.value[champ] : undefined
}

const etat = ref<'saisie' | 'envoi' | 'envoye'>('saisie')

function envoyer() {
  tentative.value = true
  if (Object.keys(erreurs.value).length > 0) {
    const premier = Object.keys(erreurs.value)[0]
    document.getElementById(`contact-${premier}`)?.focus()
    return
  }
  etat.value = 'envoi'
  setTimeout(() => (etat.value = 'envoye'), 1200)
}

function nouvelleDemande() {
  Object.assign(formulaire, { objet: 'devis', modele: 'indecis', prenom: '', nom: '', email: '', telephone: '', message: '', consentement: false })
  touches.clear()
  tentative.value = false
  etat.value = 'saisie'
}

const libellesConfirmation: Record<Objet, string> = {
  devis: 'demande de devis',
  essai: "demande d'essai en mer",
  financement: 'demande de financement',
  autre: 'demande',
}
const libelleObjet = computed(() => libellesConfirmation[formulaire.objet])
</script>

<template>
  <div id="formulaire" class="scroll-mt-24 bg-ivory px-6 py-10 text-navy sm:px-14 sm:py-16">
    <div v-if="etat === 'envoye'" role="status" class="flex flex-col items-start">
      <span class="flex size-14 items-center justify-center rounded-full border border-succes text-succes">
        <Check :size="24" :stroke-width="1.25" aria-hidden="true" />
      </span>
      <h2 class="mt-8 font-serif text-4xl font-light">Merci, {{ formulaire.prenom.trim() }}.</h2>
      <p class="mt-4 max-w-md leading-relaxed text-slate-deep">
        Votre {{ libelleObjet }} a bien été enregistrée. Un conseiller vous répondra sous 48 heures ouvrées à l'adresse
        <strong class="font-medium text-navy">{{ formulaire.email }}</strong>.
      </p>
      <p class="mt-6 text-xs text-slate-deep">Envoi simulé : projet pédagogique sans serveur, aucune donnée n'est transmise.</p>
      <BoutonBase variante="secondaire" class="mt-10 py-4" @click="nouvelleDemande">Nouvelle demande</BoutonBase>
    </div>

    <form v-else novalidate @submit.prevent="envoyer">
      <p class="text-xs font-medium uppercase tracking-[0.2em] text-gold-deep">Formulaire</p>
      <h2 class="mt-4 font-serif text-4xl font-light lg:text-5xl">Votre demande</h2>

      <fieldset class="mt-10">
        <legend class="text-[11px] font-medium uppercase tracking-[0.2em] text-slate-deep">Objet</legend>
        <div class="mt-4 grid gap-3 sm:grid-cols-2">
          <label
            v-for="objet in objets"
            :key="objet.id"
            class="flex cursor-pointer items-center justify-between border border-navy/20 px-5 py-4 transition-colors hover:border-navy/50 has-checked:border-gold-deep has-checked:bg-navy/[0.04] has-focus-visible:outline has-focus-visible:outline-gold-deep"
          >
            <input v-model="formulaire.objet" type="radio" name="objet" :value="objet.id" class="peer sr-only" />
            {{ objet.label }}
            <Check :size="16" :stroke-width="1.25" class="hidden text-gold-deep peer-checked:block" aria-hidden="true" />
          </label>
        </div>
      </fieldset>

      <div class="mt-10 grid gap-8 sm:grid-cols-2">
        <ChampFormulaire id="contact-prenom" v-model="formulaire.prenom" label="Prénom" autocomplete="given-name" requis :erreur="erreurDe('prenom')" @blur="touches.add('prenom')" />
        <ChampFormulaire id="contact-nom" v-model="formulaire.nom" label="Nom" autocomplete="family-name" requis :erreur="erreurDe('nom')" @blur="touches.add('nom')" />
        <ChampFormulaire
          id="contact-email"
          v-model="formulaire.email"
          label="Adresse e-mail"
          type="email"
          autocomplete="email"
          requis
          :erreur="erreurDe('email')"
          :valide="touches.has('email') && !erreurs.email"
          @blur="touches.add('email')"
        />
        <ChampFormulaire id="contact-telephone" v-model="formulaire.telephone" label="Téléphone" type="tel" autocomplete="tel" :erreur="erreurDe('telephone')" @blur="touches.add('telephone')" />
      </div>

      <fieldset class="mt-10">
        <legend class="text-[11px] font-medium uppercase tracking-[0.2em] text-slate-deep">Modèle qui vous intéresse</legend>
        <div class="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <label
            v-for="modele in modeles"
            :key="modele.id"
            class="flex min-h-16 cursor-pointer items-center justify-center border border-navy/20 px-3 py-3 text-center text-sm transition-colors hover:border-navy/50 has-checked:border-gold-deep has-checked:bg-navy/[0.04] has-focus-visible:outline has-focus-visible:outline-gold-deep"
          >
            <input v-model="formulaire.modele" type="radio" name="modele" :value="modele.id" class="sr-only" />
            {{ modele.label }}
          </label>
        </div>
      </fieldset>

      <div class="mt-10">
        <ChampFormulaire
          id="contact-message"
          v-model="formulaire.message"
          label="Votre message"
          multiligne
          requis
          :erreur="erreurDe('message')"
          @blur="touches.add('message')"
        />
      </div>

      <div class="mt-8">
        <label class="flex cursor-pointer items-start gap-4 text-sm leading-relaxed text-slate-deep">
          <input
            id="contact-consentement"
            v-model="formulaire.consentement"
            type="checkbox"
            class="mt-0.5 size-5 shrink-0 cursor-pointer accent-gold-deep"
            :aria-invalid="!!erreurDe('consentement')"
            aria-describedby="contact-consentement-message"
            @change="touches.add('consentement')"
          />
          J'accepte que NAVORA utilise ces informations pour répondre à ma demande. Aucune donnée n'est transmise à des tiers.
        </label>
        <p v-if="erreurDe('consentement')" id="contact-consentement-message" class="mt-2 flex items-center gap-2 text-sm text-erreur">
          <CircleAlert :size="14" :stroke-width="1.25" aria-hidden="true" /> {{ erreurDe('consentement') }}
        </p>
      </div>

      <div class="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-8">
        <BoutonBase type="submit" class="py-4" :disabled="etat === 'envoi'">
          <template v-if="etat === 'envoi'">Envoi en cours…</template>
          <template v-else>Envoyer ma demande <ArrowRight :size="16" :stroke-width="1.25" aria-hidden="true" /></template>
        </BoutonBase>
        <p class="text-sm text-slate-deep">Réponse sous 48 h ouvrées</p>
      </div>
    </form>
  </div>
</template>
