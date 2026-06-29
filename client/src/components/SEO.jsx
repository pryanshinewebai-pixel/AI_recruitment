import React from 'react';

/**
 * SEO component to manage page metadata and structured data in React 19.
 * React 19 natively supports rendering <title>, <meta>, and <link> tags
 * inside components and automatically hoists them to the document <head>.
 */
export default function SEO({
  title = "HireVision | AI Recruitment Platform",
  description = "Manage job applications, screen resumes, and move candidates through interviews with HireVision, the premier AI-powered recruitment and hiring board platform.",
  keywords = "AI recruitment, resume screening, job application tracking, live hiring board, interview preparation, automated shortlisting",
  url,
  image = "/logo.png",
  type = "website",
  schema,
  noIndex = false
}) {
  const fullTitle = title.includes("HireVision") ? title : `${title} | HireVision`;
  const canonicalUrl = url || (typeof window !== 'undefined' ? window.location.origin + window.location.pathname : '');

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {keywords && <meta name="keywords" content={keywords} />}

      {/* Robots indexing behavior */}
      {noIndex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <meta name="robots" content="index, follow" />
      )}

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}
      {image && <meta property="og:image" content={image} />}

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      {image && <meta name="twitter:image" content={image} />}

      {/* Canonical Link */}
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}

      {/* Structured Data (JSON-LD) */}
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      )}
    </>
  );
}
