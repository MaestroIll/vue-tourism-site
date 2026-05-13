<template>
  <section
    id="tours"
    class="py-28 relative overflow-x-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-black"
  >
    <div class="absolute inset-0 overflow-hidden">
      <div class="absolute w-[500px] h-[500px] bg-cyan-400/10 blur-[120px] rounded-full -top-40 -left-40"></div>

      <div class="absolute w-[400px] h-[400px] bg-blue-500/10 blur-[120px] rounded-full bottom-0 right-0"></div>
    </div>

    <div class="relative z-10 max-w-7xl mx-auto px-6">
      <div
        class="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16"
        data-aos="fade-up"
      >
        <div>
          <p class="uppercase tracking-[6px] text-cyan-400 mb-4">
            premium tours
          </p>

          <h2 class="text-5xl font-black text-white">
            Популярные туры
          </h2>
        </div>

        <div class="flex flex-col md:flex-row gap-4 w-full lg:w-auto">
          <input
            v-model="search"
            type="text"
            placeholder="Поиск тура..."
            class="glass-input w-full md:w-[280px]"
          />

          <select
            v-model="selectedCountry"
            class="glass-input"
          >
            <option value="">
              Все страны
            </option>

            <option
              v-for="country in countries"
              :key="country"
              :value="country"
            >
              {{ country }}
            </option>
          </select>

          <select
            v-model="selectedPrice"
            class="glass-input"
          >
            <option value="">
              Любая цена
            </option>

            <option value="1000">
              До $1000
            </option>

            <option value="2000">
              До $2000
            </option>

            <option value="3000">
              До $3000
            </option>
          </select>
        </div>
      </div>

      <div
        v-if="filteredTours.length"
        class="grid md:grid-cols-2 xl:grid-cols-3 gap-8"
      >
        <div
          v-for="tour in filteredTours"
          :key="tour.id"
          class="glass-card group"
          data-aos="fade-up"
        >
          <div class="relative overflow-hidden">
            <img
              :src="tour.image"
              class="w-full h-72 object-cover group-hover:scale-110 transition duration-700"
            />

            <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>

            <div class="absolute top-5 left-5 glass-badge">
              {{ tour.country }}
            </div>

            <div class="absolute bottom-5 right-5 glass-price">
              {{ tour.price }}
            </div>
          </div>

          <div class="p-8">
            <div class="flex items-center justify-between mb-5">
              <h3 class="text-3xl font-black text-white leading-tight">
                {{ tour.title }}
              </h3>
            </div>

            <p class="text-slate-300 leading-8 mb-8">
              {{ tour.description }}
            </p>

            <div class="flex items-center gap-3 mb-8">
              <div class="flex text-yellow-400 text-lg tracking-[3px]">
                ★★★★★
              </div>

              <span class="text-slate-300">
                5.0 Premium
              </span>
            </div>

            <div class="grid grid-cols-2 gap-4 mb-8">
              <div class="glass-mini-card">
                <p class="text-slate-400 text-sm mb-2">
                  Длительность
                </p>

                <h4 class="text-white font-bold text-lg">
                  {{ tour.duration }}
                </h4>
              </div>

              <div class="glass-mini-card">
                <p class="text-slate-400 text-sm mb-2">
                  Питание
                </p>

                <h4 class="text-white font-bold text-lg">
                  Ultra All
                </h4>
              </div>
            </div>

            <div class="flex gap-4">
              <router-link
                :to="`/tour/${tour.id}`"
                class="glass-button-secondary"
              >
                Подробнее
              </router-link>

              <button
                @click="openBooking(tour)"
                class="glass-button-primary"
              >
                Бронь
              </button>
            </div>
          </div>
        </div>
      </div>

      <div
        v-else
        class="glass-empty"
      >
        <h3 class="text-4xl font-black text-white mb-4">
          Ничего не найдено
        </h3>

        <p class="text-slate-300 text-lg">
          Попробуйте изменить фильтры поиска
        </p>
      </div>
    </div>

    <BookingModal
      :show="showModal"
      :tourTitle="selectedTour?.title"
      @close="showModal = false"
    />
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'

import { tours } from '../data/tours'

import BookingModal from './BookingModal.vue'

const search = ref('')

const selectedCountry = ref('')

const selectedPrice = ref('')

const showModal = ref(false)

const selectedTour = ref(null)

const countries = [
  ...new Set(tours.map(tour => tour.country))
]

const filteredTours = computed(() => {
  return tours.filter(tour => {
    const matchesSearch =
      tour.title
        .toLowerCase()
        .includes(search.value.toLowerCase()) ||

      tour.country
        .toLowerCase()
        .includes(search.value.toLowerCase())

    const matchesCountry =
      !selectedCountry.value ||
      tour.country === selectedCountry.value

    const numericPrice = Number(
      tour.price.replace(/[^0-9]/g, '')
    )

    const matchesPrice =
      !selectedPrice.value ||
      numericPrice <= Number(selectedPrice.value)

    return (
      matchesSearch &&
      matchesCountry &&
      matchesPrice
    )
  })
})

const openBooking = (tour) => {
  selectedTour.value = tour

  showModal.value = true
}
</script>

<style scoped>
.glass-card {
  background: rgba(15, 23, 42, 0.55);
  backdrop-filter: blur(25px);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 32px;
  overflow: hidden;
  transition: 0.5s;
  box-shadow:
    0 10px 40px rgba(0,0,0,0.3),
    inset 0 1px 0 rgba(255,255,255,0.05);
}

.glass-card:hover {
  transform: translateY(-15px);
  border-color: rgba(34,211,238,0.3);
  box-shadow:
    0 20px 60px rgba(34,211,238,0.12),
    inset 0 1px 0 rgba(255,255,255,0.08);
}

.glass-input {
  background: rgba(15,23,42,0.45);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255,255,255,0.08);
  color: white;
  padding: 18px 24px;
  border-radius: 18px;
  outline: none;
  transition: 0.3s;
}

.glass-input:focus {
  border-color: rgba(34,211,238,0.5);
  box-shadow: 0 0 20px rgba(34,211,238,0.15);
}

.glass-badge {
  background: rgba(255,255,255,0.08);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255,255,255,0.12);
  padding: 10px 18px;
  border-radius: 999px;
  color: white;
  font-size: 14px;
}

.glass-price {
  background: rgba(34,211,238,0.15);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(34,211,238,0.2);
  padding: 12px 18px;
  border-radius: 999px;
  color: #67e8f9;
  font-weight: bold;
}

.glass-mini-card {
  background: rgba(255,255,255,0.04);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: 22px;
  padding: 20px;
}

.glass-button-primary {
  flex: 1;
  background: rgba(34,211,238,0.9);
  color: black;
  border: none;
  padding: 16px;
  border-radius: 20px;
  font-weight: bold;
  transition: 0.3s;
}

.glass-button-primary:hover {
  transform: scale(1.03);
  background: rgb(103 232 249);
}

.glass-button-secondary {
  flex: 1;
  text-align: center;
  background: rgba(255,255,255,0.06);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255,255,255,0.08);
  color: white;
  padding: 16px;
  border-radius: 20px;
  font-weight: bold;
  text-decoration: none;
  transition: 0.3s;
}

.glass-button-secondary:hover {
  background: rgba(255,255,255,0.12);
}

.glass-empty {
  background: rgba(15,23,42,0.45);
  backdrop-filter: blur(30px);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 40px;
  padding: 80px;
  text-align: center;
}
</style>