<script setup lang="ts">
import { onMounted, ref } from 'vue'

const snowflakes = Array.from({ length: 16 }, (_, index) => index + 1)

// Add a decorative image or GIF under public/ and set its path here.
const decorationSrc = ''
const audioElement = ref<HTMLAudioElement | null>(null)
const isPlaying = ref(false)
const musicMessage = ref('')
const config = useRuntimeConfig()
const pageTitle = 'Cena Navideña en Familia'
const pageDescription =
  'Te esperamos en casa para compartir una rica cena navideña en familia. ¡Celebremos juntos!'
const socialImage = `${config.app.baseURL}og-image.svg`

onMounted(async () => {
  const audio = audioElement.value

  if (!audio) {
    return
  }

  try {
    await audio.play()
    isPlaying.value = true
  } catch (error) {
    isPlaying.value = false
    musicMessage.value =
      error instanceof DOMException && error.name === 'NotAllowedError'
        ? 'Tu navegador bloqueó la reproducción automática. Pulsa el botón para escuchar la música.'
        : 'No se pudo reproducir. Revisa que public/music/navidad.mp3 exista y sea un archivo de audio válido.'
  }
})

async function toggleMusic() {
  const audio = audioElement.value

  if (!audio) {
    musicMessage.value = 'No se pudo cargar el reproductor de música.'
    return
  }

  if (isPlaying.value) {
    audio.pause()
    isPlaying.value = false
    musicMessage.value = ''
    return
  }

  try {
    await audio.play()
    isPlaying.value = true
    musicMessage.value = ''
  } catch {
    isPlaying.value = false
    musicMessage.value =
      'No se pudo reproducir. Agrega tu canción en public/music/navidad.mp3.'
  }
}

useHead({
  htmlAttrs: {
    lang: 'es'
  },
  link: [
    {
      rel: 'icon',
      type: 'image/svg+xml',
      href: `${config.app.baseURL}favicon.svg`
    }
  ]
})

useSeoMeta({
  title: pageTitle,
  description: pageDescription,
  robots: 'noindex, nofollow',
  ogType: 'website',
  ogTitle: pageTitle,
  ogDescription: pageDescription,
  ogImage: socialImage,
  ogImageAlt: 'Invitación familiar para una cena navideña',
  ogLocale: 'es_ES',
  twitterCard: 'summary_large_image',
  twitterTitle: pageTitle,
  twitterDescription: pageDescription,
  twitterImage: socialImage
})
</script>

<template>
  <main class="invitation-page">
    <div class="snowfall" aria-hidden="true">
      <span v-for="flake in snowflakes" :key="flake" class="snowflake" :style="{
        left: `${(flake * 37) % 100}%`,
        animationDelay: `${(flake % 8) * -1.7}s`,
        animationDuration: `${9 + (flake % 6)}s`,
        opacity: 0.35 + (flake % 5) * 0.12
      }">
        ❄
      </span>
    </div>

    <div class="invitation-card">
      <div class="holiday-sticker" aria-hidden="true">
        <img v-if="decorationSrc" class="sticker-image" :src="decorationSrc" alt="" />
        <span v-else class="sticker-emoji">🎅</span>
        <span class="sticker-sparkle">✦</span>
      </div>

      <div class="card-topline">
        <span class="ornament" aria-hidden="true">❄</span>
        <span class="eyebrow">Navidad en familia</span>
        <span class="ornament" aria-hidden="true">❄</span>
      </div>

      <p class="invitation-label">¡Nos juntamos para celebrar!</p>
      <h1>Cena<br />Navideña</h1>
      <p class="invitation-message">
        Prepara el apetito y las ganas de pasarla bien: ¡te esperamos en casa
        para compartir una rica cena navideña!
      </p>

      <div class="divider" aria-hidden="true">
        <span></span>
        <span class="divider-star">✦</span>
        <span></span>
      </div>

      <div class="event-details">
        <div class="detail">
          <span class="detail-icon" aria-hidden="true">✧</span>
          <div>
            <p class="detail-label">Día y hora</p>
            <p class="detail-value">24 de Diciembre de 2026 a horas 22:30</p>
          </div>
        </div>

        <div class="detail">
          <span class="detail-icon" aria-hidden="true">⌂</span>
          <div>
            <p class="detail-label">Dónde</p>
            <p class="detail-value">En casa · Mamá Vicky</p>
            <a class="map-link" href="https://maps.app.goo.gl/PPRPrsPr9MP1bpMN8" target="_blank"
              rel="noopener noreferrer">
              Ver ubicación en Google Maps
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>

      <audio ref="audioElement" src="/music/navidad.mp3" preload="none" @ended="isPlaying = false" />
      <button class="music-button" type="button" :aria-pressed="isPlaying" @click="toggleMusic">
        <span aria-hidden="true">{{ isPlaying ? '❚❚' : '♫' }}</span>
        {{ isPlaying ? 'Pausar música' : 'Reproducir música' }}
      </button>
      <p v-if="musicMessage" class="music-message" role="status" aria-live="polite">
        {{ musicMessage }}
      </p>

      <p class="closing-note">¡Te esperamos con mucho cariño!</p>
    </div>
  </main>
</template>
