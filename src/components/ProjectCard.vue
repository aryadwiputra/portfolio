<script setup lang="ts">
import type { PropType } from 'vue'

const props = defineProps({
  project: {
    type: Object as PropType<{
      slug: string
      title: string
      tag: string
      summary: string
      stack: string
      role: string
      start_date: string | null
      end_date: string | null
      case_study_label: string
      website?: string
      repo?: string
      gallery: { src: string; alt: string; label: string }[]
    }>,
    required: true,
  },
})

function formatDate(dateStr: string | null): string {
  if (!dateStr) return 'Sekarang'
  const d = new Date(dateStr)
  return d.toLocaleDateString('id-ID', { month: 'short', year: 'numeric' })
}
</script>

<template>
  <NuxtLink
    :to="`/proyek/${project.slug}`"
    class="group relative flex flex-col rounded-xl border border-line p-6 transition-all duration-300 hover:border-line-medium hover:bg-surface"
  >
    <span class="inline-flex items-center gap-2 text-xs font-mono text-muted tracking-tighter mb-4">
      {{ project.case_study_label }}
    </span>
    <h3 class="text-lg font-medium text-ink group-hover:text-accent transition-colors duration-200 mb-2">
      {{ project.title }}
    </h3>
    <span class="text-xs text-muted mb-3">{{ project.tag }}</span>
    <p class="text-soft text-sm leading-relaxed line-clamp-3 flex-1">{{ project.summary }}</p>

    <div class="mt-6 pt-4 border-t border-line">
      <p class="text-xs font-mono text-muted tracking-tighter mb-3">{{ project.stack }}</p>
      <div class="flex items-center gap-4 text-xs text-muted">
        <span>{{ formatDate(project.start_date) }} – {{ formatDate(project.end_date) }}</span>
        <div v-if="project.website || project.repo" class="flex gap-3 ml-auto">
          <a
            v-if="project.website"
            :href="project.website"
            target="_blank"
            rel="noopener"
            class="hover:text-ink transition-colors"
            @click.stop
          >Website</a>
          <a
            v-if="project.repo"
            :href="project.repo"
            target="_blank"
            rel="noopener"
            class="hover:text-ink transition-colors"
            @click.stop
          >Repo</a>
        </div>
      </div>
    </div>
  </NuxtLink>
</template>
