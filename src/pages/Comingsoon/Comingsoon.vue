

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Button } from '@/components/ui/button'
import { RouterLink } from 'vue-router'

const proyectos = ref([
  { id: 1, titulo: 'Acuarela meme Pau', imagen: '/Comingsoon/acuarela-meme-pau.jpg' },
  { id: 2, titulo: 'Agent T', imagen: '/Comingsoon/Agent-T.jpg' },
  { id: 3, titulo: 'Ale Pokémon Cards', imagen: '/Comingsoon/ale-pokemon-cards.png' },
  { id: 4, titulo: 'Ale Pokémon', imagen: '/Comingsoon/ale-pokemon.png' },
  { id: 5, titulo: 'Carbon', imagen: '/Comingsoon/carbon.jpg' },
  { id: 6, titulo: 'Dany Chibi', descripcion: 'En desarrollo', imagen: '/Comingsoon/dany-chibi.jpg' },
  { id: 7, titulo: 'Dany Meme', imagen: '/Comingsoon/Dany-meme.jpg' },
  { id: 8, titulo: 'Escena X-13', imagen: '/Comingsoon/Escena-X-13.jpg' },
  { id: 9, titulo: 'Librito', imagen: '/Comingsoon/librito.jpg' },
  { id: 10, titulo: 'Máscaras X-13', imagen: '/Comingsoon/mascaras-X-13.jpg' },
  { id: 11, titulo: 'Meme Ale', imagen: '/Comingsoon/meme-ale.jpg' },
  { id: 12, titulo: 'Meme Pau', imagen: '/Comingsoon/meme-pau.jpg' },
  { id: 13, titulo: 'Mini Pau', imagen: '/Comingsoon/mini-pau.png' },
  { id: 14, titulo: 'Paulina', imagen: '/Comingsoon/Paulina.webp' },
  { id: 15, titulo: 'Smile', imagen: '/Comingsoon/smile.png' },
  { id: 16, titulo: 'Star', imagen: '/Comingsoon/star.png' },
  { id: 17, titulo: 'The Warning Band', imagen: '/Comingsoon/the-warning-band.png' },
  { id: 18, titulo: 'The Warning Cute', imagen: '/Comingsoon/the-warning-cute.jpg' },
  { id: 19, titulo: 'X-13 Máscara', imagen: '/Comingsoon/x-13-mascara.png' },
  { id: 20, titulo: 'X-13', imagen: '/Comingsoon/x-13.png' },
])

const paginaActual = ref(1)
const porPagina = 4
const totalPaginas = computed(() => Math.ceil(proyectos.value.length / porPagina))
const proyectosVisibles = computed(() => {
  const inicio = (paginaActual.value - 1) * porPagina
  return proyectos.value.slice(inicio, inicio + porPagina)
})
const proyectoSeleccionado = ref<any>(null)
</script>

<template>
  <div class="p-10 max-w-6xl mx-auto">
    <RouterLink to="/"><Button class="bg-red-500 hover:bg-red-900 text-white">Volver a Inicio</Button></RouterLink>
    <h1 class="text-4xl font-bold mt-6 text-center">En Desarrollo</h1>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
      <div v-for="proyecto in proyectosVisibles" :key="proyecto.id" @click="proyectoSeleccionado = proyecto" class="border-2 border-gray-400 rounded-2xl p-4 shadow-lg cursor-pointer bg-white hover:border-4 hover:border-red-500">
        <img :src="proyecto.imagen" class="w-full h-64 object-contain bg-stone-100 rounded-xl p-2" />
        <h3 class="font-bold mt-3 text-center">{{ proyecto.titulo }}</h3>
      </div>
    </div>

    <!-- Paginador nuevo -->
    <div class="flex justify-center items-center gap-2 mt-10">
      <button @click="paginaActual--" :disabled="paginaActual === 1" class="bg-red-500 hover:bg-red-900 disabled:opacity-40 text-white text-sm font-bold px-4 py-2 rounded-full">Anterior</button>
      <button v-for="num in totalPaginas" :key="num" @click="paginaActual = num" :class="paginaActual === num ? 'bg-red-900 text-white' : 'bg-red-500 text-white hover:bg-red-900'" class="text-sm font-bold px-4 py-2 rounded-full">{{ num }}</button>
      <button @click="paginaActual++" :disabled="paginaActual === totalPaginas" class="bg-red-500 hover:bg-red-900 disabled:opacity-40 text-white text-sm font-bold px-4 py-2 rounded-full">Siguiente</button>
    </div>

    <div v-if="proyectoSeleccionado" class="fixed inset-0 bg-black/50 flex justify-center items-center p-4 z-50" @click="proyectoSeleccionado = null">
      <div class="bg-white rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto" @click.stop>
        <div class="flex justify-between"><h2 class="text-3xl font-bold">{{ proyectoSeleccionado.titulo }}</h2><Button @click="proyectoSeleccionado = null">X Salir</Button></div>
        <img :src="proyectoSeleccionado.imagen" class="max-h-[70vh] w-auto mx-auto object-contain rounded-2xl mt-4" />
        <p class="mt-4">{{ proyectoSeleccionado.descripcion }}</p>
      </div>
    </div>
  </div>
</template>