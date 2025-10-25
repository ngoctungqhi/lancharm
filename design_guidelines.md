# LanCharm Wellness Center - Design Guidelines

## Design Approach

**Selected Approach:** Reference-Based Design inspired by premium wellness and hospitality platforms (Airbnb's visual storytelling + modern spa/wellness aesthetics + healthcare professionalism)

**Design Principles:**
- Convey trust, expertise, and serenity through visual design
- Balance emotional appeal (wellness journey) with functional clarity (service information)
- Create distinct visual identity for a premium Eastern medicine wellness center
- Emphasize before/after transformations and client testimonials as social proof

## Typography System

**Font Families:**
- Primary (Headings): Playfair Display or Cormorant Garamond - elegant serif conveying sophistication and tradition
- Secondary (Body): Inter or Source Sans Pro - clean, highly readable sans-serif
- Accent (Labels/CTA): Montserrat - bold and modern for emphasis

**Hierarchy:**
- H1 Hero: 3.5rem (desktop) / 2.25rem (mobile), Primary font, font-weight 600
- H1 Section: 2.75rem (desktop) / 2rem (mobile), Primary font, font-weight 600
- H2: 2rem (desktop) / 1.5rem (mobile), Primary font, font-weight 500
- H3: 1.5rem (desktop) / 1.25rem (mobile), Secondary font, font-weight 600
- Body Large: 1.125rem, Secondary font, font-weight 400, line-height 1.7
- Body: 1rem, Secondary font, font-weight 400, line-height 1.6
- Small/Meta: 0.875rem, Secondary font, font-weight 400

## Layout System

**Spacing Units:** Use Tailwind spacing of 4, 6, 8, 12, 16, 20, 24 for consistency (e.g., p-4, m-8, gap-6, py-16, px-24)

**Container Strategy:**
- Full-width sections (w-full) with inner max-w-7xl mx-auto px-6 for content
- Content-focused sections: max-w-6xl
- Text-heavy content: max-w-4xl for optimal readability
- Grid layouts: Responsive grid system (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)

**Responsive Breakpoints:**
- Mobile-first approach
- Tablet: md: (768px)
- Desktop: lg: (1024px)
- Large Desktop: xl: (1280px)

## Homepage Structure

**1. Sticky Navigation:**
- Transparent on scroll-top, solid background on scroll with subtle shadow
- Logo left, main navigation center, CTA button (Book Appointment) right
- Mobile: Hamburger menu with full-screen overlay navigation
- Height: 80px desktop, 64px mobile

**2. Hero Section (Video/Image Banner):**
- Full-width, 85vh height
- Video background or high-resolution hero image showing serene wellness environment
- Centered content overlay with headline + subheadline + primary CTA
- Blur backdrop for text overlay (backdrop-blur-sm with semi-transparent background)
- Gradient overlay from bottom for text readability
- CTA buttons: Large, rounded-full, with blurred backgrounds (backdrop-blur-md)

**3. Featured Services Section:**
- 4-column grid (1 column mobile, 2 tablet, 4 desktop)
- Each service card: Icon/image at top, service name (H3), brief description, "Learn More" link
- Generous padding: py-20 section, p-8 cards
- Hover effect: subtle lift (transform translate-y-[-4px]) and shadow increase

**4. Service Introduction Video:**
- 2-column layout: Video player left (60%), compelling narrative text right (40%)
- Embedded video with custom play button overlay
- Mobile: Stack vertically with video first

**5. Testimonials Gallery:**
- Horizontal scrolling carousel on desktop, vertical stack on mobile
- Each testimonial card: Client photo (rounded-full), quote, name, transformation detail
- 3 visible cards on desktop with smooth scroll navigation
- Section padding: py-24

**6. Service Images Gallery (Before/After):**
- Masonry grid layout or side-by-side comparison sliders
- 3-column grid desktop, 2-column tablet, 1-column mobile
- Hover reveals "Before/After" labels
- Lightbox modal on click for full-size view

**7. Why Choose LanCharm:**
- 2-column layout alternating: Image left/text right, then text left/image right for each benefit
- 4-6 key benefits total
- Large imagery (50% width) paired with compelling copy
- Section spacing: py-20, gap-16 between items

**8. Quick Contact/Appointment Form:**
- Single-column centered form, max-w-2xl
- Fields: Name, Phone, Email, Preferred Service (dropdown), Preferred Date, Message
- Large input fields with generous padding (p-4)
- Prominent submit button: Full-width on mobile, auto width desktop
- Background: Subtle gradient or image with overlay

**9. Related Articles:**
- 3-column grid (1 mobile, 2 tablet, 3 desktop)
- Article cards: Featured image, category tag, title, excerpt, "Read More" link
- Card padding: p-6, image aspect ratio 16:9

**10. Footer:**
- Multi-column layout: Company info + Quick Links + Services + Contact + Social
- Desktop: 4-5 columns, Tablet: 2 columns, Mobile: Single stack
- Generous vertical padding: py-16
- Company logo and tagline prominent
- Social media icons: Large, rounded, interactive

## Services Pages

**Main Services Categories Page:**
- Hero section with category overview (60vh)
- 4 large service category cards in 2x2 grid (desktop)
- Each card: Full-bleed background image, category name overlay, hover darkens image and shows brief description

**Sub-Service Detail Pages:**
- Hero: Service-specific image, 50vh
- 2-column layout: Left - detailed description, benefits, process; Right - pricing card (sticky), booking CTA, related images
- "Book Now" CTA sticky on scroll
- Related services carousel at bottom

## About LanCharm Section (4 Sub-Pages)

**Consistent Layout Template:**
- Hero section: 40vh with page-specific imagery and title
- Content area: Single column centered (max-w-4xl) for text-heavy sections
- Image galleries where appropriate (facilities)
- Team members: 3-4 column grid with photo, name, title, bio

## Product Pages

**Product Listing:**
- Grid layout: 4 columns desktop, 3 tablet, 2 mobile
- Product cards: Square image, product name, brief description, price (if applicable), "View Details" button
- Filter sidebar (desktop) or drawer (mobile): Categories, price range
- Section padding: py-16

**Product Detail:**
- 2-column: Image gallery left (60%), product info right (40%)
- Gallery: Main image + thumbnail strip
- Right column: Product name (H1), description, benefits, usage instructions, CTA button
- Sticky "Add to Inquiry" or "Contact for Info" button

## News & Events

**Listing Pages (Recruitment/Seminars):**
- Blog-style layout with featured post at top (large)
- Subsequent posts in 2-column grid
- Each post: Featured image, date, category, title, excerpt
- Pagination at bottom

**Detail Pages:**
- Single column article layout (max-w-3xl)
- Featured image at top (aspect ratio 21:9)
- Article meta: Date, category, author
- Rich text content with proper heading hierarchy
- Sidebar (desktop): Recent posts, categories, newsletter signup

## Component Library

**Buttons:**
- Primary: Large padding (px-8 py-4), rounded-lg, prominent
- Secondary: Outlined variant with same size
- Text links: Underline on hover, arrow icon suffix
- On images: backdrop-blur-md with semi-transparent background

**Cards:**
- Service cards: Padding p-6, rounded-xl, shadow on hover
- Product cards: Minimal padding p-4, rounded-lg
- Testimonial cards: Centered content, rounded-2xl, background with subtle shadow
- Article cards: Image top, content below with p-6

**Forms:**
- Input fields: Large padding (p-4), rounded-lg borders
- Labels: Above inputs, font-weight 500
- Error states: Red accent, message below field
- Success states: Green check icon
- Form sections: Grouped with spacing gap-6

**Navigation:**
- Desktop: Horizontal inline links, dropdown menus on hover for sub-pages
- Mobile: Full-screen overlay with stacked links, sub-menus expand/collapse
- Active state: Underline or subtle background

**Modals/Overlays:**
- Centered, max-w-2xl, backdrop blur
- Close button top-right
- Content padding: p-8

## Images

**Required Images:**
1. **Hero Section:** Large, high-quality wellness environment - serene treatment room, meditation space, or peaceful garden (1920x1080)
2. **Service Category Images:** 4 images showing Weight Adjustment, Health Care, Sculpting Art, Aesthetics services
3. **Before/After Gallery:** 6-8 transformation photos
4. **Testimonial Photos:** Client headshots (circular crop)
5. **About Section:** Founder portrait, facility photos (3-5), team photos
6. **Product Images:** Product shots (square format, 800x800)
7. **News/Events:** Article featured images (1200x630)
8. **Agency/Branches:** Location photos and logos

**Image Treatment:**
- Consistent aspect ratios per content type
- Soft shadow on standalone images (shadow-lg)
- Rounded corners (rounded-lg to rounded-2xl depending on context)
- Lazy loading for performance

## Animations & Interactions

**Minimal, Purposeful Animation:**
- Fade-in on scroll for section reveals (subtle)
- Smooth transitions on hover states (150ms-300ms)
- Page transitions: Fade between route changes
- No parallax or excessive motion
- Focus on performance and accessibility

This design creates a premium, trustworthy wellness brand experience that balances visual appeal with functional clarity, encouraging users to explore services and book appointments.