import { createApp } from 'vue'
import App from '@/App.vue'
import '@/assets/main.css'
import i18n from './i18n'
import I18nManager from './i18n/manger'
import { createPinia } from 'pinia'

const pinia = createPinia()
const app = createApp(App)

I18nManager.init(i18n)
if (!localStorage.getItem('language') || localStorage.getItem('language') === undefined) {
  localStorage.setItem('language', import.meta.env.VITE_DEFAULT_LOCALE)
}
app.use(i18n)
app.use(pinia)
app.mount('#app')
