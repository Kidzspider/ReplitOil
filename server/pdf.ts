import PDFDocument from "pdfkit";
import { products } from "@shared/products";
import type { Response } from "express";

export function generateProductCatalog(res: Response): void {
  const doc = new PDFDocument({
    size: "A4",
    margin: 50,
  });

  // Set response headers
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", "attachment; filename=VladsOil-Product-Catalog.pdf");

  // Pipe PDF to response
  doc.pipe(res);

  // Header
  doc
    .fontSize(24)
    .fillColor("#2563eb")
    .text("VladsOil LLC", { align: "center" })
    .fontSize(14)
    .fillColor("#6b7280")
    .text("Premium Bulk Edible Oils", { align: "center" })
    .moveDown();

  doc
    .fontSize(10)
    .fillColor("#4b5563")
    .text("Berdyansk, Ukraine | +380 50 123 4567 | info@vladsoil.com", { align: "center" })
    .moveDown(2);

  // Introduction
  doc
    .fontSize(12)
    .fillColor("#1f2937")
    .text(
      "Welcome to VladsOil LLC, your trusted partner for premium bulk edible oils. " +
      "We serve food manufacturers, restaurants, retailers, and distributors worldwide " +
      "with quality products at competitive wholesale prices.",
      { align: "justify" }
    )
    .moveDown(2);

  // Products
  doc
    .fontSize(18)
    .fillColor("#2563eb")
    .text("Our Products", { underline: true })
    .moveDown();

  products.forEach((product, index) => {
    if (index > 0 && index % 2 === 0) {
      doc.addPage();
    }

    doc
      .fontSize(14)
      .fillColor("#1f2937")
      .text(product.name, { underline: true })
      .moveDown(0.5);

    doc
      .fontSize(10)
      .fillColor("#4b5563")
      .text(product.description, { align: "justify" })
      .moveDown(0.5);

    doc.fontSize(10).fillColor("#1f2937").text("Specifications:", { underline: true }).moveDown(0.3);

    doc
      .fontSize(9)
      .fillColor("#4b5563")
      .text(`Packaging Sizes: ${product.specifications.packagingSizes.join(", ")}`)
      .text(`Minimum Order: ${product.specifications.minimumOrder}`)
      .text(`Certifications: ${product.specifications.certifications.join(", ")}`)
      .text(`Shelf Life: ${product.specifications.shelfLife}`)
      .moveDown(1.5);
  });

  // Company Information
  doc.addPage();
  doc
    .fontSize(18)
    .fillColor("#2563eb")
    .text("About VladsOil LLC", { underline: true })
    .moveDown();

  doc
    .fontSize(10)
    .fillColor("#4b5563")
    .text(
      "Founded in 2010, VladsOil LLC has grown to become a trusted partner for businesses " +
      "worldwide seeking premium bulk edible oils at competitive wholesale prices. Our position " +
      "in Ukraine, a major global producer of sunflower and other edible oils, gives us unique " +
      "advantages in sourcing and pricing.",
      { align: "justify" }
    )
    .moveDown();

  doc
    .fontSize(12)
    .fillColor("#1f2937")
    .text("Why Choose VladsOil LLC", { underline: true })
    .moveDown(0.5);

  const features = [
    "Premium Quality - ISO 22000 and HACCP certified",
    "Competitive Pricing - Direct sourcing and efficient logistics",
    "Global Shipping - Delivery to over 50 countries",
    "Industry Experience - Over 14 years in bulk edible oil supply",
    "Fast Response - 24-hour quote turnaround",
    "Custom Solutions - Flexible packaging and delivery options",
  ];

  features.forEach((feature) => {
    doc.fontSize(10).fillColor("#4b5563").text(`• ${feature}`).moveDown(0.3);
  });

  doc.moveDown();

  // Contact Information
  doc
    .fontSize(14)
    .fillColor("#2563eb")
    .text("Contact Us for a Quote", { underline: true })
    .moveDown(0.5);

  doc
    .fontSize(10)
    .fillColor("#4b5563")
    .text("Phone: +380 50 123 4567")
    .text("Email: info@vladsoil.com")
    .text("Website: www.vladsoil.com")
    .text("Address: Berdyansk, Zaporizhzhia Oblast, Ukraine")
    .moveDown();

  doc.fontSize(9).fillColor("#6b7280").text("© 2024 VladsOil LLC. All rights reserved.", { align: "center" });

  // Finalize PDF
  doc.end();
}
