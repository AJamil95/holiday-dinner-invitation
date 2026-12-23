<script setup lang="ts">
const snowflakes = Array.from({ length: 16 }, (_, index) => index + 1)

// Add a decorative image or GIF under public/ and set its path here.
const decorationSrc = ''

useHead({
  htmlAttrs: {
    lang: 'es'
  }
})
</script>

<template>
  <main class="invitation-page">
    <div class="snowfall" aria-hidden="true">
      <span
        v-for="flake in snowflakes"
        :key="flake"
        class="snowflake"
        :style="{
          left: `${(flake * 37) % 100}%`,
          animationDelay: `${(flake % 8) * -1.7}s`,
          animationDuration: `${9 + (flake % 6)}s`,
          opacity: 0.35 + (flake % 5) * 0.12
        }"
      >
        ❄
      </span>
    </div>

    <div class="invitation-card">
      <div class="holiday-sticker" aria-hidden="true">
        <img
          v-if="decorationSrc"
          class="sticker-image"
          :src="decorationSrc"
          alt=""
        />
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
            <p class="detail-value">Aquí van la fecha y la hora</p>
          </div>
        </div>

        <div class="detail">
          <span class="detail-icon" aria-hidden="true">⌂</span>
          <div>
            <p class="detail-label">Dónde</p>
            <p class="detail-value">En casa · Aquí irá la dirección</p>
            <a
              class="map-link"
              href="https://www.google.com/maps/search/?api=1&query=Your+address+here"
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver ubicación en Google Maps
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>

      <p class="closing-note">¡Te esperamos con mucho cariño!</p>
    </div>
  </main>
</template>
