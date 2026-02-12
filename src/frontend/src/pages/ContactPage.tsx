import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Phone, Mail, CheckCircle2, XCircle, Loader2, ExternalLink } from 'lucide-react';
import ContactForm from '../components/ContactForm';
import Seo from '../components/Seo';
import { siteConfig } from '@/config/site';
import { useStaticAssetAvailable } from '@/hooks/useStaticAssetAvailable';

export default function ContactPage() {
  const { isAvailable: isRobotsTxtAvailable, isChecking: isCheckingRobots } = 
    useStaticAssetAvailable('/robots.txt');
  const { isAvailable: isSitemapAvailable, isChecking: isCheckingSitemap } = 
    useStaticAssetAvailable('/sitemap.xml');
  const { isAvailable: isFounderPhotoAvailable, isChecking: isCheckingFounderPhoto } = 
    useStaticAssetAvailable('/assets/generated/founder-photo.dim_800x800.png');
  const { isAvailable: isHeroBannerAvailable, isChecking: isCheckingHeroBanner } = 
    useStaticAssetAvailable('/assets/generated/hero-banner.dim_1600x900.png');

  const verificationAssets = [
    {
      name: 'robots.txt',
      path: '/robots.txt',
      url: `https://${siteConfig.displayDomain}/robots.txt`,
      isAvailable: isRobotsTxtAvailable,
      isChecking: isCheckingRobots,
      description: 'Crawler instructions file',
    },
    {
      name: 'sitemap.xml',
      path: '/sitemap.xml',
      url: `https://${siteConfig.displayDomain}/sitemap.xml`,
      isAvailable: isSitemapAvailable,
      isChecking: isCheckingSitemap,
      description: 'Site structure map for search engines',
    },
    {
      name: 'founder-photo.dim_800x800.png',
      path: '/assets/generated/founder-photo.dim_800x800.png',
      url: `https://${siteConfig.displayDomain}/assets/generated/founder-photo.dim_800x800.png`,
      isAvailable: isFounderPhotoAvailable,
      isChecking: isCheckingFounderPhoto,
      description: 'Founder portrait image (800×800, square aspect ratio)',
    },
    {
      name: 'hero-banner.dim_1600x900.png',
      path: '/assets/generated/hero-banner.dim_1600x900.png',
      url: `https://${siteConfig.displayDomain}/assets/generated/hero-banner.dim_1600x900.png`,
      isAvailable: isHeroBannerAvailable,
      isChecking: isCheckingHeroBanner,
      description: 'Hero banner image (1600×900)',
    },
  ];

  return (
    <>
      <Seo
        title="Contact Jp Digitalmarketing - Get Your Free Consultation"
        description="Ready to grow your business? Contact Jp Digitalmarketing for a free consultation. Located in Ropar, Punjab. Call +91 8968855387 or fill out our contact form."
        keywords="contact digital marketing agency, free consultation, Ropar Punjab, Jigyasa Panwar contact"
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/30 py-20 md:py-28">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="font-display">
              Let's Start Your Digital Journey
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Ready to transform your online presence? Get in touch for a free consultation and discover how we can help your business grow. For more information about search engine optimization, visit <a href="https://developers.google.com/search/docs/fundamentals/seo-starter-guide" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Google's SEO Starter Guide</a>.
            </p>
          </div>
        </div>
      </section>

      {/* Public SEO & Availability Verification */}
      <section className="py-12 md:py-16 bg-muted/30">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <Card className="border-2 border-border/80 shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl">Public SEO & Availability Verification</CardTitle>
                <CardDescription>
                  Real-time status of critical SEO assets for search engine crawlers and indexing
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {verificationAssets.map((asset, index) => (
                  <div key={index} className="flex items-start justify-between p-4 border-2 border-border/60 rounded-lg hover:border-primary/30 transition-colors">
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold">{asset.name}</h4>
                        {asset.isChecking ? (
                          <Badge variant="outline" className="gap-1">
                            <Loader2 className="h-3 w-3 animate-spin" />
                            Checking
                          </Badge>
                        ) : asset.isAvailable ? (
                          <Badge variant="default" className="gap-1 bg-green-600">
                            <CheckCircle2 className="h-3 w-3" />
                            Available
                          </Badge>
                        ) : (
                          <Badge variant="destructive" className="gap-1">
                            <XCircle className="h-3 w-3" />
                            Not Found
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{asset.description}</p>
                      <code className="text-xs text-muted-foreground block mt-1">{asset.path}</code>
                    </div>
                    <a
                      href={asset.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-4 text-primary hover:text-primary/80 transition-colors"
                      title={`Open ${asset.name} in new tab`}
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Contact Information */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="font-display text-3xl md:text-4xl">Get in Touch</h2>
                <p className="text-lg text-muted-foreground">
                  Have a question or ready to start your digital marketing journey? We're here to help.
                </p>
              </div>

              <div className="space-y-6">
                <Card className="border-2 border-border/80 hover:border-primary/30 transition-colors">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <MapPin className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-lg">Location</CardTitle>
                        <CardDescription className="mt-2">
                          {siteConfig.address}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                </Card>

                <Card className="border-2 border-border/80 hover:border-primary/30 transition-colors">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <Phone className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-lg">Phone</CardTitle>
                        <CardDescription className="mt-2">
                          <a href={`tel:${siteConfig.phone}`} className="hover:text-primary transition-colors">
                            {siteConfig.phone}
                          </a>
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                </Card>

                <Card className="border-2 border-border/80 hover:border-primary/30 transition-colors">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <Mail className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-lg">Email</CardTitle>
                        <CardDescription className="mt-2">
                          <a href="mailto:contact@jpdigitalmarketing.com" className="hover:text-primary transition-colors">
                            contact@jpdigitalmarketing.com
                          </a>
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <Card className="border-2 border-border/80 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl">Send Us a Message</CardTitle>
                  <CardDescription>
                    Fill out the form below and we'll get back to you as soon as possible.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ContactForm />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="container">
          <Card className="border-2 border-border/80 overflow-hidden">
            <div className="aspect-[21/9] bg-muted flex items-center justify-center">
              <div className="text-center space-y-2">
                <MapPin className="h-12 w-12 text-muted-foreground/50 mx-auto" />
                <p className="text-muted-foreground">
                  Serving clients in Ropar, Punjab and beyond
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </>
  );
}
