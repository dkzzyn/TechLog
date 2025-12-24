import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useBookingStore = defineStore('booking', () => {
  const selectedService = ref(null)

  function selectService(service) {
    selectedService.value = service
  }

  return { selectedService, selectService }
})
