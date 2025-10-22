import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { products } from "@shared/products";
import { ProductCard } from "@/components/ProductCard";
import { 
  ShieldCheck, 
  Globe, 
  Award, 
  TrendingUp, 
  Clock, 
  Users,
  CheckCircle,
  ArrowRight,
  Download
} from "lucide-react";

import heroImg from "@assets/generated_images/Industrial_warehouse_hero_background_cac4ade4.png";

export default function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[600px] flex items-center">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImg})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-3xl">
            <Badge className="mb-4 bg-primary/90 text-primary-foreground">
              Trusted Since 2010
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6" data-testid="text-hero-title">
              Your Trusted Partner for Premium Bulk Edible Oils
            </h1>
            <p className="text-xl text-gray-200 mb-8">
              Leading wholesale supplier of high-quality cooking oils to food manufacturers, 
              restaurants, and distributors worldwide. Quality products at competitive prices 
              with reliable international logistics.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact">
                <Button 
                  size="lg" 
                  variant="default" 
                  className="gap-2"
                  data-testid="button-hero-quote"
                >
                  Get a Quote
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Button 
                size="lg" 
                variant="outline" 
                className="gap-2 bg-background/10 backdrop-blur-sm border-white/30 text-white hover:bg-background/20"
                data-testid="button-hero-catalog"
                asChild
              >
                <a href="/api/catalog/download" download>
                  <Download className="w-5 h-5" />
                  Download Catalog
                </a>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-3 gap-6 mt-12">
              <div className="text-white">
                <div className="text-3xl font-bold mb-1" data-testid="text-stat-years">14+</div>
                <div className="text-sm text-gray-300">Years in Business</div>
              </div>
              <div className="text-white">
                <div className="text-3xl font-bold mb-1" data-testid="text-stat-countries">50+</div>
                <div className="text-sm text-gray-300">Countries Served</div>
              </div>
              <div className="text-white">
                <div className="text-3xl font-bold mb-1" data-testid="text-stat-certifications">ISO</div>
                <div className="text-sm text-gray-300">Quality Certified</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="text-featured-title">
              Featured Products
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover our premium range of bulk edible oils, sourced and refined 
              to the highest international standards.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center">
            <Link href="/products">
              <Button variant="outline" size="lg" data-testid="button-view-all">
                View All Products
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Company Highlights */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose VladsOil LLC
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Your success is our priority. We deliver excellence at every step.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                  <ShieldCheck className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Premium Quality</h3>
                <p className="text-muted-foreground">
                  All our products meet international quality standards with 
                  ISO 22000 and HACCP certifications.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Competitive Pricing</h3>
                <p className="text-muted-foreground">
                  Direct sourcing and efficient logistics enable us to offer 
                  excellent wholesale prices.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                  <Globe className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Global Shipping</h3>
                <p className="text-muted-foreground">
                  Reliable international logistics to over 50 countries with 
                  flexible shipping options.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Industry Experience</h3>
                <p className="text-muted-foreground">
                  Over 14 years of expertise in bulk edible oil supply and 
                  international trade.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Fast Response</h3>
                <p className="text-muted-foreground">
                  Quick quote turnaround within 24 hours. Dedicated account 
                  managers for your needs.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Custom Solutions</h3>
                <p className="text-muted-foreground">
                  Flexible packaging options, private labeling, and customized 
                  delivery schedules.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 md:py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Quality Certifications
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We maintain the highest standards of quality and safety in all our operations.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {["ISO 22000", "HACCP", "RSPO", "Kosher"].map((cert) => (
              <Card key={cert} className="hover-elevate">
                <CardContent className="p-6 flex flex-col items-center justify-center min-h-[120px]">
                  <CheckCircle className="w-8 h-8 text-primary mb-2" />
                  <p className="font-semibold text-center">{cert}</p>
                  <p className="text-xs text-muted-foreground">Certified</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Place Your Order?
          </h2>
          <p className="text-lg mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
            Get a competitive quote for your bulk edible oil requirements. 
            Our team responds within 24 hours.
          </p>
          <Link href="/contact">
            <Button 
              size="lg" 
              variant="outline" 
              className="gap-2 bg-primary-foreground text-primary hover:bg-primary-foreground/90"
              data-testid="button-cta-quote"
            >
              Request a Quote Now
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
