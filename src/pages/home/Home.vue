

<script setup lang="ts">
import { Button } from '@/components/ui/button'
import { RouterLink, useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const irA = async (id: string) => {
  // Si estás en /galeria, primero vuelve a Inicio
  if (route.path !== '/') {
    await router.push('/')
    await new Promise(r => setTimeout(r, 100))
  }
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <div>
    <header class="flex flex-row justify-between items-center bg-white px-10 py-4 sticky top-0 z-50 border-2 border-red-900 rounded-full m-4 shadow-lg">
      <div class="text-2xl font-bold text-red-700">Maria Gandia Torró</div>

      <nav class="flex flex-row items-center justify-center gap-6">
        <button @click="irA('inicio')" class="hover:text-red-500 font-bold">Inicio</button>
        <button @click="irA('información')" class="hover:text-red-500 font-bold">Información</button>
        <button @click="irA('galeria')" class="hover:text-red-500 font-bold">Obra</button>
        <button @click="irA('libreria')" class="hover:text-red-500 font-bold">Escritos</button>
        <button @click="irA('cooking')" class="hover:text-red-500 font-bold">En desarrollo</button>
        <button @click="irA('contacto')" class="hover:text-red-500 font-bold">Contacto</button>
      </nav>

      <Button>Entrar</Button>
    </header>

    <h1 class="text-3xl text-red-500 font-bold">Página Principal</h1>

    <section id="inicio" class="min-h-screen flex justify-center items-center">
      <h2 class="text-4xl font-bold">INICIO</h2>
    </section>

    <section id="información" class="min-h-screen flex justify-center items-center">
      <h2 class="text-4xl font-bold">INFORMACIÓN</h2>
    </section>

    <section id="galeria" class="min-h-screen flex flex-col justify-center items-center gap-6">
      <h2 class="text-4xl font-bold">PROYECTOS PICTÓRICOS</h2>
      <p>Pincha para ver todos mis cuadros</p>
      <RouterLink to="/galeria">
        <Button class="hover:bg-red-500">Ver Cuadros</Button>
      </RouterLink>
    </section>

    <section id="libreria" class="min-h-screen flex justify-center items-center">
      <h2 class="text-4xl font-bold">PROYECTOS LITERARIOS</h2>
    </section>

    <section id="cooking" class="min-h-screen flex justify-center items-center">
      <h2 class="text-4xl font-bold">EN DESARROLLO</h2>
    </section>

    <section id="contacto" class="min-h-screen flex justify-center items-center">
      <h2 class="text-4xl font-bold">CONTACTO</h2>
    </section>
  </div>
</template>

<style scoped>
</style>