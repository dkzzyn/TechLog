<script setup>
import logo from '@/img/techlogsemfundo.png'
</script>

<template>
  <footer class="bg-black text-content border-t border-surface pt-10 pb-8">
    <div class="container mx-auto px-4">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div class="col-span-1 md:col-span-1">
          <div class="mb-2 flex items-center">
            <img :src="logo" alt="TechField Pro" class="h-28 w-auto" />
          </div>
          <p class="text-muted text-sm leading-relaxed">
            A maior plataforma de Field Service de TI do Brasil. 
            Conectando empresas a técnicos qualificados em todo o território nacional.
          </p>
        </div>
        
        <div>
          <h4 class="text-white font-bold mb-6 uppercase text-sm tracking-wider">Soluções</h4>
          <ul class="space-y-3 text-muted text-sm">
            <li><a href="#" class="hover:text-primary transition">Field Service TI</a></li>
            <li><a href="#" class="hover:text-primary transition">Rollouts & Projetos</a></li>
            <li><a href="#" class="hover:text-primary transition">Alocação de Residentes</a></li>
            <li><a href="#" class="hover:text-primary transition">Logística de TI</a></li>
          </ul>
        </div>
        
        <div>
          <h4 class="text-white font-bold mb-6 uppercase text-sm tracking-wider">Stacks</h4>
          <ul class="space-y-3 text-muted text-sm">
            <li><a href="#" class="hover:text-primary transition">Network & Infra</a></li>
            <li><a href="#" class="hover:text-primary transition">Automação Comercial</a></li>
            <li><a href="#" class="hover:text-primary transition">CCTV & Security</a></li>
            <li><a href="#" class="hover:text-primary transition">Data Center</a></li>
          </ul>
        </div>
        
        <div>
          <h4 class="text-white font-bold mb-6 uppercase text-sm tracking-wider">Contato</h4>
          <p class="text-muted text-sm mb-2">São Paulo - SP</p>
          <p class="text-muted text-sm mb-4">noc@techfieldpro.com.br</p>
          <div class="flex space-x-4">
             <a href="#" class="w-10 h-10 bg-surface rounded flex items-center justify-center hover:bg-primary hover:text-white transition">
               W
             </a>
             <a href="#" class="w-10 h-10 bg-surface rounded flex items-center justify-center hover:bg-primary hover:text-white transition">
               I
             </a>
             <a href="#" class="w-10 h-10 bg-surface rounded flex items-center justify-center hover:bg-primary hover:text-white transition">
               L
             </a>
          </div>
        </div>
      </div>
      
      <div class="border-t border-surface pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted">
        <p>&copy; 2024 TechField Pro. Field Service Intelligence.</p>
        <div class="flex gap-6">
          <a href="#" class="hover:text-white">SLA Policy</a>
          <a href="#" class="hover:text-white">Privacidade</a>
        </div>
      </div>
    </div>
  </footer>
</template>
