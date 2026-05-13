<template>
  <div :class="['app', { dark: isDark }]">
    <Header :isDark="isDark" @toggle-theme="toggleTheme" />
    <router-view />
    <Hero />
    <Tours />
    <Advantages />
    <Reviews />
    <ContactForm />
    <Footer />
  </div>
</template>

<script setup>
import { ref } from 'vue'

import Header from './components/Header.vue'
import Hero from './components/Hero.vue'
import Tours from './components/Tours.vue'
import Advantages from './components/Advantages.vue'
import Reviews from './components/Reviews.vue'
import ContactForm from './components/ContactForm.vue'
import Footer from './components/Footer.vue'

const isDark = ref(false)

const toggleTheme = () => {
  isDark.value = !isDark.value
}
</script>