<script setup lang="ts">
import type { LampType } from '~/types/api'

/** Switch between "All lamps" and one lamp type. Scrolls sideways on a narrow phone. */
defineProps<{ types: LampType[], current?: string }>()
const { t } = useLocale()

const chip = 'inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-medium transition'
const on = 'border-accent bg-accent text-on-accent'
const off = 'border-border bg-surface-2 text-text hover:border-accent'
</script>

<template>
  <nav :aria-label="t('lamps.types')">
    <ul class="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
      <li>
        <NuxtLink to="/lamps" :class="[chip, current ? off : on]" :aria-current="current ? undefined : 'page'">{{ t('lamps.all') }}</NuxtLink>
      </li>
      <li v-for="type in types" :key="type.slug">
        <NuxtLink
          :to="`/lamps/${type.slug}`"
          :class="[chip, current === type.slug ? on : off]"
          :aria-current="current === type.slug ? 'page' : undefined"
        >
          {{ type.name }}
          <span class="text-xs opacity-70">{{ type.product_count }}</span>
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>
