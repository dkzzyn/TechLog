<script setup>
import Services from '@/components/Services.vue'
import BookingForm from '@/components/BookingForm.vue'
</script>

<template>
  <div class="pt-24 bg-background min-h-screen">
    <div class="container mx-auto px-4 mb-8 text-center">
      <h1 class="text-4xl font-bold text-white mb-4">Nossas Stacks</h1>
      <p class="text-muted max-w-2xl mx-auto">
        Explore todas as categorias de serviço disponíveis para elevar o nível da sua infraestrutura.
      </p>
    </div>
    <Services />
    <BookingForm />
  </div>
</template>
