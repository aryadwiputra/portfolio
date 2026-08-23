<script setup lang="ts">
import ArticleDetailView from '@/views/ArticleDetailView.vue'
import { ARTICLES } from '@/data/portfolio'

const route = useRoute()
const article = ARTICLES.find(item => item.slug === route.params.slug)

useSeoMeta({
  title: article ? `${article.title} | Arya Dwi Putra` : 'Artikel Tidak Ditemukan | Arya Dwi Putra',
  description: article?.excerpt ?? 'Artikel tentang Laravel dan web development dari Arya Dwi Putra.',
})
useHead({ link: [{ rel: 'canonical', href: `https://aryadwip.com/artikel/${route.params.slug}` }] })
</script>
<template><ArticleDetailView /></template>
