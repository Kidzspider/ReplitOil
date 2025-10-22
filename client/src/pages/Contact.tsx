import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertQuoteRequestSchema, type InsertQuoteRequest } from "@shared/schema";
import { products } from "@shared/products";
import { useState } from "react";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock,
  MessageSquare,
  CheckCircle,
  AlertCircle
} from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export default function Contact() {
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    reset,
  } = useForm<InsertQuoteRequest>({
    resolver: zodResolver(insertQuoteRequestSchema),
    defaultValues: {
      productInterest: [],
      quantityUnit: "liters",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: InsertQuoteRequest) => {
      return await apiRequest("/api/quote-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      reset();
      setSelectedProducts([]);
      setTimeout(() => mutation.reset(), 5000);
    },
  });

  const toggleProduct = (productId: string) => {
    const newSelection = selectedProducts.includes(productId)
      ? selectedProducts.filter(id => id !== productId)
      : [...selectedProducts, productId];
    
    setSelectedProducts(newSelection);
    setValue("productInterest", newSelection);
  };

  const onSubmit = async (data: InsertQuoteRequest) => {
    mutation.mutate(data);
  };

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="bg-muted py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge className="mb-4">Contact Us</Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-contact-title">
              Get a Quote for Bulk Edible Oils
            </h1>
            <p className="text-lg text-muted-foreground">
              Fill out the form below with your requirements, and we'll respond with a 
              detailed quote within 24 hours. For urgent inquiries, call us directly.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Quote Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl">Request a Quote</CardTitle>
                </CardHeader>
                <CardContent>
                  {mutation.isSuccess && (
                    <div className="mb-6 p-4 bg-primary/10 border border-primary/20 rounded-md flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-primary">Quote request submitted successfully!</p>
                        <p className="text-sm text-muted-foreground mt-1">
                          Our team will review your requirements and respond within 24 hours.
                          Check your email for confirmation.
                        </p>
                      </div>
                    </div>
                  )}

                  {mutation.isError && (
                    <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-md flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-destructive">Failed to submit quote request</p>
                        <p className="text-sm text-muted-foreground mt-1">
                          Please try again or contact us directly by phone or email.
                        </p>
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* Company Information */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="companyName">Company Name *</Label>
                        <Input
                          id="companyName"
                          {...register("companyName")}
                          placeholder="Your Company LLC"
                          data-testid="input-company-name"
                        />
                        {errors.companyName && (
                          <p className="text-sm text-destructive mt-1">{errors.companyName.message}</p>
                        )}
                      </div>

                      <div>
                        <Label htmlFor="contactName">Contact Name *</Label>
                        <Input
                          id="contactName"
                          {...register("contactName")}
                          placeholder="John Smith"
                          data-testid="input-contact-name"
                        />
                        {errors.contactName && (
                          <p className="text-sm text-destructive mt-1">{errors.contactName.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          {...register("email")}
                          placeholder="contact@company.com"
                          data-testid="input-email"
                        />
                        {errors.email && (
                          <p className="text-sm text-destructive mt-1">{errors.email.message}</p>
                        )}
                      </div>

                      <div>
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          {...register("phone")}
                          placeholder="+1 234 567 8900"
                          data-testid="input-phone"
                        />
                        {errors.phone && (
                          <p className="text-sm text-destructive mt-1">{errors.phone.message}</p>
                        )}
                      </div>
                    </div>

                    {/* Product Selection */}
                    <div>
                      <Label>Product Interest * (Select one or more)</Label>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2">
                        {products.map((product) => (
                          <Button
                            key={product.id}
                            type="button"
                            variant={selectedProducts.includes(product.id) ? "default" : "outline"}
                            className="h-auto py-3 text-sm"
                            onClick={() => toggleProduct(product.id)}
                            data-testid={`button-product-${product.id}`}
                          >
                            {product.name}
                          </Button>
                        ))}
                      </div>
                      {errors.productInterest && (
                        <p className="text-sm text-destructive mt-1">{errors.productInterest.message}</p>
                      )}
                    </div>

                    {/* Quantity */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="quantity">Quantity Needed *</Label>
                        <Input
                          id="quantity"
                          {...register("quantity")}
                          placeholder="1000"
                          data-testid="input-quantity"
                        />
                        {errors.quantity && (
                          <p className="text-sm text-destructive mt-1">{errors.quantity.message}</p>
                        )}
                      </div>

                      <div>
                        <Label htmlFor="quantityUnit">Unit *</Label>
                        <Select
                          defaultValue="liters"
                          onValueChange={(value) => setValue("quantityUnit", value as any)}
                        >
                          <SelectTrigger id="quantityUnit" data-testid="select-quantity-unit">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="liters">Liters</SelectItem>
                            <SelectItem value="tons">Metric Tons</SelectItem>
                            <SelectItem value="containers">20ft Containers</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {/* Delivery Location */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="deliveryCountry">Delivery Country *</Label>
                        <Input
                          id="deliveryCountry"
                          {...register("deliveryCountry")}
                          placeholder="United States"
                          data-testid="input-delivery-country"
                        />
                        {errors.deliveryCountry && (
                          <p className="text-sm text-destructive mt-1">{errors.deliveryCountry.message}</p>
                        )}
                      </div>

                      <div>
                        <Label htmlFor="deliveryCity">Delivery City (Optional)</Label>
                        <Input
                          id="deliveryCity"
                          {...register("deliveryCity")}
                          placeholder="New York"
                          data-testid="input-delivery-city"
                        />
                      </div>
                    </div>

                    {/* Additional Requirements */}
                    <div>
                      <Label htmlFor="additionalRequirements">
                        Additional Requirements (Optional)
                      </Label>
                      <Textarea
                        id="additionalRequirements"
                        {...register("additionalRequirements")}
                        placeholder="Please specify any additional requirements such as packaging preferences, delivery timeline, certifications needed, etc."
                        rows={4}
                        data-testid="textarea-requirements"
                      />
                    </div>

                    <Button 
                      type="submit" 
                      size="lg" 
                      className="w-full"
                      disabled={mutation.isPending}
                      data-testid="button-submit-quote"
                    >
                      {mutation.isPending ? "Submitting..." : "Submit Quote Request"}
                    </Button>

                    <p className="text-sm text-muted-foreground text-center">
                      * Required fields. We typically respond within 24 hours.
                    </p>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information Sidebar */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-3">
                    <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold mb-1">Office Address</p>
                      <p className="text-sm text-muted-foreground" data-testid="text-address">
                        VladsOil LLC<br />
                        Berdyansk, Zaporizhzhia Oblast<br />
                        Ukraine, 71100
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Phone className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold mb-1">Phone</p>
                      <a 
                        href="tel:+380501234567" 
                        className="text-sm text-primary hover:underline"
                        data-testid="link-contact-phone"
                      >
                        +380 50 123 4567
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Mail className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold mb-1">Email</p>
                      <a 
                        href="mailto:info@vladsoil.com" 
                        className="text-sm text-primary hover:underline"
                        data-testid="link-contact-email"
                      >
                        info@vladsoil.com
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold mb-1">Business Hours</p>
                      <p className="text-sm text-muted-foreground">
                        Monday - Friday<br />
                        9:00 AM - 6:00 PM (EET)
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <MessageSquare className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold mb-1">WhatsApp</p>
                      <a 
                        href="https://wa.me/380501234567" 
                        className="text-sm text-primary hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid="link-whatsapp"
                      >
                        +380 50 123 4567
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Response Time</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold mb-1">24-Hour Quote Guarantee</p>
                      <p className="text-sm text-muted-foreground">
                        We commit to providing detailed quotes within 24 hours of receiving 
                        your request during business days.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
