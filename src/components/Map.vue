<template>
  <section class="py-0 relative h-96 bg-gray-200">
    <div class="absolute inset-0 flex items-center justify-center bg-gray-800">
      <!-- Placeholder for Map -->
      <div class="text-center p-8">
        <h3 class="text-2xl font-bold text-white mb-2">Área de Atendimento</h3>
        <p class="text-gray-300 mb-6">Atendemos toda a Grande São Paulo e Região Metropolitana</p>
        
        <!-- Simplified Map Visualization -->
        <div class="relative w-64 h-64 mx-auto border-2 border-white/20 rounded-full flex items-center justify-center bg-gray-900/50 backdrop-blur">
          <div class="absolute w-full h-full rounded-full border border-primary/30 animate-ping"></div>
          <span class="text-4xl text-primary">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </span>
          <div class="absolute top-10 right-10 text-xs bg-white text-black px-2 py-1 rounded">Zona Norte</div>
          <div class="absolute bottom-10 left-10 text-xs bg-white text-black px-2 py-1 rounded">Zona Sul</div>
          <div class="absolute top-10 left-10 text-xs bg-white text-black px-2 py-1 rounded">Zona Oeste</div>
          <div class="absolute bottom-10 right-10 text-xs bg-white text-black px-2 py-1 rounded">Zona Leste</div>
          <div class="absolute text-sm font-bold text-white mt-8">São Paulo</div>
        </div>
      </div>
    </div>
  </section>
</template>
