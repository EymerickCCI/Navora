// main.ts
import { createApp } from 'vue'
import { register } from 'swiper/element/bundle'
import AOS from 'aos'
import 'aos/dist/aos.css'
import './assets/css/styles.css'
import App from './App.vue'
import router from './router'

register()
AOS.init({ duration: 800, once: true, easing: 'ease-out-cubic' })
createApp(App).use(router).mount('#app')