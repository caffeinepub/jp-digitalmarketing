import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from '@tanstack/react-router';
import { 
  Search, 
  Share2, 
  BarChart, 
  Target, 
  Mail, 
  PenTool, 
  TrendingUp, 
  Users,
  ArrowRight 
} from 'lucide-react';
import Seo from '../components/Seo';

export default function ServicesPage() {
  const mainServices = [
    {
      icon: Search,
      image: '/assets/generated/service-seo.dim_800x600.png',
      imageAlt: 'SEO optimization service showing keyword research and search engine ranking improvements',
      title: 'Search Engine Optimization',
      description: 'Dominate search results and drive qualified organic traffic to your website with our comprehensive SEO services.',
      features: [
        'Technical SEO audits and optimization',
        'Keyword research and content strategy',
        'Link building and authority development',
        'Local SEO for regional visibility',
      ],
    },
    {
      icon: Share2,
      image: '/assets/generated/service-social.dim_800x600.png',
      imageAlt: 'Social media marketing service with platform management and engagement strategies',
      title: 'Social Media Marketing',
      description: 'Build a powerful social presence and engage your audience across all major platforms with strategic content and campaigns.',
      features: [
        'Platform strategy and management',
        'Content creation and curation',
        'Community engagement and growth',
        'Paid social advertising campaigns',
      ],
    },
    {
      icon: BarChart,
      image: '/assets/generated/service-ads.dim_800x600.png',
      imageAlt: 'Performance analytics service showing data visualization and reporting dashboards',
      title: 'Performance Analytics',
      description: 'Make data-driven decisions with comprehensive analytics, tracking, and reporting that reveal what truly drives your business growth.',
      features: [
        'Custom analytics dashboards',
        'Conversion tracking and optimization',
        'ROI measurement and reporting',
        'Competitive analysis and insights',
      ],
    },
  ];

  const additionalServices = [
    {
      icon: Target,
      title: 'PPC Advertising',
      description: 'Maximize ROI with targeted pay-per-click campaigns across Google Ads and social platforms.',
    },
    {
      icon: Mail,
      title: 'Email Marketing',
      description: 'Nurture leads and drive conversions with personalized email campaigns that resonate.',
    },
    {
      icon: PenTool,
      title: 'Content Marketing',
      description: 'Engage your audience with compelling content that educates, entertains, and converts.',
    },
    {
      icon: TrendingUp,
      title: 'Conversion Optimization',
      description: 'Improve your website performance and turn more visitors into customers.',
    },
    {
      icon: Users,
      title: 'Brand Strategy',
      description: 'Build a memorable brand identity that connects with your target audience.',
    },
  ];

  return (
    <>
      <Seo
        title="Digital Marketing Services - SEO, Social Media & Analytics | Jp Digitalmarketing"
        description="Comprehensive digital marketing services including SEO optimization, social media marketing, performance analytics, PPC advertising, and content marketing. Drive measurable growth for your business."
        keywords="SEO services, social media marketing, performance analytics, PPC advertising, email marketing, content marketing, digital marketing agency"
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/30 py-20 md:py-28">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="font-display">
              Comprehensive Digital Marketing Services
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              From SEO to social media, we offer a full suite of digital marketing solutions designed to help your business thrive online. Discover <Link to="/about" className="text-primary hover:underline">our proven approach</Link> and <Link to="/contact" className="text-primary hover:underline">schedule a consultation</Link> to get started. For technical SEO insights, visit our <Link to="/seo" className="text-primary hover:underline">SEO test page</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="space-y-20">
            {mainServices.map((service, index) => (
              <div
                key={index}
                className={`grid gap-12 lg:grid-cols-2 lg:gap-16 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={`space-y-6 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 shadow-md">
                    <service.icon className="h-7 w-7 text-primary" />
                  </div>
                  <div className="space-y-4">
                    <h2 className="font-display text-3xl md:text-4xl">{service.title}</h2>
                    <p className="text-lg text-muted-foreground">{service.description}</p>
                  </div>
                  <ul className="space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start space-x-3">
                        <div className="mt-1 h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 shadow-sm">
                          <div className="h-2 w-2 rounded-full bg-primary" />
                        </div>
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    className="rounded-lg shadow-2xl border border-border/50 img-smooth hover:shadow-[0_20px_50px_rgba(0,0,0,0.15)] transition-shadow duration-300"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="container">
          <div className="text-center space-y-4 mb-16">
            <h2 className="font-display">Additional Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Expand your digital presence with our complementary marketing services designed to support your growth.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {additionalServices.map((service, index) => (
              <Card key={index} className="border-2 border-border/80 hover:border-primary/50 hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 shadow-md">
                    <service.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{service.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28">
        <div className="container">
          <Card className="border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-primary/10 shadow-xl">
            <CardHeader className="text-center space-y-4 pb-8">
              <CardTitle className="text-3xl md:text-4xl font-display">
                Ready to Elevate Your Digital Presence?
              </CardTitle>
              <CardDescription className="text-lg max-w-2xl mx-auto">
                Let's create a customized digital marketing strategy that aligns with your business goals and drives real results.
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

