import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from '@tanstack/react-router';
import { Award, Heart, Lightbulb, Target, ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';

export default function AboutPage() {
  const values = [
    {
      icon: Target,
      title: 'Results-Driven',
      description: 'We focus on delivering measurable outcomes that directly impact your bottom line and business growth.',
    },
    {
      icon: Heart,
      title: 'Client-Centric',
      description: 'Your success is our success. We build lasting partnerships based on trust, transparency, and mutual growth.',
    },
    {
      icon: Lightbulb,
      title: 'Innovation First',
      description: 'We stay ahead of digital trends and leverage cutting-edge strategies to keep you competitive.',
    },
    {
      icon: Award,
      title: 'Excellence Always',
      description: 'We maintain the highest standards in everything we do, from strategy to execution and reporting.',
    },
  ];

  const process = [
    {
      step: '01',
      title: 'Discovery & Analysis',
      description: 'We begin by understanding your business, goals, target audience, and competitive landscape through comprehensive research and analysis.',
    },
    {
      step: '02',
      title: 'Strategy Development',
      description: 'Based on our findings, we craft a customized digital marketing strategy aligned with your objectives and budget.',
    },
    {
      step: '03',
      title: 'Implementation',
      description: 'Our team executes the strategy with precision, launching campaigns and optimizing channels for maximum impact.',
    },
    {
      step: '04',
      title: 'Monitoring & Optimization',
      description: 'We continuously track performance, analyze data, and refine our approach to ensure sustained growth and ROI.',
    },
  ];

  return (
    <>
      <Seo
        title="About Jp Digitalmarketing - Our Story & Approach"
        description="Learn about Jp Digitalmarketing and our founder Jigyasa Panwar. Discover our mission to help businesses succeed through innovative, data-driven digital marketing strategies."
        keywords="about Jp Digitalmarketing, Jigyasa Panwar, digital marketing agency, Ropar Punjab, marketing expertise"
      />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-background to-muted/30 py-16 md:py-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="font-display">
              Empowering Businesses Through Digital Excellence
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              At Jp Digitalmarketing, we believe every business deserves a powerful digital presence. We're passionate about helping brands connect with their audience and achieve remarkable growth.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="space-y-6">
              <h2 className="font-display">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p className="text-lg">
                  Founded by Jigyasa Panwar, Jp Digitalmarketing was born from a vision to bridge the gap between businesses and their digital potential. With years of experience in the digital marketing landscape, we've helped countless businesses transform their online presence and achieve sustainable growth.
                </p>
                <p className="text-lg">
                  Based in Ropar, Punjab, we serve clients across India and beyond, bringing a unique blend of local insight and global digital marketing expertise. Our approach combines creativity with data-driven strategies to deliver results that matter.
                </p>
                <p className="text-lg">
                  What sets us apart is our commitment to understanding each client's unique challenges and opportunities. We don't believe in one-size-fits-all solutions. Instead, we craft personalized strategies that align with your specific goals and market dynamics.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="/assets/generated/hero-banner.dim_1600x900.png"
                alt="Jp Digitalmarketing team collaboration and strategic planning session"
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="text-center space-y-4 mb-16">
            <h2 className="font-display">Our Core Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These principles guide everything we do and shape how we work with our clients.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <Card key={index} className="border-2 text-center">
                <CardHeader>
                  <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 mx-auto">
                    <value.icon className="h-7 w-7 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{value.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="text-center space-y-4 mb-16">
            <h2 className="font-display">Our Process</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A proven methodology that ensures consistent results and continuous improvement.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {process.map((item, index) => (
              <div key={index} className="relative">
                <div className="space-y-4">
                  <div className="text-5xl font-bold text-primary/20">{item.step}</div>
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-8 -right-4 w-8 h-0.5 bg-primary/20" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="font-display">Meet Our Founder</h2>
            <Card className="border-2">
              <CardHeader className="space-y-4">
                <CardTitle className="text-2xl">Jigyasa Panwar</CardTitle>
                <CardDescription className="text-base">
                  Founder & Digital Marketing Strategist
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-muted-foreground">
                <p className="text-lg">
                  With a passion for digital innovation and a deep understanding of marketing dynamics, Jigyasa founded Jp Digitalmarketing to help businesses unlock their full potential in the digital space.
                </p>
                <p className="text-lg">
                  Her expertise spans SEO, social media marketing, content strategy, and performance analytics. She believes in building authentic connections between brands and their audiences through strategic, data-informed campaigns.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container">
          <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
            <CardHeader className="text-center space-y-4 pb-8">
              <CardTitle className="text-3xl md:text-4xl font-display">
                Ready to Work Together?
              </CardTitle>
              <CardDescription className="text-lg max-w-2xl mx-auto">
                Let's discuss how we can help your business achieve its digital marketing goals. Get in touch today.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center pb-8">
              <Button asChild size="lg" className="shadow-glow-sm hover:shadow-glow-md transition-shadow">
                <Link to="/contact">
                  Contact Us <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}

