<script setup lang="ts">
import { computed, ref, watch, onUnmounted } from 'vue'
import { PROJECTS } from '@/data/portfolio'
import Btn from '@/components/Btn.vue'

const route = useRoute()
const project = computed(() => PROJECTS.find(p => p.slug === route.params.slug))

function formatDate(dateStr: string | null): string {
  if (!dateStr) return 'Sekarang'
  return new Date(dateStr).toLocaleDateString('id-ID', { month: 'short', year: 'numeric' })
}

// ---- Lightbox ----
const lightboxIndex = ref<number | null>(null)

function openLightbox(index: number) {
  lightboxIndex.value = index
}
function closeLightbox() {
  lightboxIndex.value = null
}
function prevImage() {
  if (lightboxIndex.value === null || !project.value?.gallery) return
  const len = project.value.gallery.length
  lightboxIndex.value = (lightboxIndex.value - 1 + len) % len
}
function nextImage() {
  if (lightboxIndex.value === null || !project.value?.gallery) return
  const len = project.value.gallery.length
  lightboxIndex.value = (lightboxIndex.value + 1) % len
}

function onKeydown(e: KeyboardEvent) {
  if (lightboxIndex.value === null) return
  if (e.key === 'Escape') closeLightbox()
  if (e.key === 'ArrowLeft') prevImage()
  if (e.key === 'ArrowRight') nextImage()
}

// lock body scroll while lightbox open
const bodyOverflow = ref('')
watch(lightboxIndex, (v) => {
  if (v !== null) {
    bodyOverflow.value = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeydown)
  } else {
    document.body.style.overflow = bodyOverflow.value
    window.removeEventListener('keydown', onKeydown)
  }
})
onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <main v-if="project" class="pt-24 pb-32">
    <div class="max-w-[72rem] mx-auto px-6">
      <div class="mb-12">
        <NuxtLink to="/proyek" class="text-sm text-muted hover:text-ink transition-colors mb-6 inline-block">
          ← Semua Proyek
        </NuxtLink>

        <div class="mt-4">
          <span class="text-xs font-mono text-muted tracking-tighter">{{ project.case_study_label }}</span>
          <h1 class="mt-2 text-4xl md:text-5xl font-semibold text-ink tracking-tight">{{ project.title }}</h1>
          <p class="mt-3 text-lg text-soft">{{ project.tag }}</p>
        </div>

        <div class="flex flex-wrap gap-6 mt-6 pt-6 border-t border-line">
          <div>
            <p class="text-xs text-muted">Stack</p>
            <p class="text-sm text-ink mt-1">{{ project.stack }}</p>
          </div>
          <div>
            <p class="text-xs text-muted">Periode</p>
            <p class="text-sm text-ink mt-1">{{ formatDate(project.start_date) }} – {{ formatDate(project.end_date) }}</p>
          </div>
          <div>
            <p class="text-xs text-muted">Role</p>
            <p class="text-sm text-ink mt-1">{{ project.role }}</p>
          </div>
          <div v-if="project.client_name">
            <p class="text-xs text-muted">Klien</p>
            <p class="text-sm text-ink mt-1">{{ project.client_name }}</p>
          </div>
        </div>

        <div v-if="project.website || project.repo" class="flex gap-4 mt-6">
          <Btn v-if="project.website" :href="project.website" size="sm">Website</Btn>
          <Btn v-if="project.repo" :href="project.repo" variant="outline" size="sm">Repository</Btn>
        </div>
      </div>

      <!-- Gallery -->
      <div v-if="project.gallery?.length" class="mb-12">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div
            v-for="(img, i) in project.gallery"
            :key="img.src"
            class="rounded-xl border border-line overflow-hidden group"
          >
            <button
              class="aspect-video bg-surface overflow-hidden block w-full cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-accent"
              @click="openLightbox(i)"
              :aria-label="'Perbesar: ' + img.alt"
              type="button"
            >
              <img
                :src="img.src"
                :alt="img.alt"
                width="1200"
                height="900"
                class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
                decoding="async"
              />
            </button>
            <p class="px-4 py-3 text-xs text-muted border-t border-line">{{ img.label }}</p>
          </div>
        </div>
      </div>

      <!-- Case Study -->
      <div class="space-y-12">
        <div v-if="project.challenge">
          <h2 class="text-xl font-semibold text-ink mb-4">Tantangan</h2>
          <p class="text-soft leading-relaxed">{{ project.challenge }}</p>
        </div>
        <div v-if="project.solution">
          <h2 class="text-xl font-semibold text-ink mb-4">Solusi</h2>
          <p class="text-soft leading-relaxed">{{ project.solution }}</p>
        </div>
        <div>
          <h2 class="text-xl font-semibold text-ink mb-4">Fitur</h2>
          <ul class="space-y-2">
            <li v-for="f in project.features" :key="f" class="flex items-start gap-3 text-soft">
              <span class="text-accent mt-1">•</span>
              {{ f }}
            </li>
          </ul>
        </div>
        <div>
          <h2 class="text-xl font-semibold text-ink mb-4">Hasil</h2>
          <p class="text-soft leading-relaxed">{{ project.outcome }}</p>
        </div>
      </div>
    </div>
  </main>

  <main v-else class="pt-24 pb-32 text-center">
    <div class="max-w-[72rem] mx-auto px-6">
      <p class="text-muted">Proyek tidak ditemukan.</p>
      <NuxtLink to="/proyek" class="text-sm text-accent hover:underline mt-4 inline-block">← Kembali</NuxtLink>
    </div>
  </main>

  <!-- Lightbox -->
  <Teleport to="body">
    <div
      v-if="lightboxIndex !== null && project?.gallery?.length"
      class="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      :aria-label="project.gallery[lightboxIndex].alt"
      @click.self="closeLightbox"
    >
      <!-- Close -->
      <button
        class="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white text-xl flex items-center justify-center transition-colors"
        @click="closeLightbox"
        aria-label="Tutup"
        type="button"
      >✕</button>

      <!-- Prev -->
      <button
        v-if="project.gallery.length > 1"
        class="absolute left-3 md:left-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white text-xl flex items-center justify-center transition-colors"
        @click="prevImage"
        aria-label="Gambar sebelumnya"
        type="button"
      >‹</button>

      <!-- Image -->
      <figure class="max-h-full flex flex-col items-center">
        <img
          :src="project.gallery[lightboxIndex].src"
          :alt="project.gallery[lightboxIndex].alt"
          width="1200"
          height="900"
          class="max-w-full max-h-[82vh] object-contain rounded-lg"
        />
        <figcaption v-if="project.gallery[lightboxIndex].label" class="mt-4 text-sm text-white/80">
          {{ project.gallery[lightboxIndex].label }}
        </figcaption>
      </figure>

      <!-- Next -->
      <button
        v-if="project.gallery.length > 1"
        class="absolute right-3 md:right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white text-xl flex items-center justify-center transition-colors"
        @click="nextImage"
        aria-label="Gambar berikutnya"
        type="button"
      >›</button>
    </div>
  </Teleport>
</template>
