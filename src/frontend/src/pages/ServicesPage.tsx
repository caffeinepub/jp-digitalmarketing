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
        'Keyword research and strategy',
        'On-page and off-page optimization',
        'Local SEO for regional visibility',
        'Content optimization and link building',
      ],
    },
    {
      icon: Share2,
      image: '/assets/generated/service-social.dim_800x600.png',
      imageAlt: 'Social media marketing service featuring platform management and engagement strategies',
      title: 'Social Media Marketing',
      description: 'Build a powerful social presence and engage your audience across all major platforms with strategic content and campaigns.',
      features: [
        'Social media strategy development',
        'Content creation and curation',
        'Community management and engagement',
        'Paid social advertising campaigns',
        'Influencer partnership coordination',
      ],
    },
    {
      icon: BarChart,
      image: '/assets/generated/service-ads.dim_800x600.png',
      imageAlt: 'Performance analytics and advertising service displaying campaign metrics and ROI tracking',
      title: 'Performance Analytics & Advertising',
      description: 'Maximize your ROI with data-driven advertising campaigns and comprehensive performance tracking across all channels.',
      features: [
        'Google Ads and PPC management',
        'Conversion rate optimization',
        'Advanced analytics and reporting',
        'A/B testing and experimentation',
        'Marketing attribution modeling',
      ],
    },
  ];

  const additionalServices = [
    {
      icon: PenTool,
      title: 'Content Marketing',
      description: 'Create compelling content that resonates with your audience and drives engagement.',
    },
    {
      icon: Mail,
      title: 'Email Marketing',
      description: 'Build and nurture customer relationships with targeted email campaigns.',
    },
    {
      icon: Target,
      title: 'Brand Strategy',
      description: 'Develop a cohesive brand identity that stands out in your market.',
    },
    {
      icon: TrendingUp,
      title: 'Growth Marketing',
      description: 'Implement scalable strategies to accelerate your business growth.',
    },
    {
      icon: Users,
      title: 'Customer Acquisition',
      description: 'Optimize your funnel to attract and convert high-value customers.',
    },
  ];

  return (
    <>
      <Seo
        title="Digital Marketing Services - Jp Digitalmarketing"
        description="Comprehensive digital marketing services including SEO optimization, social media marketing, performance analytics, content marketing, and more. Drive measurable results for your business."
        keywords="SEO services, social media marketing, performance analytics, content marketing, email marketing, brand strategy, Ropar Punjab"
      />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-background to-muted/30 py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="font-display">
              Comprehensive Digital Marketing Services
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              From SEO to social media, we offer a full suite of digital marketing solutions designed to help your business thrive in the digital landscape.
            </p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-16 md:py-24">
        <div className="container space-y-20">
          {mainServices.map((service, index) => (
            <div
              key={index}
              className={`grid gap-12 lg:grid-cols-2 lg:gap-16 items-center ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className={`space-y-6 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10">
                  <service.icon className="h-7 w-7 text-primary" />
                </div>
                <h2 className="font-display">{service.title}</h2>
                <p className="text-lg text-muted-foreground">{service.description}</p>
                <ul className="space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <ArrowRight className="h-5 w-5 text-primary mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  className="rounded-lg shadow-xl"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="text-center space-y-4 mb-16">
            <h2 className="font-display">Additional Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Expand your digital marketing capabilities with our complementary services designed to support your overall strategy.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {additionalServices.map((service, index) => (
              <Card key={index} className="border-2 hover:border-primary/50 transition-colors">
                <CardHeader>
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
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
      <section className="py-16 md:py-24">
        <div className="container">
          <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
            <CardHeader className="text-center space-y-4 pb-8">
              <CardTitle className="text-3xl md:text-4xl font-display">
                Let's Build Your Success Story
              </CardTitle>
              <CardDescription className="text-lg max-w-2xl mx-auto">
                Ready to take your digital marketing to the next level? Contact us today to discuss how our services can help you achieve your goals.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center pb-8">
              <Button asChild size="lg" className="shadow-glow-sm hover:shadow-glow-md transition-shadow">
                <Link to="/contact">
                  Get Started Today <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}

