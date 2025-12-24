<template>
  <section class="py-24 bg-background border-t border-surface">
    <div class="container mx-auto px-4">
      <div class="text-center mb-16" data-aos="fade-up">
        <h2 class="text-3xl md:text-4xl font-bold mb-4 text-white">Como Funciona</h2>
        <p class="text-muted max-w-xl mx-auto">
          Processo otimizado para abertura, acompanhamento e fechamento de tickets de campo.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
        <!-- Connecting Line -->
        <div class="hidden md:block absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent -z-0 transform -translate-y-1/2"></div>

        <!-- Step 1 -->
        <div class="relative z-10 bg-surface p-8 rounded-lg border border-gray-800 text-center transition duration-300 group overflow-hidden" data-aos="fade-up" data-aos-delay="0">
          <svg class="absolute inset-0 w-full h-full pointer-events-none z-0 rounded-lg">
            <rect x="1" y="1" width="calc(100% - 2px)" height="calc(100% - 2px)" rx="8" ry="8" pathLength="100" class="stroke-primary stroke-2 fill-none draw-border opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </svg>
          <div class="relative z-10">
            <div class="w-16 h-16 bg-background border border-gray-700 text-primary rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-lg shadow-primary/10">
              01
            </div>
            <h3 class="text-xl font-bold mb-3 text-white">Abertura de Ticket</h3>
            <p class="text-muted text-sm leading-relaxed">Você abre o chamado definindo escopo, local e SLA necessário via plataforma.</p>
          </div>
        </div>

        <!-- Step 2 -->
        <div class="relative z-10 bg-surface p-8 rounded-lg border border-gray-800 text-center transition duration-300 group overflow-hidden" data-aos="fade-up" data-aos-delay="200">
          <svg class="absolute inset-0 w-full h-full pointer-events-none z-0 rounded-lg">
            <rect x="1" y="1" width="calc(100% - 2px)" height="calc(100% - 2px)" rx="8" ry="8" pathLength="100" class="stroke-primary stroke-2 fill-none draw-border opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </svg>
          <div class="relative z-10">
            <div class="w-16 h-16 bg-background border border-gray-700 text-primary rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-lg shadow-primary/10">
              02
            </div>
            <h3 class="text-xl font-bold mb-3 text-white">Dispatch Inteligente</h3>
            <p class="text-muted text-sm leading-relaxed">Nosso algoritmo aloca o técnico mais próximo com a skill correta para o atendimento.</p>
          </div>
        </div>

        <!-- Step 3 -->
        <div class="relative z-10 bg-surface p-8 rounded-lg border border-gray-800 text-center transition duration-300 group overflow-hidden" data-aos="fade-up" data-aos-delay="400">
          <svg class="absolute inset-0 w-full h-full pointer-events-none z-0 rounded-lg">
            <rect x="1" y="1" width="calc(100% - 2px)" height="calc(100% - 2px)" rx="8" ry="8" pathLength="100" class="stroke-primary stroke-2 fill-none draw-border opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </svg>
          <div class="relative z-10">
            <div class="w-16 h-16 bg-background border border-gray-700 text-primary rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-lg shadow-primary/10">
              03
            </div>
            <h3 class="text-xl font-bold mb-3 text-white">Execução & RAT</h3>
            <p class="text-muted text-sm leading-relaxed">Técnico executa o serviço, coleta evidências e envia o RAT (Relatório Técnico) digital.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.draw-border {
  stroke-dasharray: 100;
  stroke-dashoffset: 100;
  transition: stroke-dashoffset 1s ease-out;
}

.group:hover .draw-border {
  stroke-dashoffset: 0;
}
</style>
