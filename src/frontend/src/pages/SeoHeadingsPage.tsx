import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from '@tanstack/react-router';
import { Search, TrendingUp, Target, BarChart3, Users, Zap, ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';

export default function SeoHeadingsPage() {
  return (
    <>
      <Seo
        title="SEO Headings Test Page - Technical SEO Structure | Jp Digitalmarketing"
        description="Technical SEO test page demonstrating proper HTML heading hierarchy (H1-H6) for search engine optimization and accessibility best practices."
        keywords="SEO headings, HTML heading structure, H1 H2 H3 H4 H5 H6, technical SEO, heading hierarchy, SEO best practices"
      />

      {/* Hero Section with H1 */}
      <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/30 py-20 md:py-28">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="font-display">
              SEO Headings Structure Test Page
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              This page demonstrates proper HTML heading hierarchy for search engine optimization and accessibility. Proper heading structure helps search engines understand your content and improves user experience.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Section with H2 */}
      <section className="py-20 md:py-28">
        <div className="container">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="space-y-6">
              <h2 className="font-display text-3xl md:text-4xl">Understanding Heading Hierarchy in SEO</h2>
              <p className="text-lg text-muted-foreground">
                HTML headings (H1 through H6) create a logical structure for your content, making it easier for both users and search engines to navigate and understand your page. The H1 tag represents the main topic, while subsequent headings break down subtopics in order of importance.
              </p>

              {/* First H3 */}
              <div className="space-y-4">
                <h3 className="text-2xl font-semibold">Why Heading Structure Matters for SEO</h3>
                <p className="text-muted-foreground">
                  Search engines use heading tags to understand the hierarchy and relevance of content on your page. A well-structured heading hierarchy signals to search engines what your page is about and how information is organized, which can positively impact your search rankings.
                </p>

                {/* First H4 */}
                <div className="space-y-3">
                  <h4 className="text-xl font-semibold">Improved Crawlability and Indexing</h4>
                  <p className="text-muted-foreground">
                    When search engine crawlers visit your site, they use heading tags as signposts to understand your content structure. This helps them index your pages more accurately and determine which content is most important.
                  </p>

                  {/* First H5 */}
                  <div className="space-y-2">
                    <h5 className="text-lg font-semibold">How Crawlers Process Headings</h5>
                    <p className="text-sm text-muted-foreground">
                      Search engine bots scan heading tags in sequential order, building a content map of your page. They give more weight to H1 tags, followed by H2, H3, and so on, creating a hierarchy of importance.
                    </p>

                    {/* First H6 */}
                    <h6 className="text-base font-semibold">Technical Implementation Details</h6>
                    <p className="text-sm text-muted-foreground">
                      Each heading level should be properly nested within its parent heading. For example, H3 tags should appear under H2 tags, H4 under H3, and so forth, maintaining a logical document outline.
                    </p>
                  </div>

                  {/* Second H5 */}
                  <div className="space-y-2">
                    <h5 className="text-lg font-semibold">Semantic HTML Benefits</h5>
                    <p className="text-sm text-muted-foreground">
                      Using semantic HTML with proper heading structure not only helps with SEO but also improves accessibility for users with screen readers and other assistive technologies.
                    </p>

                    {/* Second H6 */}
                    <h6 className="text-base font-semibold">Accessibility Standards Compliance</h6>
                    <p className="text-sm text-muted-foreground">
                      WCAG (Web Content Accessibility Guidelines) recommends using heading tags to create a logical document structure that assistive technologies can navigate efficiently.
                    </p>
                  </div>
                </div>

                {/* Second H4 */}
                <div className="space-y-3">
                  <h4 className="text-xl font-semibold">Enhanced User Experience</h4>
                  <p className="text-muted-foreground">
                    Clear heading structure helps users quickly scan your content and find the information they're looking for. This reduces bounce rates and increases engagement, both of which are positive signals for search engines.
                  </p>

                  {/* Third H5 */}
                  <div className="space-y-2">
                    <h5 className="text-lg font-semibold">Content Scannability</h5>
                    <p className="text-sm text-muted-foreground">
                      Most web users scan content rather than reading every word. Headings act as visual anchors that guide the eye and help users quickly identify relevant sections.
                    </p>

                    {/* Third H6 */}
                    <h6 className="text-base font-semibold">Visual Hierarchy Principles</h6>
                    <p className="text-sm text-muted-foreground">
                      Effective visual hierarchy uses size, weight, and spacing to create clear distinctions between heading levels, making content easier to navigate and understand.
                    </p>
                  </div>

                  {/* Fourth H5 */}
                  <div className="space-y-2">
                    <h5 className="text-lg font-semibold">Mobile Optimization</h5>
                    <p className="text-sm text-muted-foreground">
                      On mobile devices, where screen space is limited, proper heading structure becomes even more critical for helping users navigate long-form content efficiently.
                    </p>

                    {/* Fourth H6 */}
                    <h6 className="text-base font-semibold">Responsive Typography Considerations</h6>
                    <p className="text-sm text-muted-foreground">
                      Heading sizes should scale appropriately across different screen sizes while maintaining clear visual hierarchy and readability on all devices.
                    </p>
                  </div>
                </div>
              </div>

              {/* Second H3 */}
              <div className="space-y-4">
                <h3 className="text-2xl font-semibold">Best Practices for Heading Tags</h3>
                <p className="text-muted-foreground">
                  Following SEO best practices for heading tags ensures your content is properly structured for both search engines and users. Here are key guidelines to follow when implementing heading hierarchy on your website.
                </p>

                {/* Third H4 */}
                <div className="space-y-3">
                  <h4 className="text-xl font-semibold">Use Only One H1 Per Page</h4>
                  <p className="text-muted-foreground">
                    Each page should have exactly one H1 tag that clearly describes the main topic. This helps search engines understand what your page is primarily about and avoids confusion in content hierarchy.
                  </p>

                  {/* Fifth H5 */}
                  <div className="space-y-2">
                    <h5 className="text-lg font-semibold">H1 Tag Optimization</h5>
                    <p className="text-sm text-muted-foreground">
                      Your H1 should include your primary keyword naturally and accurately reflect the page content. It should be compelling enough to engage users while being descriptive for search engines.
                    </p>

                    {/* Fifth H6 */}
                    <h6 className="text-base font-semibold">Keyword Placement Strategy</h6>
                    <p className="text-sm text-muted-foreground">
                      Place your most important keywords near the beginning of your H1 tag when possible, but always prioritize natural language and user experience over keyword stuffing.
                    </p>
                  </div>
                </div>

                {/* Fourth H4 */}
                <div className="space-y-3">
                  <h4 className="text-xl font-semibold">Maintain Logical Hierarchy</h4>
                  <p className="text-muted-foreground">
                    Don't skip heading levels in your content structure. For example, don't jump from H2 directly to H4 without an H3 in between. This maintains a logical document outline that both users and search engines can follow.
                  </p>

                  {/* Sixth H6 */}
                  <h6 className="text-base font-semibold">Document Outline Validation</h6>
                  <p className="text-sm text-muted-foreground">
                    Use browser developer tools or online validators to check your heading structure and ensure it creates a logical, hierarchical document outline without gaps or inconsistencies.
                  </p>
                </div>
              </div>

              {/* Third H3 */}
              <div className="space-y-4">
                <h3 className="text-2xl font-semibold">Common Heading Structure Mistakes to Avoid</h3>
                <p className="text-muted-foreground">
                  Understanding common mistakes helps you avoid SEO pitfalls and create better-structured content. Here are the most frequent heading structure errors and how to fix them.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Second H2 Section */}
      <section className="py-20 md:py-28 bg-muted/30">
        <div className="container">
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="font-display text-3xl md:text-4xl">Implementing Heading Structure on Your Website</h2>
            <p className="text-lg text-muted-foreground">
              Now that you understand the importance of proper heading hierarchy, let's explore practical implementation strategies for your website. These techniques will help you create SEO-friendly content that ranks well and provides excellent user experience.
            </p>

            <div className="grid gap-6 md:grid-cols-2">
              <Card className="border-2">
                <CardHeader>
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Search className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Content Planning</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    Plan your heading structure before writing content. Create an outline that maps out your H1, H2, and H3 tags to ensure logical flow and comprehensive topic coverage.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardHeader>
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Target className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Keyword Integration</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    Incorporate relevant keywords naturally into your headings, especially H1 and H2 tags. Focus on user intent and readability rather than forcing keywords.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardHeader>
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <BarChart3 className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Regular Audits</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    Periodically audit your website's heading structure using SEO tools to identify and fix any hierarchy issues or missing heading tags.
                  </CardDescription>
                </CardContent>
              </Card>

              <Card className="border-2">
                <CardHeader>
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Zap className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Performance Monitoring</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    Track how changes to your heading structure impact search rankings and user engagement metrics to continuously optimize your approach.
                  </CardDescription>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28">
        <div className="container">
          <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
            <CardHeader className="text-center space-y-4 pb-8">
              <CardTitle className="text-3xl md:text-4xl font-display">
                Need Help with Your SEO Strategy?
              </CardTitle>
              <CardDescription className="text-lg max-w-2xl mx-auto">
                Our team specializes in technical SEO optimization, including proper heading structure, content organization, and search engine best practices. Let's improve your website's visibility together.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center pb-8">
              <Button asChild size="lg" className="shadow-glow-sm hover:shadow-glow-md transition-shadow">
                <Link to="/contact">
                  Get Your Free SEO Audit <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
