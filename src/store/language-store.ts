import { defineStore } from 'pinia'
import { ref } from 'vue'
import I18nManager from '@/i18n/manger'
export const useLanguageStore = defineStore('language', () => {
  const currentLanguage = ref<string>(
    localStorage.getItem('language') || import.meta.env.VITE_DEFAULT_LOCALE,
  )
  if (currentLanguage.value != import.meta.env.VITE_DEFAULT_LOCALE) {
    I18nManager.setLocale(currentLanguage.value)
  }

  async function setLanguage(newLanguage: string) {
    currentLanguage.value = newLanguage
    localStorage.setItem('language', newLanguage)

    await I18nManager.setLocale(newLanguage)
  }

  return {
    currentLanguage,
    setLanguage,
  }
})
