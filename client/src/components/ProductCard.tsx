import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Product } from "@shared/schema";
import { ShieldCheck, Download } from "lucide-react";
import { Link } from "wouter";

// Import all product images
import sesameImg from "@assets/generated_images/Sesame_seed_oil_product_77b07d6d.png";
import soybeanImg from "@assets/generated_images/Soybean_oil_product_38e9a6a8.png";
import sunflowerImg from "@assets/generated_images/Sunflower_oil_product_fe299a36.png";
import oliveImg from "@assets/generated_images/Olive_oil_product_4bd8c461.png";
import palmImg from "@assets/generated_images/Palm_oil_product_731f2861.png";
import cornImg from "@assets/generated_images/Corn_oil_product_6b631f6a.png";
import grapeseedImg from "@assets/generated_images/Grapeseed_oil_product_38f530a8.png";
import canolaImg from "@assets/generated_images/Canola_oil_product_7d6a2e4d.png";

const productImages: Record<string, string> = {
  sesame: sesameImg,
  soybean: soybeanImg,
  sunflower: sunflowerImg,
  olive: oliveImg,
  palm: palmImg,
  corn: cornImg,
  grapeseed: grapeseedImg,
  canola: canolaImg,
};

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card id={product.id} className="flex flex-col h-full hover-elevate" data-testid={`card-product-${product.id}`}>
      <CardHeader className="p-0">
        <div className="relative aspect-square overflow-hidden rounded-t-md bg-background">
          <img
            src={productImages[product.image]}
            alt={product.name}
            className="w-full h-full object-cover"
            data-testid={`img-product-${product.id}`}
          />
          <div className="absolute top-2 right-2">
            <Badge variant="secondary" className="gap-1">
              <ShieldCheck className="w-3 h-3" />
              Certified
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1 p-6">
        <h3 className="text-xl font-semibold mb-2" data-testid={`text-product-name-${product.id}`}>
          {product.name}
        </h3>
        <p className="text-sm text-muted-foreground mb-4">
          {product.description}
        </p>
        
        <div className="space-y-3">
          <div>
            <p className="text-xs font-semibold text-muted-foreground mb-1">Packaging Sizes:</p>
            <div className="flex flex-wrap gap-1">
              {product.specifications.packagingSizes.slice(0, 3).map((size, idx) => (
                <Badge key={idx} variant="outline" className="text-xs">
                  {size}
                </Badge>
              ))}
            </div>
          </div>
          
          <div>
            <p className="text-xs font-semibold text-muted-foreground mb-1">Minimum Order:</p>
            <p className="text-sm font-mono">{product.specifications.minimumOrder}</p>
          </div>

          <div>
            <p className="text-xs font-semibold text-muted-foreground mb-1">Certifications:</p>
            <div className="flex flex-wrap gap-1">
              {product.specifications.certifications.map((cert, idx) => (
                <Badge key={idx} variant="secondary" className="text-xs">
                  {cert}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col gap-2 p-6 pt-0">
        <Link href="/contact" className="w-full">
          <Button variant="default" className="w-full" data-testid={`button-quote-${product.id}`}>
            Request Quote
          </Button>
        </Link>
        <Button variant="outline" className="w-full gap-2" data-testid={`button-datasheet-${product.id}`}>
          <Download className="w-4 h-4" />
          Product Data Sheet
        </Button>
      </CardFooter>
    </Card>
  );
}
