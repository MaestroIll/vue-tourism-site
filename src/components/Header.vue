<template>
  <header class="fixed top-0 left-0 w-full z-50 bg-slate-950/70 backdrop-blur-xl border-b border-slate-800">
    <div class="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
      <router-link
        to="/"
        class="text-3xl font-black text-cyan-400"
      >
        TravelPro
      </router-link>

      <nav class="hidden md:flex gap-10 uppercase tracking-[3px] text-sm">
        <a href="#" class="hover:text-cyan-400 transition">
          Главная
        </a>

        <a href="#tours" class="hover:text-cyan-400 transition">
          Туры
        </a>

        <a href="#contact" class="hover:text-cyan-400 transition">
          Контакты
        </a>
      </nav>
    </div>
  </header>
</template>