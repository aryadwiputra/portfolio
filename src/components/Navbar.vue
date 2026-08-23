<script setup lang="ts">
import { NAV_ITEMS } from '@/data/portfolio'
import BrandMark from '@/components/BrandMark.vue'
import { ref, onMounted, onUnmounted } from 'vue'

const scrolled = ref(false)

function onScroll() {
  scrolled.value = window.scrollY > 20
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <nav
    class="fixed top-0 left-0 right-0 z-40 transition-all duration-300"
    :class="scrolled ? 'bg-bg/80 backdrop-blur-md' : 'bg-transparent'"
  >
    <div class="max-w-[72rem] mx-auto px-6 flex items-center justify-between h-16">
      <NuxtLink to="/" aria-label="Arya Dwi Putra" class="flex items-center gap-3 font-medium text-ink tracking-tight hover:text-accent transition-colors duration-200">
        <BrandMark />
        <span>Arya Dwi Putra</span>
      </NuxtLink>

      <div class="hidden md:flex items-center gap-8">
        <NuxtLink
          v-for="item in NAV_ITEMS"
          :key="item.href"
          :to="item.href"
          class="text-soft text-sm hover:text-ink transition-colors duration-200"
          active-class="text-ink"
        >
          {{ item.label }}
        </NuxtLink>
      </div>

      <a
        href="mailto:aryaadwptr@gmail.com"
        class="hidden md:inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-line-medium text-ink hover:border-accent hover:text-accent transition-all duration-200"
      >
        Hubungi Saya
      </a>

      <button class="md:hidden text-ink" aria-label="Menu">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 6h16M4 12h16M4 18h16"/>
        </svg>
      </button>
    </div>
  </nav>
</template>
