import { Helmet } from 'react-helmet-async';

// SEO Configuration
const SEO_CONFIG = {
  defaultTitle: 'Elecxo - Premium Electronics Store',
  titleTemplate: '%s | Elecxo',
  defaultDescription: 'Discover the latest electronics, gadgets, and tech accessories at Elecxo. Shop premium products with fast delivery and excellent customer service.',
  siteUrl: 'https://elecxo.com',
  defaultImage: '/images/og-default.jpg',
  twitterHandle: '@elecxo',
  organization: {
    name: 'Elecxo',
    url: 'https://elecxo.com',
    logo: 'https://elecxo.com/images/logo.png'
  }
};

// Generate structured data for different page types
export const generateStructuredData = (type, data) => {
  const baseStructure = {
    '@context': 'https://schema.org',
    '@type': type
  };

  switch (type) {
    case 'Product':
      return {
        ...baseStructure,
        name: data.name,
        description: data.description,
        image: data.images || [],
        brand: {
          '@type': 'Brand',
          name: data.brand
        },
        offers: {
          '@type': 'Offer',
          price: data.price,
          priceCurrency: 'USD',
          availability: data.inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
          seller: {
            '@type': 'Organization',
            name: SEO_CONFIG.organization.name
          }
        },
        aggregateRating: data.rating ? {
          '@type': 'AggregateRating',
          ratingValue: data.rating,
          reviewCount: data.reviewCount
        } : undefined,
        review: data.reviews ? data.reviews.map(review => ({
          '@type': 'Review',
          author: {
            '@type': 'Person',
            name: review.author
          },
          datePublished: review.date,
          reviewBody: review.content,
          reviewRating: {
            '@type': 'Rating',
            ratingValue: review.rating
          }
        })) : undefined
      };

    case 'Organization':
      return {
        ...baseStructure,
        name: SEO_CONFIG.organization.name,
        url: SEO_CONFIG.organization.url,
        logo: SEO_CONFIG.organization.logo,
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: data.phone,
          contactType: 'Customer Service'
        },
        sameAs: data.socialLinks || []
      };

    case 'BreadcrumbList':
      return {
        ...baseStructure,
        itemListElement: data.breadcrumbs.map((item, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: item.name,
          item: `${SEO_CONFIG.siteUrl}${item.url}`
        }))
      };

    case 'WebSite':
      return {
        ...baseStructure,
        name: SEO_CONFIG.organization.name,
        url: SEO_CONFIG.siteUrl,
        potentialAction: {
          '@type': 'SearchAction',
          target: `${SEO_CONFIG.siteUrl}/search?q={search_term_string}`,
          'query-input': 'required name=search_term_string'
        }
      };

    case 'ItemList':
      return {
        ...baseStructure,
        numberOfItems: data.items.length,
        itemListElement: data.items.map((item, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'Product',
            name: item.name,
            url: `${SEO_CONFIG.siteUrl}/product/${item.id}`,
            image: item.image
          }
        }))
      };

    default:
      return baseStructure;
  }
};

// SEO Hook for pages
export const useSEO = (seoData = {}) => {
  const {
    title,
    description,
    image,
    url,
    type = 'website',
    structuredData,
    noIndex = false,
    canonical,
    alternates = []
  } = seoData;

  const fullTitle = title ? 
    (title.includes('Elecxo') ? title : `${title} | Elecxo`) : 
    SEO_CONFIG.defaultTitle;

  const fullDescription = description || SEO_CONFIG.defaultDescription;
  const fullImage = image ? 
    (image.startsWith('http') ? image : `${SEO_CONFIG.siteUrl}${image}`) : 
    `${SEO_CONFIG.siteUrl}${SEO_CONFIG.defaultImage}`;
  const fullUrl = url ? `${SEO_CONFIG.siteUrl}${url}` : SEO_CONFIG.siteUrl;

  return {
    title: fullTitle,
    description: fullDescription,
    image: fullImage,
    url: fullUrl,
    type,
    structuredData,
    noIndex,
    canonical: canonical || fullUrl,
    alternates
  };
};

// SEO Component
export const SEO = ({ seoData = {} }) => {
  const seo = useSEO(seoData);

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      {seo.noIndex && <meta name="robots" content="noindex,nofollow" />}
      
      {/* Canonical URL */}
      <link rel="canonical" href={seo.canonical} />
      
      {/* Alternate URLs */}
      {seo.alternates.map((alternate, index) => (
        <link
          key={index}
          rel="alternate"
          hrefLang={alternate.hrefLang}
          href={alternate.href}
        />
      ))}

      {/* Open Graph */}
      <meta property="og:type" content={seo.type} />
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:image" content={seo.image} />
      <meta property="og:url" content={seo.url} />
      <meta property="og:site_name" content={SEO_CONFIG.organization.name} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content={SEO_CONFIG.twitterHandle} />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
      <meta name="twitter:image" content={seo.image} />

      {/* Structured Data */}
      {seo.structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(seo.structuredData)}
        </script>
      )}
    </Helmet>
  );
};

// Product Page SEO
export const ProductSEO = ({ product }) => {
  const structuredData = generateStructuredData('Product', {
    name: product.name,
    description: product.description,
    images: product.images,
    brand: product.brand,
    price: product.price,
    inStock: product.inStock,
    rating: product.rating,
    reviewCount: product.reviewCount,
    reviews: product.reviews
  });

  const seoData = {
    title: `${product.name} - ${product.brand}`,
    description: `${product.description.substring(0, 150)}...`,
    image: product.images[0],
    url: `/product/${product.id}`,
    type: 'product',
    structuredData
  };

  return <SEO seoData={seoData} />;
};

// Category Page SEO
export const CategorySEO = ({ category, products }) => {
  const structuredData = generateStructuredData('ItemList', {
    items: products.map(product => ({
      id: product.id,
      name: product.name,
      image: product.images[0]
    }))
  });

  const seoData = {
    title: `${category.name} - Electronics & Gadgets`,
    description: `Shop the best ${category.name.toLowerCase()} at Elecxo. Find premium electronics, gadgets, and accessories with fast delivery and great prices.`,
    url: `/category/${category.slug}`,
    structuredData
  };

  return <SEO seoData={seoData} />;
};

// Homepage SEO
export const HomepageSEO = () => {
  const organizationData = generateStructuredData('Organization', {
    socialLinks: [
      'https://facebook.com/elecxo',
      'https://twitter.com/elecxo',
      'https://instagram.com/elecxo'
    ]
  });

  const websiteData = generateStructuredData('WebSite', {});

  const seoData = {
    title: SEO_CONFIG.defaultTitle,
    description: SEO_CONFIG.defaultDescription,
    url: '/',
    structuredData: [organizationData, websiteData]
  };

  return <SEO seoData={seoData} />;
};

// Breadcrumb SEO
export const BreadcrumbSEO = ({ breadcrumbs }) => {
  const structuredData = generateStructuredData('BreadcrumbList', {
    breadcrumbs
  });

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
    </Helmet>
  );
};

// SEO utility functions
export const generateMetaDescription = (content, maxLength = 160) => {
  if (content.length <= maxLength) return content;
  
  // Find the last complete sentence within the limit
  const trimmed = content.substring(0, maxLength);
  const lastSentence = trimmed.lastIndexOf('.');
  
  if (lastSentence > 0 && lastSentence > maxLength - 50) {
    return trimmed.substring(0, lastSentence + 1);
  }
  
  // Fall back to word boundary
  const lastSpace = trimmed.lastIndexOf(' ');
  return trimmed.substring(0, lastSpace) + '...';
};

export const generateSlug = (text) => {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/-+/g, '-') // Replace multiple hyphens with single
    .trim('-'); // Remove leading/trailing hyphens
};

export const generateCanonicalUrl = (path) => {
  return `${SEO_CONFIG.siteUrl}${path}`;
};

// Sitemap generation utility
export const generateSitemap = (pages) => {
  const urls = pages.map(page => ({
    loc: `${SEO_CONFIG.siteUrl}${page.url}`,
    lastmod: page.lastModified || new Date().toISOString(),
    changefreq: page.changeFreq || 'weekly',
    priority: page.priority || 0.5
  }));

  return {
    urlset: {
      '$': {
        xmlns: 'http://www.sitemaps.org/schemas/sitemap/0.9'
      },
      url: urls
    }
  };
};

// Robots.txt generation
export const generateRobotsTxt = (sitemapUrl) => {
  return `User-agent: *
Allow: /

# Sitemaps
Sitemap: ${sitemapUrl}

# Disallow admin pages
Disallow: /admin/
Disallow: /api/

# Disallow search result pages with no content
Disallow: /search?*
Allow: /search

# Crawl-delay for politeness
Crawl-delay: 1`;
};

export default SEO;