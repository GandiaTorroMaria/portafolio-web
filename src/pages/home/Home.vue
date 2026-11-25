<script setup lang="ts">
import { Button } from '@/components/ui/button'

</script>

<template>
  <h1 class="text-3xl text-red-500 font-bold">
    Página Principal
  </h1>
  <header class="flex flex-row justify-between items-center bg-white px-10 py-8 shadow-md sticky top-0 x-50 border-1 border-red-900 rounded-full m-4 shadow-lg">
   <div class="text-2xl font-bold text-red-700">
   
    <nav class="flex flex-row items-center justify-center gap-10">
    
      <a href="#inicio" class="hover: text-red-500 font-bold">Inicio</a>
      <a href="#información" class="hover: text-red-500 font-bold">Información</a>
      <a href="#galeria" class="hover: text-red-500 font-bold">Obra</a>
      <a href="#libreria" class="hover: text-red-500 font-bold">Escritos</a>
      <a href="#cooking" class="hover: text-red-500 font-bold">En desarrollo</a>
      <a href="#contacto" class="hover: text-red-500 font-bold">Contacto</a>
    
    </nav>

   </div>
  </header>

  <section id="inicio" class="min-h-screen flex justify-center items-center">
    <h2 class="text-4xl font-bold">INICIO</h2>
  </section>

  <section id="información" class="min-h-screen flex justify-center items-center">
    <h2 class="text-4xl font-bold">INFORMACIÓN</h2>
  </section>

  <section id="galeria" class="min-h-screen flex justify-center items-center">
    <h2 class="text-4xl font-bold">PROYECTOS PICTÓRICOS</h2>
  </section>

  <section id="libreria" class="min-h-screen flex justify-center items-center">
    <h2 class="text-4xl font-bold">PROYECTOS LITERÁRIOS</h2>
  </section>


  <Button>Botón de Shadcn</Button>

</template>


<style scoped>

</style>