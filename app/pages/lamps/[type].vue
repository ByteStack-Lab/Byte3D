<script setup lang="ts">
import type { LampType } from '~/types/api'

const route = useRoute()
const { t } = useLocale()
const slug = computed(() => String(route.params.type))
const abs = useAbsoluteUrl()

const { data: types } = await useLampTypes()
const { data } = await useApi<{ data: LampType }>(() => `/lamp-types/${slug.value}`, { key: `lamp-type-${slug.value}` })
if (!data.value) {
  throw createError({ statusCode: 404, statusMessage: 'Lamp type not found', fatal: true })
}
const type = computed(() => data.value!.data)

const page = computed(() => Number(route.query.page) || 1)
useSeoMeta({
  title: () => `${type.value.name}${page.value > 1 ? ` — ${t('common.pageN', { n: page.value })}` : ''}`,
  description: () => type.value.description,
  ogTitle: () => `${type.value.name} | Byte3D`,
  ogDescription: () => type.value.description,
  ogImage: () => abs(type.value.image.url),
  robots: () => (Object.keys(route.query).some(k => k !== 'page') ? 'noindex, follow' : 'index, follow'),
})
useCanonical(() => `/lamps/${slug.value}${page.value > 1 ? `?page=${page.value}` : ''}`)
</script>

<template>
  <div v-if="data">
    <section class="relative isolate overflow-hidden border-b border-border">
      <NuxtImg
        :src="type.image.url"
        alt=""
        :width="type.image.width"
        :height="type.image.height"
        fetchpriority="high"
        class="absolute inset-0 -z-10 size-full object-cover opacity-40"
      />
      <div class="absolute inset-0 -z-10 bg-gradient-to-r from-bg via-bg/85 to-bg/30" />
      <div class="container-page py-10 sm:py-16">
        <UiBreadcrumbs :items="[{ label: t('nav.home'), to: '/' }, { label: t('nav.lamps'), to: '/lamps' }, { label: type.name }]" />
        <h1 class="mt-4 text-3xl font-bold sm:text-5xl">{{ type.name }}</h1>
        <p class="mt-3 max-w-2xl text-base text-muted sm:text-lg">{{ type.description }}</p>
        <p class="mt-4 text-sm text-muted">{{ t('home.productCount', { n: type.product_count }) }}</p>
      </div>
    </section>

    <div class="container-page py-8 sm:py-10">
      <LampTypeTabs :types="types?.data ?? []" :current="slug" />
      <div class="mt-8">
        <ShopView :key="slug" :locked-category="LAMP_CATEGORY" :locked-lamp-type="slug" />
      </div>
    </div>
  </div>
</template>
