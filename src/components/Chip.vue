<script setup lang="ts">
defineProps<{ label: string; color?: 'default' | 'rose' | 'teal' | 'indigo' | 'cyan' }>()
const colorMap = {
  default: 'bg-elevated text-soft',
  rose: 'bg-rose-500/10 text-rose-400',
  teal: 'bg-teal-500/10 text-teal-400',
  indigo: 'bg-indigo-500/10 text-indigo-400',
  cyan: 'bg-cyan-500/10 text-cyan-400',
}
</script>

<template>
  <span class="inline-flex items-center px-3 py-0.5 text-xs font-medium rounded-full" :class="colorMap[color ?? 'default']">
    {{ label }}
  </span>
</template>
