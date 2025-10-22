import { Link } from "wouter";
import { Mail, Phone, MapPin, Linkedin, Facebook, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { products } from "@shared/products";

export function Footer() {
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Newsletter functionality to be implemented in backend phase
  };

  return (
    <footer className="bg-muted border-t mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4" data-testid="text-footer-company">VladsOil LLC</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Your trusted partner for premium bulk edible oils. Serving food manufacturers, restaurants, and distributors worldwide since 2010.
            </p>
            <div className="flex gap-3">
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                data-testid="link-linkedin"
              >
                <Button variant="ghost" size="icon" className="w-8 h-8">
                  <Linkedin className="w-4 h-4" />
                </Button>
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                data-testid="link-facebook"
              >
                <Button variant="ghost" size="icon" className="w-8 h-8">
                  <Facebook className="w-4 h-4" />
                </Button>
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                data-testid="link-twitter"
              >
                <Button variant="ghost" size="icon" className="w-8 h-8">
                  <Twitter className="w-4 h-4" />
                </Button>
              </a>
            </div>
          </div>

          {/* Products Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Our Products</h3>
            <ul className="space-y-2">
              {products.slice(0, 5).map((product) => (
                <li key={product.id}>
                  <Link href={`/products#${product.id}`}>
                    <button 
                      className="text-sm text-muted-foreground hover:text-foreground hover-elevate px-1 py-0.5 rounded-md"
                      data-testid={`link-footer-product-${product.slug}`}
                    >
                      {product.name}
                    </button>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about">
                  <button 
                    className="text-sm text-muted-foreground hover:text-foreground hover-elevate px-1 py-0.5 rounded-md"
                    data-testid="link-footer-about"
                  >
                    About Us
                  </button>
                </Link>
              </li>
              <li>
                <Link href="/services">
                  <button 
                    className="text-sm text-muted-foreground hover:text-foreground hover-elevate px-1 py-0.5 rounded-md"
                    data-testid="link-footer-services"
                  >
                    Services
                  </button>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <button 
                    className="text-sm text-muted-foreground hover:text-foreground hover-elevate px-1 py-0.5 rounded-md"
                    data-testid="link-footer-contact"
                  >
                    Contact Us
                  </button>
                </Link>
              </li>
              <li>
                <a 
                  href="/api/catalog/download" 
                  download
                  className="text-sm text-muted-foreground hover:text-foreground hover-elevate px-1 py-0.5 rounded-md inline-block"
                  data-testid="link-footer-catalog"
                >
                  Download Catalog
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3 mb-6">
              <div className="flex gap-2 text-sm">
                <MapPin className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                <span className="text-muted-foreground" data-testid="text-footer-address">
                  Berdyansk, Zaporizhzhia Oblast, Ukraine
                </span>
              </div>
              <div className="flex gap-2 text-sm">
                <Phone className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                <a 
                  href="tel:+380501234567" 
                  className="text-muted-foreground hover:text-foreground"
                  data-testid="link-footer-phone"
                >
                  +380 50 123 4567
                </a>
              </div>
              <div className="flex gap-2 text-sm">
                <Mail className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                <a 
                  href="mailto:info@vladsoil.com" 
                  className="text-muted-foreground hover:text-foreground"
                  data-testid="link-footer-email"
                >
                  info@vladsoil.com
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold mb-2">Newsletter</h4>
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Your email"
                  className="text-sm"
                  data-testid="input-newsletter-email"
                />
                <Button type="submit" size="sm" data-testid="button-newsletter-subscribe">
                  Subscribe
                </Button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p data-testid="text-copyright">
            © 2024 VladsOil LLC. All rights reserved.
          </p>
          <div className="flex gap-6">
            <button className="hover:text-foreground" data-testid="link-privacy">
              Privacy Policy
            </button>
            <button className="hover:text-foreground" data-testid="link-terms">
              Terms & Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
