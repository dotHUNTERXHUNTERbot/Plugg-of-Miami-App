# Plugg of Miami - Luxury Rental Application - Design Guidelines

## Design Approach

**Premium Luxury Brand** inspired by high-end automotive showcases and exclusive Miami lifestyle. This application embodies sophistication through a rich purple and gold color palette, creating an upscale booking experience that reflects the premium nature of exotic vehicles, yachts, and jetskis.

**Key Design Principles:**
- **Purple & Gold Theme**: Dominant purple tones with gold accents for luxury branding
- Bold visual hierarchy emphasizing rental imagery
- Streamlined booking experience with mobile-first design
- Premium presentation building trust and exclusivity
- Miami luxury lifestyle reflected through color and typography

---

## Color System

### Brand Colors

**Primary (Purple):** HSL(267, 75%, 55%) - Rich purple for primary buttons, links, focus states
**Secondary (Gold):** HSL(45, 95%, 60%) - Luxurious gold for accents, highlights, premium features
**Accent (Bright Gold):** HSL(45, 95%, 65%) - Vibrant gold for CTAs and emphasis

### Light Mode Palette

**Backgrounds:**
- Page Background: HSL(270, 25%, 98%) - Soft purple-tinted white
- Card Background: HSL(270, 30%, 96%) - Elevated purple-white
- Sidebar Background: HSL(270, 35%, 94%) - Subtle purple accent

**Foregrounds:**
- Text Primary: HSL(270, 30%, 15%) - Deep purple-black
- Text Muted: HSL(270, 15%, 45%) - Muted purple-gray

**Borders:**
- Default Border: HSL(270, 15%, 85%) - Light purple-gray
- Card Border: HSL(270, 20%, 88%) - Elevated purple tint

### Dark Mode Palette

**Backgrounds:**
- Page Background: HSL(270, 20%, 12%) - Deep purple-black
- Card Background: HSL(270, 25%, 15%) - Elevated purple-dark
- Sidebar Background: HSL(270, 30%, 16%) - Rich purple accent

**Foregrounds:**
- Text Primary: HSL(270, 10%, 95%) - Soft white with purple tint
- Text Muted: HSL(270, 10%, 65%) - Muted purple-gray

**Borders:**
- Default Border: HSL(270, 15%, 22%) - Dark purple border
- Card Border: HSL(270, 20%, 18%) - Subtle purple separation

### Usage Guidelines

**Primary Purple:**
- Use for: Main CTAs, navigation highlights, interactive elements, focus rings
- Creates: Brand identity, trust, premium feel
- Pairs with: White text, gold accents

**Gold Accents:**
- Use for: Price displays, premium badges, special offers, highlights
- Creates: Luxury perception, attention-grabbing elements
- Pairs with: Purple backgrounds, dark text

**Background Tints:**
- All backgrounds have subtle purple tints for cohesive brand experience
- Cards and elevated surfaces use progressively darker/lighter purple shades
- Creates visual depth while maintaining purple & gold theme

---

## Typography System

**Font Families:**
- Primary: Inter (headings, UI elements)
- Secondary: System UI stack (body text, forms)

**Type Scale:**
- Hero Headlines: text-5xl to text-7xl, font-bold, text-purple-900 dark:text-purple-50
- Section Headers: text-3xl to text-4xl, font-semibold, text-purple-900 dark:text-purple-50
- Subsections: text-xl to text-2xl, font-medium, text-purple-800 dark:text-purple-100
- Body Text: text-base to text-lg, font-normal, text-purple-700 dark:text-purple-200
- Price Display: text-2xl to text-4xl, font-bold, text-gold-500
- UI Elements: text-sm to text-base, font-medium
- Captions/Meta: text-xs to text-sm, font-normal, text-purple-600 dark:text-purple-400

---

## Component Styling

### Buttons

**Primary Purple Button:**
- Background: bg-primary (purple)
- Text: text-primary-foreground (white)
- Hover: Automatic elevation with hover-elevate
- Use for: Main actions, booking CTAs

**Secondary Gold Button:**
- Background: bg-secondary (gold)
- Text: text-secondary-foreground (black)
- Hover: Automatic elevation
- Use for: Secondary actions, highlights

**Ghost Button:**
- Transparent background with purple text
- Hover: Subtle purple background
- Use for: Tertiary actions, navigation

### Cards

**Rental Item Cards:**
- Background: bg-card with purple tint
- Border: border-card-border
- Shadow: Subtle shadow-md
- Hover: Scale and elevation effect
- Image: Full-width with rounded-t-xl
- Content: Padding p-6, purple-tinted backgrounds

**Pricing Cards:**
- Gold accent borders for premium tiers
- Purple gradient backgrounds for featured options
- Price numbers in gold color

### Forms

**Input Fields:**
- Border: Purple-tinted border
- Focus: Purple ring with ring-primary
- Background: Soft purple-white bg-card
- Labels: Purple-tinted text

**Select Dropdowns:**
- Purple accent when opened
- Gold highlights for selected options

### Navigation

**Bottom Navigation:**
- Background: Purple-tinted card background
- Active tab: Purple primary color
- Inactive tabs: Muted purple-gray
- Icons: Lucide React icons in theme colors

**Header (if added):**
- Backdrop blur with purple tint
- Logo on left, navigation center
- Gold accents for phone number

---

## Mobile Optimizations

- All interactive elements: min 44px tap target
- Purple theme maintained across all breakpoints
- Bottom navigation fixed with purple accent
- Cards stack vertically with consistent purple backgrounds
- Gold price displays prominent and large

---

## Animations & Interactions

**Elevation System:**
- hover-elevate: Subtle purple overlay on hover
- active-elevate-2: Deeper purple press state
- Maintains purple theme during interactions

**Transitions:**
- Smooth 200ms transitions for color changes
- Scale transforms on card hover (1.02)
- Purple glow on focus states

---

## Accessibility with Theme

- Purple/white contrast: Minimum 4.5:1 ratio maintained
- Gold accents used sparingly for emphasis
- Focus indicators: Purple ring with sufficient contrast
- All text colors meet WCAG AA standards
- Dark mode: Lighter purple tints for readability

---

## Image Treatment

**Vehicle/Yacht/Jetski Photos:**
- Rounded corners (rounded-xl)
- Purple gradient overlays for text contrast
- Shadow effects with purple tint

**Backgrounds:**
- Subtle purple gradients behind content
- Gold accent overlays for premium sections

---

This purple and gold theme creates a luxurious, cohesive brand experience that positions Plugg of Miami as a premium rental service while maintaining excellent usability and accessibility standards.
