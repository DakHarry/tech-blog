import { Helmet } from 'react-helmet-async'
import { siteConfig } from '@/lib/site-config'

interface MetaTagsProps {
  title?: string
  description?: string
  ogImage?: string
  ogType?: 'website' | 'article'
  canonicalPath?: string
  publishedDate?: string
  author?: string
  jsonLd?: object
}

export default function MetaTags({
  title,
  description = siteConfig.description,
  ogImage = '/og-default.png',
  ogType = 'website',
  canonicalPath,
  publishedDate,
  author,
  jsonLd,
}: MetaTagsProps) {
  const pageTitle = title
    ? `${title} · ${siteConfig.blogName}`
    : siteConfig.title
  const canonical = canonicalPath
    ? `${siteConfig.url}${canonicalPath}`
    : siteConfig.url
  const ogImageUrl = ogImage.startsWith('http')
    ? ogImage
    : `${siteConfig.url}${ogImage}`

  return (
    <Helmet>
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />

      {/* Open Graph */}
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImageUrl} />
      <meta property="og:url" content={canonical} />
      <meta property="og:type" content={ogType} />
      <meta property="og:site_name" content={siteConfig.blogName} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImageUrl} />

      {/* Article meta */}
      {publishedDate && (
        <meta property="article:published_time" content={publishedDate} />
      )}
      {author && <meta name="author" content={author} />}

      {/* JSON-LD */}
      {jsonLd && (
        <script type="application/ld+json">
          {JSON.stringify(jsonLd)}
        </script>
      )}
    </Helmet>
  )
}
