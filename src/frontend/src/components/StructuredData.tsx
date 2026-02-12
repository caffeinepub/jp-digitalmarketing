import { useEffect } from 'react';
import { siteConfig } from '@/config/site';

interface StructuredDataProps {
  type?: 'LocalBusiness' | 'Organization';
}

export default function StructuredData({ type = 'LocalBusiness' }: StructuredDataProps) {
  useEffect(() => {
    const structuredData = {
      '@context': 'https://schema.org',
      '@type': type,
      name: siteConfig.businessName,
      author: {
        '@type': 'Person',
        name: siteConfig.founder,
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: '#25 Top Enclave',
        addressLocality: 'Ropar',
        addressRegion: 'Punjab',
        addressCountry: 'IN',
      },
      telephone: siteConfig.phone,
      url: `https://${siteConfig.displayDomain}`,
      description: 'Professional digital marketing services including SEO optimization, social media marketing, and performance analytics.',
      priceRange: '$$',
    };

    let scriptElement = document.querySelector('script[type="application/ld+json"]');
    
    if (!scriptElement) {
      scriptElement = document.createElement('script');
      scriptElement.setAttribute('type', 'application/ld+json');
      document.head.appendChild(scriptElement);
    }
    
    scriptElement.textContent = JSON.stringify(structuredData);

    return () => {
      // Cleanup on unmount
      if (scriptElement && scriptElement.parentNode) {
        scriptElement.parentNode.removeChild(scriptElement);
      }
    };
  }, [type]);

  return null;
}
