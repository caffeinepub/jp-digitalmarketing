import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from '@tanstack/react-router';
import { Target, Heart, Lightbulb, TrendingUp, ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';

export default function AboutPage() {
  const values = [
    {
      icon: Target,
      title: 'Results-Driven',
      description: 'We focus on measurable outcomes that directly impact your bottom line and business growth.',
    },
    {
      icon: Heart,
      title: 'Client-Centric',
      description: 'Your success is our success. We build lasting partnerships based on trust and transparency.',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'We stay ahead of digital trends to bring you cutting-edge strategies and solutions.',
    },
    {
      icon: TrendingUp,
      title: 'Continuous Growth',
      description: 'We believe in constant improvement, both for our clients and our own expertise.',
    },
  ];

  const processSteps = [
    {
      number: '01',
      title: 'Discovery & Analysis',
      description: 'We start by understanding your business, goals, and target audience through comprehensive research and analysis.',
    },
    {
      number: '02',
      title: 'Strategy Development',
      description: 'Based on our findings, we create a customized digital marketing strategy tailored to your unique needs.',
    },
    {
      number: '03',
      title: 'Implementation',
      description: 'Our team executes the strategy with precision, leveraging best practices and proven techniques.',
    },
    {
      number: '04',
      title: 'Optimization & Reporting',
      description: 'We continuously monitor performance, optimize campaigns, and provide transparent reporting on results.',
    },
  ];

  return (
    <>
      <Seo
        title="About Jp Digitalmarketing - Our Story & Mission"
        description="Learn about Jp Digitalmarketing and founder Jigyasa Panwar. Discover our mission to empower businesses with data-driven digital marketing strategies that deliver measurable results."
        keywords="about Jp Digitalmarketing, Jigyasa Panwar, digital marketing agency, our mission, our values"
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/30 py-20 md:py-28">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="font-display">
              Empowering Businesses Through Digital Excellence
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              At Jp Digitalmarketing, we believe every business deserves a powerful digital presence that drives real growth and lasting success. Learn more about <a href="https://www.digitalmarketinginstitute.com/blog/what-is-digital-marketing" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">digital marketing fundamentals</a> and how they can transform your business.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="space-y-6">
              <h2 className="font-display text-3xl md:text-4xl">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Founded by Jigyasa Panwar, Jp Digitalmarketing was born from a passion for helping businesses navigate the complex world of digital marketing. With years of experience in the industry, Jigyasa recognized that many businesses struggle to achieve meaningful results from their online efforts.
                </p>
                <p>
                  Our mission is simple: to bridge the gap between traditional business practices and modern digital strategies. We combine data-driven insights with creative thinking to deliver campaigns that not only look great but also drive measurable business growth.
                </p>
                <p>
                  Today, we serve businesses across various industries, helping them build stronger online presences, connect with their target audiences, and achieve their growth objectives through strategic digital marketing.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="/assets/generated/hero-banner.dim_1600x900.png"
                alt="Jp Digitalmarketing team collaboration and strategy planning session"
                className="rounded-lg shadow-2xl border border-border/50 img-smooth"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Founder Profile */}
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <Card className="border-2 border-border/80 shadow-xl">
              <CardHeader className="text-center pb-6">
                <CardTitle className="text-3xl font-display">Meet Our Founder</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-8 md:grid-cols-[300px_1fr] items-start">
                  {/* Founder Photo */}
                  <div className="mx-auto md:mx-0">
                    <div className="relative w-full max-w-[300px] aspect-[3/4] overflow-hidden rounded-xl shadow-2xl border-2 border-border/60 bg-gradient-to-br from-muted/50 to-muted/20">
                      <img
                        src="/assets/generated/DSC002841-removebg-preview-3.png"
                        alt="Jigyasa Panwar, Founder of Jp Digitalmarketing"
                        className="w-full h-full object-contain object-center img-smooth"
                      />
                    </div>
                    <p className="text-sm text-center text-muted-foreground mt-3 italic">
                      Jigyasa Panwar – Founder & Digital Marketing Strategist
                    </p>
                  </div>

                  {/* Founder Bio */}
                  <div className="space-y-6">
                    <div className="text-center md:text-left space-y-2">
                      <h3 className="text-2xl font-semibold">Jigyasa Panwar</h3>
                      <p className="text-muted-foreground">Founder & Digital Marketing Strategist</p>
                    </div>
                    <div className="space-y-4 text-muted-foreground">
                      <p>
                        Jigyasa Panwar is a passionate digital marketing professional with a proven track record of helping businesses achieve their online goals. With expertise spanning SEO, social media marketing, content strategy, and analytics, Jigyasa brings a holistic approach to every client engagement.
                      </p>
                      <p>
                        Based in Ropar, Punjab, Jigyasa founded Jp Digitalmarketing to provide businesses with accessible, results-oriented digital marketing services. Her commitment to continuous learning and staying ahead of industry trends ensures that clients benefit from the latest strategies and best practices.
                      </p>
                      <p>
                        When not crafting digital strategies, Jigyasa enjoys mentoring aspiring marketers and contributing to the local business community.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="text-center space-y-4 mb-16">
            <h2 className="font-display">Our Core Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These principles guide everything we do and shape how we serve our clients.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <Card key={index} className="border-2 border-border/80 hover:border-primary/50 hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 shadow-md">
                    <value.icon className="h-6 w-6 text-primary" />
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

      {/* Our Process */}
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="container">
          <div className="text-center space-y-4 mb-16">
            <h2 className="font-display">Our Process</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A proven methodology that delivers consistent results for our clients.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <div key={index} className="relative">
                <div className="space-y-4">
                  <div className="text-5xl font-bold text-primary/20">{step.number}</div>
                  <h3 className="text-xl font-semibold">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
                {index < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 -right-4 w-8">
                    <ArrowRight className="h-6 w-6 text-primary/30" />
                  </div>
                )}
              </div>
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
                Let's Work Together
              </CardTitle>
              <CardDescription className="text-lg max-w-2xl mx-auto">
                Ready to take your digital marketing to the next level? We'd love to hear about your business and explore how we can help you achieve your goals.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center pb-8">
              <Button asChild size="lg" className="shadow-glow-sm hover:shadow-glow-md transition-shadow">
                <Link to="/contact">
                  Get in Touch <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
