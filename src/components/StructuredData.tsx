import { Helmet } from 'react-helmet-async';
import {
  getOrganizationSchema,
  getWebsiteSchema,
  getBreadcrumbSchema,
  getWebPageSchema,
  getFAQSchema,
  getArticleSchema,
  combineSchemas,
  type BreadcrumbItem,
  type FAQItem,
  type ArticleSchemaProps,
  SITE_CONFIG,
} from '@/lib/seo';

// Global structured data (Organization + Website) - use on Layout
export const GlobalStructuredData = () => {
  const schemas = combineSchemas(
    getOrganizationSchema(),
    getWebsiteSchema()
  );

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schemas)}
      </script>
    </Helmet>
  );
};

// Breadcrumb structured data
interface BreadcrumbStructuredDataProps {
  items: BreadcrumbItem[];
}

export const BreadcrumbStructuredData = ({ items }: BreadcrumbStructuredDataProps) => {
  const schema = getBreadcrumbSchema(items);

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
};

// Page structured data
interface PageStructuredDataProps {
  title: string;
  description: string;
  path: string;
  breadcrumbs?: BreadcrumbItem[];
}

export const PageStructuredData = ({ 
  title, 
  description, 
  path,
  breadcrumbs 
}: PageStructuredDataProps) => {
  const schema = getWebPageSchema({
    title,
    description,
    url: `${SITE_CONFIG.url}${path}`,
    breadcrumbs,
  });

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
};

// FAQ structured data
interface FAQStructuredDataProps {
  faqs: FAQItem[];
}

export const FAQStructuredData = ({ faqs }: FAQStructuredDataProps) => {
  const schema = getFAQSchema(faqs);

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
};

// Article structured data (for blog posts)
interface ArticleStructuredDataProps extends ArticleSchemaProps {}

export const ArticleStructuredData = (props: ArticleStructuredDataProps) => {
  const schema = getArticleSchema(props);

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
};

export default GlobalStructuredData;
