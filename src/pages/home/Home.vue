

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { Button } from '@/components/ui/button'
import { RouterLink, useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const menuAbierto = ref(false)
const mostrarMenuLateral = ref(false)
const seccionActiva = ref('inicio')
const infoSeleccionada = ref<'formacion' | 'futuro' | null>(null)

const apartados = [
  { id: 'inicio', label: 'Inicio', corto: 'Start' },
  { id: 'información', label: 'Información', corto: 'Info' },
  { id: 'galeria', label: 'Obra', corto: 'Art' },
  { id: 'libreria', label: 'Escritos', corto: 'Text' },
  { id: 'cooking', label: 'En desarrollo', corto: 'Soon' },
  { id: 'contacto', label: 'Contacto', corto: 'Contact' },
]

let observer: IntersectionObserver | null = null
let ignorarObserver = false
let timeoutObserver: ReturnType<typeof setTimeout> | null = null

const irA = async (id: string) => {
  menuAbierto.value = false
  seccionActiva.value = id
  ignorarObserver = true
  if (timeoutObserver) clearTimeout(timeoutObserver)

  if (route.path !== '/') {
    await router.push('/')
    await new Promise(r => setTimeout(r, 100))
  }
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  timeoutObserver = setTimeout(() => {
    ignorarObserver = false
  }, 900)
}

const alHacerScroll = () => {
  mostrarMenuLateral.value = window.scrollY > 80
}

onMounted(() => {
  window.addEventListener('scroll', alHacerScroll)
  alHacerScroll()

  observer = new IntersectionObserver((entries) => {
    if (ignorarObserver) return

    const visibles = entries.filter(e => e.isIntersecting)
    if (!visibles.length) return

    visibles.sort((a, b) => b.intersectionRatio - a.intersectionRatio)
    seccionActiva.value = visibles[0].target.id
  }, { rootMargin: '-40% 0px -55% 0px' })

  apartados.forEach((a) => {
    const el = document.getElementById(a.id)
    if (el) observer?.observe(el)
  })
})

onUnmounted(() => {
  window.removeEventListener('scroll', alHacerScroll)
  observer?.disconnect()
  if (timeoutObserver) clearTimeout(timeoutObserver)
})
</script>

<template>
  <div class="min-h-screen bg-white relative overflow-x-hidden">
    <Transition name="lateral">
      <nav
        v-if="mostrarMenuLateral"
        class="hidden lg:flex fixed left-4 top-1/2 -translate-y-1/2 z-40 flex-col gap-3"
      >
        <div class="flex flex-col gap-2 bg-white/90 backdrop-blur border-2 border-red-900 rounded-3xl p-2 shadow-lg">
          <button
            v-for="a in apartados.slice(0, 5)"
            :key="a.id"
            @click="irA(a.id)"
            class="px-3 py-2 rounded-full text-xs font-bold border-2 shadow transition-colors"
            :class="seccionActiva === a.id ? 'bg-red-500 text-white border-red-700' : 'bg-white text-red-900 border-red-900 hover:bg-red-100'"
          >
            {{ a.corto }}
          </button>
        </div>
        <button
          @click="irA('contacto')"
          class="px-3 py-2.5 rounded-full text-xs font-bold border-2 shadow-lg transition-colors"
          :class="seccionActiva === 'contacto' ? 'bg-red-500 text-white border-red-700' : 'bg-white text-red-900 border-red-900 hover:bg-red-100'"
        >
          Contact
        </button>
      </nav>
    </Transition>

    <header class="flex flex-row justify-between items-center bg-white px-6 lg:px-10 py-4 sticky top-0 z-50 border-2 border-red-900 rounded-full m-4 shadow-lg">
      <div class="flex items-end gap-2 leading-none">
        <div class="text-xl lg:text-2xl font-bold text-gray-300 leading-none">TRETTZZE</div>
        <div class="text-sm lg:text-base font-bold text-gray-300 leading-none pb-[2px]">Maria Gandia Torró</div>
      </div>

      <nav class="hidden lg:flex flex-row items-center justify-center gap-6">
        <button @click="irA('inicio')" class="hover:text-red-500 font-bold">Inicio</button>
        <button @click="irA('información')" class="hover:text-red-500 font-bold">Información</button>
        <button @click="irA('galeria')" class="hover:text-red-500 font-bold">Obra</button>
        <button @click="irA('libreria')" class="hover:text-red-500 font-bold">Escritos</button>
        <button @click="irA('cooking')" class="hover:text-red-500 font-bold">En desarrollo</button>
        <button @click="irA('contacto')" class="hover:text-red-500 font-bold">Contacto</button>
      </nav>

      <Button @click="menuAbierto = !menuAbierto" class="lg:hidden bg-red-500 hover:bg-red-900 text-white">
        {{ menuAbierto ? '✕ Cerrar' : '☰ Menú' }}
      </Button>
    </header>

    <div v-if="menuAbierto" class="lg:hidden mx-4 -mt-2 mb-4 bg-white border-2 border-red-900 rounded-3xl shadow-lg p-4 flex flex-col gap-1 sticky top-[88px] z-40">
      <button @click="irA('inicio')" class="text-left hover:text-red-500 font-bold p-3 rounded-xl hover:bg-red-50">Inicio</button>
      <button @click="irA('información')" class="text-left hover:text-red-500 font-bold p-3 rounded-xl hover:bg-red-50">Información</button>
      <button @click="irA('galeria')" class="text-left hover:text-red-500 font-bold p-3 rounded-xl hover:bg-red-50">Obra</button>
      <button @click="irA('libreria')" class="text-left hover:text-red-500 font-bold p-3 rounded-xl hover:bg-red-50">Escritos</button>
      <button @click="irA('cooking')" class="text-left hover:text-red-500 font-bold p-3 rounded-xl hover:bg-red-50">En desarrollo</button>
      <button @click="irA('contacto')" class="text-left hover:text-red-500 font-bold p-3 rounded-xl hover:bg-red-50">Contacto</button>
    </div>

    <div class="bg-gradient-to-b from-white via-red-100 via-red-200 to-red-900">
      <div class="flex gap-1 lg:gap-2 px-2 lg:px-3 pt-3 lg:pt-4 h-[75vh] lg:h-[85vh]">
        <span v-for="(letra, i) in 'TRETTZZE'" :key="i" class="letra-trettzze flex-1 flex items-center justify-center text-red-500 font-black text-[14vw] lg:text-[12vw] leading-none">
          {{ letra }}
        </span>
      </div>

      <section id="inicio" class="min-h-screen flex justify-center items-center px-6 text-center">
        <blockquote class="max-w-3xl">
          <p class="text-2xl md:text-4xl font-bold text-red-900 leading-snug italic">
            "El dolor y la apatía tienen tanto poder que cuando los sacas pueden provocarte una sonrisa"
          </p>
          <footer class="mt-4 text-lg text-red-700 font-bold">— TRETTZE</footer>
        </blockquote>
      </section>

      <section id="información" class="min-h-screen flex flex-col justify-center items-center gap-6">
        <h2 class="text-4xl font-bold text-red-700">INFORMACIÓN</h2>
        <p>Pincha para saber más sobre mí</p>
        <div class="flex flex-col sm:flex-row gap-4">
          <Button @click="infoSeleccionada = 'formacion'" class="bg-red-500 hover:bg-red-900">Formación</Button>
          <Button @click="infoSeleccionada = 'futuro'" class="bg-red-500 hover:bg-red-900">Proyectos a futuro</Button>
        </div>
      </section>

      <section id="galeria" class="min-h-screen flex flex-col justify-center items-center gap-6">
        <h2 class="text-4xl font-bold text-red-500">PROYECTOS PICTÓRICOS</h2>
        <p>Pincha para ver todos mis cuadros</p>
        <RouterLink to="/galeria">
          <Button class="bg-red-500 hover:bg-red-900">Ver Cuadros</Button>
        </RouterLink>
      </section>

      <section id="libreria" class="min-h-screen flex flex-col justify-center items-center gap-6">
        <h2 class="text-4xl font-bold text-red-100">PROYECTOS LITERARIOS</h2>
        <p>Pincha para leer todos mis poemas</p>
        <RouterLink to="/escritos">
          <Button class="bg-red-500 hover:bg-red-900">Ver Poemas</Button>
        </RouterLink>
      </section>

      <section id="cooking" class="min-h-screen flex flex-col justify-center items-center gap-6">
        <h2 class="text-4xl font-bold text-red-50">EN DESARROLLO</h2>
        <p>Pincha para ver los proyectos en desarrollo</p>
        <RouterLink to="/comingsoon">
          <Button class="bg-red-500 hover:bg-red-900">Ver Coming Soon</Button>
        </RouterLink>
      </section>

      <section id="contacto" class="min-h-screen flex justify-center items-center">
        <h2 class="text-4xl font-bold text-white">CONTACTO</h2>
      </section>
    </div>

    <!-- Desplegable de Información -->
    <div v-if="infoSeleccionada" class="fixed inset-0 bg-black/50 flex justify-center items-center p-4 z-50" @click="infoSeleccionada = null">
      <div class="bg-white rounded-3xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto border-2 border-red-900" @click.stop>
        <div class="flex justify-between items-start gap-4">
          <h2 class="text-3xl font-bold text-red-900">
            {{ infoSeleccionada === 'formacion' ? 'Formación' : 'Proyectos a futuro' }}
          </h2>
          <Button @click="infoSeleccionada = null" class="bg-red-500 hover:bg-red-900 text-white shrink-0">X Salir</Button>
        </div>

        <div v-if="infoSeleccionada === 'formacion'" class="mt-6 whitespace-pre-line text-lg leading-relaxed">
          Estudiante de 4º de Bellas Artes en la Universidad Politécnica de Valencia.
        </div>

        <div v-if="infoSeleccionada === 'futuro'" class="mt-6 space-y-6 text-lg leading-relaxed">
          <!-- Cómic -->
          <div>
            <h3 class="font-bold text-red-900 text-xl">Cómic</h3>
            <ul class="list-disc pl-6 mt-2 space-y-1">
              <li>X-13</li>
            </ul>
          </div>

          <!-- Poemarios -->
          <div>
            <h3 class="font-bold text-red-900 text-xl">Poemarios</h3>
            <ul class="list-disc pl-6 mt-2 space-y-1">
              <li>Poemes des de dins</li>
              <li>Estimar a la valenciana</li>
              <li>La existencia como dolor y su superación</li>
            </ul>
          </div>

          <!-- Libros -->
          <div>
            <h3 class="font-bold text-red-900 text-xl">Libros</h3>
            <ul class="list-disc pl-6 mt-2 space-y-1">
              <li>El misteri d'Aiguafreda</li>
              <li>Agent T</li>
              <li>Coses de xiquets i no tant xiquets</li>
              <li>Solsticio</li>
              <li>Los secretos de un alma</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.letra-trettzze {
  -webkit-text-stroke: 2px #b91c1c;
  paint-order: stroke fill;
  text-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
}

.lateral-enter-active, .lateral-leave-active {
  transition: opacity 0.3s, transform 0.3s;
}
.lateral-enter-from, .lateral-leave-to {
  opacity: 0;
  transform: translateY(-50%) translateX(-20px);
}
</style>