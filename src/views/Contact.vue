<script setup>
import BookingForm from '@/components/BookingForm.vue'
import Map from '@/components/Map.vue'
</script>

<template>
  <div class="pt-24 bg-background min-h-screen">
    <div class="container mx-auto px-4 mb-12 text-center">
      <h1 class="text-4xl font-bold mb-4 text-white">Fale Conosco</h1>
      <p class="text-muted max-w-2xl mx-auto mb-12">
        Nossa equipe está pronta para atender sua solicitação.
      </p>
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-20">
        <div class="bg-surface p-8 rounded-lg border border-gray-800 hover:border-primary transition group">
          <div class="mb-4 text-primary group-hover:scale-110 transition duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </div>
          <h3 class="font-bold text-lg mb-2 text-white">Telefone</h3>
          <p class="text-muted">(11) 97077-1671</p>
        </div>
        <div class="bg-surface p-8 rounded-lg border border-gray-800 hover:border-primary transition group">
          <div class="mb-4 text-primary group-hover:scale-110 transition duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 class="font-bold text-lg mb-2 text-white">Email</h3>
          <p class="text-muted">contato@techfieldpro.com.br</p>
        </div>
        <div class="bg-surface p-8 rounded-lg border border-gray-800 hover:border-primary transition group">
          <div class="mb-4 text-primary group-hover:scale-110 transition duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <h3 class="font-bold text-lg mb-2 text-white">Hub SP</h3>
          <p class="text-muted">Av. Paulista, 1000 - SP</p>
        </div>
      </div>
    </div>
    
    <BookingForm />
    <Map />
  </div>
</template>
