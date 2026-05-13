<template>
  <section
    class="min-h-screen relative overflow-hidden"
  >
    <div
      class="absolute inset-0 bg-cover bg-center transition-all duration-1000 scale-105"
      :style="{
        backgroundImage: `url(${slides[currentSlide].image})`
      }"
    >
      <div class="absolute inset-0 bg-black/60"></div>
    </div>

    <div class="relative z-10 h-screen flex items-center justify-center">
      <div
        class="text-center px-6 max-w-5xl"
        data-aos="fade-up"
      >
        <p class="uppercase tracking-[10px] text-cyan-400 mb-6">
          premium travel
        </p>

        <h1 class="text-6xl md:text-8xl font-black leading-tight mb-8 text-white">
          {{ slides[currentSlide].title }}
        </h1>

        <p class="text-slate-300 text-xl mb-12 leading-9">
          {{ slides[currentSlide].description }}
        </p>

        <a
          href="#tours"
          class="inline-block bg-cyan-400 text-black px-12 py-5 rounded-full font-bold text-lg hover:scale-105 transition"
        >
          Смотреть туры
        </a>
      </div>
    </div>

    <div class="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-4 z-20">
      <button
        v-for="(slide, index) in slides"
        :key="index"
        @click="currentSlide = index"
        class="w-4 h-4 rounded-full transition"
        :class="
          currentSlide === index
            ? 'bg-cyan-400 scale-125'
            : 'bg-white/50'
        "
      ></button>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const currentSlide = ref(0)

const slides = [
  {
    title: 'Мальдивы Premium',
    description:
      'Luxury отдых на берегу океана',
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e'
  },

  {
    title: 'Италия Deluxe',
    description:
      'Путешествие по лучшим городам Европы',
    image:
      'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9'
  },

  {
    title: 'Dubai Luxury',
    description:
      'VIP отдых мирового уровня',
    image:
      'https://images.unsplash.com/photo-1512453979798-5ea266f8880c'
  }
]

onMounted(() => {
  setInterval(() => {
    currentSlide.value =
      (currentSlide.value + 1) % slides.length
  }, 5000)
})
</script>