import type { Metadata } from 'next';
import { imageSrc, type SanityImageValue } from '@/sanity/image';

type Seo = {
  title?: string | null;
  description?: string | null;
  noIndex?: boolean | null;
  ogImage?: SanityImageValue;
} | null | undefined;

/**
 * A page's metadata from its `seo` fields, falling back to the page title.
 * `path` is the page's own URL path with trailing slash (the site uses
 * `trailingSlash: true`); it becomes the canonical link and `og:url`.
 */
export function pageMetadata(
  seo: Seo,
  fallbackTitle: string | null | undefined,
  options: { path: string; absolute?: boolean },
): Metadata {
  const title = seo?.title || fallbackTitle || undefined;
  const ogImage = imageSrc(seo?.ogImage, 1200, 630);

  // Next merges metadata per key and an explicit `undefined` still overwrites
  // the layout's value, so only set keys that have one. `openGraph` replaces
  // the layout's object wholesale, hence `type` is repeated here.
  return {
    title: title && options.absolute ? { absolute: title } : title,
    ...(seo?.description && { description: seo.description }),
    ...(seo?.noIndex && { robots: { index: false, follow: true } }),
    alternates: { canonical: options.path },
    openGraph: {
      type: 'website',
      url: options.path,
      ...(ogImage && { images: [{ url: ogImage, width: 1200, height: 630 }] }),
    },
  };
}
