<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import logo from '@/img/techlogsemfundo.png'

const isMenuOpen = ref(false)

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}
</script>

<template>
  <header class="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-surface">
    <div class="container mx-auto px-4 py-0 flex justify-between items-center">
      <RouterLink to="/" class="flex items-center">
        <img :src="logo" alt="TechField Pro" class="h-24 w-auto" />
      </RouterLink>

      <!-- Desktop Menu -->
      <nav class="hidden md:flex items-center space-x-8">
        <RouterLink to="/" class="text-muted hover:text-white font-medium transition hover:underline decoration-primary underline-offset-4">Home</RouterLink>
        <RouterLink to="/servicos" class="text-muted hover:text-white font-medium transition hover:underline decoration-primary underline-offset-4">Serviços</RouterLink>
        <RouterLink to="/contato" class="text-muted hover:text-white font-medium transition hover:underline decoration-primary underline-offset-4">Contato</RouterLink>
        <a href="https://wa.me/5511970771671" target="_blank" class="bg-primary hover:bg-primary-dark text-white px-6 py-2 rounded-md font-bold transition duration-300 uppercase text-sm tracking-wide">
          Chamar Técnico
        </a>
      </nav>

      <!-- Mobile Menu Button -->
      <button @click="toggleMenu" class="md:hidden text-white focus:outline-none">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
    </div>

    <!-- Mobile Menu -->
    <div v-if="isMenuOpen" class="md:hidden bg-surface border-t border-gray-800">
      <div class="flex flex-col p-4 space-y-4">
        <RouterLink to="/" @click="isMenuOpen = false" class="text-content hover:text-primary font-medium">Home</RouterLink>
        <RouterLink to="/servicos" @click="isMenuOpen = false" class="text-content hover:text-primary font-medium">Serviços</RouterLink>
        <RouterLink to="/contato" @click="isMenuOpen = false" class="text-content hover:text-primary font-medium">Contato</RouterLink>
        <a href="https://wa.me/5511970771671" class="bg-primary text-white text-center py-3 rounded font-bold uppercase text-sm">
          Chamar Técnico Agora
        </a>
      </div>
    </div>
  </header>
</template>
