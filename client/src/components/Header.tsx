import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Phone, Mail, Menu, X } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/products", label: "Products" },
    { path: "/about", label: "About Us" },
    { path: "/services", label: "Services" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-background border-b">
      {/* Top contact bar */}
      <div className="bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-end items-center gap-6 py-2 text-sm">
            <a 
              href="tel:+380501234567" 
              className="flex items-center gap-2 hover-elevate px-2 py-1 rounded-md"
              data-testid="link-phone"
            >
              <Phone className="w-4 h-4" />
              <span className="hidden sm:inline">+380 50 123 4567</span>
            </a>
            <a 
              href="mailto:info@vladsoil.com" 
              className="flex items-center gap-2 hover-elevate px-2 py-1 rounded-md"
              data-testid="link-email"
            >
              <Mail className="w-4 h-4" />
              <span className="hidden sm:inline">info@vladsoil.com</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link href="/" data-testid="link-home">
              <div className="flex items-center hover-elevate px-2 py-1 rounded-md cursor-pointer">
                <h1 className="text-2xl font-bold text-primary">VladsOil LLC</h1>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <Link key={item.path} href={item.path}>
                  <Button
                    variant={location === item.path ? "secondary" : "ghost"}
                    className="font-medium"
                    data-testid={`link-nav-${item.label.toLowerCase().replace(" ", "-")}`}
                  >
                    {item.label}
                  </Button>
                </Link>
              ))}
              <Link href="/contact">
                <Button 
                  variant="default" 
                  className="ml-4"
                  data-testid="button-get-quote"
                >
                  Get a Quote
                </Button>
              </Link>
            </nav>

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="md:hidden border-t py-4 flex flex-col gap-2">
              {navItems.map((item) => (
                <Link key={item.path} href={item.path}>
                  <Button
                    variant={location === item.path ? "secondary" : "ghost"}
                    className="w-full justify-start font-medium"
                    onClick={() => setMobileMenuOpen(false)}
                    data-testid={`link-mobile-nav-${item.label.toLowerCase().replace(" ", "-")}`}
                  >
                    {item.label}
                  </Button>
                </Link>
              ))}
              <Link href="/contact">
                <Button 
                  variant="default" 
                  className="w-full mt-2"
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid="button-mobile-get-quote"
                >
                  Get a Quote
                </Button>
              </Link>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
