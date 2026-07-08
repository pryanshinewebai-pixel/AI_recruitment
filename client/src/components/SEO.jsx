import React from 'react';

const SITE_NAME = 'HireVision';
const SITE_URL = 'https://priyanshimodi.site';
const DEFAULT_OG_IMAGE = `${SITE_URL}/logo.png`;

/**
 * SEO component to manage page metadata and structured data in React 19.
 * React 19 natively supports rendering <title>, <meta>, and <link> tags
 * inside components and automatically hoists them to the document <head>.
 */
export default function SEO({
  title = `${SITE_NAME} | AI Recruitment Platform`,
  description = `Manage job applications, screen resumes, and move candidates through interviews with ${SITE_NAME}, the premier AI-powered recruitment and hiring board platform.`,
  keywords = 'AI recruitment, resume screening, job application tracking, live hiring board, interview preparation, automated shortlisting',
  url,
  image = DEFAULT_OG_IMAGE,
  type = 'website',
  schema,
  noIndex = false
}) {
  const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
  const canonicalUrl = url
    ? `${SITE_URL}${url.startsWith('/') ? url : `/${url}`}`
    : (typeof window !== 'undefined' ? window.location.origin + window.location.pathname : SITE_URL);

  const ogImage = image.startsWith('http') ? image : `${SITE_URL}${image}`;

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}
      <meta name="author" content={SITE_NAME} />

      {/* Robots indexing behavior */}
      {noIndex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <meta name="robots" content="index, follow" />
      )}

      {/* Canonical Link */}
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}

      {/* Open Graph */}
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={fullTitle} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@priyanshimodi" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* Structured Data (JSON-LD) */}
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      )}
    </>
  );
}
