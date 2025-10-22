import { products } from "@shared/products";
import { ProductCard } from "@/components/ProductCard";
import { Badge } from "@/components/ui/badge";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Products() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="bg-muted py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge className="mb-4">Our Product Range</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-products-title">
              Premium Bulk Edible Oils
            </h1>
            <p className="text-lg text-muted-foreground">
              Browse our comprehensive selection of high-quality bulk cooking oils. 
              All products are certified to international standards and available for 
              wholesale and bulk purchase worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-2xl font-semibold mb-2">All Products</h2>
              <p className="text-muted-foreground">
                {products.length} premium edible oils available
              </p>
            </div>
            <Button variant="outline" className="gap-2" data-testid="button-download-catalog" asChild>
              <a href="/api/catalog/download" download>
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">Download Full Catalog</span>
                <span className="sm:hidden">Catalog</span>
              </a>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-16 bg-muted rounded-md p-8">
            <h3 className="text-xl font-semibold mb-4">Need a Custom Solution?</h3>
            <p className="text-muted-foreground mb-4">
              We offer custom packaging, private labeling, and specialized formulations 
              to meet your specific business requirements. Contact our sales team to 
              discuss your needs.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button data-testid="button-custom-quote">
                Request Custom Quote
              </Button>
              <Button variant="outline" data-testid="button-speak-specialist">
                Speak to a Specialist
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Minimum Order Information */}
      <section className="py-16 bg-background border-y">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-semibold mb-8 text-center">
            Minimum Order Quantities
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">500L+</div>
              <div className="font-semibold mb-1">Specialty Oils</div>
              <div className="text-sm text-muted-foreground">
                Sesame, Grapeseed, Olive Oil
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">1000L+</div>
              <div className="font-semibold mb-1">Standard Oils</div>
              <div className="text-sm text-muted-foreground">
                Soybean, Corn, Canola Oil
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">2000L+</div>
              <div className="font-semibold mb-1">Bulk Orders</div>
              <div className="text-sm text-muted-foreground">
                Sunflower Oil, Palm Oil
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
