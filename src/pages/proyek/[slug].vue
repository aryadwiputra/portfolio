<script setup lang="ts">
import ProjectDetailView from '@/views/ProjectDetailView.vue'
import { PROJECTS } from '@/data/portfolio'

const route = useRoute()
const project = PROJECTS.find(item => item.slug === route.params.slug)

useSeoMeta({
  title: project ? `${project.title} | Proyek Arya Dwi Putra` : 'Proyek Tidak Ditemukan | Arya Dwi Putra',
  description: project?.summary ?? 'Detail proyek Arya Dwi Putra.',
})
useHead({ link: [{ rel: 'canonical', href: `https://aryadwip.com/proyek/${route.params.slug}` }] })
</script>
<template><ProjectDetailView /></template>
