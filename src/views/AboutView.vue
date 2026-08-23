<script setup lang="ts">
import { SITE, FEATURES, EXPERIENCE } from '@/data/portfolio'
import SectionHead from '@/components/SectionHead.vue'
</script>

<template>
  <main class="pt-24 pb-32">
    <div class="max-w-[72rem] mx-auto px-6">
      <!-- Bio -->
      <section class="py-12 border-b border-line">
        <div class="flex flex-col md:flex-row gap-12 items-start">
          <div class="shrink-0">
            <img
              src="/images/arya-dwi-putra.webp"
              :alt="SITE.name"
              class="w-32 h-32 rounded-xl object-cover border border-line"
            />
          </div>
          <div>
            <h1 class="text-3xl font-semibold text-ink tracking-tight">{{ SITE.name }}</h1>
            <p class="mt-1 text-accent">{{ SITE.title }}</p>
            <p class="mt-4 text-soft leading-relaxed max-w-xl">{{ SITE.bio }}</p>
            <p class="mt-3 text-sm text-muted">📍 {{ SITE.location }}</p>
          </div>
        </div>
      </section>

      <!-- Skills -->
      <section class="py-12 border-b border-line">
        <SectionHead title="Keahlian" />
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
          <div
            v-for="feature in FEATURES"
            :key="feature.title"
            class="rounded-xl border border-line p-5"
          >
            <h3 class="text-sm font-medium text-ink mb-2">{{ feature.title }}</h3>
            <p class="text-xs text-soft leading-relaxed">{{ feature.desc }}</p>
          </div>
        </div>
      </section>

      <!-- Tools -->
      <section class="py-12 border-b border-line">
        <SectionHead title="Tools & Teknologi" />
        <div class="flex flex-wrap gap-3 mt-8">
          <span
            v-for="tech in ['Laravel', 'PHP', 'React', 'Vue.js', 'Inertia.js', 'TypeScript', 'MySQL', 'PostgreSQL', 'Redis', 'Tailwind CSS', 'Docker', 'Nginx', 'Bun', 'Hono', 'Git', 'Laravel Forge', 'DomPDF', 'Midtrans', 'Xendit', 'Socialite']"
            :key="tech"
            class="px-3 py-1.5 text-xs rounded-lg border border-line text-soft hover:border-line-medium transition-colors"
          >
            {{ tech }}
          </span>
        </div>
      </section>

      <!-- Experience -->
      <section class="py-12">
        <SectionHead title="Pengalaman Kerja" />
        <div class="space-y-0 mt-8">
          <div
            v-for="(exp, i) in EXPERIENCE"
            :key="i"
            class="flex gap-8 py-6 border-b border-line last:border-0"
          >
            <div class="w-40 shrink-0">
              <span class="text-xs font-mono text-muted tracking-tighter">{{ exp.period }}</span>
            </div>
            <div>
              <h3 class="text-base font-medium text-ink">{{ exp.role }}</h3>
              <p class="text-sm text-accent mb-1">{{ exp.company }}</p>
              <p class="text-sm text-soft">{{ exp.description }}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  </main>
</template>
