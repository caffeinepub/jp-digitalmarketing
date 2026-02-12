import { Link } from '@tanstack/react-router';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/40 bg-muted/30">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <img
                src="/assets/generated/jp-digitalmarketing-logo.dim_512x512.png"
                alt="Jp Digitalmarketing logo"
                className="h-8 w-8"
              />
              <span className="font-display text-lg font-bold">
                Jp Digitalmarketing
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              Empowering businesses with data-driven digital marketing strategies that deliver measurable results.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider">Quick Links</h3>
            <nav className="flex flex-col space-y-2">
              <Link to="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Home
              </Link>
              <Link to="/services" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Services
              </Link>
              <Link to="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                About
              </Link>
              <Link to="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Contact
              </Link>
              <Link to="/seo" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                SEO Test Page
              </Link>
            </nav>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider">Services</h3>
            <nav className="flex flex-col space-y-2">
              <Link to="/services" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                SEO Optimization
              </Link>
              <Link to="/services" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Social Media Marketing
              </Link>
              <Link to="/services" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Performance Analytics
              </Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider">Contact</h3>
            <div className="flex flex-col space-y-3">
              <div className="flex items-start space-x-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
                <span>#25 Top Enclave, Ropar Punjab</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <a href="tel:+918968855387" className="hover:text-primary transition-colors">
                  +91 8968855387
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-border/40 pt-8">
          <div className="flex flex-col items-center gap-4">
            <p className="text-sm text-muted-foreground text-center">
              © {currentYear} Jp Digitalmarketing. All rights reserved.
            </p>
            <p className="text-xs text-muted-foreground/60">
              <a href="/this-page-does-not-exist" className="hover:text-destructive transition-colors">
                Broken link test
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
