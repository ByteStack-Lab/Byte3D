import type { Category, LampType, PublicSettings } from '~/types/api'

/** Shared, cached store data (header, footer, product pages). Same key → one request per page load. */
export function useCategories() {
  return useApi<{ data: Category[] }>('/categories', { key: 'categories', cache: true })
}

/** The lamp types for the Lamps menu and pages (empty list = no Lamps menu). */
export function useLampTypes() {
  return useApi<{ data: LampType[] }>('/lamp-types', { key: 'lamp-types', cache: true })
}

/** Every lamp lives in this category (made by the API), so the shop view can lock to it. */
export const LAMP_CATEGORY = 'lamps'

export function useSettings() {
  return useApi<{ data: PublicSettings }>('/settings/public', { key: 'settings', cache: true })
}

/** Returns a function that makes absolute URLs. Call it in setup; the returned function is safe in lazy getters. */
export function useAbsoluteUrl() {
  const siteUrl = useRuntimeConfig().public.siteUrl
  return (path: string) => (/^https?:\/\//.test(path) ? path : `${siteUrl}${path}`)
}

/** Canonical link for the current page (or a given path). */
export function useCanonical(path?: MaybeRefOrGetter<string | undefined>) {
  const route = useRoute()
  const abs = useAbsoluteUrl()
  useHead({
    link: [{ rel: 'canonical', href: () => abs(toValue(path) ?? route.path) }],
  })
}
