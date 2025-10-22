# VladsOil LLC - B2B Wholesale Edible Oil Supplier Website

## Project Overview
A professional B2B wholesale edible oil supplier website for VladsOil LLC, a leading bulk oil wholesaler based in Berdyansk, Ukraine. The website serves international customers including food manufacturers, restaurants, retailers, and distributors.

## Business Information
- **Company**: VladsOil LLC
- **Location**: Berdyansk, Ukraine
- **Business Type**: B2B Wholesale/Bulk Edible Oil Supplier
- **Target Audience**: Food manufacturers, restaurants, retailers, distributors, import/export companies
- **Value Proposition**: Quality branded products at affordable wholesale prices with excellent logistics services

## Product Catalog
The website features 8 premium bulk edible oils:
1. Sesame Seed Oil
2. Soybean Oil
3. Sunflower Oil (Bulk)
4. Olive Oil
5. Palm Oil
6. Corn Oil
7. Grapeseed Oil
8. Canola Oil

Each product includes specifications, certifications, packaging options, and minimum order quantities.

## Website Structure

### Pages
1. **Home** (`/`) - Hero section, featured products carousel, company highlights, trust indicators, certifications, CTA sections
2. **Products** (`/products`) - Complete grid of all 8 oil products with specifications and quote request buttons
3. **About Us** (`/about`) - Company history, mission, quality assurance, warehouse capabilities, certifications
4. **Services** (`/services`) - Bulk supply, custom packaging, international shipping, quality assurance, payment terms
5. **Contact/Get Quote** (`/contact`) - Comprehensive quote request form with product selection, quantity, delivery location

### Key Features
- Professional B2B design with blue/green color scheme (trust and natural products)
- Mobile-responsive layout
- Sticky header with contact information
- Quote request form with validation
- Product catalog with detailed specifications
- Certification badges and trust indicators
- FAQ sections and company highlights
- International shipping information
- Multiple payment terms options
- Newsletter signup (ready for backend integration)
- Downloadable catalog functionality (ready for backend integration)

## Technical Stack

### Frontend
- **Framework**: React with TypeScript
- **Routing**: Wouter
- **Styling**: Tailwind CSS with Shadcn UI components
- **Forms**: React Hook Form with Zod validation
- **State Management**: TanStack Query (React Query v5)
- **Icons**: Lucide React
- **Fonts**: Inter (headings/body), Roboto Mono (technical specs)

### Backend (To be implemented in Task 2)
- **Runtime**: Node.js with Express
- **Storage**: In-memory storage (MemStorage)
- **Email**: Email notifications for quote requests
- **PDF**: Catalog generation and download

### Design System
- **Colors**: 
  - Primary Blue (210 85% 45%) - Trust and professionalism
  - Green accents (150 60% 40%) - Natural products
  - Neutral grays for backgrounds
- **Typography**: Inter for all text, Roboto Mono for specifications
- **Components**: Full Shadcn UI component library
- **Spacing**: Consistent 4/6/8/12/16/20/24 spacing scale

## Data Models

### Product
```typescript
interface Product {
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
```

### Quote Request
```typescript
interface QuoteRequest {
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  productInterest: string[];
  quantity: string;
  quantityUnit: "liters" | "tons" | "containers";
  deliveryCountry: string;
  deliveryCity?: string;
  additionalRequirements?: string;
}
```

## Generated Assets
All product images and hero/about section images have been generated using AI and stored in `attached_assets/generated_images/`:
- Hero background (industrial warehouse)
- 8 product images (one for each oil type)
- Warehouse facility interior
- Quality control laboratory

## Current Status
✅ **Task 1 Complete**: Schema & Frontend
- All data models and TypeScript interfaces defined
- Design tokens configured (blue/green B2B color scheme)
- All React components built for every page
- Professional B2B design with trust indicators
- Fully responsive layout
- Form validation with Zod

⏳ **Task 2 Pending**: Backend Implementation
- API endpoints for quote requests
- Email notification system
- PDF catalog generation
- Storage implementation

⏳ **Task 3 Pending**: Integration, Polish & Testing
- Connect frontend to backend APIs
- Error handling and loading states
- End-to-end testing

## Development Workflow
- The application runs on a single port with Vite dev server for frontend and Express for backend
- Start command: `npm run dev`
- Frontend served at port 5000
- Hot reload enabled for development

## SEO Optimization
- Descriptive page titles and meta descriptions
- Targeted keywords: "bulk edible oil supplier", "wholesale cooking oil", "Ukraine oil exporter"
- Open Graph tags for social media sharing (to be implemented)
- Semantic HTML structure

## Future Enhancements (Next Phase)
- Multi-language support (English, Ukrainian, Russian)
- WhatsApp chat integration
- Admin dashboard for quote management
- Newsletter email integration
- Interactive office location map
- Real-time shipment tracking integration
