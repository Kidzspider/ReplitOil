import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  CheckCircle, 
  TrendingUp, 
  Award, 
  Users, 
  Globe,
  Factory,
  Truck,
  ShieldCheck
} from "lucide-react";

import warehouseImg from "@assets/generated_images/Warehouse_facility_interior_ad50c5cb.png";
import qualityImg from "@assets/generated_images/Quality_control_laboratory_4886f522.png";

export default function About() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="bg-muted py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge className="mb-4">About VladsOil LLC</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-about-title">
              Leading Bulk Edible Oil Supplier Since 2010
            </h1>
            <p className="text-lg text-muted-foreground">
              Based in Berdyansk, Ukraine, VladsOil LLC has grown to become a trusted 
              partner for businesses worldwide seeking premium bulk edible oils at 
              competitive wholesale prices.
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Founded in 2010, VladsOil LLC began with a simple mission: to provide 
                  food manufacturers, restaurants, and distributors with access to 
                  high-quality bulk edible oils at fair prices with reliable delivery.
                </p>
                <p>
                  Over the past 14 years, we've built strong relationships with premium 
                  oil producers and established efficient logistics networks spanning over 
                  50 countries. Our position in Ukraine, a major global producer of 
                  sunflower and other edible oils, gives us unique advantages in sourcing 
                  and pricing.
                </p>
                <p>
                  Today, we serve hundreds of satisfied customers across Europe, Asia, 
                  the Middle East, and Africa, delivering millions of liters of premium 
                  edible oils annually.
                </p>
              </div>
            </div>
            <div className="rounded-md overflow-hidden">
              <img 
                src={warehouseImg} 
                alt="VladsOil warehouse facility" 
                className="w-full h-full object-cover"
                data-testid="img-warehouse"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our Mission & Values
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We are committed to excellence in every aspect of our business.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                  <ShieldCheck className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Quality First</h3>
                <p className="text-muted-foreground">
                  We never compromise on quality. Every batch is tested and certified 
                  to meet international standards.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Customer Focus</h3>
                <p className="text-muted-foreground">
                  Your success drives us. We provide personalized service and support 
                  to meet your specific needs.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                  <CheckCircle className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Reliability</h3>
                <p className="text-muted-foreground">
                  Consistent quality, on-time delivery, and transparent communication 
                  you can count on.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Quality Control */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 rounded-md overflow-hidden">
              <img 
                src={qualityImg} 
                alt="Quality control laboratory" 
                className="w-full h-full object-cover"
                data-testid="img-quality-lab"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl font-bold mb-6">Quality Assurance</h2>
              <p className="text-muted-foreground mb-6">
                Our state-of-the-art quality control laboratory ensures every shipment 
                meets the highest standards. We test for:
              </p>
              <ul className="space-y-3">
                {[
                  "Purity and composition analysis",
                  "Free fatty acid content",
                  "Peroxide value and oxidation stability",
                  "Color and clarity standards",
                  "Absence of contaminants",
                  "Compliance with international food safety regulations"
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our Capabilities
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4 mx-auto">
                  <Factory className="w-6 h-6 text-primary" />
                </div>
                <div className="text-3xl font-bold text-primary mb-2">5,000+</div>
                <div className="font-semibold mb-1">Tons Monthly</div>
                <div className="text-sm text-muted-foreground">Storage Capacity</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4 mx-auto">
                  <Truck className="w-6 h-6 text-primary" />
                </div>
                <div className="text-3xl font-bold text-primary mb-2">50+</div>
                <div className="font-semibold mb-1">Countries</div>
                <div className="text-sm text-muted-foreground">Worldwide Delivery</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4 mx-auto">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <div className="text-3xl font-bold text-primary mb-2">ISO</div>
                <div className="font-semibold mb-1">Certified</div>
                <div className="text-sm text-muted-foreground">Quality Standards</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4 mx-auto">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
                <div className="text-3xl font-bold text-primary mb-2">24h</div>
                <div className="font-semibold mb-1">Quote Response</div>
                <div className="text-sm text-muted-foreground">Fast Turnaround</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Certifications & Standards
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We maintain compliance with all major international food safety and 
              quality standards.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {[
              { name: "ISO 22000", desc: "Food Safety Management" },
              { name: "HACCP", desc: "Hazard Analysis" },
              { name: "RSPO", desc: "Sustainable Palm Oil" },
              { name: "Kosher", desc: "Kosher Certified" },
              { name: "Halal", desc: "Halal Certified" }
            ].map((cert) => (
              <Card key={cert.name} className="hover-elevate">
                <CardContent className="p-6 text-center">
                  <CheckCircle className="w-8 h-8 text-primary mb-2 mx-auto" />
                  <p className="font-semibold mb-1">{cert.name}</p>
                  <p className="text-xs text-muted-foreground">{cert.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
