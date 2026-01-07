// SEO Configuration and Structured Data Generators

export const SITE_CONFIG = {
  name: 'Meta Minds',
  url: 'https://metaminds.online',
  description: 'Meta Minds builds ultra-modern websites, advanced SEO, and ROI-driven digital marketing for growing brands. React, WordPress, Shopify experts.',
  logo: 'https://metaminds.online/logo.png',
  ogImage: 'https://metaminds.online/og-image.png',
  founder: 'Mian Mujahid',
  email: 'hello@metaminds.online',
  social: {
    linkedin: 'https://linkedin.com/company/metaminds',
    instagram: 'https://instagram.com/metaminds',
  },
};

// Organization Schema (site-wide)
export const getOrganizationSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_CONFIG.url}/#organization`,
  name: SITE_CONFIG.name,
  url: SITE_CONFIG.url,
  logo: {
    '@type': 'ImageObject',
    url: SITE_CONFIG.logo,
    width: 512,
    height: 512,
  },
  description: SITE_CONFIG.description,
  founder: {
    '@type': 'Person',
    name: SITE_CONFIG.founder,
  },
  sameAs: Object.values(SITE_CONFIG.social),
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    email: SITE_CONFIG.email,
    availableLanguage: ['English'],
  },
});

// Website Schema
export const getWebsiteSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_CONFIG.url}/#website`,
  url: SITE_CONFIG.url,
  name: SITE_CONFIG.name,
  description: SITE_CONFIG.description,
  publisher: {
    '@id': `${SITE_CONFIG.url}/#organization`,
  },
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${SITE_CONFIG.url}/search?q={search_term_string}`,
    },
    'query-input': 'required name=search_term_string',
  },
});

// Breadcrumb Schema
export interface BreadcrumbItem {
  name: string;
  url: string;
}

export const getBreadcrumbSchema = (items: BreadcrumbItem[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.url,
  })),
});

// Article Schema (for blog posts)
export interface ArticleSchemaProps {
  title: string;
  description: string;
  url: string;
  image: string;
  datePublished: string;
  dateModified?: string;
  author: string;
  authorImage?: string;
}

export const getArticleSchema = ({
  title,
  description,
  url,
  image,
  datePublished,
  dateModified,
  author,
  authorImage,
}: ArticleSchemaProps) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${url}/#article`,
  headline: title,
  description,
  image: {
    '@type': 'ImageObject',
    url: image,
    width: 1200,
    height: 630,
  },
  url,
  datePublished,
  dateModified: dateModified || datePublished,
  author: {
    '@type': 'Person',
    name: author,
    image: authorImage,
  },
  publisher: {
    '@id': `${SITE_CONFIG.url}/#organization`,
  },
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': url,
  },
});

// Service Schema
export interface ServiceSchemaProps {
  name: string;
  description: string;
  url: string;
  image?: string;
}

export const getServiceSchema = ({ name, description, url, image }: ServiceSchemaProps) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  description,
  url,
  image,
  provider: {
    '@id': `${SITE_CONFIG.url}/#organization`,
  },
  areaServed: {
    '@type': 'Place',
    name: 'Worldwide',
  },
});

// FAQ Schema
export interface FAQItem {
  question: string;
  answer: string;
}

export const getFAQSchema = (faqs: FAQItem[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
});

// Local Business Schema (optional, for local SEO)
export const getLocalBusinessSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${SITE_CONFIG.url}/#localbusiness`,
  name: SITE_CONFIG.name,
  url: SITE_CONFIG.url,
  logo: SITE_CONFIG.logo,
  description: SITE_CONFIG.description,
  email: SITE_CONFIG.email,
  priceRange: '$$',
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '18:00',
  },
});

// WebPage Schema
export interface WebPageSchemaProps {
  title: string;
  description: string;
  url: string;
  breadcrumbs?: BreadcrumbItem[];
}

export const getWebPageSchema = ({ title, description, url, breadcrumbs }: WebPageSchemaProps) => {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}/#webpage`,
    name: title,
    description,
    url,
    isPartOf: {
      '@id': `${SITE_CONFIG.url}/#website`,
    },
    about: {
      '@id': `${SITE_CONFIG.url}/#organization`,
    },
  };

  if (breadcrumbs && breadcrumbs.length > 0) {
    schema.breadcrumb = getBreadcrumbSchema(breadcrumbs);
  }

  return schema;
};

// Combine multiple schemas
export const combineSchemas = (...schemas: object[]) => schemas;

// Generate JSON-LD script content
export const generateJsonLd = (schema: object | object[]) => 
  JSON.stringify(Array.isArray(schema) ? schema : [schema]);
