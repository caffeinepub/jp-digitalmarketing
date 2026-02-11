import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, Phone, Clock, AlertCircle, CheckCircle, ExternalLink } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import ContactForm from '../components/ContactForm';
import Seo from '../components/Seo';
import { publishedDownload } from '@/config/publishedDownload';
import { useStaticAssetAvailable } from '@/hooks/useStaticAssetAvailable';
import { siteConfig } from '@/config/site';

export default function ContactPage() {
  const { isAvailable: isVerificationFileAvailable, isChecking } = useStaticAssetAvailable(publishedDownload.path);

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Us',
      content: '#25 Top Enclave, Ropar Punjab',
      description: 'Our office is open for in-person consultations',
    },
    {
      icon: Phone,
      title: 'Call Us',
      content: '+91 8968855387',
      link: 'tel:+918968855387',
      description: 'Available during business hours',
    },
    {
      icon: Clock,
      title: 'Business Hours',
      content: 'Monday - Saturday',
      description: '9:00 AM - 6:00 PM IST',
    },
  ];

  const sitemapUrl = `https://${siteConfig.displayDomain}/sitemap.xml`;

  return (
    <>
      <Seo
        title="Contact Jp Digitalmarketing - Get In Touch"
        description="Contact Jp Digitalmarketing for professional digital marketing services. Located in Ropar, Punjab. Call +91 8968855387 or visit us at #25 Top Enclave."
        keywords="contact Jp Digitalmarketing, digital marketing consultation, Ropar Punjab, Jigyasa Panwar contact"
      />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-background to-muted/30 py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="font-display">
              Let's Start a Conversation
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Have a project in mind or questions about our services? We'd love to hear from you. Reach out and let's discuss how we can help your business grow.
            </p>
          </div>
        </div>
      </section>

      {/* Verification Status Alert */}
      {!isChecking && (
        <section className="py-8">
          <div className="container">
            <div className="max-w-3xl mx-auto">
              {isVerificationFileAvailable ? (
                <Alert className="border-primary/20 bg-primary/5">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  <AlertTitle>Google Verification File Published</AlertTitle>
                  <AlertDescription>
                    Your Google Search Console verification file is now live and accessible at{' '}
                    <a 
                      href={publishedDownload.path}
                      className="font-medium underline hover:text-primary transition-colors"
                    >
                      {publishedDownload.path}
                    </a>
                    . You can now complete the verification process in Google Search Console.
                  </AlertDescription>
                </Alert>
              ) : (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertTitle>Verification File Not Available</AlertTitle>
                  <AlertDescription>
                    The Google Search Console verification file has not been deployed yet. To publish your verification file, it must be included in the build and deployment process. Once deployed, it will be accessible on this website.
                  </AlertDescription>
                </Alert>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Contact Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Contact Information */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="font-display">Get In Touch</h2>
                <p className="text-lg text-muted-foreground">
                  Whether you're looking to start a new project, need expert advice, or just want to learn more about our services, we're here to help.
                </p>
              </div>

              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <Card key={index} className="border-2">
                    <CardHeader>
                      <div className="flex items-start space-x-4">
                        <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 flex-shrink-0">
                          <info.icon className="h-6 w-6 text-primary" />
                        </div>
                        <div className="space-y-1 flex-1">
                          <CardTitle className="text-lg">{info.title}</CardTitle>
                          {info.link ? (
                            <a
                              href={info.link}
                              className="text-base font-medium text-foreground hover:text-primary transition-colors block"
                            >
                              {info.content}
                            </a>
                          ) : (
                            <p className="text-base font-medium text-foreground">{info.content}</p>
                          )}
                          <CardDescription>{info.description}</CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                  </Card>
                ))}
              </div>

              <Card className="border-2 border-primary/20 bg-primary/5">
                <CardHeader>
                  <CardTitle className="text-lg">Why Choose Us?</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>Personalized strategies tailored to your business</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>Transparent communication and reporting</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>Proven track record of delivering results</span>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-2">•</span>
                      <span>Dedicated support throughout your journey</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div>
              <Card className="border-2">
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

      {/* Google Indexing Checklist Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="text-2xl">Google Indexing Checklist</CardTitle>
                <CardDescription>
                  Follow these simple steps to get your site indexed by Google Search
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold flex-shrink-0">
                      1
                    </div>
                    <div className="space-y-2 flex-1">
                      <h3 className="font-semibold text-lg">Open Google Search Console</h3>
                      <p className="text-muted-foreground">
                        Go to{' '}
                        <a
                          href="https://search.google.com/search-console"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-primary hover:underline inline-flex items-center gap-1"
                        >
                          Google Search Console
                          <ExternalLink className="h-3 w-3" />
                        </a>
                        {' '}and add or select your property for <strong>{siteConfig.displayDomain}</strong>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold flex-shrink-0">
                      2
                    </div>
                    <div className="space-y-2 flex-1">
                      <h3 className="font-semibold text-lg">Verify Your Site Ownership</h3>
                      <p className="text-muted-foreground">
                        Confirm that your verification file is accessible at:
                      </p>
                      <div className="bg-muted p-3 rounded-md border">
                        <code className="text-sm break-all">
                          {publishedDownload.path}
                        </code>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        This file is already deployed and ready for verification.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold flex-shrink-0">
                      3
                    </div>
                    <div className="space-y-2 flex-1">
                      <h3 className="font-semibold text-lg">Submit Your Sitemap</h3>
                      <p className="text-muted-foreground">
                        In Google Search Console, navigate to "Sitemaps" and submit the following URL:
                      </p>
                      <div className="bg-muted p-3 rounded-md border">
                        <code className="text-sm break-all">
                          {sitemapUrl}
                        </code>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        This helps Google discover and index all your pages faster.
                      </p>
                    </div>
                  </div>
                </div>

                <Alert className="border-primary/20 bg-primary/5">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  <AlertTitle>Ready to Go!</AlertTitle>
                  <AlertDescription>
                    Your site is configured with proper SEO metadata, canonical URLs, and a sitemap. Once you complete these steps, Google will begin indexing your site.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Map Section Placeholder */}
      <section className="py-16 md:py-24">
        <div className="container">
          <Card className="border-2 overflow-hidden">
            <div className="aspect-video bg-muted flex items-center justify-center">
              <div className="text-center space-y-2">
                <MapPin className="h-12 w-12 text-muted-foreground mx-auto" />
                <p className="text-muted-foreground">
                  #25 Top Enclave, Ropar Punjab
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </>
  );
}
