

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Button } from '@/components/ui/button'
import { RouterLink } from 'vue-router'

const cuadros = ref([
  { id: 1, titulo: 'Atardecer', descripcion: 'Acuarela, A5, 2026', imagen: '/Cuadros/Atardecer.jpg' },
  { id: 2, titulo: 'Azul', descripcion: 'Óleo sobre lienzo, 81x100 cm, 2026', imagen: '/Cuadros/Azul.jpg' },
  { id: 3, titulo: 'Blackhole', descripcion: 'Acuarela, A3, 2026', imagen: '/Cuadros/Blackhole.jpg' },
  { id: 4, titulo: 'Bottom blue', descripcion: 'Acuarela, A5, 2026', imagen: '/Cuadros/Bottom blue.jpg' },
  { id: 5, titulo: 'Bumblebee', descripcion: 'Acuarela, A3, 2026', imagen: '/Cuadros/Bumblebee.jpg' },
  { id: 6, titulo: 'Can', descripcion: 'Acuarela, A5, 2025', imagen: '/Cuadros/Can.jpg' },
  { id: 7, titulo: 'Estació', descripcion: 'Acuarela, A5, 2025', imagen: '/Cuadros/Estació.jpg' },
  { id: 8, titulo: 'Fada', descripcion: 'Acuarela, A3, 2026', imagen: '/Cuadros/Fada.jpg' },
  { id: 9, titulo: 'Garden', descripcion: 'Acuarela, A3, 2026', imagen: '/Cuadros/Garden.jpg' },
  { id: 10, titulo: 'Mug', descripcion: 'Acuarela, A5, 2025', imagen: '/Cuadros/Mug.jpg' },
  { id: 11, titulo: 'Neighbour', descripcion: 'Acuarela, A3, 2026', imagen: '/Cuadros/Neighbour.jpg' },
  { id: 12, titulo: 'Peluix', descripcion: 'Acuarela, A5, 2025', imagen: '/Cuadros/Peluix.jpg' },
  { id: 13, titulo: 'Pou Clar', descripcion: 'Acuarela, A5, 2025', imagen: '/Cuadros/Pou Clar.jpg' },
  { id: 14, titulo: 'Susana', descripcion: 'Acuarela, A5, 2025', imagen: '/Cuadros/Susana.jpg' },
  { id: 15, titulo: 'Sushi', descripcion: 'Acuarela, A5, 2025', imagen: '/Cuadros/Sushi.jpg' },
  { id: 16, titulo: 'Volverse lavanda', descripcion: 'Óleo sobre lienzo, 65x81 cm, 2026', imagen: '/Cuadros/volverse lavanda.jpg' },
])

const paginaActual = ref(1)
const porPagina = 4
const totalPaginas = computed(() => Math.ceil(cuadros.value.length / porPagina))
const cuadrosVisibles = computed(() => {
  const inicio = (paginaActual.value - 1) * porPagina
  return cuadros.value.slice(inicio, inicio + porPagina)
})
const cuadroSeleccionado = ref<any>(null)
</script>

<template>
  <div class="p-10 max-w-6xl mx-auto">
    <!-- Cabecera nueva igual que Coming Soon -->
    <div class="flex flex-row justify-between items-center border-2 border-red-900 rounded-full px-6 py-4 shadow-lg mb-6">
      <h1 class="text-xl lg:text-2xl font-bold text-red-700">MIS CUADROS</h1>
      <RouterLink to="/" class="bg-red-500 hover:bg-red-900 text-white text-sm font-bold px-4 py-2 rounded-full">
        Volver
      </RouterLink>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
      <div v-for="cuadro in cuadrosVisibles" :key="cuadro.id" @click="cuadroSeleccionado = cuadro" class="border-2 border-gray-400 rounded-2xl p-4 shadow-lg cursor-pointer bg-white hover:border-4 hover:border-red-500">
        <img :src="cuadro.imagen" class="w-full h-64 object-contain bg-stone-100 rounded-xl p-2" />
        <h3 class="font-bold mt-3 text-center">{{ cuadro.titulo }}</h3>
      </div>
    </div>

    <!-- Paginador nuevo -->
    <div class="flex justify-center items-center gap-2 mt-10">
      <button @click="paginaActual--" :disabled="paginaActual === 1" class="bg-red-500 hover:bg-red-900 disabled:opacity-40 text-white text-sm font-bold px-4 py-2 rounded-full">Anterior</button>
      <button v-for="num in totalPaginas" :key="num" @click="paginaActual = num" :class="paginaActual === num ? 'bg-red-900 text-white' : 'bg-red-500 text-white hover:bg-red-900'" class="text-sm font-bold px-4 py-2 rounded-full">{{ num }}</button>
      <button @click="paginaActual++" :disabled="paginaActual === totalPaginas" class="bg-red-500 hover:bg-red-900 disabled:opacity-40 text-white text-sm font-bold px-4 py-2 rounded-full">Siguiente</button>
    </div>

    <div v-if="cuadroSeleccionado" class="fixed inset-0 bg-black/50 flex justify-center items-center p-4 z-50" @click="cuadroSeleccionado = null">
      <div class="bg-white rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto" @click.stop>
        <div class="flex justify-between"><h2 class="text-3xl font-bold">{{ cuadroSeleccionado.titulo }}</h2><Button @click="cuadroSeleccionado = null">X Salir</Button></div>
        <img :src="cuadroSeleccionado.imagen" class="max-h-[70vh] w-auto mx-auto object-contain rounded-2xl mt-4" />
        <p class="mt-4">{{ cuadroSeleccionado.descripcion }}</p>
      </div>
    </div>
  </div>
</template>