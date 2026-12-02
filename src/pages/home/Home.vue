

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

// --- CONTACTO ---
const email = 'im13trece@gmail.com'
const copiado = ref(false)

const copiarEmail = async () => {
  await navigator.clipboard.writeText(email)
  copiado.value = true
  setTimeout(() => copiado.value = false, 2000)
}

const redes = ref([
  { id: 1, nombre: 'Instagram', usuario: '@TRETTZZE', enlace: 'https://www.instagram.com/TRETTZZE', descripcion: 'Sígueme en Instagram', icono: 'instagram' },
  { id: 2, nombre: 'TikTok', usuario: '@TRETTZZE', enlace: 'https://www.tiktok.com/@TRETTZZE', descripcion: 'Sígueme en TikTok', icono: 'tiktok' },
  { id: 3, nombre: 'X / Twitter', usuario: '@TRETTZZE', enlace: 'https://x.com/TRETTZZE', descripcion: 'Sígueme en X', icono: 'x' },
])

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

      <section id="contacto" class="min-h-screen flex flex-col justify-center items-center gap-6 px-4 py-16">
        <h2 class="text-4xl font-bold text-white">CONTACTO</h2>
        <p class="text-white/90 text-center text-lg">Escríbeme por donde quieras, te contestaré lo antes posible</p>

        <div class="w-full max-w-4xl">
          <!-- Correo -->
          <div class="border-2 border-white/40 rounded-2xl p-6 shadow-lg bg-white text-center">
            <div class="w-16 h-16 mx-auto bg-red-100 rounded-full flex items-center justify-center">
              <svg viewBox="0 0 24 24" class="w-8 h-8 fill-red-700"><path d="M2 4h20a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zm10 11L2.5 7.5V19h19V7.5L12 15zM2.5 5L12 12.5 21.5 5h-19z"/></svg>
            </div>
            <h3 class="font-bold text-2xl mt-3">Correo electrónico</h3>
            <p class="mt-2 text-lg">{{ email }}</p>
            <div class="flex justify-center gap-3 mt-4 flex-wrap">
              <a :href="`mailto:${email}`">
                <Button class="bg-red-500 hover:bg-red-900 text-white">Enviar correo</Button>
              </a>
              <Button @click="copiarEmail" class="bg-white text-red-900 border-2 border-red-500 hover:bg-red-100">
                {{ copiado ? '¡Copiado!' : 'Copiar correo' }}
              </Button>
            </div>
          </div>

          <!-- Redes -->
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
            <a
              v-for="red in redes"
              :key="red.id"
              :href="red.enlace"
              target="_blank"
              class="border-2 border-white/40 rounded-2xl p-6 shadow-lg bg-white hover:border-4 hover:border-red-500 text-center block"
            >
              <div v-if="red.icono === 'instagram'" class="w-16 h-16 mx-auto bg-red-100 rounded-full flex items-center justify-center">
                <svg viewBox="0 0 24 24" class="w-8 h-8" fill="none" stroke="#b91c1c" stroke-width="2"><rect x="2.5" y="2.5" width="19" height="19" rx="5"/><circle cx="12" cy="12" r="4.5"/><circle cx="17.5" cy="6.5" r="1" fill="#b91c1c" stroke="none"/></svg>
              </div>
              <div v-if="red.icono === 'tiktok'" class="w-16 h-16 mx-auto bg-red-100 rounded-full flex items-center justify-center">
                <svg viewBox="0 0 24 24" class="w-8 h-8 fill-red-700"><path d="M16.6 3c.4 2.2 1.8 3.6 4.4 3.8v3c-1.7 0-3.2-.5-4.4-1.4v6.1A5.8 5.8 0 1 1 10.8 8.7c.3 0 .7 0 1 .1v3.1a2.7 2.7 0 1 0 1.9 2.6V3h2.9z"/></svg>
              </div>
              <div v-if="red.icono === 'x'" class="w-16 h-16 mx-auto bg-red-100 rounded-full flex items-center justify-center">
                <svg viewBox="0 0 24 24" class="w-7 h-7 fill-red-700"><path d="M17.5 3h3.1l-6.8 7.8L21.8 21h-6.3l-4.9-6.4L5 21H1.9l7.3-8.3L1.5 3h6.4l4.4 5.9L17.5 3zm-1.1 16.1h1.7L7 4.8H5.2l11.2 14.3z"/></svg>
              </div>
              <h3 class="font-bold text-xl mt-3">{{ red.nombre }}</h3>
              <p class="mt-1 font-bold text-red-700">{{ red.usuario }}</p>
              <p class="mt-1 text-gray-600 text-sm">{{ red.descripcion }}</p>
            </a>
          </div>
        </div>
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