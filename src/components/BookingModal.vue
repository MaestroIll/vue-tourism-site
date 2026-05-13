<template>
  <div
    v-if="show"
    class="fixed inset-0 bg-black/70 z-[100] flex items-center justify-center px-6"
  >
    <div
      class="bg-slate-900 border border-slate-700 rounded-[30px] p-10 w-full max-w-xl relative"
    >
      <button
        @click="$emit('close')"
        class="absolute top-5 right-5 text-2xl text-slate-400 hover:text-white"
      >
        ✕
      </button>

      <h2 class="text-4xl font-black mb-3 text-white">
        Бронирование тура
      </h2>

      <p class="text-slate-400 mb-10">
        {{ tourTitle }}
      </p>

      <form
        class="space-y-5"
        @submit.prevent="submitBooking"
      >
        <input
          v-model="name"
          type="text"
          placeholder="Ваше имя"
          class="w-full bg-slate-800 border border-slate-700 rounded-2xl p-5 text-white outline-none"
        />

        <input
          v-model="phone"
          type="tel"
          placeholder="Телефон"
          class="w-full bg-slate-800 border border-slate-700 rounded-2xl p-5 text-white outline-none"
        />

        <input
          v-model="email"
          type="email"
          placeholder="Email"
          class="w-full bg-slate-800 border border-slate-700 rounded-2xl p-5 text-white outline-none"
        />

        <input
          v-model="date"
          type="date"
          class="w-full bg-slate-800 border border-slate-700 rounded-2xl p-5 text-white outline-none"
        />

        <select
          v-model="people"
          class="w-full bg-slate-800 border border-slate-700 rounded-2xl p-5 text-white outline-none"
        >
          <option value="">
            Количество человек
          </option>

          <option>1 человек</option>
          <option>2 человека</option>
          <option>3 человека</option>
          <option>4+ человека</option>
        </select>

        <button
          class="w-full bg-cyan-400 text-black py-5 rounded-2xl font-bold text-lg hover:bg-cyan-300 transition"
        >
          Отправить заявку
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  show: Boolean,
  tourTitle: String
})

const emit = defineEmits(['close'])

const name = ref('')
const phone = ref('')
const email = ref('')
const date = ref('')
const people = ref('')

const submitBooking = () => {
  alert('Заявка отправлена!')

  emit('close')
}
</script>