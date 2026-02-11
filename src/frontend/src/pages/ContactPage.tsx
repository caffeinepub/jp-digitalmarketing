import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, Phone, Mail, Clock, AlertCircle, CheckCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import ContactForm from '../components/ContactForm';
import Seo from '../components/Seo';
import { publishedDownload } from '@/config/publishedDownload';
import { useStaticAssetAvailable } from '@/hooks/useStaticAssetAvailable';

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

      {/* Map Section Placeholder */}
      <section className="py-16 md:py-24 bg-muted/30">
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
