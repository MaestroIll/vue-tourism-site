<template>
  <div class="bg-slate-950 min-h-screen text-white">
    <Header />

    <div class="max-w-7xl mx-auto px-6 py-32">
      <router-link
        to="/"
        class="inline-block mb-10 text-cyan-400 hover:text-cyan-300 transition"
      >
        ← Назад
      </router-link>

      <img
        :src="tour.image"
        class="w-full h-[500px] object-cover rounded-[30px] mb-12"
      />

      <div class="grid lg:grid-cols-2 gap-10">
        <div data-aos="fade-right">
          <p class="uppercase tracking-[6px] text-cyan-400 mb-4">
            {{ tour.country }}
          </p>

          <h1 class="text-6xl font-black leading-tight mb-8">
            {{ tour.title }}
          </h1>

          <p class="text-slate-400 text-lg leading-9 mb-10">
            {{ tour.fullDescription }}
          </p>

          <div class="flex gap-10 flex-wrap">
            <div class="bg-slate-900 border border-slate-800 px-8 py-6 rounded-3xl">
              <p class="text-slate-500 mb-2">
                Длительность
              </p>

              <h3 class="text-3xl font-bold">
                {{ tour.duration }}
              </h3>
            </div>

            <div class="bg-slate-900 border border-slate-800 px-8 py-6 rounded-3xl">
              <p class="text-slate-500 mb-2">
                Стоимость
              </p>

              <h3 class="text-3xl font-bold text-cyan-400">
                {{ tour.price }}
              </h3>
            </div>
          </div>
        </div>

        <div
          class="bg-slate-900 border border-slate-800 rounded-[30px] p-10"
          data-aos="fade-left"
        >
          <h2 class="text-4xl font-black mb-8">
            Бронирование
          </h2>

          <form class="space-y-6">
            <input
              type="text"
              placeholder="Ваше имя"
              class="w-full bg-slate-800 border border-slate-700 rounded-2xl p-5 outline-none"
            />

            <input
              type="tel"
              placeholder="Телефон"
              class="w-full bg-slate-800 border border-slate-700 rounded-2xl p-5 outline-none"
            />

            <button
              @click.prevent="showModal = true"
              class="w-full bg-cyan-400 text-black py-5 rounded-2xl font-bold text-lg hover:bg-cyan-300 transition"
            >
              Забронировать тур
            </button>
          </form>
        </div>
      </div>
    </div>

    <BookingModal
      :show="showModal"
      :tourTitle="tour.title"
      @close="showModal = false"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'

import { useRoute } from 'vue-router'

import Header from '../components/Header.vue'
import BookingModal from '../components/BookingModal.vue'

import { tours } from '../data/tours'

const route = useRoute()

const showModal = ref(false)

const tour = tours.find(
  t => t.id === Number(route.params.id)
)
</script>