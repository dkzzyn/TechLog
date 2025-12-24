<script setup>
const services = [
  { id: 1, title: 'Network Ops', price: 'Sob Medida', path: 'M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9', desc: 'Cabeamento estruturado (Cat6/Fiber), certificação de pontos, organização de racks e instalação de switches/routers.', tag: 'INFRA' },
  { id: 2, title: 'Smart Retail', price: 'R$ 150/h', path: 'M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z', desc: 'Instalação e manutenção de PDVs, leitores, impressoras térmicas e automação comercial para varejo.', tag: 'VAREJO' },
  { id: 3, title: 'Field Support', price: 'R$ 120/h', path: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', desc: 'Atendimento on-site para desktops, notebooks, rollout de equipamentos e troubleshooting de OS.', tag: 'END USER' },
  { id: 4, title: 'Security Tech', price: 'Sob Medida', path: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z', desc: 'Projetos de CFTV IP, controle de acesso biométrico/facial e configuração de NVRs.', tag: 'SECURITY' },
  { id: 5, title: 'Data Center', price: 'R$ 250/h', path: 'M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01', desc: 'Smart Hands para servidores: reboot físico, troca de discos, verificação de cabeamento e tasks remotas.', tag: 'CRITICAL' },
  { id: 6, title: 'Digital Signage', price: 'R$ 180/h', path: 'M4 6a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 01-2 2H6a2 2 0 01-2-2V6z M14 18l1.5 3h-7L10 18', desc: 'Instalação de Video Walls, Menu Boards digitais e telas corporativas com players de mídia.', tag: 'AUDIOVISUAL' },
]
</script>

<template>
  <section id="servicos" class="py-24 bg-surface">
    <div class="container mx-auto px-4">
      <div class="mb-16 flex flex-col md:flex-row justify-between items-end gap-6" data-aos="fade-up">
        <div class="max-w-2xl">
          <h2 class="text-3xl md:text-4xl font-bold mb-4 text-white">Stacks de Atendimento</h2>
          <p class="text-muted text-lg">
            Profissionais homologados para missões críticas em TI. 
            Do ticket simples ao projeto de infraestrutura complexo.
          </p>
        </div>
        <a href="#" class="text-primary font-bold hover:text-primary-dark transition uppercase text-sm tracking-wide">
          Ver catálogo completo →
        </a>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div 
          v-for="service in services" 
          :key="service.id" 
          class="bg-background border border-gray-800 p-8 rounded-lg transition group relative overflow-hidden"
          data-aos="fade-up"
          :data-aos-delay="service.id * 100"
        >
          <!-- Animated Border -->
          <svg class="absolute inset-0 w-full h-full pointer-events-none z-0 rounded-lg">
            <rect x="1" y="1" width="calc(100% - 2px)" height="calc(100% - 2px)" rx="8" ry="8" pathLength="100" class="stroke-primary stroke-2 fill-none draw-border opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </svg>

          <!-- Hover Glow -->
          <div class="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition duration-500"></div>

          <div class="flex justify-between items-start mb-6 relative z-10">
             <div class="text-4xl p-3 bg-surface rounded-md border border-gray-700 text-white group-hover:border-primary/50 group-hover:text-primary transition flex items-center justify-center w-16 h-16">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="service.path" />
              </svg>
            </div>
            <span class="text-xs font-bold text-primary border border-primary/20 bg-primary/10 px-2 py-1 rounded uppercase tracking-wider">
              {{ service.tag }}
            </span>
          </div>
         
          <h3 class="text-xl font-bold mb-3 text-white relative z-10">{{ service.title }}</h3>
          <p class="text-muted mb-6 text-sm leading-relaxed relative z-10">{{ service.desc }}</p>
          
          <div class="flex justify-between items-center border-t border-gray-800 pt-6 mt-auto relative z-10">
            <div>
              <span class="block text-muted text-xs uppercase mb-1">SLA Padrão</span>
              <span class="text-xl font-bold text-white">4h - 24h</span>
            </div>
             <a href="https://wa.me/5511970771671" class="bg-surface hover:bg-primary text-white border border-gray-700 hover:border-primary px-4 py-2 rounded font-bold transition text-sm">
              BOOKAR
            </a>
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
