<script setup>
import Header from '@/components/Header.vue'
import Footer from '@/components/Footer.vue'
import FloatingWhatsApp from '@/components/FloatingWhatsApp.vue'
</script>

<template>
  <div class="flex flex-col min-h-screen">
    <Header />
    <main class="flex-grow">
      <router-view />
    </main>
    <Footer />
    <FloatingWhatsApp />
  </div>
</template>
