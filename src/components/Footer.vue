<script setup lang="ts">
import BrandMark from '@/components/BrandMark.vue'
</script>

<template>
  <footer class="relative border-t border-line py-16 mt-32">
    <div class="max-w-[72rem] mx-auto px-6">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <NuxtLink to="/" aria-label="Arya Dwi Putra" class="flex items-center gap-3 font-medium text-ink tracking-tight">
            <BrandMark />
            <span>Arya Dwi Putra</span>
          </NuxtLink>
          <p class="mt-3 text-muted text-sm leading-relaxed">
            Software Developer spesialis Laravel. 6+ tahun membangun aplikasi web untuk klien Indonesia & global.
          </p>
        </div>

        <div>
          <h3 class="text-ink text-sm font-medium mb-4">Navigasi</h3>
          <div class="flex flex-col gap-2">
            <NuxtLink to="/tentang" class="text-muted text-sm hover:text-soft transition-colors">Tentang</NuxtLink>
            <NuxtLink to="/proyek" class="text-muted text-sm hover:text-soft transition-colors">Proyek</NuxtLink>
            <NuxtLink to="/artikel" class="text-muted text-sm hover:text-soft transition-colors">Artikel</NuxtLink>
            <NuxtLink to="/kontak" class="text-muted text-sm hover:text-soft transition-colors">Kontak</NuxtLink>
          </div>
        </div>

        <div>
          <h3 class="text-ink text-sm font-medium mb-4">Kontak</h3>
          <div class="flex flex-col gap-2">
            <a href="mailto:aryaadwptr@gmail.com" class="text-muted text-sm hover:text-soft transition-colors">aryaadwptr@gmail.com</a>
            <a href="https://wa.me/6285173202701" target="_blank" rel="noopener" class="text-muted text-sm hover:text-soft transition-colors">0851-7320-2701</a>
            <div class="flex gap-4 mt-3">
              <a href="https://github.com/aryadwiputra/" target="_blank" rel="noopener" class="text-muted hover:text-ink transition-colors" aria-label="GitHub">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
              </a>
              <a href="https://www.linkedin.com/in/aryadwiputra/" target="_blank" rel="noopener" class="text-muted hover:text-ink transition-colors" aria-label="LinkedIn">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div class="mt-12 pt-8 border-t border-line flex flex-col md:flex-row items-center justify-between gap-4">
        <p class="text-muted text-xs">© 2026 Arya Dwi Putra. All rights reserved.</p>
        <p class="text-muted text-xs">Bogor, Indonesia</p>
      </div>
    </div>
  </footer>
</template>
