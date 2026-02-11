import { Link } from '@tanstack/react-router';
import { Mail, Phone, MapPin, Heart, FileCheck } from 'lucide-react';
import { publishedDownload } from '@/config/publishedDownload';
import { useStaticAssetAvailable } from '@/hooks/useStaticAssetAvailable';

export default function SiteFooter() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = typeof window !== 'undefined' 
    ? encodeURIComponent(window.location.hostname) 
    : 'jp-digitalmarketing';

  const { isAvailable: isVerificationFileAvailable } = useStaticAssetAvailable(publishedDownload.path);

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
              {isVerificationFileAvailable && (
                <a 
                  href={publishedDownload.path}
                  className="text-sm text-muted-foreground hover:text-primary transition-colors inline-flex items-center gap-1.5"
                  title={publishedDownload.description}
                >
                  <FileCheck className="h-3.5 w-3.5" />
                  {publishedDownload.label}
                </a>
              )}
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

        <div className="mt-12 border-t border-border/40 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-sm text-muted-foreground text-center md:text-left">
            © {currentYear} Jp Digitalmarketing. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground flex items-center">
            Built with <Heart className="h-4 w-4 mx-1 text-primary fill-primary" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 font-medium hover:text-primary transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
