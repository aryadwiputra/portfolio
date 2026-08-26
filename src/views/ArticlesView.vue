<script setup lang="ts">
import { ARTICLES } from '@/data/portfolio'
import ArticleCard from '@/components/ArticleCard.vue'
import SectionHead from '@/components/SectionHead.vue'
</script>

<template>
  <main class="pt-24 pb-32">
    <div class="max-w-[72rem] mx-auto px-6">
      <SectionHead
        num="04"
        title="Artikel"
        :sub="`${ARTICLES.length} tulisan praktis: Laravel, digitalisasi sekolah & organisasi, dan development.`"
      />

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
        <ArticleCard v-for="article in ARTICLES" :key="article.slug" :article="article" />
      </div>
    </div>
  </main>
</template>
