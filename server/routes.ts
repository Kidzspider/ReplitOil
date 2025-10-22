import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertQuoteRequestSchema } from "@shared/schema";
import { sendQuoteRequestEmail, sendConfirmationEmail } from "./email";
import { generateProductCatalog } from "./pdf";
import { products } from "@shared/products";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all products
  app.get("/api/products", (_req, res) => {
    res.json(products);
  });

  // Submit quote request
  app.post("/api/quote-requests", async (req, res) => {
    try {
      // Validate request body
      const validationResult = insertQuoteRequestSchema.safeParse(req.body);
      
      if (!validationResult.success) {
        return res.status(400).json({ 
          error: "Invalid request data", 
          details: validationResult.error.issues 
        });
      }

      // Create quote request
      const quoteRequest = await storage.createQuoteRequest(validationResult.data);

      // Send email notifications (async, don't wait)
      sendQuoteRequestEmail(quoteRequest).catch(err => 
        console.error("Failed to send quote email:", err)
      );
      sendConfirmationEmail(quoteRequest).catch(err => 
        console.error("Failed to send confirmation email:", err)
      );

      res.status(201).json({ 
        success: true, 
        quoteRequest: {
          id: quoteRequest.id,
          createdAt: quoteRequest.createdAt
        }
      });
    } catch (error) {
      console.error("Error creating quote request:", error);
      res.status(500).json({ error: "Failed to submit quote request" });
    }
  });

  // Get all quote requests (for admin purposes)
  app.get("/api/quote-requests", async (_req, res) => {
    try {
      const requests = await storage.getAllQuoteRequests();
      res.json(requests);
    } catch (error) {
      console.error("Error fetching quote requests:", error);
      res.status(500).json({ error: "Failed to fetch quote requests" });
    }
  });

  // Get single quote request
  app.get("/api/quote-requests/:id", async (req, res) => {
    try {
      const request = await storage.getQuoteRequest(req.params.id);
      if (!request) {
        return res.status(404).json({ error: "Quote request not found" });
      }
      res.json(request);
    } catch (error) {
      console.error("Error fetching quote request:", error);
      res.status(500).json({ error: "Failed to fetch quote request" });
    }
  });

  // Download product catalog PDF
  app.get("/api/catalog/download", (_req, res) => {
    try {
      generateProductCatalog(res);
    } catch (error) {
      console.error("Error generating catalog:", error);
      res.status(500).json({ error: "Failed to generate catalog" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
