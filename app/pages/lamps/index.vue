<script setup lang="ts">
const route = useRoute()
const { t } = useLocale()
const { data: types } = await useLampTypes()

const page = computed(() => Number(route.query.page) || 1)
useSeoMeta({
  title: () => (page.value > 1 ? `${t('lamps.seoTitle')} — ${t('common.pageN', { n: page.value })}` : t('lamps.seoTitle')),
  description: () => t('lamps.seoDescription'),
  ogTitle: () => t('lamps.ogTitle'),
  robots: () => (Object.keys(route.query).some(k => k !== 'page') ? 'noindex, follow' : 'index, follow'),
})
useCanonical(() => (page.value > 1 ? `/lamps?page=${page.value}` : '/lamps'))
</script>

<template>
  <div class="container-page py-8 sm:py-10">
    <UiBreadcrumbs :items="[{ label: t('nav.home'), to: '/' }, { label: t('nav.lamps') }]" />
    <h1 class="mt-3 text-3xl font-bold sm:text-4xl">{{ t('nav.lamps') }}</h1>
    <p class="mt-1 text-muted">{{ t('lamps.intro') }}</p>
    <div class="mt-6">
      <LampTypeTabs :types="types?.data ?? []" />
    </div>
    <div class="mt-8">
      <ShopView :locked-category="LAMP_CATEGORY" />
    </div>
  </div>
</template>
