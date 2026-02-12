import { useEffect } from 'react';
import { siteConfig } from '@/config/site';

interface SeoProps {
  title: string;
  description: string;
  author?: string;
  keywords?: string;
  ogType?: string;
  ogImage?: string;
  twitterCard?: string;
}

export default function Seo({
  title,
  description,
  author = 'Jigyasa Panwar',
  keywords,
  ogType = 'website',
  ogImage = '/assets/generated/hero-banner.dim_1600x900.png',
  twitterCard = 'summary_large_image',
}: SeoProps) {
  useEffect(() => {
    // Set document title
    document.title = title;

    // Helper function to set or update meta tags
    const setMetaTag = (name: string, content: string, isProperty = false) => {
      const attribute = isProperty ? 'property' : 'name';
      let element = document.querySelector(`meta[${attribute}="${name}"]`);
      
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }
      
      element.setAttribute('content', content);
    };

    // Basic meta tags
    setMetaTag('description', description);
    setMetaTag('author', author);
    if (keywords) {
      setMetaTag('keywords', keywords);
    }

    // Canonical URL - use stable base from config + pathname only (no query/hash)
    const pathname = window.location.pathname;
    const canonical = `https://${siteConfig.displayDomain}${pathname}`;
    
    let linkElement = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (!linkElement) {
      linkElement = document.createElement('link');
      linkElement.setAttribute('rel', 'canonical');
      document.head.appendChild(linkElement);
    }
    linkElement.setAttribute('href', canonical);

    // Open Graph tags - use canonical URL and stable domain for images
    const ogImageUrl = `https://${siteConfig.displayDomain}${ogImage}`;
    setMetaTag('og:title', title, true);
    setMetaTag('og:description', description, true);
    setMetaTag('og:type', ogType, true);
    setMetaTag('og:url', canonical, true);
    setMetaTag('og:image', ogImageUrl, true);

    // Twitter Card tags - use stable domain for images
    setMetaTag('twitter:card', twitterCard);
    setMetaTag('twitter:title', title);
    setMetaTag('twitter:description', description);
    setMetaTag('twitter:image', ogImageUrl);
  }, [title, description, author, keywords, ogType, ogImage, twitterCard]);

  return null;
}
