<script setup>
import { RouterLink } from 'vue-router'

const getRandomStyle = (n) => {
  const left = Math.floor(Math.random() * 100) + '%'
  const delay = Math.random() * 5 + 's'
  const duration = Math.random() * 3 + 2 + 's'
  const opacity = Math.random() * 0.5 + 0.1
  
  return {
    left,
    animationDelay: delay,
    animationDuration: duration,
    opacity
  }
}
</script>

<template>
  <section class="relative bg-background text-white py-24 lg:py-32 overflow-hidden">
    <!-- Rocketseat-inspired Glow Effects -->
    <div class="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-primary/20 blur-[120px] rounded-full pointer-events-none"></div>

    <!-- Animated Background Lines -->
    <div class="absolute inset-0 z-0 pointer-events-none overflow-hidden">
      <!-- Vertical Lines -->
      <div class="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px)] bg-[size:40px] opacity-20"></div>
      
      <!-- Moving Bits/Particles -->
      <div class="absolute inset-0">
         <div v-for="n in 20" :key="n" class="tech-particle" :style="getRandomStyle(n)"></div>
      </div>
      
      <div class="scanline"></div>
    </div>
    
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

<style scoped>
.bg-grid {
  background-image: linear-gradient(to right, rgba(255, 255, 255, 0.1) 1px, transparent 1px),
                    linear-gradient(to bottom, rgba(255, 255, 255, 0.1) 1px, transparent 1px);
  background-size: 40px 40px;
}

.scanline {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(to bottom, transparent, rgba(249, 115, 22, 0.15), transparent);
  transform: translateY(-100%);
  animation: scan 3s linear infinite;
}

.tech-particle {
  position: absolute;
  top: -20px;
  width: 2px;
  height: 20px;
  background: linear-gradient(to bottom, transparent, #F97316);
  box-shadow: 0 0 10px #F97316;
  border-radius: 4px;
  animation: fall linear infinite;
}

@keyframes scan {
  0% { transform: translateY(-100%); }
  100% { transform: translateY(100%); }
}

@keyframes fall {
  0% { transform: translateY(-100px); opacity: 0; }
  10% { opacity: 1; }
  90% { opacity: 1; }
  100% { transform: translateY(100vh); opacity: 0; }
}
</style>
