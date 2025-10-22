# VladsOil LLC Website Design Guidelines

## Design Approach
**Reference-Based B2B Industrial Design** - Drawing inspiration from professional B2B platforms like Alibaba, ThomasNet, and corporate industrial suppliers. The design prioritizes trust, professionalism, and conversion optimization for wholesale buyers while maintaining visual appeal through strategic use of product photography and clean layouts.

**Core Principles:**
- Professional credibility over decorative elements
- Information hierarchy that guides B2B decision-making
- Clear conversion paths (quote requests, downloads)
- Trust-building through certifications and credentials

## Color Palette

**Light Mode:**
- Primary Blue: 210 85% 45% (trust, professionalism)
- Primary Green: 150 60% 40% (natural, quality)
- Neutral Gray: 220 10% 95% (backgrounds)
- Dark Text: 220 20% 20%
- White: 0 0% 100%
- Accent Gold: 40 75% 55% (premium certifications, badges)

**Dark Mode:**
- Primary Blue: 210 70% 55%
- Primary Green: 150 50% 50%
- Dark Background: 220 15% 12%
- Card Background: 220 15% 18%
- Light Text: 220 10% 90%

## Typography

**Font Families:**
- Headings: 'Inter' (Google Fonts) - weights 600, 700
- Body: 'Inter' - weights 400, 500
- Data/Specs: 'Roboto Mono' - weight 400 (for technical specifications)

**Scale:**
- Hero Headline: text-5xl md:text-6xl font-bold
- Section Headings: text-3xl md:text-4xl font-semibold
- Subsection Titles: text-xl md:text-2xl font-semibold
- Body Text: text-base leading-relaxed
- Small Print: text-sm

## Layout System

**Spacing Primitives:** Tailwind units of 4, 6, 8, 12, 16, 20, 24
- Section padding: py-16 md:py-24
- Card padding: p-6 md:p-8
- Element spacing: gap-4, gap-6, gap-8
- Container max-width: max-w-7xl

**Grid Strategy:**
- Products: grid-cols-1 md:grid-cols-2 lg:grid-cols-4
- Features/Services: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Testimonials: grid-cols-1 md:grid-cols-2
- Single column content: max-w-3xl

## Component Library

**Navigation:**
- Sticky header with company logo, main navigation (Home, Products, About, Services, Contact)
- Contact info bar above main nav (phone, email, WhatsApp)
- Mobile hamburger menu with slide-in drawer
- Background: white with subtle shadow on scroll

**Hero Section (Homepage):**
- Full-width background with professional warehouse/logistics imagery overlay
- Centered content with headline, subheadline, dual CTAs
- Height: min-h-[600px] with content vertically centered
- Trust badges row below CTAs (certifications, years in business, countries served)

**Product Cards:**
- White card with subtle border and hover shadow elevation
- Product image top (aspect-ratio-square)
- Product name (text-xl font-semibold)
- Key specs list (packaging sizes, MOQ)
- Two-button layout: "View Details" (outline) + "Request Quote" (solid primary)
- Certification badge corner overlay

**Quote Request Form:**
- Two-column layout on desktop, single column mobile
- Field groups with labels and help text
- Dropdown for product selection (multi-select capable)
- Quantity input with unit selector
- Delivery location with country dropdown
- Large textarea for additional requirements
- Prominent submit button with success/loading states

**Trust Indicators Section:**
- Horizontal row of certification logos/badges
- ISO, HACCP, export certifications
- Counter stats (years, countries, volume shipped)
- Use cards with icons and large numbers

**Footer:**
- Four-column grid: Company Info, Products Quick Links, Resources, Contact
- Newsletter signup form (email input + button)
- Social media icons (LinkedIn, WhatsApp primary)
- Bottom bar with copyright and policy links

**Data Display:**
- Specification tables with alternating row backgrounds
- Highlight key data points with subtle colored backgrounds
- Use monospace font for technical values

**Call-to-Action Buttons:**
- Primary: solid blue background, white text, rounded corners
- Secondary: outline style with blur background when on images
- Large sizing: px-8 py-4 text-lg
- Icon integration (download icon for PDF, arrow for quotes)

## Images

**Hero Section:**
- Large hero image of modern warehouse/logistics facility or bulk oil storage tanks
- Professional industrial photography with slight overlay darkening for text readability
- Alternative: Aerial view of shipping containers or oil processing facility

**Product Page:**
- High-quality product shots of each oil type in industrial packaging (bottles, drums, tanks)
- Consistent styling with white/neutral backgrounds
- Include close-up detail shots showing oil clarity/color

**About Us:**
- Warehouse facility exterior/interior photos
- Team photo or leadership headshots
- Quality control/laboratory images
- Map showing Berdyansk location and shipping routes

**Services Page:**
- Custom packaging examples
- Shipping/logistics in action
- Quality testing procedures

**Throughout Site:**
- Certification badge images (ISO, quality standards)
- Country flags for international reach
- Infographic elements for process flows

## Animations

Use minimally and purposefully:
- Smooth scroll for anchor links
- Fade-in on scroll for trust badges (once)
- Hover state elevation for cards (shadow transition)
- NO distracting carousel auto-play - manual navigation only

---

**Visual Hierarchy Priority:** Trust signals > Product information > Conversion points. Every page should guide B2B buyers toward requesting a quote while establishing credibility through certifications, specifications, and professional presentation.