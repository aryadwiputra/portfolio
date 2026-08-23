<script setup lang="ts">
defineProps<{
  variant?: 'primary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  href?: string
}>()
</script>

<template>
  <component
    :is="href ? 'a' : 'button'"
    :href="href"
    :target="href?.startsWith('http') ? '_blank' : undefined"
    :rel="href?.startsWith('http') ? 'noopener noreferrer' : undefined"
    class="inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 cursor-pointer"
    :class="[
      size === 'sm' ? 'px-4 py-2 text-sm rounded-md' : size === 'lg' ? 'px-8 py-4 text-lg rounded-xl' : 'px-6 py-3 text-base rounded-lg',
      variant === 'outline' ? 'border border-line-medium text-ink hover:border-accent hover:text-accent' :
      variant === 'ghost' ? 'text-soft hover:text-ink' :
      'bg-accent text-ink hover:bg-accent-soft'
    ]"
  >
    <slot />
  </component>
</template>
