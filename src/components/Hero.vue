<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="relative bg-background text-white py-24 lg:py-32 overflow-hidden">
    <!-- Rocketseat-inspired Glow Effects -->
    <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-primary/20 blur-[120px] rounded-full pointer-events-none"></div>
    
    <div class="container mx-auto px-4 relative z-10">
      <div class="max-w-4xl mx-auto text-center" data-aos="fade-up">
        <div class="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-bold mb-6 uppercase tracking-wider">
          New Feature: Rastreamento de Técnico em Tempo Real
        </div>
        
        <h1 class="text-5xl md:text-7xl font-bold mb-6 leading-tight tracking-tight">
          A plataforma definitiva para <br>
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-300">
             Field Service de TI
          </span>
        </h1>
        
        <p class="text-xl md:text-2xl text-muted mb-10 max-w-2xl mx-auto leading-relaxed">
          Conectamos sua empresa aos melhores técnicos de campo do Brasil. 
          Infraestrutura, Redes, PDV e Smart Hands com gestão centralizada.
        </p>
        
        <div class="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <a href="#servicos" class="bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-md font-bold text-lg transition uppercase tracking-wide w-full sm:w-auto text-center">
            ENCONTRAR TÉCNICO
          </a>
          <a href="https://wa.me/5511970771671" class="text-content hover:text-white px-8 py-4 font-bold text-lg transition flex items-center gap-2 group w-full sm:w-auto justify-center">
            Falar com Consultor
            <span class="group-hover:translate-x-1 transition-transform">→</span>
          </a>
        </div>
        
        <div class="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-surface pt-10">
          <div>
            <span class="block text-3xl font-bold text-white">+12k</span>
            <span class="text-sm text-muted uppercase">Techs Homologados</span>
          </div>
           <div>
            <span class="block text-3xl font-bold text-white">98%</span>
            <span class="text-sm text-muted uppercase">SLA Cumprido</span>
          </div>
           <div>
            <span class="block text-3xl font-bold text-white">Brasil</span>
            <span class="text-sm text-muted uppercase">Cobertura Nacional</span>
          </div>
           <div>
            <span class="block text-3xl font-bold text-white">24/7</span>
            <span class="text-sm text-muted uppercase">NOC & Suporte</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
