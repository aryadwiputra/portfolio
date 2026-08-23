<script setup lang="ts">
import { PROJECTS } from '@/data/portfolio'
import ProjectCard from '@/components/ProjectCard.vue'
import SectionHead from '@/components/SectionHead.vue'
</script>

<template>
  <main class="pt-24 pb-32">
    <div class="max-w-[72rem] mx-auto px-6">
      <SectionHead
        num="02"
        title="Proyek"
        :sub="`${PROJECTS.length} proyek: case study challenge, solusi, fitur, dan hasil.`"
      />

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
        <ProjectCard v-for="project in PROJECTS" :key="project.slug" :project="project" />
      </div>
    </div>
  </main>
</template>
