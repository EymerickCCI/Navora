import { createRouter, createWebHistory } from 'vue-router'
import AccueilVue from '@/vues/AccueilVue.vue'

// Typage du champ meta.title utilisé pour le titre de l'onglet
declare module 'vue-router' {
  interface RouteMeta {
    title?: string
  }
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'accueil', component: AccueilVue, meta: { title: 'Accueil' } },
    { path: '/yachts', name: 'yachts', component: () => import('@/vues/YachtsVue.vue'), meta: { title: 'Nos yachts' } },
    { path: '/yachts/:slug', name: 'yacht', component: () => import('@/vues/YachtDetailVue.vue'), props: true, meta: { title: 'Nos yachts' } },
    { path: '/technologies', name: 'technologies', component: () => import('@/vues/TechnologiesVue.vue'), meta: { title: 'Technologies' } },
    { path: '/configurateur/:model?', name: 'configurateur', component: () => import('@/vues/ConfigurateurVue.vue'), props: true, meta: { title: 'Configurateur' } },
    { path: '/financement', name: 'financement', component: () => import('@/vues/FinancementVue.vue'), meta: { title: 'Financement' } },
    { path: '/contact', name: 'contact', component: () => import('@/vues/ContactVue.vue'), meta: { title: 'Contact' } },
    { path: '/:pathMatch(.*)*', name: 'introuvable', component: () => import('@/vues/erreurs/PageIntrouvable.vue'), meta: { title: 'Page introuvable' } },
  ],
  // Retour en haut à chaque navigation, ou position sauvegardée / ancre
  scrollBehavior(to, _from, saved) {
    if (saved) return saved
    // top: 80 = hauteur du header fixe
    if (to.hash) return { el: to.hash, top: 80, behavior: 'smooth' }
    return { top: 0 }
  },
})

router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} - NAVORA` : 'NAVORA'
})

export default router
