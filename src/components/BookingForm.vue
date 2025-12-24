<script setup>
import { ref } from 'vue'

const form = ref({
  name: '',
  company: '',
  phone: '',
  service: '',
  urgency: 'normal',
  message: ''
})

const services = [
  'Network Ops (Cabeamento/Redes)', 
  'Smart Retail (PDV/Automação)', 
  'Field Support (Microinformática)', 
  'Security Tech (CFTV/Acesso)', 
  'Data Center (Smart Hands)', 
  'Digital Signage'
]

const submitForm = () => {
  const urgencyEmoji = {
    low: '🟢',
    normal: '🟡',
    high: '🔴',
    critical: '🔥'
  }
  
  const text = `*ABERTURA DE TICKET (VIA SITE)*%0A%0A🚨 *Urgência:* ${urgencyEmoji[form.value.urgency] || '🟡'} ${form.value.urgency.toUpperCase()}%0A👤 *Solicitante:* ${form.value.name}%0A🏢 *Empresa:* ${form.value.company}%0A📱 *Contato:* ${form.value.phone}%0A🛠 *Stack:* ${form.value.service}%0A📝 *Descrição:* ${form.value.message}`
  
  window.open(`https://wa.me/5511970771671?text=${text.replace(/ /g, '%20')}`, '_blank')
}
</script>

<template>
  <section class="py-24 bg-background relative overflow-hidden">
    <!-- Decorative Background Elements -->
    <div class="absolute left-0 top-0 w-full h-full overflow-hidden pointer-events-none">
      <div class="absolute top-1/4 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
      <div class="absolute bottom-1/4 right-10 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
      <!-- Grid Lines -->
      <div class="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px]"></div>
    </div>

    <div class="container mx-auto px-4 relative z-10">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        
        <!-- Left Side: Technical Context & Value Prop -->
        <div class="space-y-12" data-aos="fade-right">
          <div>
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-gray-700 text-primary text-xs font-bold uppercase tracking-wider mb-6">
              <span class="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              NOC Operacional 24/7
            </div>
            <h2 class="text-4xl md:text-5xl font-bold mb-6 text-white leading-tight">
              Central de <br>
              <span class="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-300">Comando Field</span>
            </h2>
            <p class="text-xl text-muted leading-relaxed">
              Abra chamados técnicos com garantia de SLA e acompanhamento em tempo real. Nossa plataforma orquestra o atendimento do início ao fim.
            </p>
          </div>

          <!-- Technical Cards -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div class="bg-surface/50 backdrop-blur-sm p-6 rounded-lg border border-gray-800 hover:border-primary/50 transition group/card">
              <div class="mb-4 text-primary group-hover/card:scale-110 transition-transform duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 class="text-white font-bold mb-2">SLA Agressivo</h3>
              <p class="text-sm text-muted">Atendimento em até 4h para capitais e regiões metropolitanas críticas.</p>
            </div>
            <div class="bg-surface/50 backdrop-blur-sm p-6 rounded-lg border border-gray-800 hover:border-primary/50 transition group/card">
              <div class="mb-4 text-primary group-hover/card:scale-110 transition-transform duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 class="text-white font-bold mb-2">Toolkit Padrão</h3>
              <p class="text-sm text-muted">Técnicos equipados com Fluke, Console, Power Meter e Ferramentas de precisão.</p>
            </div>
            <div class="bg-surface/50 backdrop-blur-sm p-6 rounded-lg border border-gray-800 hover:border-primary/50 transition group/card">
              <div class="mb-4 text-primary group-hover/card:scale-110 transition-transform duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 class="text-white font-bold mb-2">Geo-Dispatch</h3>
              <p class="text-sm text-muted">Algoritmo de alocação baseado em proximidade e skillset certificado.</p>
            </div>
            <div class="bg-surface/50 backdrop-blur-sm p-6 rounded-lg border border-gray-800 hover:border-primary/50 transition group/card">
              <div class="mb-4 text-primary group-hover/card:scale-110 transition-transform duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h3 class="text-white font-bold mb-2">RAT Digital</h3>
              <p class="text-sm text-muted">Relatório de Atendimento Técnico com fotos, assinaturas e check-in/out via GPS.</p>
            </div>
          </div>

          <!-- Status Box -->
          <div class="bg-black/40 border border-gray-800 rounded-lg p-4 font-mono text-xs text-green-400">
            <p>> System Status: ONLINE</p>
            <p>> Active Techs: 1,248</p>
            <p>> Avg. Response Time: 18min</p>
            <p class="animate-pulse">> Ready for dispatch_</p>
          </div>
        </div>
        
        <!-- Right Side: The Console (Form) -->
        <div data-aos="fade-left">
          <form @submit.prevent="submitForm" class="bg-surface border border-gray-700 rounded-xl p-8 shadow-2xl relative overflow-hidden group">
            <!-- Form Glow -->
            <div class="absolute top-0 right-0 w-full h-2 bg-gradient-to-r from-primary via-orange-500 to-primary"></div>
            
            <div class="flex justify-between items-center mb-8">
              <h3 class="text-2xl font-bold text-white flex items-center gap-3">
                <span class="text-primary">///</span> Novo Ticket
              </h3>
              <span class="text-xs font-mono text-muted border border-gray-700 px-2 py-1 rounded">ID: AUTO-GEN</span>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
              <div class="group/input">
                <label class="block text-xs font-bold uppercase tracking-wider mb-2 text-muted group-focus-within/input:text-primary transition">Solicitante</label>
                <input v-model="form.name" type="text" class="w-full bg-background border border-gray-700 text-white px-4 py-3 rounded focus:border-primary focus:ring-1 focus:ring-primary outline-none transition font-medium" placeholder="Nome completo" required>
              </div>
              <div class="group/input">
                <label class="block text-xs font-bold uppercase tracking-wider mb-2 text-muted group-focus-within/input:text-primary transition">Organização</label>
                <input v-model="form.company" type="text" class="w-full bg-background border border-gray-700 text-white px-4 py-3 rounded focus:border-primary focus:ring-1 focus:ring-primary outline-none transition font-medium" placeholder="Empresa" required>
              </div>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
              <div class="group/input">
                <label class="block text-xs font-bold uppercase tracking-wider mb-2 text-muted group-focus-within/input:text-primary transition">Contato</label>
                <input v-model="form.phone" type="tel" class="w-full bg-background border border-gray-700 text-white px-4 py-3 rounded focus:border-primary focus:ring-1 focus:ring-primary outline-none transition font-medium" placeholder="WhatsApp / Celular" required>
              </div>
              <div class="group/input">
                <label class="block text-xs font-bold uppercase tracking-wider mb-2 text-muted group-focus-within/input:text-primary transition">Criticidade</label>
                <select v-model="form.urgency" class="w-full bg-background border border-gray-700 text-white px-4 py-3 rounded focus:border-primary focus:ring-1 focus:ring-primary outline-none transition font-medium" required>
                  <option value="low">BAIXA (Agendado)</option>
                  <option value="normal">NORMAL (SLA 24h)</option>
                  <option value="high">ALTA (SLA 4h)</option>
                  <option value="critical">CRÍTICA (Site Down)</option>
                </select>
              </div>
            </div>
            
            <div class="mb-5 group/input">
              <label class="block text-xs font-bold uppercase tracking-wider mb-2 text-muted group-focus-within/input:text-primary transition">Stack Tecnológica</label>
              <select v-model="form.service" class="w-full bg-background border border-gray-700 text-white px-4 py-3 rounded focus:border-primary focus:ring-1 focus:ring-primary outline-none transition font-medium" required>
                <option value="" disabled selected>Selecione o serviço...</option>
                <option v-for="s in services" :key="s" :value="s">{{ s }}</option>
              </select>
            </div>
            
            <div class="mb-8 group/input">
              <label class="block text-xs font-bold uppercase tracking-wider mb-2 text-muted group-focus-within/input:text-primary transition">Log do Incidente</label>
              <textarea v-model="form.message" class="w-full bg-background border border-gray-700 text-white px-4 py-3 rounded focus:border-primary focus:ring-1 focus:ring-primary outline-none transition font-mono text-sm" rows="4" placeholder="Descreva o escopo, equipamentos envolvidos e instruções de acesso..."></textarea>
            </div>
            
            <button type="submit" class="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded transition transform hover:-translate-y-1 uppercase tracking-wide flex items-center justify-center gap-2 group-hover:shadow-[0_0_20px_rgba(249,115,22,0.4)]">
              <span>INICIAR DISPATCH</span>
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>
