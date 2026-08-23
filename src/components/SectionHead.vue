<script setup lang="ts">
defineProps<{
  title: string
  sub?: string
}>()
</script>

<template>
  <div class="mb-12">
    <h2 class="text-3xl md:text-4xl font-semibold text-ink tracking-tight">{{ title }}</h2>
    <p v-if="sub" class="mt-3 text-muted text-lg">{{ sub }}</p>
  </div>
</template>
