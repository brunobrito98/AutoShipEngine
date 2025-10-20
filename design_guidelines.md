# Design Guidelines: Car Shipping Company Website

## Design Approach
**Reference-Based Approach** drawing from successful service marketplaces (Uber, TaskRabbit) and logistics platforms (uShip, Montway). The design balances professional trust-building with conversion-optimized user flows, emphasizing clarity and action over excessive decoration.

## Core Design Principles
1. **Trust Through Professionalism**: Clean, modern aesthetics that convey reliability and expertise
2. **Conversion Pathways**: Every page guides users toward calculator or quote request
3. **Mobile-First Performance**: Streamlined design optimized for speed and mobile usability
4. **Visual Hierarchy**: Clear distinction between primary actions and supporting information

## Color Palette

### Light Mode
- **Primary Brand**: 220 85% 40% (Professional blue suggesting reliability and transport)
- **Primary Hover**: 220 85% 35%
- **Secondary/Accent**: 145 65% 42% (Success green for CTAs and positive indicators)
- **Background**: 0 0% 98%
- **Surface**: 0 0% 100%
- **Text Primary**: 220 20% 18%
- **Text Secondary**: 220 15% 45%
- **Border**: 220 15% 88%

### Dark Mode
- **Primary Brand**: 220 75% 55%
- **Primary Hover**: 220 75% 60%
- **Secondary/Accent**: 145 55% 50%
- **Background**: 220 20% 8%
- **Surface**: 220 18% 12%
- **Text Primary**: 0 0% 95%
- **Text Secondary**: 220 10% 65%
- **Border**: 220 15% 20%

## Typography
- **Primary Font**: Inter (Google Fonts) - Clean, professional sans-serif for UI and content
- **Headings**: 
  - H1: 3.5rem (56px) bold, tracking-tight
  - H2: 2.5rem (40px) semibold
  - H3: 1.875rem (30px) semibold
  - H4: 1.5rem (24px) medium
- **Body**: 1rem (16px) regular, line-height 1.6
- **Calculator/Forms**: 0.9375rem (15px) medium for labels, 1rem for inputs

## Layout System
**Spacing Units**: Tailwind units of 2, 4, 8, 12, 16, 20, and 24 for consistent rhythm
- Section padding: py-16 to py-24 on desktop, py-12 on mobile
- Component spacing: gap-8 for grids, gap-4 for card internals
- Container: max-w-7xl with px-4 to px-8 responsive padding

## Component Library

### Navigation
Top navigation bar with logo left, main links center, and primary CTA button right. Sticky on scroll. Mobile: hamburger menu with full-screen overlay.

### Hero Section (Homepage)
Full-width hero with background image showing car being transported on carrier. Left-aligned content with headline, subheadline, dual CTAs ("Calculate Shipping Cost" primary, "Request Quote" secondary with outline variant on blurred background). Right side features calculator card overlay for desktop, below hero on mobile.

### Shipping Calculator Card
Elevated white card with subtle shadow. Multi-step feel without page changes:
- Step 1: Origin/Destination zip inputs with autocomplete
- Step 2: Vehicle type selector (sedan, SUV, truck, luxury) with icons
- Step 3: Transport option toggle (open/enclosed carrier)
- Real-time price estimation display with clear breakdown
- "Get Detailed Quote" CTA button at bottom

### Service Cards
3-column grid on desktop, single column mobile. Each card features:
- Icon at top (use Font Awesome transportation icons)
- Service name heading
- 2-3 line description
- "Learn More" link

### Trust Signals Section
Horizontal row of achievements:
- Years in business badge
- Vehicles transported counter
- BBB rating display
- Insurance coverage amount
- Customer satisfaction percentage
Use icons and large numbers for impact.

### Service Areas Map
Interactive U.S. map showing coverage regions with color-coded zones. Below map: grid of state abbreviations that are clickable.

### Testimonials
2-column grid with customer review cards. Each card includes:
- 5-star rating display
- Quote text
- Customer name and location
- Vehicle type shipped
- Photo placeholder (optional)

### Contact Form
Clean, 2-column layout on desktop:
- Left: Form fields (Name, Email, Phone, Vehicle Info, Message)
- Right: Contact information block with office hours, phone number, email address
- Form routes to sales inbox with clear "Submit Quote Request" CTA

### Footer
4-column grid: Company info, Quick Links, Services, Contact. Newsletter signup prominently featured. Social media icons. Trust badges row at bottom.

## CTAs Strategy
- Primary CTA: "Calculate Shipping Cost" - Secondary/accent color, prominent placement
- Secondary CTA: "Request a Quote" - Outline variant on images with blur backdrop, solid elsewhere
- Tertiary actions: "Learn More" links in muted text colors
- CTA placement: Header, hero, end of each major section, sticky mobile footer

## Images
### Hero Image
Full-width background image of professional car carrier loaded with vehicles on highway. Image should convey scale, professionalism, and movement. Apply subtle dark overlay (20-30% opacity) for text readability.

### Service Section Images
- Photo of enclosed transport trailer
- Image of loading process showing care
- Customer receiving their vehicle (handshake moment)

### Trust Section
Badge/award logos and certification marks

## Interactive Elements
- Calculator inputs with smooth focus states and validation feedback
- Service area map with hover states showing region details
- Smooth scroll to calculator from header CTA
- Form validation with inline error messages
- Loading states for calculator estimation

## Responsive Behavior
- Hero: Full-width on all viewports, calculator moves below hero content on mobile
- Service grid: 3 columns → 2 columns → 1 column
- Trust signals: Horizontal scroll on mobile
- Map: Switches to list view on small screens
- Footer: 4 columns → 2 columns → 1 column

## Performance Optimizations
- Lazy load images below fold
- Use WebP format with JPEG fallbacks
- Minimal animations (smooth scrolls and subtle fades only)
- Optimize calculator for instant client-side estimation
- Critical CSS inlined for above-fold content