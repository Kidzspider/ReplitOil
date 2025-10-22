import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { 
  Package, 
  Truck, 
  ShieldCheck, 
  CreditCard,
  Container,
  FileText,
  Globe,
  Clock,
  CheckCircle,
  ArrowRight
} from "lucide-react";

export default function Services() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="bg-muted py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge className="mb-4">Our Services</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-services-title">
              Comprehensive Bulk Oil Supply Solutions
            </h1>
            <p className="text-lg text-muted-foreground">
              From sourcing to delivery, we provide end-to-end services tailored to your 
              business needs. Our flexible solutions scale with your operations.
            </p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Bulk Supply */}
            <Card className="hover-elevate">
              <CardContent className="p-8">
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                  <Container className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold mb-4">Bulk Supply Capabilities</h3>
                <p className="text-muted-foreground mb-6">
                  We handle orders of all sizes, from small restaurant chains to large 
                  food manufacturers. Our flexible supply chain accommodates varying 
                  volume requirements.
                </p>
                <ul className="space-y-3 mb-6">
                  <li className="flex gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Minimum orders from 500 liters</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Flexitank and bulk tanker shipments available</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Regular supply contracts for consistent pricing</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Inventory management support</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Custom Packaging */}
            <Card className="hover-elevate">
              <CardContent className="p-8">
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                  <Package className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold mb-4">Custom Packaging Options</h3>
                <p className="text-muted-foreground mb-6">
                  We offer a wide range of packaging solutions to match your distribution 
                  and storage requirements. Private labeling available for brand owners.
                </p>
                <ul className="space-y-3 mb-6">
                  <li className="flex gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Bottles (500ml, 1L, 5L)</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Drums (25kg, 200L)</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>IBCs and flexitanks for bulk transport</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Private label and custom branding services</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* International Shipping */}
            <Card className="hover-elevate">
              <CardContent className="p-8">
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                  <Truck className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold mb-4">International Shipping & Logistics</h3>
                <p className="text-muted-foreground mb-6">
                  Our experienced logistics team manages every aspect of international 
                  shipping, ensuring your orders arrive on time and in perfect condition.
                </p>
                <ul className="space-y-3 mb-6">
                  <li className="flex gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Delivery to over 50 countries worldwide</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>FOB, CIF, and DDP terms available</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Full documentation and customs support</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Real-time shipment tracking</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            {/* Quality Assurance */}
            <Card className="hover-elevate">
              <CardContent className="p-8">
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                  <ShieldCheck className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-2xl font-semibold mb-4">Quality Assurance Process</h3>
                <p className="text-muted-foreground mb-6">
                  Every batch undergoes rigorous testing to ensure it meets international 
                  food safety standards before shipping.
                </p>
                <ul className="space-y-3 mb-6">
                  <li className="flex gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>In-house laboratory testing</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Certificate of Analysis with every shipment</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>ISO 22000 and HACCP certified processes</span>
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Third-party inspection available upon request</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Payment Terms */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Flexible Payment Terms
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We offer various payment options to support your cash flow and business operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                  <CreditCard className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Bank Transfer</h3>
                <p className="text-muted-foreground text-sm">
                  Wire transfer and SWIFT payments accepted. T/T terms available for 
                  established customers.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Letter of Credit</h3>
                <p className="text-muted-foreground text-sm">
                  L/C at sight or usance accepted through major international banks.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Credit Terms</h3>
                <p className="text-muted-foreground text-sm">
                  Net 30-90 day terms available for qualified customers with approved 
                  credit.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How We Work
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our streamlined process ensures fast, reliable service from quote to delivery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: "1",
                title: "Request Quote",
                desc: "Submit your requirements through our quote form or contact us directly",
                icon: FileText
              },
              {
                step: "2",
                title: "Receive Proposal",
                desc: "Get detailed quote with pricing, specifications, and delivery terms within 24h",
                icon: Clock
              },
              {
                step: "3",
                title: "Confirm Order",
                desc: "Review and approve the proposal. We prepare your order for shipment",
                icon: CheckCircle
              },
              {
                step: "4",
                title: "Delivery",
                desc: "Track your shipment and receive with full documentation and certificates",
                icon: Globe
              }
            ].map((item) => (
              <div key={item.step} className="relative">
                <Card className="h-full">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-md bg-primary text-primary-foreground flex items-center justify-center mb-4 font-bold text-xl">
                      {item.step}
                    </div>
                    <item.icon className="w-6 h-6 text-primary mb-3" />
                    <h3 className="font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
            Contact us today to discuss your bulk edible oil requirements. 
            Our team is ready to provide a customized solution for your business.
          </p>
          <Link href="/contact">
            <Button 
              size="lg" 
              variant="outline" 
              className="gap-2 bg-primary-foreground text-primary hover:bg-primary-foreground/90"
              data-testid="button-services-cta"
            >
              Request a Quote
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
