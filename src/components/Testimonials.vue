<script setup>
const testimonials = [
  { id: 1, name: 'Eduardo Santos', role: 'Gerente de TI @ RetailGroup', text: 'Conseguimos realizar o rollout de 50 lojas em 2 semanas usando a TechField. A qualidade técnica da equipe de campo é excelente.', rating: 5 },
  { id: 2, name: 'Fernanda Lima', role: 'Coord. Service Desk @ TechCorp', text: 'O tempo de resposta para atendimentos on-site caiu de 48h para 6h. A gestão centralizada facilitou muito nossa operação.', rating: 5 },
  { id: 3, name: 'Roberto Almeida', role: 'Diretor de Operações', text: 'Precisávamos de Smart Hands em um Data Center remoto no feriado. Em 40 minutos o técnico estava lá. Salvou nossa operação.', rating: 5 },
]
</script>

<template>
  <section class="py-24 bg-surface border-t border-gray-800">
    <div class="container mx-auto px-4">
      <div class="flex flex-col md:flex-row justify-between items-end mb-16 gap-6" data-aos="fade-up">
        <div>
          <h2 class="text-3xl md:text-4xl font-bold mb-4 text-white">Confiança do Mercado</h2>
          <p class="text-muted text-lg">
            Grandes operações de TI contam com nossa capilaridade e expertise técnica.
          </p>
        </div>
         <div class="flex items-center gap-2 text-primary">
            <span class="font-bold text-2xl">4.9</span>
            <div class="flex text-primary">
              <svg v-for="i in 5" :key="i" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 fill-current" viewBox="0 0 20 20" fill="currentColor">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
            <span class="text-muted text-sm ml-2">(NPS Score)</span>
         </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div 
          v-for="item in testimonials" 
          :key="item.id" 
          class="bg-background p-8 rounded-lg border border-gray-800 hover:border-primary/50 transition duration-300"
          data-aos="fade-up"
        >
          <div class="flex text-primary mb-6 text-sm">
            <svg v-for="n in item.rating" :key="n" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 fill-current" viewBox="0 0 20 20" fill="currentColor">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          </div>
          <p class="text-content mb-8 text-lg leading-relaxed">"{{ item.text }}"</p>
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 bg-surface rounded-full flex items-center justify-center font-bold text-primary border border-gray-700">
              {{ item.name.charAt(0) }}
            </div>
            <div>
              <h4 class="font-bold text-white">{{ item.name }}</h4>
              <p class="text-sm text-primary">{{ item.role }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
