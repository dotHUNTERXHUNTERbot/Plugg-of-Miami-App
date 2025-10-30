# Miami Vehicle Rental Application - Design Guidelines

## Design Approach

**Reference-Based Design** inspired by Airbnb's booking experience and luxury automotive showcases. This application prioritizes visual storytelling and effortless booking flow, reflecting Miami's vibrant coastal energy while building trust through premium presentation.

**Key Design Principles:**
- Bold visual hierarchy emphasizing vehicle imagery
- Streamlined booking experience with progressive disclosure
- Miami-inspired energy balanced with professional credibility
- Mobile-first responsive design for on-the-go bookings

---

## Typography System

**Font Families:**
- Primary: Inter (headings, UI elements)
- Secondary: System UI stack (body text, forms)

**Type Scale:**
- Hero Headlines: text-5xl to text-7xl, font-bold
- Section Headers: text-3xl to text-4xl, font-semibold
- Subsections: text-xl to text-2xl, font-medium
- Body Text: text-base to text-lg, font-normal
- UI Elements: text-sm to text-base, font-medium
- Captions/Meta: text-xs to text-sm, font-normal

**Implementation:** Use generous line-height (leading-relaxed for body, leading-tight for headlines) for readability.

---

## Layout System

**Spacing Primitives:** Tailwind units of **2, 4, 6, 8, 12, 16, 20** (e.g., p-4, gap-8, mb-12)

**Container Strategy:**
- Full-width hero: w-full with max-w-7xl inner container
- Content sections: max-w-6xl mx-auto
- Form containers: max-w-2xl
- Responsive padding: px-4 md:px-6 lg:px-8

**Grid Patterns:**
- Vehicle Gallery: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Feature Cards: grid-cols-1 md:grid-cols-3
- Pricing Tiers: grid-cols-1 md:grid-cols-2 lg:grid-cols-4

---

## Component Library

### Navigation
**Desktop Header:** Fixed top navigation with logo left, main nav center (Fleet, Pricing, About, Contact), CTA button right ("Book Now"). Include phone number for immediate contact. Height: h-20, backdrop-blur-md when scrolling over hero.

**Mobile Navigation:** Hamburger menu with slide-out drawer, same structure with stacked links.

### Hero Section
**Layout:** Full viewport height (min-h-screen) with large background image showcase of luxury vehicle against Miami backdrop (Ocean Drive, Brickell skyline, or South Beach).

**Content Structure:**
- Bold headline: "Premium Vehicle Rentals in Miami" (text-6xl)
- Subheadline: "Explore Miami in Style - SUVs, Luxury Cars, Exotics" (text-xl)
- Inline booking widget overlay: Floating card with pickup/return date pickers, vehicle category dropdown, "Search Vehicles" CTA
- Trust indicators below widget: "Free cancellation • 24/7 support • Instant confirmation"

**Image Treatment:** High-quality hero image with subtle gradient overlay (dark at bottom for text contrast). Buttons use backdrop-blur-lg with semi-transparent backgrounds.

### Vehicle Fleet Section
**Grid Layout:** Masonry-style vehicle cards with hover elevation effect.

**Card Components:**
- Large vehicle photo (16:9 ratio, rounded-xl corners)
- Vehicle name/model (text-xl font-semibold)
- Category badge (Economy/SUV/Luxury/Exotic)
- Key specs grid: 4 icons with labels (Passengers, Transmission, Fuel Type, Luggage)
- Pricing: From $XX/day (text-2xl font-bold)
- "View Details" button (full-width, subtle)

**Categories Filter:** Horizontal pill buttons above grid (All, Economy, SUV, Luxury, Exotic, Convertible)

### Booking Flow Components
**Date Picker:** Calendar overlay with availability visualization, flexible date selection, pickup/return time dropdowns.

**Vehicle Comparison:** Side-by-side comparison table (max 3 vehicles) with expandable specs, photo galleries, included features checklist.

**Pricing Calculator Card:**
- Sticky sidebar showing: Vehicle thumbnail, rental duration calculation, daily rate × days, additional fees breakdown, insurance options, total estimate
- Real-time updates as user modifies booking
- Prominent "Continue to Checkout" CTA

### Features Section
**Layout:** 3-column grid with icon-driven feature cards.

**Features Include:**
- "Free Delivery" - Deliver to airport, hotel, or residence
- "24/7 Roadside Assistance" - Always supported
- "Flexible Cancellation" - Cancel up to 24hrs before
- "Unlimited Mileage" - Explore without limits
- "Fully Insured" - Comprehensive coverage
- "Premium Fleet" - 2023-2024 models only

**Card Design:** Icon top (text-4xl), title (text-xl), description (text-base), all centered alignment, p-8, hover:scale-105 transition.

### Social Proof
**Testimonials:** 3-column grid with customer photos (rounded-full, large), 5-star ratings, quote text, customer name + location.

**Stats Bar:** Full-width section with 4-column grid showing impressive numbers:
- "15,000+ Rentals"
- "500+ Vehicles"
- "4.9/5 Rating"
- "Miami #1"

### Footer
**Multi-column layout:**
- Column 1: Logo, tagline, social media icons
- Column 2: Quick Links (Fleet, Pricing, FAQs, Contact)
- Column 3: Vehicle Categories (All categories linked)
- Column 4: Contact Info (Phone, email, Miami address, hours)
- Bottom bar: Copyright, Privacy Policy, Terms of Service

**Style:** Rich footer with p-12, well-organized hierarchy.

---

## Images Section

**Required Images:**

1. **Hero Background:** Wide-angle shot of luxury vehicle (Mercedes, BMW, or exotic) on Miami Beach or Ocean Drive at golden hour. High resolution, professional photography. Position: background-center background-cover.

2. **Vehicle Fleet Photos:** Individual vehicle images on clean backgrounds or Miami locations. Each photo: 1200x800px minimum, well-lit, multiple angles available in detail view.

3. **Features Section Icons:** Use Heroicons (via CDN) for all feature icons - delivery truck, shield, calendar, road, checkmark, star.

4. **Testimonial Photos:** Professional headshots or customer photos (circular crop, 200x200px).

5. **Miami Lifestyle Images:** Secondary images showing vehicles in use - beach scenes, city driving, valet scenarios for additional sections.

**Image Treatment:** All photos use rounded-xl corners, subtle shadow-lg, lazy loading, responsive srcset for performance.

---

## Animations

**Minimal & Purposeful:**
- Scroll-triggered fade-in for sections (intersection observer)
- Hover elevation on vehicle cards (scale-105, shadow-xl transition)
- Smooth date picker transitions
- Navigation backdrop blur on scroll

**Avoid:** Excessive parallax, autoplay carousels, loading spinners for hero content.

---

## Accessibility

- All form inputs include visible labels and focus states (ring-2)
- Color contrast minimum 4.5:1 for all text
- Keyboard navigation fully supported for booking flow
- Alt text for all vehicle images with make/model
- ARIA labels for icon-only buttons
- Focus indicators prominent (ring-offset-2)

---

This design creates a premium, trustworthy vehicle rental experience that captures Miami's vibrant essence while prioritizing conversion-focused booking flows and stunning vehicle presentation.