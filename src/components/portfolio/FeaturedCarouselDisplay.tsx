'use client'

import { FeaturedCarouselSection } from '@/lib/content-schema'
import { carouselHref } from '@/lib/carousel-href'
import { FeaturedCarousel } from './FeaturedCarousel'

interface Props {
  section: FeaturedCarouselSection
  portfolioSlug: string
}

export function FeaturedCarouselDisplay({ section, portfolioSlug }: Props) {
  const projects = section.items.filter(item => item.imageUrl || item.title?.trim()).map(item => ({
    id: item.id,
    href: carouselHref(item.link, item.category, portfolioSlug),
    title: item.title,
    venue: null,
    year: null,
    featuredImageUrl: item.imageUrl || null,
    featuredImageAlt: item.title,
    featuredImageWidth: item.width,
    featuredImageHeight: item.height,
  }))

  if (projects.length === 0) {
    return null
  }

  return (
    <FeaturedCarousel
      projects={projects}
      heading={section.heading}
      autoRotate={section.autoRotate}
      autoRotateInterval={section.autoRotateInterval}
    />
  )
}
