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
        <div class="relative z-10 bg-surface p-8 rounded-lg border border-gray-800 text-center hover:border-primary transition duration-300" data-aos="fade-up" data-aos-delay="0">
          <div class="w-16 h-16 bg-background border border-gray-700 text-primary rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-lg shadow-primary/10">
            01
          </div>
          <h3 class="text-xl font-bold mb-3 text-white">Abertura de Ticket</h3>
          <p class="text-muted text-sm leading-relaxed">Você abre o chamado definindo escopo, local e SLA necessário via plataforma.</p>
        </div>

        <!-- Step 2 -->
        <div class="relative z-10 bg-surface p-8 rounded-lg border border-gray-800 text-center hover:border-primary transition duration-300" data-aos="fade-up" data-aos-delay="200">
          <div class="w-16 h-16 bg-background border border-gray-700 text-primary rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-lg shadow-primary/10">
            02
          </div>
          <h3 class="text-xl font-bold mb-3 text-white">Dispatch Inteligente</h3>
          <p class="text-muted text-sm leading-relaxed">Nosso algoritmo aloca o técnico mais próximo com a skill correta para o atendimento.</p>
        </div>

        <!-- Step 3 -->
        <div class="relative z-10 bg-surface p-8 rounded-lg border border-gray-800 text-center hover:border-primary transition duration-300" data-aos="fade-up" data-aos-delay="400">
          <div class="w-16 h-16 bg-background border border-gray-700 text-primary rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6 shadow-lg shadow-primary/10">
            03
          </div>
          <h3 class="text-xl font-bold mb-3 text-white">Execução & RAT</h3>
          <p class="text-muted text-sm leading-relaxed">Técnico executa o serviço, coleta evidências e envia o RAT (Relatório Técnico) digital.</p>
        </div>
      </div>
    </div>
  </section>
</template>
