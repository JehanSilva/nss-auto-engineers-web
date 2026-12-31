import { MetadataRoute } from 'next'
import { fetchSpareParts, partSlug, partsInCategory } from '@/services/spareParts'
import { services } from '@/data/services'
import { allCatalogCategories } from '@/data/partCatalogCategories'
import { districts } from '@/data/carrier'

const BASE_URL = 'https://www.nssauto.lk'

// Rebuild the sitemap hourly so new parts get listed
export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const parts = await fetchSpareParts()

  return [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${BASE_URL}/spare-parts`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/services`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/vehicle-carrier`,
      changeFrequency: 'monthly',
      priority: 0.95,
    },
    ...districts.map((d) => ({
      url: `${BASE_URL}/vehicle-carrier/${d.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    })),
    ...services.map((service) => ({
      url: `${BASE_URL}/services/${service.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    ...allCatalogCategories
      .filter((category) => partsInCategory(parts, category).length > 0)
      .map((category) => ({
        url: `${BASE_URL}/spare-parts?category=${category.slug}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.8,
      })),
    ...parts.map((part) => ({
      url: `${BASE_URL}/spare-parts/${partSlug(part)}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    })),
    {
      url: `${BASE_URL}/privacy-policy`,
      changeFrequency: 'yearly',
      priority: 0.2,
    },
    {
      url: `${BASE_URL}/terms-of-service`,
      changeFrequency: 'yearly',
      priority: 0.2,
    },
  ]
}
