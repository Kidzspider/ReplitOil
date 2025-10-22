import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Quote Requests Table
export const quoteRequests = pgTable("quote_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  companyName: text("company_name").notNull(),
  contactName: text("contact_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  productInterest: text("product_interest").array().notNull(),
  quantity: text("quantity").notNull(),
  quantityUnit: text("quantity_unit").notNull(),
  deliveryCountry: text("delivery_country").notNull(),
  deliveryCity: text("delivery_city"),
  additionalRequirements: text("additional_requirements"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertQuoteRequestSchema = createInsertSchema(quoteRequests, {
  companyName: z.string().min(2, "Company name is required"),
  contactName: z.string().min(2, "Contact name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(5, "Phone number is required"),
  productInterest: z.array(z.string()).min(1, "Please select at least one product"),
  quantity: z.string().min(1, "Quantity is required"),
  quantityUnit: z.enum(["liters", "tons", "containers"]),
  deliveryCountry: z.string().min(2, "Delivery country is required"),
  deliveryCity: z.string().optional(),
  additionalRequirements: z.string().optional(),
}).omit({
  id: true,
  createdAt: true,
});

export type InsertQuoteRequest = z.infer<typeof insertQuoteRequestSchema>;
export type QuoteRequest = typeof quoteRequests.$inferSelect;

// Product type (not stored in database - static data)
export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  specifications: {
    packagingSizes: string[];
    minimumOrder: string;
    certifications: string[];
    shelfLife: string;
  };
}
