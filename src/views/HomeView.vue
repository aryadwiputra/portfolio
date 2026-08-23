<script setup lang="ts">
import { SITE, STATS, CLIENTS, SERVICES, PROJECTS, EXPERIENCE, ARTICLES } from '@/data/portfolio'
import SectionHead from '@/components/SectionHead.vue'
import ProjectCard from '@/components/ProjectCard.vue'
import ArticleCard from '@/components/ArticleCard.vue'
import Btn from '@/components/Btn.vue'

const featuredProjects = PROJECTS.slice(0, 3)
const latestArticles = ARTICLES.slice(0, 3)
</script>

<template>
  <main class="relative">
    <!-- Hero -->
    <section class="relative pt-24 pb-20 md:pt-32 md:pb-24 overflow-hidden">
      <div class="absolute inset-0 overflow-hidden pointer-events-none">
        <div class="haze haze-1"></div>
        <div class="haze haze-2"></div>
        <div class="haze haze-3"></div>
      </div>

      <div class="relative max-w-[48rem] mx-auto px-6 w-full text-center">
        <div class="rise">
          <span class="font-mono text-xs text-muted tracking-tighter">// SOFTWARE DEVELOPER</span>
        </div>

        <h1 class="mt-4 text-5xl md:text-6xl lg:text-7xl font-semibold text-ink tracking-tight leading-[1.1] rise rise-1">
          {{ SITE.name }}
        </h1>

        <p class="mt-4 text-lg md:text-xl text-accent font-medium tracking-tight rise rise-2">
          {{ SITE.title }}
        </p>

        <p class="mt-5 text-base md:text-[17px] text-soft leading-relaxed rise rise-2">
          Saya membantu bisnis dan organisasi membangun aplikasi web, sistem informasi, dan API yang rapi, scalable, dan siap digunakan.
        </p>

        <!-- CTAs -->
        <div class="flex flex-wrap justify-center gap-3 mt-8 rise rise-3">
          <Btn href="mailto:aryaadwptr@gmail.com" size="lg">
            Diskusikan Proyek
          </Btn>
          <Btn href="#proyek" variant="outline" size="lg">
            Lihat Proyek
          </Btn>
        </div>

        <!-- Stats horizontal -->
        <div class="flex flex-wrap justify-center gap-8 mt-10 rise rise-3">
          <div v-for="stat in STATS" :key="stat.short" class="flex flex-col items-center">
            <span class="text-2xl font-semibold text-ink">{{ stat.value }}</span>
            <span class="text-xs text-muted mt-1">{{ stat.short }}</span>
          </div>
        </div>

        <!-- Tech stack -->
        <div class="mt-6 flex flex-wrap justify-center gap-2 text-xs text-muted font-mono tracking-tight rise rise-4">
          <span>Laravel</span><span class="text-line-medium">·</span>
          <span>PHP</span><span class="text-line-medium">·</span>
          <span>React</span><span class="text-line-medium">·</span>
          <span>MySQL</span><span class="text-line-medium">·</span>
          <span>Redis</span><span class="text-line-medium">·</span>
          <span>Bun</span>
        </div>

        <!-- Social links -->
        <div class="mt-6 flex items-center justify-center gap-5 text-sm text-muted rise rise-4">
          <a :href="SITE.github" target="_blank" rel="noopener" class="hover:text-ink transition-colors flex items-center gap-2">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
            GitHub
          </a>
          <a :href="SITE.linkedin" target="_blank" rel="noopener" class="hover:text-ink transition-colors flex items-center gap-2">
            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            LinkedIn
          </a>
        </div>
      </div>
    </section>

    <!-- Clients -->
    <section class="relative py-16 border-y border-line">
      <div class="max-w-[72rem] mx-auto px-6">
        <p class="text-xs font-mono text-muted tracking-tighter text-center mb-8">Klien yang pernah dilayani</p>
        <div class="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          <span v-for="client in CLIENTS" :key="client" class="text-sm text-muted">{{ client }}</span>
        </div>
      </div>
    </section>

    <!-- Services -->
    <section class="relative py-24">
      <div class="max-w-[72rem] mx-auto px-6">
        <SectionHead title="Layanan & Harga" sub="Paket pengembangan web — estimasi awal, final disepakati setelah discovery call." />

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div
            v-for="service in SERVICES"
            :key="service.id"
            class="flex flex-col rounded-xl border border-line p-6 transition-all duration-200 hover:border-line-medium hover:bg-surface"
          >
            <h3 class="text-base font-medium text-ink mb-1">{{ service.title }}</h3>
            <p class="text-xs text-muted mb-3">{{ service.tagline }}</p>
            <p class="text-sm text-soft mb-4 flex-1">{{ service.desc }}</p>
            <ul class="space-y-1 mb-4">
              <li v-for="item in service.includes" :key="item" class="text-xs text-muted flex items-start gap-2">
                <span class="text-accent mt-0.5">•</span>
                {{ item }}
              </li>
            </ul>
            <span class="text-sm font-medium text-accent mt-auto">{{ service.price }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Projects -->
    <section id="proyek" class="relative py-24 border-t border-line">
      <div class="max-w-[72rem] mx-auto px-6">
        <SectionHead title="Proyek Pilihan" sub="Seleksi proyek yang menunjukkan kemampuan end-to-end dan arsitektur." />

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <ProjectCard v-for="project in featuredProjects" :key="project.slug" :project="project" />
        </div>

        <div class="mt-8 text-center">
          <NuxtLink to="/proyek" class="text-sm text-muted hover:text-ink transition-colors">
            Lihat semua proyek ({{ PROJECTS.length }}) →
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Experience -->
    <section class="relative py-24 border-t border-line">
      <div class="max-w-[72rem] mx-auto px-6">
        <SectionHead title="Pengalaman Kerja" />

        <div class="space-y-0">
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
      </div>
    </section>

    <!-- Articles -->
    <section class="relative py-24 border-t border-line">
      <div class="max-w-[72rem] mx-auto px-6">
        <SectionHead title="Artikel" sub="Tulisan praktis tentang Laravel, arsitektur, dan development." />

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <ArticleCard v-for="article in latestArticles" :key="article.slug" :article="article" />
        </div>

        <div class="mt-8 text-center">
          <NuxtLink to="/artikel" class="text-sm text-muted hover:text-ink transition-colors">
            Lihat semua artikel ({{ ARTICLES.length }}) →
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="relative py-24 border-t border-line">
      <div class="max-w-[72rem] mx-auto px-6 text-center">
        <SectionHead title="Siap Bekerja Sama?" />
        <p class="text-soft text-lg max-w-xl mx-auto mb-8">
          Punya proyek di kepala? Mari diskusi — gratis dan tanpa komitmen. Saya biasanya merespons dalam 1x24 jam.
        </p>
        <div class="flex flex-wrap gap-4 justify-center">
          <Btn href="mailto:aryaadwptr@gmail.com" size="lg">Kirim Email</Btn>
          <Btn href="https://wa.me/6285173202701" variant="outline" size="lg" target="_blank">WhatsApp</Btn>
        </div>
      </div>
    </section>
  </main>
</template>
