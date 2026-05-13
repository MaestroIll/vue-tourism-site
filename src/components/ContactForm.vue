<template>
  <section
    id="contact"
    class="py-28 bg-slate-950"
  >
    <div class="max-w-3xl mx-auto px-6">
      <h2 class="text-5xl font-black text-center mb-20">
        Оставить заявку
      </h2>

      <form class="bg-slate-900 border border-slate-800 p-10 rounded-[30px] space-y-6">
        <input
          type="text"
          placeholder="Ваше имя"
          class="w-full bg-slate-800 border border-slate-700 rounded-2xl p-5 outline-none text-white"
        />

        <input
          type="tel"
          placeholder="Телефон"
          class="w-full bg-slate-800 border border-slate-700 rounded-2xl p-5 outline-none text-white"
        />

        <button
          class="w-full bg-cyan-400 text-black py-5 rounded-2xl font-bold text-lg hover:bg-cyan-300 transition"
        >
          Отправить заявку
        </button>
      </form>
    </div>
  </section>
</template>