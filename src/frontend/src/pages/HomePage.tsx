import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, TrendingUp, Users, Target, BarChart3 } from 'lucide-react';
import Seo from '../components/Seo';
import StructuredData from '../components/StructuredData';

export default function HomePage() {
  const features = [
    {
      icon: TrendingUp,
      title: 'Growth-Focused Strategies',
      description: 'Data-driven approaches designed to scale your business and maximize ROI across all digital channels.',
    },
    {
      icon: Users,
      title: 'Audience Engagement',
      description: 'Build meaningful connections with your target audience through compelling content and strategic campaigns.',
    },
    {
      icon: Target,
      title: 'Precision Targeting',
      description: 'Reach the right customers at the right time with advanced targeting and segmentation techniques.',
    },
    {
      icon: BarChart3,
      title: 'Performance Analytics',
      description: 'Track, measure, and optimize every campaign with comprehensive analytics and actionable insights.',
    },
  ];

  return (
    <>
      <Seo
        title="Jp Digitalmarketing - Professional Digital Marketing Services"
        description="Transform your business with expert digital marketing services. Specializing in SEO, social media marketing, and performance analytics to drive measurable growth."
        keywords="digital marketing, SEO, social media marketing, performance analytics, Ropar Punjab, Jigyasa Panwar"
      />
      <StructuredData />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/30 py-20 md:py-28 lg:py-36">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="space-y-8 animate-fade-in">
              <div className="space-y-4">
                <h1 className="font-display">
                  Transform Your Business with Strategic Digital Marketing
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
                  Partner with Jp Digitalmarketing to unlock your brand's full potential. We deliver data-driven strategies that generate real, measurable results for businesses ready to grow.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="shadow-glow-sm hover:shadow-glow-md transition-shadow">
                  <Link to="/contact">
                    Get Started <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/services">Explore Services</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src="/assets/generated/hero-banner.dim_1600x900.png"
                alt="Digital marketing strategy visualization showing growth charts and social media engagement metrics"
                className="rounded-lg shadow-2xl border border-border/50 img-smooth hover:shadow-[0_20px_50px_rgba(0,0,0,0.15)] transition-shadow duration-300"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="text-center space-y-4 mb-16">
            <h2 className="font-display">Why Choose Jp Digitalmarketing</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We combine creativity, technology, and strategic thinking to deliver exceptional results that move your business forward. Learn more about <Link to="/services" className="text-primary hover:underline">our comprehensive services</Link> or <Link to="/contact" className="text-primary hover:underline">get in touch for a consultation</Link>.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <Card key={index} className="border-2 border-border/80 hover:border-primary/50 hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 shadow-md">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="container">
          <div className="text-center space-y-4 mb-16">
            <h2 className="font-display">Our Core Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive digital marketing solutions tailored to your unique business goals and challenges.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            <Card className="overflow-hidden border-2 border-border/80 hover:border-primary/40 hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden">
                <img
                  src="/assets/generated/service-seo.dim_800x600.png"
                  alt="SEO optimization concept showing search rankings and keyword analysis"
                  className="w-full h-48 object-cover img-smooth hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <CardTitle>SEO Optimization</CardTitle>
                <CardDescription>
                  Boost your search rankings and organic traffic with proven SEO strategies.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="overflow-hidden border-2 border-border/80 hover:border-primary/40 hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden">
                <img
                  src="/assets/generated/service-social.dim_800x600.png"
                  alt="Social media marketing concept with engagement metrics and platform icons"
                  className="w-full h-48 object-cover img-smooth hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <CardTitle>Social Media Marketing</CardTitle>
                <CardDescription>
                  Engage your audience and build brand loyalty across all major platforms.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="overflow-hidden border-2 border-border/80 hover:border-primary/40 hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden">
                <img
                  src="/assets/generated/service-ads.dim_800x600.png"
                  alt="Performance analytics dashboard showing campaign metrics and ROI data"
                  className="w-full h-48 object-cover img-smooth hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <CardTitle>Performance Analytics</CardTitle>
                <CardDescription>
                  Make informed decisions with comprehensive data analysis and reporting.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
          <div className="text-center mt-12">
            <Button asChild size="lg" variant="outline">
              <Link to="/services">
                View All Services <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28">
        <div className="container">
          <Card className="border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-primary/10 shadow-xl">
            <CardHeader className="text-center space-y-4 pb-8">
              <CardTitle className="text-3xl md:text-4xl font-display">
                Ready to Grow Your Business?
              </CardTitle>
              <CardDescription className="text-lg max-w-2xl mx-auto">
                Let's discuss how our digital marketing expertise can help you achieve your business goals. Get started with a free consultation today.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center pb-8">
              <Button asChild size="lg" className="shadow-glow-sm hover:shadow-glow-md transition-shadow">
                <Link to="/contact">
                  Get Your Free Consultation <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}

