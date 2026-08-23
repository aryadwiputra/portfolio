<script setup lang="ts">
import { computed } from 'vue'
import { ARTICLES } from '@/data/portfolio'
import Chip from '@/components/Chip.vue'

const route = useRoute()
const article = computed(() => ARTICLES.find(a => a.slug === route.params.slug))

const categoryColors: Record<string, 'rose' | 'teal' | 'indigo' | 'cyan'> = {
  Panduan: 'rose', Perbandingan: 'teal', Tutorial: 'indigo', Tips: 'cyan', Konsep: 'rose', Cerita: 'teal',
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
}
</script>

<template>
  <main v-if="article" class="pt-24 pb-32">
    <div class="max-w-[72rem] mx-auto px-6">
      <NuxtLink to="/artikel" class="text-sm text-muted hover:text-ink transition-colors mb-6 inline-block">
        ← Semua Artikel
      </NuxtLink>

      <article class="max-w-3xl mt-8">
        <div class="flex items-center gap-3 mb-4">
          <Chip :label="article.category" :color="categoryColors[article.category]" />
          <span class="text-xs text-muted">{{ article.readTime }} menit baca</span>
          <span class="text-xs text-muted">{{ formatDate(article.date) }}</span>
        </div>

        <h1 class="text-3xl md:text-4xl font-semibold text-ink tracking-tight leading-tight">
          {{ article.title }}
        </h1>
        <p class="mt-4 text-lg text-soft">{{ article.excerpt }}</p>

        <div class="flex flex-wrap gap-1 mt-4 mb-12">
          <span v-for="tag in article.tags" :key="tag" class="text-xs text-muted">#{{ tag }}</span>
        </div>

        <div class="space-y-10">
          <section v-for="section in article.content" :key="section.heading">
            <h2 class="text-xl font-semibold text-ink mb-4">{{ section.heading }}</h2>
            <div class="space-y-4">
              <p v-for="para in section.paragraphs" :key="para" class="text-soft leading-relaxed">{{ para }}</p>
            </div>
          </section>
        </div>
      </article>
    </div>
  </main>

  <main v-else class="pt-24 pb-32 text-center">
    <div class="max-w-[72rem] mx-auto px-6">
      <p class="text-muted">Artikel tidak ditemukan.</p>
      <NuxtLink to="/artikel" class="text-sm text-accent hover:underline mt-4 inline-block">← Kembali</NuxtLink>
    </div>
  </main>
</template>
