<script setup lang="ts">
import type { PropType } from 'vue'
import Chip from './Chip.vue'

defineProps({
  article: {
    type: Object as PropType<{
      slug: string
      title: string
      excerpt: string
      category: string
      date: string
      readTime: number
      tags: string[]
    }>,
    required: true,
  },
})

const categoryColors: Record<string, 'rose' | 'teal' | 'indigo' | 'cyan'> = {
  Panduan: 'rose',
  Perbandingan: 'teal',
  Tutorial: 'indigo',
  Tips: 'cyan',
  Konsep: 'rose',
  Cerita: 'teal',
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
}
</script>

<template>
  <NuxtLink
    :to="`/artikel/${article.slug}`"
    class="group relative flex flex-col rounded-xl border border-line p-6 transition-all duration-300 hover:border-line-medium hover:bg-surface overflow-hidden"
  >
    <div
      class="absolute left-0 top-6 w-0.5 h-6 rounded-l-xl bg-muted transition-all duration-300 group-hover:h-8 group-hover:bg-accent"
    ></div>

    <div class="flex items-center gap-3 mb-4">
      <Chip :label="article.category" :color="categoryColors[article.category] ?? 'indigo'" />
      <span class="text-xs text-muted">{{ article.readTime }} menit baca</span>
    </div>

    <h3 class="text-base font-medium text-ink group-hover:text-accent transition-colors duration-200 mb-2 leading-snug">
      {{ article.title }}
    </h3>
    <p class="text-soft text-sm leading-relaxed line-clamp-3 flex-1">{{ article.excerpt }}</p>

    <div class="mt-6 pt-4 border-t border-line flex items-center justify-between">
      <span class="text-xs font-mono text-muted tracking-tighter">{{ formatDate(article.date) }}</span>
      <div class="flex flex-wrap gap-1">
        <span
          v-for="tag in article.tags.slice(0, 2)"
          :key="tag"
          class="text-xs text-muted"
        >#{{ tag }}</span>
      </div>
    </div>
  </NuxtLink>
</template>
