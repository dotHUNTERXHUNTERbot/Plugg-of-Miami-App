# Plugg of Miami - Exotic Car & Yacht Rentals

## Overview

This is Plugg of Miami, a mobile-only luxury vehicle rental application featuring exotic cars, yachts, and jetskis. The application provides a streamlined booking experience with a premium purple and gold brand identity. All backend data is persisted to a PostgreSQL cloud database.

**Recent Updates (November 2025)**:
- ✅ **Native Mobile App Configuration**: Capacitor installed and configured for iOS App Store and Google Play Store deployment
- ✅ **Complete Application Rebuild**: Removed social networking features, focused on core rental booking experience
- ✅ **Purple & Gold Theme**: Comprehensive brand identity with purple primary (HSL 267, 75%, 55%) and gold secondary (HSL 45, 95%, 60%) throughout all pages and components
- ✅ **Database**: PostgreSQL with vehicles (12 exotic cars), yachts (5 with tiered pricing), jetskis (hourly rentals), polymorphic bookings table
- ✅ **Vehicle & Yacht Images**: All vehicles and yachts display actual photos from pluggofmiami.com CDN
- ✅ **Splash Screen**: Animated logo intro with purple/gold gradient background
- ✅ **Replit Auth**: Login page with sign up and password recovery (OAuth integration with Google, GitHub, Apple)
- ✅ **Three Rental Categories**: Separate page for vehicles, combined page for yachts and jetskis with category-specific pricing displays
- ✅ **Unified Booking System**: Polymorphic booking form supporting all three rental types with dynamic duration units (days/hours)
- ✅ **Email Notifications**: Dual email system sends booking notifications to business (contactpomgroup@gmail.com) and confirmation emails to customers with branded templates
- ✅ **Contact Page**: Dedicated contact form with email submissions to business
- ✅ **Framer Motion Animations**: Complete animation system with page transitions, card stagger effects, success modal animations, bottom nav indicator, and ripple button effects
- ✅ **Profile Page**: User info display with logout functionality, avatar with initials, and contact information card with Instagram link
- ✅ **Bottom Navigation**: Fixed navigation bar with Vehicles, Yachts, Book, and Profile tabs
- ✅ **Scroll-to-Top**: Automatic scroll to top when navigating between pages for better UX
- ✅ **Mobile-First Design**: Touch-optimized UI with 44px minimum tap targets and mobile-specific interactions
- ✅ **Enhanced Booking UX**: Dynamic price calculation, min date validation, helpful hints, comprehensive success modal with pickup details
- ✅ **Branded 404 Page**: Professional error page with logo, gradient background, navigation buttons, and contact information
- ✅ **Fixed Navigation**: All footer and page links now point to actual pages instead of placeholder routes
- ✅ **Stripe Removed**: Payment processing removed (bookings now processed via email notifications only)

The tech stack consists of:
- **Frontend**: React with TypeScript, Vite build tool, Wouter for routing
- **UI Framework**: Tailwind CSS with shadcn/ui component library (New York style)
- **Backend**: Express.js server with TypeScript
- **Database**: PostgreSQL via Drizzle ORM (with Neon serverless driver)
- **State Management**: TanStack Query (React Query) for server state
- **Forms**: React Hook Form with Zod validation

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Component Structure**
- Single-page application with route-based code splitting
- Component hierarchy: Pages → Feature Components → UI Components
- Shared UI components from shadcn/ui library located in `client/src/components/ui/`
- Custom feature components in `client/src/components/` (Header, BottomNav, Footer)
- ScrollToTop component in App.tsx automatically scrolls to top on route changes
- Pages in `client/src/pages/`:
  - VehiclesPage: Browse 12 exotic vehicles with actual photos, daily rates and deposits
  - YachtsPage: Browse 5 luxury yachts with images and 4hr/5hr/6hr pricing tiers, plus jetski rentals with hourly rates (combined water activities page)
  - BookingPage: Polymorphic booking form for all rental types
  - ProfilePage: User profile display with logout
  - LoginPage: Authentication with Replit Auth (email/password + OAuth)
  - NotFound: 404 error page

**Routing Strategy**
- Client-side routing using Wouter (lightweight alternative to React Router)
- Protected routes requiring authentication: All main app pages
- Public routes: LoginPage only
- Routes defined in `App.tsx`:
  - `/` and `/vehicles` → VehiclesPage
  - `/yachts` → YachtsPage (includes both yachts and jetskis)
  - `/booking` → BookingPage
  - `/profile` → ProfilePage
  - 404 → NotFound
- URL query parameters for passing vehicle selection to booking page

**State Management Approach**
- Server state managed by TanStack Query with custom query client configuration
- Query client configured for: no automatic refetching, infinite stale time, consistent API request handling
- Local component state using React hooks (useState, useEffect)
- Form state managed by React Hook Form

**Styling System**
- Tailwind CSS utility-first approach with custom configuration
- Branded color scheme: Gold primary (#F5A623), Teal accent (#20D4C4), Purple-to-orange gradient hero
- Flush design aesthetic: rounded-full buttons, borderless UI, minimal shadows
- Design tokens defined via CSS variables for theming support (light/dark modes)
- Custom utility classes: `hover-elevate`, `active-elevate-2` for interactive feedback with touch optimization
- Mobile-only layout: forced single-column design, no desktop responsive breakpoints
- Typography: Inter for headings/UI, System UI stack for body text
- Touch-optimized: 44px minimum tap targets, mobile-specific hover handling

### Backend Architecture

**Server Framework**
- Express.js with TypeScript for type safety
- Development server runs with tsx (TypeScript execution)
- Production build uses esbuild for bundling
- Custom middleware for request/response logging and JSON body parsing with raw body preservation

**API Design Pattern**
- RESTful API endpoints under `/api` prefix
- Resource-based routing: `/api/vehicles`, `/api/bookings`
- Standard HTTP methods: GET for reads, POST for writes
- Consistent error handling with HTTP status codes and JSON error responses

**Development vs Production**
- Development: Vite dev server middleware integrated with Express for HMR
- Production: Static files served from `dist/public` directory
- Environment-based configuration via NODE_ENV variable

### Data Storage

**Database Choice: PostgreSQL**
- Neon serverless PostgreSQL for cloud-native deployment (Replit's built-in database)
- Connection pooling via @neondatabase/serverless driver
- Database URL configured via environment variable
- All 12 vehicles automatically seeded on first run
- DatabaseStorage class replaces MemStorage for persistent cloud data

**ORM: Drizzle**
- Type-safe schema definitions in `shared/schema.ts`
- Schema-first approach with automatic TypeScript type inference
- Zod integration for runtime validation (insertVehicleSchema, insertBookingSchema)
- Migration system via drizzle-kit (migrations stored in `./migrations`)

**Schema Design**
- **Vehicles Table**: Stores vehicle inventory with pricing, capacity, features
  - UUID primary keys with auto-generation
  - Numeric precision for pricing (10,2)
  - Availability tracking via integer count
- **Bookings Table**: Customer reservation records
  - Foreign key reference to vehicles
  - Timestamp fields for pickup/return dates
  - Status field for booking lifecycle (default: "pending")
  - Auto-generated creation timestamp

**Storage Abstraction**
- IStorage interface defines contract for data operations
- MemStorage implementation for development (in-memory storage with pre-seeded vehicles)
- Designed for easy swap to database-backed implementation
- Real vehicle inventory from pluggofmiami.com: 12 exotic cars including Lamborghini Urus ($1,000/day), Rolls Royce Cullinan ($1,200/day), Mercedes G63 ($750/day), Maybach SUV ($900/day), and others
- Vehicle images hosted on pluggofmiami.com CDN
- Categories: Exotic, Luxury, Ultra Luxury, SUV, Electric

### Mobile & PWA Support

**Progressive Web App Configuration**
- PWA manifest with app icons (192x192, 512x512) for Android and iOS
- Installable on mobile home screens with native app-like experience
- Theme color: Gold (#F5A623) matching brand identity
- Viewport optimized for mobile devices with proper scaling
- iOS-specific meta tags for web app capabilities and status bar styling

**Mobile App Features**
- Bottom navigation bar (Home, Fleet, Contact, Menu) for thumb-reach navigation
- Category filter pills with horizontal scroll for easy vehicle filtering
- Touch-friendly interactions: 44px minimum tap targets (accessibility compliant)
- Active touch states on all interactive elements
- Bottom padding on pages to accommodate fixed navigation
- Keyboard accessible with proper ARIA labels and semantics

**Mobile Optimizations**
- Mobile-specific CSS: Touch hover states disabled, active states enabled
- Responsive typography: Scales from mobile (text-base) to desktop (text-xl)
- Adaptive layout: Single column on mobile, grid layouts on tablet/desktop
- Mobile menu with proper tap target sizes
- Form inputs optimized for mobile keyboards
- Scrollbar hiding for horizontal scroll elements

### Native Mobile App (Capacitor)

**App Store Deployment Ready**
- **Capacitor 7.4.4** installed and configured for native iOS/Android builds
- **App Identity**:
  - App Name: "Plugg of Miami"
  - iOS Bundle ID: `com.pluggofmiami.app`
  - Android Package: `com.pluggofmiami.app`
- **Native Plugins Installed**:
  - `@capacitor/splash-screen` - Branded splash screen with purple/gold colors
  - `@capacitor/status-bar` - Styled status bar matching brand
  - `@capacitor/keyboard` - Enhanced keyboard handling for mobile
- **Platform Projects**:
  - iOS Xcode project in `/ios` directory (requires Mac to build)
  - Android Studio project in `/android` directory
- **Configuration File**: `capacitor.config.ts` with optimized mobile settings
- **Build Documentation**: See `MOBILE_BUILD_GUIDE.md` for complete App Store/Play Store submission instructions
- **Quick Reference**: See `MOBILE_QUICK_START.md` for common commands

**Build Process**:
1. `npm run build` - Build production web app
2. `npx cap sync` - Copy to native projects
3. `npx cap open ios` - Open in Xcode (Mac only)
4. `npx cap open android` - Open in Android Studio
5. Build and submit through respective IDEs

**Requirements for Deployment**:
- Apple Developer Account ($99/year) for iOS App Store
- Google Play Developer Account ($25 one-time) for Google Play
- Mac computer or cloud Mac service for iOS builds
- Xcode 14+ for iOS
- Android Studio for Android

### Authentication & Authorization

**Current State**: Replit Auth implemented (October 2025)
- **Landing Page First**: Unauthenticated users see a beautiful landing page with login button as the first thing when opening the app
- **Replit Auth Integration**: Secure OpenID Connect authentication supporting:
  - Email & Password login
  - Google Sign-In
  - GitHub Sign-In
  - Apple Sign-In
  - Other OAuth providers
- **User Database**: PostgreSQL tables for users and sessions
  - `users` table: Stores id, email, firstName, lastName, profileImageUrl, timestamps
  - `sessions` table: Stores session data with automatic expiration (7 day TTL)
- **Session Management**: 
  - PostgreSQL-backed sessions via connect-pg-simple
  - HTTP-only cookies with environment-based security (secure in production only)
  - Automatic token refresh for expired sessions
- **Protected Routes**: Main app (vehicle fleet, booking, chatbot) only accessible after login
- **Middleware**: `isAuthenticated` middleware protects API endpoints
- **Frontend Auth State**: `useAuth` hook provides authentication status and user data

### External Dependencies

**UI Component Library**
- Radix UI primitives for accessible, unstyled component foundations
- 25+ Radix UI packages for comprehensive UI patterns
- shadcn/ui configuration for consistent styling across Radix components

**Form Handling**
- React Hook Form for performant form state management
- @hookform/resolvers for Zod schema validation integration
- Used in booking form for customer information collection

**Date Handling**
- date-fns library for date manipulation and formatting
- Used for pickup/return date calculations in bookings

**Build Tools**
- Vite for fast development and optimized production builds
- esbuild for server-side bundling (faster than webpack)
- Replit-specific plugins for development experience (@replit/vite-plugin-*)

**Image Assets**
- Vehicle images from pluggofmiami.com CDN (actual fleet photos)
- Local logo asset stored in `attached_assets/` directory
- PWA icons (192x192, 512x512) for mobile installation
- All 12 vehicles use real images from the Plugg of Miami website

**PWA Support**
- Progressive Web App manifest configured for installable experience
- Service worker capability (manifest.json defines standalone display mode)
- iOS-specific meta tags for native-like appearance

**Typography Resources**
- Google Fonts integration for custom font families (Architects Daughter, DM Sans, Fira Code, Geist Mono)
- Fallback to system fonts for performance