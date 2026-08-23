<script setup lang="ts">
import { SITE, FAQS } from '@/data/portfolio'
import Btn from '@/components/Btn.vue'

const howItWorks = [
  {
    step: '01',
    title: 'Ceritakan kebutuhan Anda',
    desc: 'Jelaskan ide, masalah, target user, atau sistem yang ingin dibuat.',
  },
  {
    step: '02',
    title: 'Diskusikan scope dan solusi',
    desc: 'Bahas fitur, teknologi, timeline, dan prioritas pengerjaan.',
  },
  {
    step: '03',
    title: 'Mulai dengan rencana yang jelas',
    desc: 'Anda menerima estimasi dan langkah kerja yang lebih terarah.',
  },
]

const contactDetails = [
  {
    label: 'WhatsApp',
    value: SITE.phoneDisplay,
    href: `https://wa.me/${SITE.wa}`,
    note: 'Untuk diskusi cepat',
  },
  {
    label: 'Email',
    value: SITE.email,
    href: `mailto:${SITE.email}`,
    note: 'Untuk brief proyek',
  },
  {
    label: 'Lokasi',
    value: SITE.location,
    href: null,
    note: null,
  },
  {
    label: 'GitHub',
    value: 'aryadwiputra',
    href: SITE.github,
    note: null,
  },
  {
    label: 'LinkedIn',
    value: 'aryadwiputra',
    href: SITE.linkedin,
    note: null,
  },
]
</script>

<template>
  <main class="pt-24 pb-32">
    <div class="max-w-[72rem] mx-auto px-6">

      <!-- Hero -->
      <div class="max-w-[48rem] mx-auto text-center mb-20">
        <span class="font-mono text-xs text-muted tracking-tighter">GET IN TOUCH</span>
        <h1 class="mt-4 text-4xl md:text-5xl font-semibold text-ink tracking-tight">
          Mari Bangun Sesuatu Bersama
        </h1>
        <p class="mt-5 text-base md:text-[17px] text-soft leading-relaxed">
          Punya ide, kebutuhan sistem, atau masalah teknis? Ceritakan kepada saya, lalu kita diskusikan solusi yang paling sesuai.
        </p>

        <!-- CTA Cards -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10">
          <a
            :href="`https://wa.me/${SITE.wa}`"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Mulai chat dengan Arya melalui WhatsApp"
            class="group flex flex-col items-center text-center gap-3 p-6 rounded-2xl bg-accent hover:bg-accent-soft transition-all duration-200"
          >
            <svg class="w-8 h-8 text-ink" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
            </svg>
            <div>
              <p class="text-sm font-medium text-ink">Mulai Chat WhatsApp</p>
              <p class="text-xs text-ink/60 mt-1">Respons lebih cepat</p>
            </div>
          </a>

          <a
            :href="`mailto:${SITE.email}`"
            aria-label="Kirim email ke Arya"
            class="group flex flex-col items-center text-center gap-3 p-6 rounded-2xl border border-line-medium hover:border-accent hover:bg-surface transition-all duration-200"
          >
            <svg class="w-8 h-8 text-soft group-hover:text-accent transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
            <div>
              <p class="text-sm font-medium text-ink group-hover:text-accent transition-colors">Kirim Email</p>
              <p class="text-xs text-muted mt-1">Untuk brief formal</p>
            </div>
          </a>
        </div>

        <!-- Response status -->
        <div class="flex items-center justify-center gap-2 mt-6">
          <span class="inline-block w-2 h-2 rounded-full bg-green-400"></span>
          <p class="text-sm text-muted">Biasanya membalas dalam 1x24 jam · Tersedia untuk proyek freelance, konsultasi, dan kolaborasi.</p>
        </div>
      </div>

      <!-- How It Works -->
      <div class="mb-20">
        <h2 class="text-2xl font-semibold text-ink tracking-tight mb-8">Cara Memulai</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div v-for="step in howItWorks" :key="step.step" class="p-6 rounded-xl border border-line">
            <span class="font-mono text-xs text-accent tracking-tighter">{{ step.step }}</span>
            <h3 class="mt-3 text-base font-medium text-ink">{{ step.title }}</h3>
            <p class="mt-2 text-sm text-soft leading-relaxed">{{ step.desc }}</p>
          </div>
        </div>
      </div>

      <!-- Contact Details -->
      <div class="mb-20">
        <h2 class="text-2xl font-semibold text-ink tracking-tight mb-8">Hubungi Saya</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <template v-for="item in contactDetails" :key="item.label">
            <a
              v-if="item.href"
              :href="item.href"
              :target="item.href.startsWith('http') ? '_blank' : undefined"
              :rel="item.href.startsWith('http') ? 'noopener noreferrer' : undefined"
              :aria-label="`${item.label}: ${item.value}`"
              class="group flex flex-col gap-1 p-4 rounded-xl border border-line hover:border-accent hover:bg-surface transition-all duration-200"
            >
              <span class="text-xs font-mono text-muted tracking-tighter uppercase">{{ item.label }}</span>
              <span class="text-base text-ink group-hover:text-accent transition-colors">{{ item.value }}</span>
              <span v-if="item.note" class="text-xs text-muted">{{ item.note }}</span>
            </a>
            <div
              v-else
              class="flex flex-col gap-1 p-4 rounded-xl border border-line"
            >
              <span class="text-xs font-mono text-muted tracking-tighter uppercase">{{ item.label }}</span>
              <span class="text-base text-ink">{{ item.value }}</span>
              <span v-if="item.note" class="text-xs text-muted">{{ item.note }}</span>
            </div>
          </template>
        </div>
      </div>

      <!-- FAQ -->
      <div class="max-w-[48rem]">
        <h2 class="text-2xl font-semibold text-ink tracking-tight mb-8">Pertanyaan Umum</h2>
        <div class="space-y-1">
          <details v-for="faq in FAQS" :key="faq.q" class="group faq-item border-b border-line">
            <summary class="flex items-center justify-between gap-4 py-4 cursor-pointer list-none text-base font-medium text-ink hover:text-accent transition-colors select-none">
              {{ faq.q }}
              <svg class="faq-chevron w-4 h-4 shrink-0 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
              </svg>
            </summary>
            <p class="pb-4 text-sm text-soft leading-relaxed">{{ faq.a }}</p>
          </details>
        </div>
      </div>

      <!-- Marikoding -->
      <div class="mt-20 p-6 rounded-2xl border border-line">
        <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p class="text-xs font-mono text-muted tracking-tighter uppercase mb-1">Produk Saya</p>
            <p class="text-base font-medium text-ink">Marikoding</p>
            <p class="text-sm text-soft mt-1">{{ SITE.product.tagline }}</p>
          </div>
          <a
            :href="SITE.product.url"
            target="_blank"
            rel="noopener noreferrer"
            class="shrink-0 inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-line-medium text-ink hover:border-accent hover:text-accent transition-all duration-200"
          >
            Lihat Marikoding
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
            </svg>
          </a>
        </div>
      </div>

    </div>
  </main>
</template>
