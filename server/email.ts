import nodemailer from "nodemailer";
import type { QuoteRequest } from "@shared/schema";

// Create reusable transporter
// In production, use environment variables for email credentials
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER || "info@vladsoil.com",
    pass: process.env.EMAIL_PASS || "your-app-password",
  },
});

export async function sendQuoteRequestEmail(quoteRequest: QuoteRequest): Promise<void> {
  const productsList = quoteRequest.productInterest.join(", ");
  
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #2563eb; color: white; padding: 20px; text-align: center; }
        .content { padding: 20px; background-color: #f9fafb; }
        .field { margin-bottom: 15px; }
        .field-label { font-weight: bold; color: #1f2937; }
        .field-value { color: #4b5563; }
        .footer { text-align: center; padding: 20px; color: #6b7280; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>New Quote Request - VladsOil LLC</h1>
        </div>
        <div class="content">
          <p>A new quote request has been received through the website:</p>
          
          <div class="field">
            <div class="field-label">Company Name:</div>
            <div class="field-value">${quoteRequest.companyName}</div>
          </div>
          
          <div class="field">
            <div class="field-label">Contact Name:</div>
            <div class="field-value">${quoteRequest.contactName}</div>
          </div>
          
          <div class="field">
            <div class="field-label">Email:</div>
            <div class="field-value">${quoteRequest.email}</div>
          </div>
          
          <div class="field">
            <div class="field-label">Phone:</div>
            <div class="field-value">${quoteRequest.phone}</div>
          </div>
          
          <div class="field">
            <div class="field-label">Products of Interest:</div>
            <div class="field-value">${productsList}</div>
          </div>
          
          <div class="field">
            <div class="field-label">Quantity:</div>
            <div class="field-value">${quoteRequest.quantity} ${quoteRequest.quantityUnit}</div>
          </div>
          
          <div class="field">
            <div class="field-label">Delivery Location:</div>
            <div class="field-value">${quoteRequest.deliveryCountry}${quoteRequest.deliveryCity ? `, ${quoteRequest.deliveryCity}` : ''}</div>
          </div>
          
          ${quoteRequest.additionalRequirements ? `
          <div class="field">
            <div class="field-label">Additional Requirements:</div>
            <div class="field-value">${quoteRequest.additionalRequirements}</div>
          </div>
          ` : ''}
          
          <div class="field">
            <div class="field-label">Request ID:</div>
            <div class="field-value">${quoteRequest.id}</div>
          </div>
          
          <div class="field">
            <div class="field-label">Submitted:</div>
            <div class="field-value">${new Date(quoteRequest.createdAt).toLocaleString()}</div>
          </div>
        </div>
        <div class="footer">
          <p>VladsOil LLC - Bulk Edible Oil Supplier</p>
          <p>Berdyansk, Ukraine | info@vladsoil.com</p>
        </div>
      </div>
    </body>
    </html>
  `;

  const mailOptions = {
    from: '"VladsOil Website" <noreply@vladsoil.com>',
    to: "sales@vladsoil.com",
    subject: `New Quote Request from ${quoteRequest.companyName}`,
    html: htmlContent,
    text: `
New Quote Request

Company: ${quoteRequest.companyName}
Contact: ${quoteRequest.contactName}
Email: ${quoteRequest.email}
Phone: ${quoteRequest.phone}
Products: ${productsList}
Quantity: ${quoteRequest.quantity} ${quoteRequest.quantityUnit}
Delivery: ${quoteRequest.deliveryCountry}${quoteRequest.deliveryCity ? `, ${quoteRequest.deliveryCity}` : ''}
${quoteRequest.additionalRequirements ? `Additional: ${quoteRequest.additionalRequirements}` : ''}

Request ID: ${quoteRequest.id}
Submitted: ${new Date(quoteRequest.createdAt).toLocaleString()}
    `.trim(),
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("Quote request email sent successfully");
  } catch (error) {
    console.error("Error sending email:", error);
    // Don't throw error to prevent blocking the quote submission
  }
}

// Send confirmation email to customer
export async function sendConfirmationEmail(quoteRequest: QuoteRequest): Promise<void> {
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #2563eb; color: white; padding: 20px; text-align: center; }
        .content { padding: 20px; background-color: #f9fafb; }
        .footer { text-align: center; padding: 20px; color: #6b7280; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Quote Request Received</h1>
        </div>
        <div class="content">
          <p>Dear ${quoteRequest.contactName},</p>
          
          <p>Thank you for your interest in VladsOil LLC bulk edible oils!</p>
          
          <p>We have received your quote request and our sales team will review your requirements. You can expect to receive a detailed quote within 24 hours during business days.</p>
          
          <p><strong>Your Request Details:</strong></p>
          <ul>
            <li>Request ID: ${quoteRequest.id}</li>
            <li>Quantity: ${quoteRequest.quantity} ${quoteRequest.quantityUnit}</li>
            <li>Delivery: ${quoteRequest.deliveryCountry}</li>
          </ul>
          
          <p>If you have any urgent questions, please don't hesitate to contact us:</p>
          <ul>
            <li>Phone: +380 50 123 4567</li>
            <li>Email: info@vladsoil.com</li>
            <li>WhatsApp: +380 50 123 4567</li>
          </ul>
          
          <p>Best regards,<br>
          VladsOil LLC Sales Team</p>
        </div>
        <div class="footer">
          <p>VladsOil LLC - Your Trusted Partner for Premium Bulk Edible Oils</p>
          <p>Berdyansk, Ukraine | www.vladsoil.com</p>
        </div>
      </div>
    </body>
    </html>
  `;

  const mailOptions = {
    from: '"VladsOil LLC" <info@vladsoil.com>',
    to: quoteRequest.email,
    subject: "Quote Request Received - VladsOil LLC",
    html: htmlContent,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("Confirmation email sent to customer");
  } catch (error) {
    console.error("Error sending confirmation email:", error);
  }
}
